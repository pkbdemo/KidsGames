import{y as st,z as Ie}from"./index-DkBBNM-t.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ha="187",Ph=0,Ka=1,Lh=2,cr=1,Dh=2,rs=3,ni=0,nn=1,Se=2,Ui=0,ls=1,Za=2,Ja=3,Qa=4,Ih=5,Ni=100,Nh=101,Fh=102,Uh=103,Oh=104,Bh=200,kh=201,zh=202,Gh=203,gc=204,_c=205,Hh=206,Vh=207,Wh=208,Xh=209,Yh=210,qh=211,$h=212,Kh=213,Zh=214,_o=0,xo=1,vo=2,_s=3,Mo=4,So=5,yo=6,bo=7,xc=0,Jh=1,Qh=2,kn=0,vc=1,Mc=2,Sc=3,da=4,yc=5,bc=6,wc=7,Ec=300,ki=301,xs=302,Ur=303,Or=304,vs=1e3,On=1001,wo=1002,Ge=1003,jh=1004,Os=1005,ye=1006,Br=1007,ti=1008,an=1009,Tc=1010,Ac=1011,Ms=1012,ua=1013,Tn=1014,bn=1015,An=1016,fa=1017,pa=1018,zi=1020,Rc=35902,Cc=35899,Pc=1021,Lc=1022,wn=1023,ii=1026,ei=1027,Dc=1028,ma=1029,mi=1030,ga=1031,_a=1033,hr=33776,dr=33777,ur=33778,fr=33779,Eo=35840,To=35841,Ao=35842,Ro=35843,Co=36196,Po=37492,Lo=37496,Do=37488,Io=37489,gr=37490,No=37491,Fo=37808,Uo=37809,Oo=37810,Bo=37811,ko=37812,zo=37813,Go=37814,Ho=37815,Vo=37816,Wo=37817,Xo=37818,Yo=37819,qo=37820,$o=37821,Ko=36492,Zo=36494,Jo=36495,Qo=36283,jo=36284,_r=36285,ta=36286,td=3200,ea=0,ed=1,jn="",ze="srgb",xr="srgb-linear",vr="linear",fe="srgb",kr=7680,nd=519,id=512,sd=513,rd=514,Ic=515,od=516,ad=517,Nc=518,Fc=519,ld=35044,ja="300 es",_n=2e3,Ss=2001;function cd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hd(){const s=Mr("canvas");return s.style.display="block",s}const tl={};function el(...s){const t="THREE."+s.shift();console.log(t,...s)}function Uc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Vt(...s){s=Uc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ce(...s){s=Uc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function pr(...s){const t=s.join(" ");t in tl||(tl[t]=!0,Vt(...s))}function dd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ud={[_o]:_o,[vo]:yo,[Mo]:Mo,[_s]:So,[xo]:xo,[yo]:vo,[bo]:bo,[So]:_s};class xi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nl=1234567;const cs=Math.PI/180,ys=180/Math.PI;function vi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function xa(s,t){return(s%t+t)%t}function fd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function pd(s,t,e){return s!==t?(e-s)/(t-s):0}function hs(s,t,e){return(1-e)*s+e*t}function md(s,t,e,n){return hs(s,t,1-Math.exp(-e*n))}function gd(s,t=1){return t-Math.abs(xa(s,t*2)-t)}function _d(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function xd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function vd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Md(s,t){return s+Math.random()*(t-s)}function Sd(s){return s*(.5-Math.random())}function yd(s){s!==void 0&&(nl=s);let t=nl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bd(s){return s*cs}function wd(s){return s*ys}function Ed(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Td(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Oc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ad(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function va(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bc(s,t){if(t.constructor===Float32Array)return s;const e=va(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function kc(s,t){if(t.constructor===Float32Array)return s;const e=va(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Ma={DEG2RAD:cs,RAD2DEG:ys,generateUUID:vi,clamp:ee,euclideanModulo:xa,mapLinear:fd,inverseLerp:pd,lerp:hs,damp:md,pingpong:gd,smoothstep:_d,smootherstep:xd,randInt:vd,randFloat:Md,randFloatSpread:Sd,seededRandom:yd,degToRad:bd,radToDeg:wd,isPowerOfTwo:Ed,ceilPowerOfTwo:Td,floorPowerOfTwo:Oc,setQuaternionFromProperEuler:Ad,normalize:kc,denormalize:Bc},Na=class Na{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Na.prototype.isVector2=!0;let dt=Na;class Yi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){const v=Math.acos(p),E=Math.sin(v);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E,l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+x*a;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fa=class Fa{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(il.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zr.copy(this).projectOnVector(t),this.sub(zr)}reflect(t){return this.sub(zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fa.prototype.isVector3=!0;let U=Fa;const zr=new U,il=new Yi,Ua=class Ua{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],p=i[3],g=i[6],v=i[1],E=i[4],M=i[7],w=i[2],T=i[5],_=i[8];return r[0]=o*x+a*v+l*w,r[3]=o*p+a*E+l*T,r[6]=o*g+a*M+l*_,r[1]=c*x+h*v+d*w,r[4]=c*p+h*E+d*T,r[7]=c*g+h*M+d*_,r[2]=u*x+f*v+m*w,r[5]=u*p+f*E+m*T,r[8]=u*g+f*M+m*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gr.makeScale(t,e)),this}rotate(t){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gr.makeRotation(-t)),this}translate(t,e){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ua.prototype.isMatrix3=!0;let Yt=Ua;const Gr=new Yt,sl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){const s={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(i.r=Oi(i.r),i.g=Oi(i.g),i.b=Oi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xr]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),s}const ae=Rd();function zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Oi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let yi;class Cd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yi===void 0&&(yi=Mr("canvas")),yi.width=t.width,yi.height=t.height;const i=yi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pd=0;class Sa{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hr(i[o].image)):r.push(Hr(i[o]))}else r=Hr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Hr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Cd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}let Ld=0;const Vr=new U;class Ze extends xi{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=On,i=On,r=ye,o=ti,a=wn,l=an,c=Ze.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=vi(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vr).x}get height(){return this.source.getSize(Vr).y}get depth(){return this.source.getSize(Vr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Ec;Ze.DEFAULT_ANISOTROPY=1;const Oa=class Oa{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,M=(f+1)/2,w=(g+1)/2,T=(h+u)/4,_=(d+x)/4,b=(m+p)/4;return E>M&&E>w?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=T/n,r=_/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=b/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=_/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oa.prototype.isVector4=!0;let Ee=Oa;class Dd extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Sa(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends Dd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zc extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Id extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Er=class Er{constructor(t,e,n,i,r,o,a,l,c,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,u,f,m,x,p)}set(t,e,n,i,r,o,a,l,c,h,d,u,f,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Er().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/bi.setFromMatrixColumn(t,0).length(),r=1/bi.setFromMatrixColumn(t,1).length(),o=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){const u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Fd)}lookAt(t,e,n){const i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),$n.crossVectors(n,rn),$n.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),$n.crossVectors(n,rn)),$n.normalize(),Bs.crossVectors(rn,$n),i[0]=$n.x,i[4]=Bs.x,i[8]=rn.x,i[1]=$n.y,i[5]=Bs.y,i[9]=rn.y,i[2]=$n.z,i[6]=Bs.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],E=n[7],M=n[11],w=n[15],T=i[0],_=i[4],b=i[8],D=i[12],R=i[1],C=i[5],F=i[9],V=i[13],P=i[2],z=i[6],Y=i[10],H=i[14],nt=i[3],X=i[7],Q=i[11],et=i[15];return r[0]=o*T+a*R+l*P+c*nt,r[4]=o*_+a*C+l*z+c*X,r[8]=o*b+a*F+l*Y+c*Q,r[12]=o*D+a*V+l*H+c*et,r[1]=h*T+d*R+u*P+f*nt,r[5]=h*_+d*C+u*z+f*X,r[9]=h*b+d*F+u*Y+f*Q,r[13]=h*D+d*V+u*H+f*et,r[2]=m*T+x*R+p*P+g*nt,r[6]=m*_+x*C+p*z+g*X,r[10]=m*b+x*F+p*Y+g*Q,r[14]=m*D+x*V+p*H+g*et,r[3]=v*T+E*R+M*P+w*nt,r[7]=v*_+E*C+M*z+w*X,r[11]=v*b+E*F+M*Y+w*Q,r[15]=v*D+E*V+M*H+w*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],v=l*f-c*u,E=a*f-c*d,M=a*u-l*d,w=o*f-c*h,T=o*u-l*h,_=o*d-a*h;return e*(x*v-p*E+g*M)-n*(m*v-p*w+g*T)+i*(m*E-x*w+g*_)-r*(m*M-x*T+p*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],v=e*a-n*o,E=e*l-i*o,M=e*c-r*o,w=n*l-i*a,T=n*c-r*a,_=i*c-r*l,b=h*x-d*m,D=h*p-u*m,R=h*g-f*m,C=d*p-u*x,F=d*g-f*x,V=u*g-f*p,P=v*V-E*F+M*C+w*R-T*D+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/P;return t[0]=(a*V-l*F+c*C)*z,t[1]=(i*F-n*V-r*C)*z,t[2]=(x*_-p*T+g*w)*z,t[3]=(u*T-d*_-f*w)*z,t[4]=(l*R-o*V-c*D)*z,t[5]=(e*V-i*R+r*D)*z,t[6]=(p*M-m*_-g*E)*z,t[7]=(h*_-u*M+f*E)*z,t[8]=(o*F-a*R+c*b)*z,t[9]=(n*R-e*F-r*b)*z,t[10]=(m*T-x*M+g*v)*z,t[11]=(d*M-h*T-f*v)*z,t[12]=(a*D-o*C-l*b)*z,t[13]=(e*C-n*D+i*b)*z,t[14]=(x*E-m*w-p*v)*z,t[15]=(h*w-d*E+u*v)*z,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,p=o*d,g=a*d,v=l*c,E=l*h,M=l*d,w=n.x,T=n.y,_=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+M)*w,i[2]=(m-E)*w,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(u+g))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(m+E)*_,i[9]=(p-v)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=bi.set(i[0],i[1],i[2]).length();const a=bi.set(i[4],i[5],i[6]).length(),l=bi.set(i[8],i[9],i[10]).length();r<0&&(o=-o),fn.copy(this);const c=1/o,h=1/a,d=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,e.setFromRotationMatrix(fn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=_n,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===_n)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ss)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=_n,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===_n)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ss)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Er.prototype.isMatrix4=!0;let be=Er;const bi=new U,fn=new be,Nd=new U(0,0,0),Fd=new U(1,1,1),$n=new U,Bs=new U,rn=new U,ol=new be,al=new Yi;class si{constructor(t=0,e=0,n=0,i=si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ol,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return al.setFromEuler(this),this.setFromQuaternion(al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class ya{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ud=0;const ll=new U,wi=new Yi,Pn=new be,ks=new U,Ji=new U,Od=new U,Bd=new Yi,cl=new U(1,0,0),hl=new U(0,1,0),dl=new U(0,0,1),ul={type:"added"},kd={type:"removed"},Ei={type:"childadded",child:null},Wr={type:"childremoved",child:null};class He extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new U,e=new si,n=new Yi,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new Yt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(cl,t)}rotateY(t){return this.rotateOnAxis(hl,t)}rotateZ(t){return this.rotateOnAxis(dl,t)}translateOnAxis(t,e){return ll.copy(t).applyQuaternion(this.quaternion),this.position.add(ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cl,t)}translateY(t){return this.translateOnAxis(hl,t)}translateZ(t){return this.translateOnAxis(dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ks.copy(t):ks.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Ji,ks,this.up):Pn.lookAt(ks,Ji,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(Pn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ul),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kd),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ul),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,Bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}He.DEFAULT_UP=new U(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ct extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zd={type:"move"};class Xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Yr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=xa(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yr(o,r,t+1/3),this.g=Yr(o,r,t),this.b=Yr(o,r,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Gc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ae.workingToColorSpace(qe.copy(this),t),Math.round(ee(qe.r*255,0,255))*65536+Math.round(ee(qe.g*255,0,255))*256+Math.round(ee(qe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(qe.copy(this),e);const n=qe.r,i=qe.g,r=qe.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=ze){ae.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,i=qe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(zs);const n=hs(Kn.h,zs.h,e),i=hs(Kn.s,zs.s,e),r=hs(Kn.l,zs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Xt;Xt.NAMES=Gc;class ba{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new ba(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dn extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const pn=new U,Ln=new U,qr=new U,Dn=new U,Ti=new U,Ai=new U,fl=new U,$r=new U,Kr=new U,Zr=new U,Jr=new Ee,Qr=new Ee,jr=new Ee;class gn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){pn.subVectors(i,e),Ln.subVectors(n,e),qr.subVectors(t,e);const o=pn.dot(pn),a=pn.dot(Ln),l=pn.dot(qr),c=Ln.dot(Ln),h=Ln.dot(qr),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(a,Dn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Jr.setScalar(0),Qr.setScalar(0),jr.setScalar(0),Jr.fromBufferAttribute(t,e),Qr.fromBufferAttribute(t,n),jr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Jr,r.x),o.addScaledVector(Qr,r.y),o.addScaledVector(jr,r.z),o}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),Ln.subVectors(t,e),pn.cross(Ln).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),pn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ti.subVectors(i,n),Ai.subVectors(r,n),$r.subVectors(t,n);const l=Ti.dot($r),c=Ai.dot($r);if(l<=0&&c<=0)return e.copy(n);Kr.subVectors(t,i);const h=Ti.dot(Kr),d=Ai.dot(Kr);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ti,o);Zr.subVectors(t,r);const f=Ti.dot(Zr),m=Ai.dot(Zr);if(m>=0&&f<=m)return e.copy(r);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ai,a);const p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return fl.subVectors(r,i),a=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(fl,a);const g=1/(p+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Ti,o).addScaledVector(Ai,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ps{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Hs.subVectors(this.max,Qi),Ri.subVectors(t.a,Qi),Ci.subVectors(t.b,Qi),Pi.subVectors(t.c,Qi),Zn.subVectors(Ci,Ri),Jn.subVectors(Pi,Ci),hi.subVectors(Ri,Pi);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-hi.z,hi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,hi.z,0,-hi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-hi.y,hi.x,0];return!to(e,Ri,Ci,Pi,Hs)||(e=[1,0,0,0,1,0,0,0,1],!to(e,Ri,Ci,Pi,Hs))?!1:(Vs.crossVectors(Zn,Jn),e=[Vs.x,Vs.y,Vs.z],to(e,Ri,Ci,Pi,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const In=[new U,new U,new U,new U,new U,new U,new U,new U],mn=new U,Gs=new Ps,Ri=new U,Ci=new U,Pi=new U,Zn=new U,Jn=new U,hi=new U,Qi=new U,Hs=new U,Vs=new U,di=new U;function to(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){di.fromArray(s,r);const a=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const De=new U,Ws=new dt;let Gd=0;class pi extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ld,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?va(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ws.fromBufferAttribute(this,e),Ws.applyMatrix3(t),this.setXY(e,Ws.x,Ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):kc(t,this.array)}}class Hc extends pi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vc extends pi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends pi{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Hd=new Ps,ji=new U,eo=new U;class wa{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);const e=ji.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ji,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(eo)),this.expandByPoint(ji.copy(t.center).sub(eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Vd=0;const ln=new be,no=new He,Li=new U,on=new Ps,ts=new Ps,Be=new U;class sn extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?Vc:Hc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(on.min,ts.min),on.expandByPoint(Be),Be.addVectors(on.max,ts.max),on.expandByPoint(Be)):(on.expandByPoint(ts.min),on.expandByPoint(ts.max))}on.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(Li.fromBufferAttribute(t,c),Be.add(Li)),i=Math.max(i,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new U,l[D]=new U;const h=new U,d=new U,u=new U,f=new dt,m=new dt,x=new dt,p=new U,g=new U;function v(D,R,C){c[D]=c[R]=c[C]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),d.sub(h),u.sub(h),m.sub(f),x.sub(f);const F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(F),a[D].add(p),a[R].add(p),a[C].add(p),l[D].add(g),l[R].add(g),l[C].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,R=E.length;D<R;++D){const C=E[D],F=C.start,V=C.count;for(let P=F,z=F+V;P<z;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new U,w=new U,T=new U,_=new U;function b(D){T.fromBufferAttribute(i,D),_.copy(T);const R=a[D];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(_,R);const F=w.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,R=n.count;D<R;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new pi(u,h,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new sn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const io=new U,Wd=new U,Xd=new Yt;class Sn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=io.subVectors(n,e).cross(Wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(io),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xd.getNormalMatrix(t),i=this.coplanarPoint(io).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Yd=0;class Ls extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=ls,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=_c,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Nn=new U,so=new U,Xs=new U,Ys=new U;class Wc{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){so.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),Ys.copy(this.origin).sub(so);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Xs),a=Ys.dot(this.direction),l=-Ys.dot(Xs),c=Ys.lengthSq(),h=Math.abs(1-o*o);let d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(so).addScaledVector(Xs,u),f}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,v=n.y-o.y,E=n.z-o.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h);let _,b,D,R,C,F,V,P,z,Y,H,nt;if(M>=w&&M>=T?(D=l,F=d,z=m,nt=g,l>=0?(_=c,b=h,R=u,C=f,V=x,P=p,Y=v,H=E):(_=h,b=c,R=f,C=u,V=p,P=x,Y=E,H=v)):w>=T?(D=c,F=u,z=x,nt=v,c>=0?(_=h,b=l,R=f,C=d,V=p,P=m,Y=E,H=g):(_=l,b=h,R=d,C=f,V=m,P=p,Y=g,H=E)):(D=h,F=f,z=p,nt=E,h>=0?(_=l,b=c,R=d,C=u,V=m,P=x,Y=g,H=v):(_=c,b=l,R=u,C=d,V=x,P=m,Y=v,H=g)),D===0)return null;const X=_/D,Q=b/D,et=1/D,At=R-X*F,Bt=C-Q*F,$=V-X*z,it=P-Q*z,ht=Y-X*nt,Pt=H-Q*nt,at=ht*it-Pt*$,Lt=At*Pt-Bt*ht,me=$*Bt-it*At;if(i){if(at<0||Lt<0||me<0)return null}else if((at<0||Lt<0||me<0)&&(at>0||Lt>0||me>0))return null;const Ht=at+Lt+me;if(Ht===0)return null;const Qt=et*(at*F+Lt*z+me*nt);return(Ht>0?Qt<0:Qt>0)?null:this.at(Qt/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pl=new be,ui=new Wc,qs=new wa,ml=new U,$s=new U,Ks=new U,Zs=new U,ro=new U,Js=new U,gl=new U,Qs=new U;class O extends He{constructor(t=new sn,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(ro.fromBufferAttribute(d,t),o?Js.addScaledVector(ro,h):Js.addScaledVector(ro.sub(e),h))}e.add(Js)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(qs.containsPoint(ui.origin)===!1&&(ui.intersectSphere(qs,ml)===null||ui.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(pl.copy(r).invert(),ui.copy(t.ray).applyMatrix4(pl),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const p=u[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,w=E;M<w;M+=3){const T=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);i=js(this,g,t,n,c,h,d,T,_,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const v=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);i=js(this,o,t,n,c,h,d,v,E,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const p=u[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,w=E;M<w;M+=3){const T=M,_=M+1,b=M+2;i=js(this,g,t,n,c,h,d,T,_,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const v=p,E=p+1,M=p+2;i=js(this,o,t,n,c,h,d,v,E,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function qd(s,t,e,n,i,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ni,a),l===null)return null;Qs.copy(a),Qs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Qs);return c<e.near||c>e.far?null:{distance:c,point:Qs.clone(),object:s}}function js(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,$s),s.getVertexPosition(l,Ks),s.getVertexPosition(c,Zs);const h=qd(s,t,e,n,$s,Ks,Zs,gl);if(h){const d=new U;gn.getBarycoord(gl,$s,Ks,Zs,d),i&&(h.uv=gn.getInterpolatedAttribute(i,a,l,c,d,new dt)),r&&(h.uv1=gn.getInterpolatedAttribute(r,a,l,c,d,new dt)),o&&(h.normal=gn.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new U,materialIndex:0};gn.getNormal($s,Ks,Zs,u.normal),h.face=u,h.barycoord=d}return h}class $d extends Ze{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ge,h=Ge,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fi=new wa,Kd=new dt(.5,.5),tr=new U;class bs{constructor(t=new Sn,e=new Sn,n=new Sn,i=new Sn,r=new Sn,o=new Sn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],E=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-o,f-h,g-m,w-v).normalize(),i[1].setComponents(c+o,f+h,g+m,w+v).normalize(),i[2].setComponents(c+a,f+d,g+x,w+E).normalize(),i[3].setComponents(c-a,f-d,g-x,w-E).normalize(),n)i[4].setComponents(l,u,p,M).normalize(),i[5].setComponents(c-l,f-u,g-p,w-M).normalize();else if(i[4].setComponents(c-l,f-u,g-p,w-M).normalize(),e===_n)i[5].setComponents(c+l,f+u,g+p,w+M).normalize();else if(e===Ss)i[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);const e=Kd.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(tr.x=i.normal.x>0?t.max.x:t.min.x,tr.y=i.normal.y>0?t.max.y:t.min.y,tr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(tr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const _l=new be;class Ea{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];_l.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new bs),n[i].setFromProjectionMatrix(_l,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new bs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Ea().copy(this)}}class Xc extends Ze{constructor(t=[],e=ki,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qi extends Ze{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gi extends Ze{constructor(t,e,n=Tn,i,r,o,a=Ge,l=Ge,c,h=ii,d=1){if(h!==ii&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Yc extends Gi{constructor(t,e=Tn,n=ki,i,r,o=Ge,a=Ge,l,c=ii){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class qc extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class xe extends sn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function m(x,p,g,v,E,M,w,T,_,b,D){const R=M/_,C=w/b,F=M/2,V=w/2,P=T/2,z=_+1,Y=b+1;let H=0,nt=0;const X=new U;for(let Q=0;Q<Y;Q++){const et=Q*C-V;for(let At=0;At<z;At++){const Bt=At*R-F;X[x]=Bt*v,X[p]=et*E,X[g]=P,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(At/_),d.push(1-Q/b),H+=1}}for(let Q=0;Q<b;Q++)for(let et=0;et<_;et++){const At=u+et+z*Q,Bt=u+et+z*(Q+1),$=u+(et+1)+z*(Q+1),it=u+(et+1)+z*Q;l.push(At,Bt,it),l.push(Bt,$,it),nt+=6}a.addGroup(f,nt,D),f+=nt,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ta extends sn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jt extends sn{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const x=[],p=n/2;let g=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function v(){const M=new U,w=new U;let T=0;const _=(e-t)/n;for(let b=0;b<=r;b++){const D=[],R=b/r,C=R*(e-t)+t;for(let F=0;F<=i;F++){const V=F/i,P=V*l+a,z=Math.sin(P),Y=Math.cos(P);w.x=C*z,w.y=-R*n+p,w.z=C*Y,d.push(w.x,w.y,w.z),M.set(z,_,Y).normalize(),u.push(M.x,M.y,M.z),f.push(V,1-R),D.push(m++)}x.push(D)}for(let b=0;b<i;b++)for(let D=0;D<r;D++){const R=x[D][b],C=x[D+1][b],F=x[D+1][b+1],V=x[D][b+1];(t>0||D!==0)&&(h.push(R,C,V),T+=3),(e>0||D!==r-1)&&(h.push(C,F,V),T+=3)}c.addGroup(g,T,0),g+=T}function E(M){const w=m,T=new dt,_=new U;let b=0;const D=M===!0?t:e,R=M===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),m++;const C=m;for(let F=0;F<=i;F++){const P=F/i*l+a,z=Math.cos(P),Y=Math.sin(P);_.x=D*Y,_.y=p*R,_.z=D*z,d.push(_.x,_.y,_.z),u.push(0,R,0),T.x=z*.5+.5,T.y=Y*.5*R+.5,f.push(T.x,T.y),m++}for(let F=0;F<i;F++){const V=w+F,P=C+F;M===!0?h.push(P,P+1,V):h.push(P+1,P,V),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ds extends jt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ds(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new dt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,i=[],r=[],o=[],a=new U,l=new be;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ee(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Aa extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zd extends Aa{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ra(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const xl=new U,vl=new U,oo=new Ra,ao=new Ra,lo=new Ra;class Jd extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(vl.subVectors(i[0],i[1]).add(i[0]),c=vl);const d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(xl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=xl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),oo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,p),ao.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,p),lo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(oo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ao.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),lo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(oo.calc(l),ao.calc(l),lo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ml(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Qd(s,t){const e=1-s;return e*e*t}function jd(s,t){return 2*(1-s)*s*t}function tu(s,t){return s*s*t}function ds(s,t,e,n){return Qd(s,t)+jd(s,e)+tu(s,n)}function eu(s,t){const e=1-s;return e*e*e*t}function nu(s,t){const e=1-s;return 3*e*e*s*t}function iu(s,t){return 3*(1-s)*s*s*t}function su(s,t){return s*s*s*t}function us(s,t,e,n,i){return eu(s,t)+nu(s,e)+iu(s,n)+su(s,i)}class $c extends Rn{constructor(t=new dt,e=new dt,n=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new dt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(us(t,i.x,r.x,o.x,a.x),us(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ru extends Rn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(us(t,i.x,r.x,o.x,a.x),us(t,i.y,r.y,o.y,a.y),us(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kc extends Rn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ou extends Rn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zc extends Rn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ds(t,i.x,r.x,o.x),ds(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends Rn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ds(t,i.x,r.x,o.x),ds(t,i.y,r.y,o.y),ds(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jc extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Ml(a,l.x,c.x,h.x,d.x),Ml(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new dt().fromArray(i))}return this}}var na=Object.freeze({__proto__:null,ArcCurve:Zd,CatmullRomCurve3:Jd,CubicBezierCurve:$c,CubicBezierCurve3:ru,EllipseCurve:Aa,LineCurve:Kc,LineCurve3:ou,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:au,SplineCurve:Jc});class lu extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new na[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new na[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Sl extends lu{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Kc(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Zc(this.currentPoint.clone(),new dt(t,e),new dt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new $c(this.currentPoint.clone(),new dt(t,e),new dt(n,i),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Jc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Aa(t,e,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Is extends Sl{constructor(t){super(t),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Sl().fromJSON(i))}return this}}function cu(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Qc(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=pu(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,d=l;for(let u=e;u<i;u+=e){const f=s[u],m=s[u+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ws(r,o,e,a,l,c,0),o}function Qc(s,t,e,n,i){let r;if(i===Eu(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=yl(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=yl(o/n|0,s[o],s[o+1],r);return r&&Hi(r,r.next)&&(Ts(r),r=r.next),r}function gi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Hi(e,e.next)||Te(e.prev,e,e.next)===0)){if(Ts(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ws(s,t,e,n,i,r,o){if(!s)return;!o&&r&&vu(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?du(s,n,i,r):hu(s)){t.push(l.i,s.i,c.i),Ts(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=uu(gi(s),t),ws(s,t,e,n,i,r,2)):o===2&&fu(s,t,e,n,i,r):ws(gi(s),t,e,n,i,r,1);break}}}function hu(s){const t=s.prev,e=s,n=s.next;if(Te(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),u=Math.max(i,r,o),f=Math.max(a,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&os(i,a,r,l,o,c,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function du(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Te(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,u=o.y,f=Math.min(a,l,c),m=Math.min(h,d,u),x=Math.max(a,l,c),p=Math.max(h,d,u),g=ia(f,m,t,e,n),v=ia(x,p,t,e,n);let E=s.prevZ,M=s.nextZ;for(;E&&E.z>=g&&M&&M.z<=v;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==i&&E!==o&&os(a,h,l,d,c,u,E.x,E.y)&&Te(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==i&&M!==o&&os(a,h,l,d,c,u,M.x,M.y)&&Te(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==i&&E!==o&&os(a,h,l,d,c,u,E.x,E.y)&&Te(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==i&&M!==o&&os(a,h,l,d,c,u,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function uu(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Hi(n,i)&&th(n,e,e.next,i)&&Es(n,i)&&Es(i,n)&&(t.push(n.i,e.i,i.i),Ts(e),Ts(e.next),e=s=i),e=e.next}while(e!==s);return gi(e)}function fu(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yu(o,a)){let l=eh(o,a);o=gi(o,o.next),l=gi(l,l.next),ws(o,t,e,n,i,r,0),ws(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function pu(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Qc(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Su(c))}i.sort(mu);for(let r=0;r<i.length;r++)e=gu(i[r],e);return e}function mu(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function gu(s,t){const e=_u(s,t);if(!e)return t;const n=eh(e,s);return gi(n,n.next),gi(e,e.next)}function _u(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Hi(s,e))return e;do{if(Hi(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jc(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);Es(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&xu(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function xu(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function vu(s,t,e,n){let i=s;do i.z===0&&(i.z=ia(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Mu(i)}function Mu(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ia(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Su(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function jc(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function os(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&jc(s,t,e,n,i,r,o,a)}function yu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!bu(s,t)&&(Es(s,t)&&Es(t,s)&&wu(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||Hi(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Hi(s,t){return s.x===t.x&&s.y===t.y}function th(s,t,e,n){const i=nr(Te(s,t,e)),r=nr(Te(s,t,n)),o=nr(Te(e,n,s)),a=nr(Te(e,n,t));return!!(i!==r&&o!==a||i===0&&er(s,e,t)||r===0&&er(s,n,t)||o===0&&er(e,s,n)||a===0&&er(e,t,n))}function er(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function nr(s){return s>0?1:s<0?-1:0}function bu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&th(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Es(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function wu(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function eh(s,t){const e=sa(s.i,s.x,s.y),n=sa(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yl(s,t,e,n){const i=sa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ts(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sa(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eu(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Tu{static triangulate(t,e,n=2){return cu(t,e,n)}}class Bn{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Bn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];bl(t),wl(n,t);let o=t.length;e.forEach(bl);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,wl(n,e[l]);const a=Tu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function bl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function wl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class _i extends sn{constructor(t=new Is([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new pe(i,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Au;let E,M=!1,w,T,_,b;if(g){E=g.getSpacedPoints(h),M=!0,u=!1;const tt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,tt),T=new U,_=new U,b=new U}u||(p=0,f=0,m=0,x=0);const D=a.extractPoints(c);let R=D.shape;const C=D.holes;if(!Bn.isClockWise(R)){R=R.reverse();for(let tt=0,mt=C.length;tt<mt;tt++){const ut=C[tt];Bn.isClockWise(ut)&&(C[tt]=ut.reverse())}}function V(tt){const ut=10000000000000001e-36;let Rt=tt[0];for(let yt=1;yt<=tt.length;yt++){const $t=yt%tt.length,Ut=tt[$t],ie=Ut.x-Rt.x,se=Ut.y-Rt.y,he=ie*ie+se*se,N=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Rt.x),Math.abs(Rt.y)),Pe=ut*N*N;if(he<=Pe){tt.splice($t,1),yt--;continue}Rt=Ut}}V(R),C.forEach(V);const P=C.length,z=R;for(let tt=0;tt<P;tt++){const mt=C[tt];R=R.concat(mt)}function Y(tt,mt,ut){return mt||ce("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(mt,ut)}const H=R.length;function nt(tt,mt,ut){let Rt,yt,$t;const Ut=tt.x-mt.x,ie=tt.y-mt.y,se=ut.x-tt.x,he=ut.y-tt.y,N=Ut*Ut+ie*ie,Pe=Ut*he-ie*se;if(Math.abs(Pe)>Number.EPSILON){const te=Math.sqrt(N),ge=Math.sqrt(se*se+he*he),vt=mt.x-ie/te,Re=mt.y+Ut/te,Gt=ut.x-he/ge,Wt=ut.y+se/ge,A=((Gt-vt)*he-(Wt-Re)*se)/(Ut*he-ie*se);Rt=vt+Ut*A-tt.x,yt=Re+ie*A-tt.y;const S=Rt*Rt+yt*yt;if(S<=2)return new dt(Rt,yt);$t=Math.sqrt(S/2)}else{let te=!1;Ut>Number.EPSILON?se>Number.EPSILON&&(te=!0):Ut<-Number.EPSILON?se<-Number.EPSILON&&(te=!0):Math.sign(ie)===Math.sign(he)&&(te=!0),te?(Rt=-ie,yt=Ut,$t=Math.sqrt(N)):(Rt=Ut,yt=ie,$t=Math.sqrt(N/2))}return new dt(Rt/$t,yt/$t)}const X=[];for(let tt=0,mt=z.length,ut=mt-1,Rt=tt+1;tt<mt;tt++,ut++,Rt++)ut===mt&&(ut=0),Rt===mt&&(Rt=0),X[tt]=nt(z[tt],z[ut],z[Rt]);const Q=[];let et,At=X.concat();for(let tt=0,mt=P;tt<mt;tt++){const ut=C[tt];et=[];for(let Rt=0,yt=ut.length,$t=yt-1,Ut=Rt+1;Rt<yt;Rt++,$t++,Ut++)$t===yt&&($t=0),Ut===yt&&(Ut=0),et[Rt]=nt(ut[Rt],ut[$t],ut[Ut]);Q.push(et),At=At.concat(et)}let Bt;if(p===0)Bt=Bn.triangulateShape(z,C);else{const tt=[],mt=[];for(let ut=0;ut<p;ut++){const Rt=ut/p,yt=f*Math.cos(Rt*Math.PI/2),$t=m*Math.sin(Rt*Math.PI/2)+x;for(let Ut=0,ie=z.length;Ut<ie;Ut++){const se=Y(z[Ut],X[Ut],$t);Lt(se.x,se.y,-yt),Rt===0&&tt.push(se)}for(let Ut=0,ie=P;Ut<ie;Ut++){const se=C[Ut];et=Q[Ut];const he=[];for(let N=0,Pe=se.length;N<Pe;N++){const te=Y(se[N],et[N],$t);Lt(te.x,te.y,-yt),Rt===0&&he.push(te)}Rt===0&&mt.push(he)}}Bt=Bn.triangulateShape(tt,mt)}const $=Bt.length,it=m+x;for(let tt=0;tt<H;tt++){const mt=u?Y(R[tt],At[tt],it):R[tt];M?(_.copy(w.normals[0]).multiplyScalar(mt.x),T.copy(w.binormals[0]).multiplyScalar(mt.y),b.copy(E[0]).add(_).add(T),Lt(b.x,b.y,b.z)):Lt(mt.x,mt.y,0)}for(let tt=1;tt<=h;tt++)for(let mt=0;mt<H;mt++){const ut=u?Y(R[mt],At[mt],it):R[mt];M?(_.copy(w.normals[tt]).multiplyScalar(ut.x),T.copy(w.binormals[tt]).multiplyScalar(ut.y),b.copy(E[tt]).add(_).add(T),Lt(b.x,b.y,b.z)):Lt(ut.x,ut.y,d/h*tt)}for(let tt=p-1;tt>=0;tt--){const mt=tt/p,ut=f*Math.cos(mt*Math.PI/2),Rt=m*Math.sin(mt*Math.PI/2)+x;for(let yt=0,$t=z.length;yt<$t;yt++){const Ut=Y(z[yt],X[yt],Rt);Lt(Ut.x,Ut.y,d+ut)}for(let yt=0,$t=C.length;yt<$t;yt++){const Ut=C[yt];et=Q[yt];for(let ie=0,se=Ut.length;ie<se;ie++){const he=Y(Ut[ie],et[ie],Rt);M?Lt(he.x,he.y+E[h-1].y,E[h-1].x+ut):Lt(he.x,he.y,d+ut)}}}ht(),Pt();function ht(){const tt=i.length/3;if(u){let mt=0,ut=H*mt;for(let Rt=0;Rt<$;Rt++){const yt=Bt[Rt];me(yt[2]+ut,yt[1]+ut,yt[0]+ut)}mt=h+p*2,ut=H*mt;for(let Rt=0;Rt<$;Rt++){const yt=Bt[Rt];me(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let mt=0;mt<$;mt++){const ut=Bt[mt];me(ut[2],ut[1],ut[0])}for(let mt=0;mt<$;mt++){const ut=Bt[mt];me(ut[0]+H*h,ut[1]+H*h,ut[2]+H*h)}}n.addGroup(tt,i.length/3-tt,0)}function Pt(){const tt=i.length/3;let mt=0;at(z,mt),mt+=z.length;for(let ut=0,Rt=C.length;ut<Rt;ut++){const yt=C[ut];at(yt,mt),mt+=yt.length}n.addGroup(tt,i.length/3-tt,1)}function at(tt,mt){let ut=tt.length;for(;--ut>=0;){const Rt=ut;let yt=ut-1;yt<0&&(yt=tt.length-1);for(let $t=0,Ut=h+p*2;$t<Ut;$t++){const ie=H*$t,se=H*($t+1),he=mt+Rt+ie,N=mt+yt+ie,Pe=mt+yt+se,te=mt+Rt+se;Ht(he,N,Pe,te)}}}function Lt(tt,mt,ut){l.push(tt),l.push(mt),l.push(ut)}function me(tt,mt,ut){Qt(tt),Qt(mt),Qt(ut);const Rt=i.length/3,yt=v.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);ne(yt[0]),ne(yt[1]),ne(yt[2])}function Ht(tt,mt,ut,Rt){Qt(tt),Qt(mt),Qt(Rt),Qt(mt),Qt(ut),Qt(Rt);const yt=i.length/3,$t=v.generateSideWallUV(n,i,yt-6,yt-3,yt-2,yt-1);ne($t[0]),ne($t[1]),ne($t[3]),ne($t[1]),ne($t[2]),ne($t[3])}function Qt(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function ne(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ru(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new na[i.type]().fromJSON(i)),new _i(n,t.options)}}const Au={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],m=t[i*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-d),new dt(u,1-m),new dt(x,1-g)]:[new dt(a,1-l),new dt(h,1-d),new dt(f,1-m),new dt(p,1-g)]}};function Ru(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ce extends sn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const v=g*u-o;for(let E=0;E<c;E++){const M=E*d-r;m.push(M,-v,0),x.push(0,0,1),p.push(E/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const E=v+c*g,M=v+c*(g+1),w=v+1+c*(g+1),T=v+1+c*g;f.push(E,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.width,t.height,t.widthSegments,t.heightSegments)}}class hn extends sn{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new U,m=new dt;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const g=r+p/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<i;x++){const p=x*(n+1);for(let g=0;g<n;g++){const v=g+p,E=v,M=v+n+1,w=v+n+2,T=v+1;a.push(E,M,T),a.push(M,w,T)}}this.setIndex(a),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ca extends sn{constructor(t=new Is([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new pe(i,3)),this.setAttribute("normal",new pe(r,3)),this.setAttribute("uv",new pe(o,2));function c(h){const d=i.length/3,u=h.extractPoints(e);let f=u.shape;const m=u.holes;Bn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){const v=m[p];Bn.isClockWise(v)===!0&&(m[p]=v.reverse())}const x=Bn.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){const v=m[p];f=f.concat(v)}for(let p=0,g=f.length;p<g;p++){const v=f[p];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,g=x.length;p<g;p++){const v=x[p],E=v[0]+d,M=v[1]+d,w=v[2]+d;n.push(E,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Cu(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Ca(n,t.curveSegments)}}function Cu(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class ve extends sn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new U,u=new U,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const v=[],E=g/n,M=o+E*a,w=t*Math.cos(M),T=Math.sqrt(t*t-w*w);let _=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const D=b/e,R=i+D*r;d.x=-T*Math.cos(R),d.y=w,d.z=T*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(D+_,1-E),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const E=h[g][v+1],M=h[g][v],w=h[g+1][v],T=h[g+1][v+1];(g!==0||o>0)&&f.push(E,M,T),(g!==n-1||l<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ri extends sn{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],u=new U,f=new U,m=new U;for(let x=0;x<=n;x++){const p=o+x/n*a;for(let g=0;g<=i;g++){const v=g/i*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=i;p++){const g=(i+1)*x+p-1,v=(i+1)*(x-1)+p-1,E=(i+1)*(x-1)+p,M=(i+1)*x+p;l.push(g,v,M),l.push(v,E,M)}this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Vi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(El(i))i.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(El(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const n=Vi(s[e]);for(const i in n)t[i]=n[i]}return t}function El(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Pu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const ih={clone:Vi,merge:je};var Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=Pu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Iu extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Nu extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fu extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Uu extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sh extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class rh extends sh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const co=new be,Tl=new U,Al=new U;class Ou{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Tl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tl),Al.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Al),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(co,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ir=new U,sr=new Yi,vn=new U;class oh extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ir,sr,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ir,sr,vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ir,sr,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ir,sr,vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new U,Rl=new dt,Cl=new dt;class en extends oh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Rl,Cl),e.subVectors(Cl,Rl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ah extends oh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bu extends Ou{constructor(){super(new ah(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sr extends sh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Bu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Di=-90,Ii=1;class ra extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new en(Di,Ii,t,e);i.layers=this.layers,this.add(i);const r=new en(Di,Ii,t,e);r.layers=this.layers,this.add(r);const o=new en(Di,Ii,t,e);o.layers=this.layers,this.add(o);const a=new en(Di,Ii,t,e);a.layers=this.layers,this.add(a);const l=new en(Di,Ii,t,e);l.layers=this.layers,this.add(l);const c=new en(Di,Ii,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ku extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Pl=new be;class Tr{constructor(t,e,n=0,i=1/0){this.ray=new Wc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pl),this}intersectObject(t,e=!0,n=[]){return oa(t,this,n,e),n.sort(Ll),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)oa(t[i],this,n,e);return n.sort(Ll),n}}function Ll(s,t){return s.distance-t.distance}function oa(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)oa(r[o],t,e,!0)}}function Dl(s,t,e,n){const i=zu(n);switch(e){case Pc:return s*t;case Dc:return s*t/i.components*i.byteLength;case ma:return s*t/i.components*i.byteLength;case mi:return s*t*2/i.components*i.byteLength;case ga:return s*t*2/i.components*i.byteLength;case Lc:return s*t*3/i.components*i.byteLength;case wn:return s*t*4/i.components*i.byteLength;case _a:return s*t*4/i.components*i.byteLength;case hr:case dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ur:case fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case To:case Ro:return Math.max(s,16)*Math.max(t,8)/4;case Eo:case Ao:return Math.max(s,8)*Math.max(t,8)/2;case Co:case Po:case Do:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Lo:case gr:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case qo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ko:case Zo:case Jo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Qo:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case _r:case ta:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zu(s){switch(s){case an:case Tc:return{byteLength:1,components:1};case Ms:case Ac:case An:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case Tn:case ua:case bn:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ha}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ha);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lh(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Gu(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vu=`#ifdef USE_ALPHAHASH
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
#endif`,Wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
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
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zu=`#ifdef USE_BATCHING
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
#endif`,Ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,nf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,ff=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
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
}`,Pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kf=`PhysicalMaterial material;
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
#endif`,zf=`uniform sampler2D dfgLUT;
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
}`,Gf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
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
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ap=`float getShadowMask() {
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
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform float backgroundBlurriness;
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,om=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,cm=`#define NORMAL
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
}`,hm=`#define PHONG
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
}`,dm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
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
}`,gm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,Mm=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Hu,alphahash_pars_fragment:Vu,alphamap_fragment:Wu,alphamap_pars_fragment:Xu,alphatest_fragment:Yu,alphatest_pars_fragment:qu,aomap_fragment:$u,aomap_pars_fragment:Ku,batching_pars_vertex:Zu,batching_vertex:Ju,begin_vertex:Qu,beginnormal_vertex:ju,bsdfs:tf,iridescence_fragment:ef,bumpmap_pars_fragment:nf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:of,clipping_planes_vertex:af,color_fragment:lf,color_pars_fragment:cf,color_pars_vertex:hf,color_vertex:df,common:uf,defaultnormal_vertex:ff,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:_f,colorspace_fragment:xf,colorspace_pars_fragment:vf,envmap_fragment:Mf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:yf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Nf,envmap_vertex:wf,fog_vertex:Ef,fog_pars_vertex:Tf,fog_fragment:Af,fog_pars_fragment:Rf,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Pf,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:Df,lights_pars_begin:If,lights_toon_fragment:Ff,lights_toon_pars_fragment:Uf,lights_phong_fragment:Of,lights_phong_pars_fragment:Bf,lights_physical_fragment:kf,lights_physical_pars_fragment:zf,lights_fragment_begin:Gf,lights_fragment_maps:Hf,lights_fragment_end:Vf,lightprobes_pars_fragment:Wf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:$f,map_fragment:Kf,map_pars_fragment:Zf,map_particle_fragment:Jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:tp,morphinstance_vertex:ep,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:rp,normal_fragment_begin:op,normal_fragment_maps:ap,normal_pars_fragment:lp,normal_pars_vertex:cp,normal_vertex:hp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:_p,premultiplied_alpha_fragment:xp,project_vertex:vp,dithering_fragment:Mp,dithering_pars_fragment:Sp,roughnessmap_fragment:yp,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Tp,shadowmask_pars_fragment:Ap,skinbase_vertex:Rp,skinning_pars_vertex:Cp,skinning_vertex:Pp,skinnormal_vertex:Lp,specularmap_fragment:Dp,specularmap_pars_fragment:Ip,tonemapping_fragment:Np,tonemapping_pars_fragment:Fp,transmission_fragment:Up,transmission_pars_fragment:Op,uv_pars_fragment:Bp,uv_pars_vertex:kp,uv_vertex:zp,worldpos_vertex:Gp,background_vert:Hp,background_frag:Vp,backgroundCube_vert:Wp,backgroundCube_frag:Xp,cube_vert:Yp,cube_frag:qp,depth_vert:$p,depth_frag:Kp,distance_vert:Zp,distance_frag:Jp,equirect_vert:Qp,equirect_frag:jp,linedashed_vert:tm,linedashed_frag:em,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:om,meshmatcap_frag:am,meshnormal_vert:lm,meshnormal_frag:cm,meshphong_vert:hm,meshphong_frag:dm,meshphysical_vert:um,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:_m,shadow_vert:xm,shadow_frag:vm,sprite_vert:Mm,sprite_frag:Sm},wt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},yn={basic:{uniforms:je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:je([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:je([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:je([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:je([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:je([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:je([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:je([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:je([wt.lights,wt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};yn.physical={uniforms:je([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const rr={r:0,b:0,g:0},ym=new be,ch=new Yt;ch.set(-1,0,0,0,1,0,0,0,1);function bm(s,t,e,n,i,r){const o=new Xt(0);let a=i===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){const M=v.backgroundBlurriness>0;E=t.get(E,M)}return E}function m(v){let E=!1;const M=f(v);M===null?p(o,a):M&&M.isColor&&(p(M,1),E=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,E){const M=f(E);M&&M.isCubeTexture?(c===void 0&&(c=new O(new xe(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Vi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ch),c.material.toneMapped=ae.getTransfer(M.colorSpace)!==fe,(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new O(new Ce(2,2),new oi({name:"BackgroundMaterial",uniforms:Vi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ae.getTransfer(M.colorSpace)!==fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,E){v.getRGB(rr,nh(s)),e.buffers.color.setClear(rr.r,rr.g,rr.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,E=1){o.set(v),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:m,addToRenderList:x,dispose:g}}function wm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(C,F,V,P,z){let Y=!1;const H=d(C,P,V,F);r!==H&&(r=H,c(r.object)),Y=f(C,P,V,z),Y&&m(C,P,V,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(C,F,V,P),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function d(C,F,V,P){const z=P.wireframe===!0;let Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);const H=C.isInstancedMesh===!0?C.id:0;let nt=Y[H];nt===void 0&&(nt={},Y[H]=nt);let X=nt[V.id];X===void 0&&(X={},nt[V.id]=X);let Q=X[z];return Q===void 0&&(Q=u(l()),X[z]=Q),Q}function u(C){const F=[],V=[],P=[];for(let z=0;z<e;z++)F[z]=0,V[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:P,object:C,attributes:{},index:null}}function f(C,F,V,P){const z=r.attributes,Y=F.attributes;let H=0;const nt=V.getAttributes();for(const X in nt)if(nt[X].location>=0){const et=z[X];let At=Y[X];if(At===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(At=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(At=C.instanceColor)),et===void 0||et.attribute!==At||At&&et.data!==At.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function m(C,F,V,P){const z={},Y=F.attributes;let H=0;const nt=V.getAttributes();for(const X in nt)if(nt[X].location>=0){let et=Y[X];et===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(et=C.instanceColor));const At={};At.attribute=et,et&&et.data&&(At.data=et.data),z[X]=At,H++}r.attributes=z,r.attributesNum=H,r.index=P}function x(){const C=r.newAttributes;for(let F=0,V=C.length;F<V;F++)C[F]=0}function p(C){g(C,0)}function g(C,F){const V=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;V[C]=1,P[C]===0&&(s.enableVertexAttribArray(C),P[C]=1),z[C]!==F&&(s.vertexAttribDivisor(C,F),z[C]=F)}function v(){const C=r.newAttributes,F=r.enabledAttributes;for(let V=0,P=F.length;V<P;V++)F[V]!==C[V]&&(s.disableVertexAttribArray(V),F[V]=0)}function E(C,F,V,P,z,Y,H){H===!0?s.vertexAttribIPointer(C,F,V,z,Y):s.vertexAttribPointer(C,F,V,P,z,Y)}function M(C,F,V,P){x();const z=P.attributes,Y=V.getAttributes(),H=F.defaultAttributeValues;for(const nt in Y){const X=Y[nt];if(X.location>=0){let Q=z[nt];if(Q===void 0&&(nt==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),nt==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){const et=Q.normalized,At=Q.itemSize,Bt=t.get(Q);if(Bt===void 0)continue;const $=Bt.buffer,it=Bt.type,ht=Bt.bytesPerElement,Pt=it===s.INT||it===s.UNSIGNED_INT||Q.gpuType===ua;if(Q.isInterleavedBufferAttribute){const at=Q.data,Lt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,me=Q.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Ht=0;Ht<X.locationSize;Ht++)g(X.location+Ht,at.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ht=0;Ht<X.locationSize;Ht++)p(X.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Ht=0;Ht<X.locationSize;Ht++)E(X.location+Ht,At/X.locationSize,it,et,Lt*ht,(me+At/X.locationSize*Ht)*ht,Pt)}else{if(Q.isInstancedBufferAttribute){for(let at=0;at<X.locationSize;at++)g(X.location+at,Q.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let at=0;at<X.locationSize;at++)p(X.location+at);s.bindBuffer(s.ARRAY_BUFFER,$);for(let at=0;at<X.locationSize;at++)E(X.location+at,At/X.locationSize,it,et,At*ht,At/X.locationSize*at*ht,Pt)}}else if(H!==void 0){const et=H[nt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(X.location,et);break;case 3:s.vertexAttrib3fv(X.location,et);break;case 4:s.vertexAttrib4fv(X.location,et);break;default:s.vertexAttrib1fv(X.location,et)}}}}v()}function w(){D();for(const C in n){const F=n[C];for(const V in F){const P=F[V];for(const z in P){const Y=P[z];for(const H in Y)h(Y[H].object),delete Y[H];delete P[z]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;const F=n[C.id];for(const V in F){const P=F[V];for(const z in P){const Y=P[z];for(const H in Y)h(Y[H].object),delete Y[H];delete P[z]}}delete n[C.id]}function _(C){for(const F in n){const V=n[F];for(const P in V){const z=V[P];if(z[C.id]===void 0)continue;const Y=z[C.id];for(const H in Y)h(Y[H].object),delete Y[H];delete z[C.id]}}}function b(C){for(const F in n){const V=n[F],P=C.isInstancedMesh===!0?C.id:0,z=V[P];if(z!==void 0){for(const Y in z){const H=z[Y];for(const nt in H)h(H[nt].object),delete H[nt];delete z[Y]}delete V[P],Object.keys(V).length===0&&delete n[F]}}}function D(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Em(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Tm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==wn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const b=_===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==an&&_!==bn&&!b&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:w,samples:T}}function Am(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Sn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{const v=r?0:n,E=v*4;let M=g.clippingState||null;l.value=M,M=h(m,u,E,f);for(let w=0;w!==E;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,M=f;E!==x;++E,M+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}class Pa extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Xc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xe(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ui});r.uniforms.tEquirect.value=e;const o=new O(i,r),a=e.minFilter;return e.minFilter===ti&&(e.minFilter=ye),new ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Il=256,Rm=3,Cm=20,hh=256,dh=16,Pm=3,Lm=new U,Dm=new Xt;class yr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ra(1,10,null),this._boxMesh=new O(new xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Lm}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Dm));const p=new ra(n,i,h);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Il,Oc(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===xs?this._setSize(t.image.length===0?Il:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Nl(t,!1,!1),n=Math.log2(t)-Rm;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ki||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ul()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fl()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Im(),this._integrationMaterial=Nm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dh);for(let o=0;o<=n;o++){const a=yr.lodToRoughness(o,n);if(o>n-Pm)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(hh*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fm());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function Nl(s,t,e){return new Pa(s,{minFilter:ti,generateMipmaps:t,type:An,colorSpace:xr,depthBuffer:e})}function Ns(s,t,e){return new oi({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:nn,blending:Ui,depthTest:!1,depthWrite:!1})}function Im(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hh}u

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
	`)}function Nm(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dh}},`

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
	`)}function Fm(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`)}function Fl(){return Ns("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ul(){return Ns("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Um(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ur||f===Or)if(t.has(u)){const m=t.get(u).texture;return a(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const x=new Pa(m.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,m=f===Ur||f===Or,x=f===ki||f===xs;if(m||x){let p=e.get(u);const g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new yr(s)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const v=u.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new yr(s)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Ur?u.mapping=ki:f===Or&&(u.mapping=xs),u}function l(u){let f=0;const m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){const f=u.target;f.removeEventListener("dispose",c);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Om(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&pr("WebGLRenderer: "+n+" extension not supported."),i}}}function Bm(s,t,e,n){const i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);const x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){const x=m.attributes;for(const p in x)t.update(x[p],s.ARRAY_BUFFER)}function d(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const v=x!==null?x.array.length:p.array.length/3-1,E=p.count>=65535?Vc:Hc,M=new E(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){const _=x.array;g=x.version;for(let b=0,D=0;b<v;b+=3){const R=_[b+0],C=_[b+1],F=_[b+2];w[D++]=R,w[D++]=C,w[D++]=C,w[D++]=F,w[D++]=F,w[D++]=R}}else{g=p.version;for(let _=0,b=0;_<v;_+=3){const D=_+0,R=_+1,C=_+2;w[b++]=D,w[b++]=R,w[b++]=R,w[b++]=C,w[b++]=C,w[b++]=D}}M.version=g;const T=r.get(m);T&&t.remove(T),r.set(m,M)}function u(m){const x=r.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(const m in i){const x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function km(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Gm(s,t,e){const n=new WeakMap,i=new Ee;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let M=a.attributes.position.count*E,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const T=new Float32Array(M*w*4*d),_=new zc(T,M,w,d);_.type=bn,_.needsUpdate=!0;const b=E*4;for(let R=0;R<d;R++){const C=p[R],F=g[R],V=v[R],P=M*w*4*R;for(let z=0;z<C.count;z++){const Y=z*b;f===!0&&(i.fromBufferAttribute(C,z),T[P+Y+0]=i.x,T[P+Y+1]=i.y,T[P+Y+2]=i.z,T[P+Y+3]=0),m===!0&&(i.fromBufferAttribute(F,z),T[P+Y+4]=i.x,T[P+Y+5]=i.y,T[P+Y+6]=i.z,T[P+Y+7]=0),x===!0&&(i.fromBufferAttribute(V,z),T[P+Y+8]=i.x,T[P+Y+9]=i.y,T[P+Y+10]=i.z,T[P+Y+11]=V.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new dt(M,w)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Hm(s,t,e,n,i){let r=new WeakMap;function o(c){const h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const Vm={[vc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function Wm(s,t,e,n,i,r){const o=new En(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new sn;h.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pe([0,2,0,0,2,0],2));const d=new Iu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new O(h,d),f=new ah(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,v=null,E=[],M=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let _=0;_<E.length;_++){const b=E[_];b.setSize&&b.setSize(w,T)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;const T=o.width,_=o.height;E.length>0&&a===null&&(a=new En(T,_,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new En(T,_,{type:An,depthBuffer:!1,stencilBuffer:!1}));const b=i===!0&&E.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Gi(T,_),r===!0&&(c.format=ei,c.type=zi)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<E.length;D++){const R=E[D];R.setSize&&R.setSize(T,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,T){if(p||w.toneMapping===kn&&E.length===0)return!1;if(v=T,T!==null){const _=T.width,b=T.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return M===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=kn,!0},this.hasRenderPass=function(){return M},this.end=function(w,T){w.toneMapping=g,p=!0;let _=o,b=a;for(let D=0;D<E.length;D++){const R=E[D];R.enabled!==!1&&(R.render(w,b,_,T),R.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,d.defines={},ae.getTransfer(m)===fe&&(d.defines.SRGB_TRANSFER="");const D=Vm[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(v),w.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const uh=new Ze,fh=new Gi(1,1),ph=new Yc(1),mh=new zc,gh=new Id,_h=new Xc,Ol=[],Bl=[],kl=new Float32Array(16),zl=new Float32Array(9),Gl=new Float32Array(4);function $i(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ol[i];if(r===void 0&&(r=new Float32Array(i),Ol[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ar(s,t){let e=Bl[t];e===void 0&&(e=new Int32Array(t),Bl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Xm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function $m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function Km(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Gl.set(n),s.uniformMatrix2fv(this.addr,!1,Gl),Fe(e,n)}}function Zm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;zl.set(n),s.uniformMatrix3fv(this.addr,!1,zl),Fe(e,n)}}function Jm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;kl.set(n),s.uniformMatrix4fv(this.addr,!1,kl),Fe(e,n)}}function Qm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function t0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function e0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function n0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function i0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function s0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function r0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function Rr(s){return s.version===0&&(s.compareFunction=Fc,s.needsUpdate=!0),s}function o0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Rr(fh):r=uh,e.setTexture2D(t||r,i)}function a0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gh,i)}function l0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Rr(ph):r=_h,e.setTextureCube(t||r,i)}function c0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mh,i)}function h0(s){switch(s){case 5126:return Xm;case 35664:return Ym;case 35665:return qm;case 35666:return $m;case 35674:return Km;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return jm;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function d0(s,t){s.uniform1fv(this.addr,t)}function u0(s,t){const e=$i(t,this.size,2);s.uniform2fv(this.addr,e)}function f0(s,t){const e=$i(t,this.size,3);s.uniform3fv(this.addr,e)}function p0(s,t){const e=$i(t,this.size,4);s.uniform4fv(this.addr,e)}function m0(s,t){const e=$i(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function g0(s,t){const e=$i(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function _0(s,t){const e=$i(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function x0(s,t){s.uniform1iv(this.addr,t)}function v0(s,t){s.uniform2iv(this.addr,t)}function M0(s,t){s.uniform3iv(this.addr,t)}function S0(s,t){s.uniform4iv(this.addr,t)}function y0(s,t){s.uniform1uiv(this.addr,t)}function b0(s,t){s.uniform2uiv(this.addr,t)}function w0(s,t){s.uniform3uiv(this.addr,t)}function E0(s,t){s.uniform4uiv(this.addr,t)}function T0(s,t,e){const n=this.cache,i=t.length,r=Ar(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Rr(fh):o=uh;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function A0(s,t,e){const n=this.cache,i=t.length,r=Ar(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||gh,r[o])}function R0(s,t,e){const n=this.cache,i=t.length,r=Ar(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Rr(ph):o=_h;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function C0(s,t,e){const n=this.cache,i=t.length,r=Ar(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||mh,r[o])}function P0(s){switch(s){case 5126:return d0;case 35664:return u0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return x0;case 35667:case 35671:return v0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return y0;case 36294:return b0;case 36295:return w0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}class L0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h0(e.type)}}class D0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P0(e.type)}}class I0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const ho=/(\w+)(\])?(\[|\.)?/g;function Hl(s,t){s.seq.push(t),s.map[t.id]=t}function N0(s,t,e){const n=s.name,i=n.length;for(ho.lastIndex=0;;){const r=ho.exec(n),o=ho.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Hl(e,c===void 0?new L0(a,s,t):new D0(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new I0(a),Hl(e,d)),e=d}}}class mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);N0(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Vl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const F0=37297;let U0=0;function O0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Wl=new Yt;function B0(s){ae._getMatrix(Wl,ae.workingColorSpace,s);const t=`mat3( ${Wl.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case vr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Xl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O0(s.getShaderSource(t),a)}else return r}function k0(s,t){const e=B0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const z0={[vc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[da]:"ACESFilmic",[bc]:"AgX",[wc]:"Neutral",[yc]:"Custom"};function G0(s,t){const e=z0[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new U;function H0(){ae.getLuminanceCoefficients(or);const s=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function W0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function as(s){return s!==""}function Yl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ql(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(s){return s.replace(Y0,q0)}function q0(s,t){const e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return aa(e)}const $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $l(s){return s.replace($0,K0)}function K0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Kl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Z0={[cr]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function J0(s){return Z0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Q0={[xs]:"ENVMAP_MODE_REFRACTION"};function j0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const tg={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Jh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function eg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":tg[s.combine]||"ENVMAP_BLENDING_NONE"}function ng(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=J0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=j0(e),d=eg(e),u=V0(e),f=W0(r),m=i.createProgram();let x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(as).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(as).join(`
`),p.length>0&&(p+=`
`)):(x=[Kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),p=[Kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==kn?G0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,k0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(as).join(`
`)),o=aa(o),o=Yl(o,e),o=ql(o,e),a=aa(a),a=Yl(a,e),a=ql(a,e),o=$l(o),a=$l(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=g+x+o,E=g+p+a,M=Vl(i,i.VERTEX_SHADER,v),w=Vl(i,i.FRAGMENT_SHADER,E);i.attachShader(m,M),i.attachShader(m,w),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(R){if(s.debug.checkShaderErrors){const C=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(M)||"",V=i.getShaderInfoLog(w)||"",P=C.trim(),z=F.trim(),Y=V.trim();let H=!0,nt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,w);else{const X=Xl(i,M,"vertex"),Q=Xl(i,w,"fragment");ce("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+X+`
`+Q)}else P!==""?Vt("WebGLProgram: Program Info Log:",P):(z===""||Y==="")&&(nt=!1);nt&&(R.diagnostics={runnable:H,programLog:P,vertexShader:{log:z,prefix:x},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(M),i.deleteShader(w),_=new mr(i,m),b=X0(i,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(m,F0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}let ig=0;class sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rg(t),e.set(t,n)),n}}class rg{constructor(t){this.id=ig++,this.code=t,this.usedTimes=0}}function og(s){return s===mi||s===gr||s===_r}function ag(s,t,e,n,i,r){const o=new ya,a=new sg,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,D,R,C,F){const V=R.fog,P=C.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||z,Y),nt=u[_.type];let X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));const Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=Q!==void 0?Q.length:0;let At=0;P.morphAttributes.position!==void 0&&(At=1),P.morphAttributes.normal!==void 0&&(At=2),P.morphAttributes.color!==void 0&&(At=3);let Bt,$,it,ht;if(nt){const bt=yn[nt];Bt=bt.vertexShader,$=bt.fragmentShader}else{Bt=_.vertexShader,$=_.fragmentShader;const bt=a.getVertexShaderStage(_),ue=a.getFragmentShaderStage(_);a.update(_,bt,ue),it=bt.id,ht=ue.id}const Pt=s.getRenderTarget(),at=s.state.buffers.depth.getReversed(),Lt=C.isInstancedMesh===!0,me=C.isBatchedMesh===!0,Ht=!!_.map,Qt=!!_.matcap,ne=!!H,tt=ne&&H.isPMREMTexture===!0,mt=!!_.aoMap,ut=!!_.lightMap,Rt=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,$t=!!_.displacementMap,Ut=!!_.emissiveMap,ie=!!_.metalnessMap,se=!!_.roughnessMap,he=_.anisotropy>0,N=_.clearcoat>0,Pe=_.diffuseRoughness>0,te=_.dispersion>0,ge=_.retroreflectivity>0,vt=_.iridescence>0,Re=_.sheen>0,Gt=_.transmission>0,Wt=he&&!!_.anisotropyMap,A=N&&!!_.clearcoatMap,S=N&&!!_.clearcoatNormalMap,k=N&&!!_.clearcoatRoughnessMap,rt=Pe&&!!_.diffuseRoughnessMap,j=vt&&!!_.iridescenceMap,ft=vt&&!!_.iridescenceThicknessMap,Mt=Re&&!!_.sheenColorMap,K=Re&&!!_.sheenRoughnessMap,Z=!!_.specularMap,gt=!!_.specularColorMap,L=!!_.specularIntensityMap,J=Gt&&!!_.transmissionMap,q=Gt&&!!_.thicknessMap,_t=!!_.gradientMap,ct=!!_.alphaMap,pt=_.alphaTest>0,Ot=!!_.alphaHash,Zt=!!_.extensions;let ot=kn;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ot=s.toneMapping);const zt=tt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Kt={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:$,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:me,batchingColor:me&&C._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&C.instanceColor!==null,instancingMorph:Lt&&C.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ht,matcap:Qt,envMap:ne,envMapMode:ne&&H.mapping,envMapPMREM:tt,envMapMaxLod:tt?zt.length-1:null,envMapSize:tt?zt[0].width:null,aoMap:mt,lightMap:ut,bumpMap:Rt,normalMap:yt,displacementMap:$t,emissiveMap:Ut,normalMapObjectSpace:yt&&_.normalMapType===ed,normalMapTangentSpace:yt&&_.normalMapType===ea,packedNormalMap:yt&&_.normalMapType===ea&&og(_.normalMap.format),metalnessMap:ie,roughnessMap:se,anisotropy:he,anisotropyMap:Wt,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:Pe,diffuseRoughnessMap:rt,dispersion:te,retroreflection:ge,iridescence:vt,iridescenceMap:j,iridescenceThicknessMap:ft,sheen:Re,sheenColorMap:Mt,sheenRoughnessMap:K,specularMap:Z,specularColorMap:gt,specularIntensityMap:L,transmission:Gt,transmissionMap:J,thicknessMap:q,gradientMap:_t,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:pt,alphaHash:Ot,combine:_.combine,mapUv:Ht&&f(_.map.channel),aoMapUv:mt&&f(_.aoMap.channel),lightMapUv:ut&&f(_.lightMap.channel),bumpMapUv:Rt&&f(_.bumpMap.channel),normalMapUv:yt&&f(_.normalMap.channel),displacementMapUv:$t&&f(_.displacementMap.channel),emissiveMapUv:Ut&&f(_.emissiveMap.channel),metalnessMapUv:ie&&f(_.metalnessMap.channel),roughnessMapUv:se&&f(_.roughnessMap.channel),anisotropyMapUv:Wt&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:Z&&f(_.specularMap.channel),specularColorMapUv:gt&&f(_.specularColorMap.channel),specularIntensityMapUv:L&&f(_.specularIntensityMap.channel),transmissionMapUv:J&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:ct&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(yt||he),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Ht||ct),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:At,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ht&&_.map.isVideoTexture===!0&&ae.getTransfer(_.map.colorSpace)===fe,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&ae.getTransfer(_.emissiveMap.colorSpace)===fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Se,flipSided:_.side===nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&_.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(p(b,_),g(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const b=u[_.type];let D;if(b){const R=yn[b];D=ih.clone(R.uniforms)}else D=_.uniforms;return D}function E(_,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new ng(s,b,_,i),c.push(D),h.set(b,D)),D}function M(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function lg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Zl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,x,p,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function l(u,f,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);const E=a(u,f,m,x,p,g);m.transmission>0?n.push(E):m.transparent===!0?i.push(E):e.push(E)}function c(u,f,m,x,p,g){const v=a(u,f,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||cg),n.length>1&&n.sort(f||Zl),i.length>1&&i.sort(f||Zl)}function d(){for(let u=t,f=s.length;u<f;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function hg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Jl,s.set(n,[o])):i>=r.length?(o=new Jl,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function dg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Xt};break;case"SpotLight":e={position:new U,direction:new U,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function ug(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let fg=0;function pg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mg(s){const t=new dg,e=ug(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new be,o=new be;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,v=0,E=0,M=0,w=0,T=0,_=0,b=0,D=0,R=0;c.sort(pg);for(let F=0,V=c.length;F<V;F++){const P=c[F],z=P.color,Y=P.intensity,H=P.distance;let nt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===mi?nt=P.shadow.map.texture:nt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*Y,d+=z.g*Y,u+=z.b*Y;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],Y);R++}else if(P.isSunLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=et,n.sunShadowMap[m]=nt;const At=Q.getViewportCount();for(let Bt=0;Bt<At;Bt++)n.sunShadowMatrix[x+Bt]=Q.getMatrix(Bt),n.sunShadowCascade[x+Bt]=Q._cascadeData[Bt];x+=At,m++}n.sun[f]=X,f++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=nt,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=X,p++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(z).multiplyScalar(Y),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;const Q=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,Q.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){const et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=nt,_++}v++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(z).multiplyScalar(Y),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=X,E++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,et.shadowCameraNear=Q.camera.near,et.shadowCameraFar=Q.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=nt,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=X,g++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(Y),X.groundColor.copy(P.groundColor).multiplyScalar(Y),n.hemi[M]=X,M++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==E||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==w||C.numPointShadows!==T||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=R,C.sunLength=f,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=E,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=w,C.numPointShadows=T,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=R,n.version=fg++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,p=0;const g=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){const M=c[v];if(M.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),u++}else if(M.isSpotLight){const w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Ql(s){const t=new mg(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Ql(s),t.set(i,[a])):r>=o.length?(a=new Ql(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`,vg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Mg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],jl=new be,es=new U,uo=new U;function Sg(s,t,e){let n=new bs;const i=new dt,r=new dt,o=new Ee,a=new Fu,l=new Uu,c={},h=e.maxTextureSize,d={[ni]:nn,[nn]:ni,[Se]:Se},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:_g,fragmentShader:xg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new sn;m.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new O(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(T,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Dh&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const D=s.getRenderTarget(),R=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ui),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=g!==this.type;V&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=T.length;P<z;P++){const Y=T[P],H=Y.shadow;if(H===void 0){Vt("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const nt=H.getFrameExtents();i.multiply(nt),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,H.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===rs){if(Y.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new En(i.x,i.y,{format:mi,type:An,minFilter:ye,magFilter:ye,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new Gi(i.x,i.y,bn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ge,H.map.depthTexture.magFilter=Ge}else Y.isPointLight?(H.map=new Pa(i.x),H.map.depthTexture=new Yc(i.x,Tn)):(H.map=new En(i.x,i.y),H.map.depthTexture=new Gi(i.x,i.y,Tn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=ii,this.type===cr?(H.map.depthTexture.compareFunction=X?Nc:Ic,H.map.depthTexture.minFilter=ye,H.map.depthTexture.magFilter=ye):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ge,H.map.depthTexture.magFilter=Ge);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);const Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,b);const et=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let At=0;At<Q;At++){const Bt=H.getCamera(At);if(Y.isPointLight){const $=H.camera,it=H.matrix,ht=Y.distance||$.far;ht!==$.far&&($.far=ht,$.updateProjectionMatrix()),es.setFromMatrixPosition(Y.matrixWorld),$.position.copy(es),uo.copy($.position),uo.add(vg[At]),$.up.copy(Mg[At]),$.lookAt(uo),$.updateMatrixWorld(),it.makeTranslation(-es.x,-es.y,-es.z),jl.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(jl,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,At),s.clear();else{At===0&&(s.setRenderTarget(H.map),s.clear());const $=H.getViewport(At);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o)}n=H.getFrustum(At),M(_,b,Bt,Y,et,this.type)}H.isPointLightShadow!==!0&&this.type===rs&&v(H,b),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(D,R,C)};function v(T,_){const b=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new En(i.x,i.y,{format:mi,type:An}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,b,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,b,f,x,null)}function E(T,_,b,D){let R=null;const C=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)R=C;else if(R=b.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=R.uuid,V=_.uuid;let P=c[F];P===void 0&&(P={},c[F]=P);let z=P[V];z===void 0&&(z=R.clone(),P[V]=z,_.addEventListener("dispose",w)),R=z}if(R.visible=_.visible,R.wireframe=_.wireframe,D===rs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=s.properties.get(R);F.light=b}return R}function M(T,_,b,D,R,C){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===rs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const P=t.update(T),z=T.material;if(Array.isArray(z)){const Y=P.groups;for(let H=0,nt=Y.length;H<nt;H++){const X=Y[H],Q=z[X.materialIndex];if(Q&&Q.visible){const et=E(T,Q,D,C);T.onBeforeShadow(s,T,_,b,P,et,X),s.renderBufferDirect(b,null,P,et,T,X),T.onAfterShadow(s,T,_,b,P,et,X)}}}else if(z.visible){const Y=E(T,z,D,C);T.onBeforeShadow(s,T,_,b,P,Y,null),s.renderBufferDirect(b,null,P,Y,T,null),T.onAfterShadow(s,T,_,b,P,Y,null)}}const V=T.children;for(let P=0,z=V.length;P<z;P++)M(V[P],_,b,D,R,C)}function w(T){T.target.removeEventListener("dispose",w);for(const b in c){const D=c[b],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function yg(s,t){function e(){let L=!1;const J=new Ee;let q=null;const _t=new Ee(0,0,0,0);return{setMask:function(ct){q!==ct&&!L&&(s.colorMask(ct,ct,ct,ct),q=ct)},setLocked:function(ct){L=ct},setClear:function(ct,pt,Ot,Zt,ot){ot===!0&&(ct*=Zt,pt*=Zt,Ot*=Zt),J.set(ct,pt,Ot,Zt),_t.equals(J)===!1&&(s.clearColor(ct,pt,Ot,Zt),_t.copy(J))},reset:function(){L=!1,q=null,_t.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,q=null,_t=null,ct=null;return{setReversed:function(pt){if(J!==pt){const Ot=t.get("EXT_clip_control");pt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),J=pt;const Zt=ct;ct=null,this.setClear(Zt)}},getReversed:function(){return J},setTest:function(pt){pt?at(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(pt){q!==pt&&!L&&(s.depthMask(pt),q=pt)},setFunc:function(pt){if(J&&(pt=ud[pt]),_t!==pt){switch(pt){case _o:s.depthFunc(s.NEVER);break;case xo:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case _s:s.depthFunc(s.LEQUAL);break;case Mo:s.depthFunc(s.EQUAL);break;case So:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=pt}},setLocked:function(pt){L=pt},setClear:function(pt){ct!==pt&&(ct=pt,J&&(pt=1-pt),s.clearDepth(pt))},reset:function(){L=!1,q=null,_t=null,ct=null,J=!1}}}function i(){let L=!1,J=null,q=null,_t=null,ct=null,pt=null,Ot=null,Zt=null,ot=null;return{setTest:function(zt){L||(zt?at(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(zt){J!==zt&&!L&&(s.stencilMask(zt),J=zt)},setFunc:function(zt,Kt,bt){(q!==zt||_t!==Kt||ct!==bt)&&(s.stencilFunc(zt,Kt,bt),q=zt,_t=Kt,ct=bt)},setOp:function(zt,Kt,bt){(pt!==zt||Ot!==Kt||Zt!==bt)&&(s.stencilOp(zt,Kt,bt),pt=zt,Ot=Kt,Zt=bt)},setLocked:function(zt){L=zt},setClear:function(zt){ot!==zt&&(s.clearStencil(zt),ot=zt)},reset:function(){L=!1,J=null,q=null,_t=null,ct=null,pt=null,Ot=null,Zt=null,ot=null}}}const r=new e,o=new n,a=new i;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,E=null,M=null,w=null,T=null,_=null,b=new Xt(0,0,0),D=0,R=!1,C=null,F=null,V=null,P=null,z=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,nt=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=nt>=2);let Q=null,et={};const At=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),$=new Ee().fromArray(At),it=new Ee().fromArray(Bt);function ht(L,J,q,_t){const ct=new Uint8Array(4),pt=s.createTexture();s.bindTexture(L,pt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<q;Ot++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(J+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return pt}const Pt={};Pt[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(s.DEPTH_TEST),o.setFunc(_s),Rt(!1),yt(Ka),at(s.CULL_FACE),mt(Ui);function at(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Lt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function me(L,J){return u[L]!==J?(s.bindFramebuffer(L,J),u[L]=J,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=J),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=J),!0):!1}function Ht(L,J){let q=m,_t=!1;if(L){q=f.get(J),q===void 0&&(q=[],f.set(J,q));const ct=L.textures;if(q.length!==ct.length||q[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Ot=ct.length;pt<Ot;pt++)q[pt]=s.COLOR_ATTACHMENT0+pt;q.length=ct.length,_t=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,_t=!0);_t&&s.drawBuffers(q)}function Qt(L){return x!==L?(s.useProgram(L),x=L,!0):!1}const ne={[Ni]:s.FUNC_ADD,[Nh]:s.FUNC_SUBTRACT,[Fh]:s.FUNC_REVERSE_SUBTRACT};ne[Uh]=s.MIN,ne[Oh]=s.MAX;const tt={[Bh]:s.ZERO,[kh]:s.ONE,[zh]:s.SRC_COLOR,[gc]:s.SRC_ALPHA,[Yh]:s.SRC_ALPHA_SATURATE,[Wh]:s.DST_COLOR,[Hh]:s.DST_ALPHA,[Gh]:s.ONE_MINUS_SRC_COLOR,[_c]:s.ONE_MINUS_SRC_ALPHA,[Xh]:s.ONE_MINUS_DST_COLOR,[Vh]:s.ONE_MINUS_DST_ALPHA,[qh]:s.CONSTANT_COLOR,[$h]:s.ONE_MINUS_CONSTANT_COLOR,[Kh]:s.CONSTANT_ALPHA,[Zh]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(L,J,q,_t,ct,pt,Ot,Zt,ot,zt){if(L===Ui){p===!0&&(Lt(s.BLEND),p=!1);return}if(p===!1&&(at(s.BLEND),p=!0),L!==Ih){if(L!==g||zt!==R){if((v!==Ni||w!==Ni)&&(s.blendEquation(s.FUNC_ADD),v=Ni,w=Ni),zt)switch(L){case ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Za:s.blendFunc(s.ONE,s.ONE);break;case Ja:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qa:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ce("WebGLState: Invalid blending: ",L);break}else switch(L){case ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Za:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ja:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qa:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",L);break}E=null,M=null,T=null,_=null,b.set(0,0,0),D=0,g=L,R=zt}return}ct=ct||J,pt=pt||q,Ot=Ot||_t,(J!==v||ct!==w)&&(s.blendEquationSeparate(ne[J],ne[ct]),v=J,w=ct),(q!==E||_t!==M||pt!==T||Ot!==_)&&(s.blendFuncSeparate(tt[q],tt[_t],tt[pt],tt[Ot]),E=q,M=_t,T=pt,_=Ot),(Zt.equals(b)===!1||ot!==D)&&(s.blendColor(Zt.r,Zt.g,Zt.b,ot),b.copy(Zt),D=ot),g=L,R=!1}function ut(L,J){L.side===Se?Lt(s.CULL_FACE):at(s.CULL_FACE);let q=L.side===nn;J&&(q=!q),Rt(q),L.blending===ls&&L.transparent===!1?mt(Ui):mt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const _t=L.stencilWrite;a.setTest(_t),_t&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ut(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(L){C!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),C=L)}function yt(L){L!==Ph?(at(s.CULL_FACE),L!==F&&(L===Ka?s.cullFace(s.BACK):L===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),F=L}function $t(L){L!==V&&(H&&s.lineWidth(L),V=L)}function Ut(L,J,q){L?(at(s.POLYGON_OFFSET_FILL),(P!==J||z!==q)&&(P=J,z=q,o.getReversed()&&(J=-J,q=-q),s.polygonOffset(J,q))):Lt(s.POLYGON_OFFSET_FILL)}function ie(L){L?at(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function se(L){L===void 0&&(L=s.TEXTURE0+Y-1),Q!==L&&(s.activeTexture(L),Q=L)}function he(L,J,q){q===void 0&&(Q===null?q=s.TEXTURE0+Y-1:q=Q);let _t=et[q];_t===void 0&&(_t={type:void 0,texture:void 0},et[q]=_t),(_t.type!==L||_t.texture!==J)&&(Q!==q&&(s.activeTexture(q),Q=q),s.bindTexture(L,J||Pt[L]),_t.type=L,_t.texture=J)}function N(){const L=et[Q];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Pe(){try{s.compressedTexImage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function ge(){try{s.texSubImage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function vt(){try{s.texSubImage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function Re(){try{s.compressedTexSubImage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function Wt(){try{s.texStorage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function A(){try{s.texStorage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function S(){try{s.texImage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function k(){try{s.texImage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function rt(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function j(L,J){d[L]!==J&&(s.pixelStorei(L,J),d[L]=J)}function ft(L){$.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function Mt(L){it.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),it.copy(L))}function K(L,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let _t=q.get(L);_t===void 0&&(_t=s.getUniformBlockIndex(J,L.name),s.uniformBlockBinding(J,_t,_t),q.set(L,_t))}function Z(L,J,q){const ct=c.get(J).get(L);l[ct]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,q),l[ct]=q)}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,et={},u={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,E=null,M=null,w=null,T=null,_=null,b=new Xt(0,0,0),D=0,R=!1,C=null,F=null,V=null,P=null,z=null,$.set(0,0,s.canvas.width,s.canvas.height),it.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Lt,bindFramebuffer:me,drawBuffers:Ht,useProgram:Qt,setBlending:mt,setMaterial:ut,setFlipSided:Rt,setCullFace:yt,setLineWidth:$t,setPolygonOffset:Ut,setScissorTest:ie,activeTexture:se,bindTexture:he,unbindTexture:N,compressedTexImage2D:Pe,compressedTexImage3D:te,texImage2D:S,texImage3D:k,pixelStorei:j,getParameter:rt,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Wt,texStorage3D:A,texSubImage2D:ge,texSubImage3D:vt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Gt,scissor:ft,viewport:Mt,reset:gt}}function bg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,d=new Set;let u;const f=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return p?new OffscreenCanvas(A,S):Mr("canvas")}function v(A,S,k){let rt=1;const j=Wt(A);if((j.width>k||j.height>k)&&(rt=k/Math.max(j.width,j.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ft=Math.floor(rt*j.width),Mt=Math.floor(rt*j.height);u===void 0&&(u=g(ft,Mt));const K=S?g(ft,Mt):u;return K.width=ft,K.height=Mt,K.getContext("2d").drawImage(A,0,0,ft,Mt),Vt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ft+"x"+Mt+")."),K}else return"data"in A&&Vt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function E(A){return A.generateMipmaps}function M(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(A,S,k,rt,j,ft=!1){if(A!==null){if(s[A]!==void 0)return s[A];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Mt;rt&&(Mt=t.get("EXT_texture_norm16"),Mt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8),k===s.UNSIGNED_SHORT&&Mt&&(K=Mt.R16_EXT),k===s.SHORT&&Mt&&(K=Mt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),S===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8),k===s.UNSIGNED_SHORT&&Mt&&(K=Mt.RG16_EXT),k===s.SHORT&&Mt&&(K=Mt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),S===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),S===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),S===s.RGB&&(k===s.UNSIGNED_SHORT&&Mt&&(K=Mt.RGB16_EXT),k===s.SHORT&&Mt&&(K=Mt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),S===s.RGBA){const Z=ft?vr:ae.getTransfer(j);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=Z===fe?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&Mt&&(K=Mt.RGBA16_EXT),k===s.SHORT&&Mt&&(K=Mt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(A,S){let k;return A?S===null||S===Tn||S===zi?k=s.DEPTH24_STENCIL8:S===bn?k=s.DEPTH32F_STENCIL8:S===Ms&&(k=s.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Tn||S===zi?k=s.DEPTH_COMPONENT24:S===bn?k=s.DEPTH_COMPONENT32F:S===Ms&&(k=s.DEPTH_COMPONENT16),k}function b(A,S){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ge&&A.minFilter!==ye?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function D(A){const S=new WeakRef(A);n.get(A).__ref=S,m.add(S),x.register(A,S,S)}function R(A){const S=n.get(A).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function C(A){V(A.target)}function F(A){P(A.target)}function V(A){A.removeEventListener("dispose",C),R(A),Y(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function P(A){A.removeEventListener("dispose",F),R(A),nt(A)}function z(){for(const A of m){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):V(S))}m.clear(),d.clear()}function Y(A){const S=n.get(A);if(S.__webglInit===void 0)return;const k=A.source,rt=f.get(k);if(rt){const j=rt[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(A),Object.keys(rt).length===0&&f.delete(k)}n.remove(A)}function H(A){const S=n.get(A);s.deleteTexture(S.__webglTexture);const k=A.source,rt=f.get(k);delete rt[S.__cacheKey],o.memory.textures--}function nt(A){const S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const k=A.depthTexture;if(k&&k.renderTarget===A&&V(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ft=0;ft<S.__webglFramebuffer[j].length;ft++)s.deleteFramebuffer(S.__webglFramebuffer[j][ft]);else s.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)s.deleteFramebuffer(S.__webglFramebuffer[j]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const rt=A.textures;for(let j=0,ft=rt.length;j<ft;j++){const Mt=n.get(rt[j]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(rt[j])}n.remove(A)}let X=0;function Q(){X=0}function et(){return X}function At(A){X=A}function Bt(){const A=X;return A>=i.maxTextures&&Vt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,A}function $(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function it(A,S){const k=n.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const rt=A.image;if(rt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(k,A,S);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+S)}function ht(A,S){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ut(k,A,S);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+S)}function Pt(A,S){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ut(k,A,S);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+S)}function at(A,S){const k=n.get(A);if(A.version>0&&k.__version!==A.version){Rt(k,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+S)}const Lt={[vs]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},me={[Ge]:s.NEAREST,[jh]:s.NEAREST_MIPMAP_NEAREST,[Os]:s.NEAREST_MIPMAP_LINEAR,[ye]:s.LINEAR,[Br]:s.LINEAR_MIPMAP_NEAREST,[ti]:s.LINEAR_MIPMAP_LINEAR},Ht={[id]:s.NEVER,[Fc]:s.ALWAYS,[sd]:s.LESS,[Ic]:s.LEQUAL,[rd]:s.EQUAL,[Nc]:s.GEQUAL,[od]:s.GREATER,[ad]:s.NOTEQUAL};function Qt(A,S){if(S.type===bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ye||S.magFilter===Br||S.magFilter===Os||S.magFilter===ti||S.minFilter===ye||S.minFilter===Br||S.minFilter===Os||S.minFilter===ti)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Lt[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Lt[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Lt[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,me[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,me[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ge||S.minFilter!==Os&&S.minFilter!==ti||S.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ne(A,S){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",C),D(S));const rt=S.source;let j=f.get(rt);j===void 0&&(j={},f.set(rt,j));const ft=$(S);if(ft!==A.__cacheKey){j[ft]===void 0&&(j[ft]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[ft].usedTimes++;const Mt=j[A.__cacheKey];Mt!==void 0&&(j[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&H(S)),A.__cacheKey=ft,A.__webglTexture=j[ft].texture}return k}function tt(A,S,k){return Math.floor(Math.floor(A/k)/S)}function mt(A,S,k,rt){const ft=A.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,k,rt,S.data);else{ft.sort((L,J)=>L.start-J.start);let Mt=0;for(let L=1;L<ft.length;L++){const J=ft[Mt],q=ft[L],_t=J.start+J.count,ct=tt(q.start,S.width,4),pt=tt(J.start,S.width,4);q.start<=_t+1&&ct===pt&&tt(q.start+q.count-1,S.width,4)===ct?J.count=Math.max(J.count,q.start+q.count-J.start):(++Mt,ft[Mt]=q)}ft.length=Mt+1;const K=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let L=0,J=ft.length;L<J;L++){const q=ft[L],_t=Math.floor(q.start/4),ct=Math.ceil(q.count/4),pt=_t%S.width,Ot=Math.floor(_t/S.width),Zt=ct,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(s.TEXTURE_2D,0,pt,Ot,Zt,ot,k,rt,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function ut(A,S,k){let rt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=s.TEXTURE_3D);const j=ne(A,S),ft=S.source;e.bindTexture(rt,A.__webglTexture,s.TEXTURE0+k);const Mt=n.get(ft);if(ft.version!==Mt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ot=ae.getPrimaries(ae.workingColorSpace),zt=S.colorSpace===jn?null:ae.getPrimaries(S.colorSpace),Kt=S.colorSpace===jn||ot===zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=v(S.image,!1,i.maxTextureSize);Z=Gt(S,Z);const gt=r.convert(S.format,S.colorSpace),L=r.convert(S.type);let J=T(S.internalFormat,gt,L,S.normalized,S.colorSpace,S.isVideoTexture);Qt(rt,S);let q;const _t=S.mipmaps,ct=S.isVideoTexture!==!0,pt=Mt.__version===void 0||j===!0,Ot=ft.dataReady,Zt=b(S,Z);if(S.isDepthTexture)J=_(S.format===ei,S.type),pt&&(ct?e.texStorage2D(s.TEXTURE_2D,1,J,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,J,Z.width,Z.height,0,gt,L,null));else if(S.isDataTexture)if(_t.length>0){ct&&pt&&e.texStorage2D(s.TEXTURE_2D,Zt,J,_t[0].width,_t[0].height);for(let ot=0,zt=_t.length;ot<zt;ot++)q=_t[ot],ct?Ot&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,q.width,q.height,gt,L,q.data):e.texImage2D(s.TEXTURE_2D,ot,J,q.width,q.height,0,gt,L,q.data);S.generateMipmaps=!1}else ct?(pt&&e.texStorage2D(s.TEXTURE_2D,Zt,J,Z.width,Z.height),Ot&&mt(S,Z,gt,L)):e.texImage2D(s.TEXTURE_2D,0,J,Z.width,Z.height,0,gt,L,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ct&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,J,_t[0].width,_t[0].height,Z.depth);for(let ot=0,zt=_t.length;ot<zt;ot++)if(q=_t[ot],S.format!==wn)if(gt!==null)if(ct){if(Ot)if(S.layerUpdates.size>0){const Kt=Dl(q.width,q.height,S.format,S.type);for(const bt of S.layerUpdates){const ue=q.data.subarray(bt*Kt/q.data.BYTES_PER_ELEMENT,(bt+1)*Kt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,bt,q.width,q.height,1,gt,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,q.width,q.height,Z.depth,gt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,J,q.width,q.height,Z.depth,0,q.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,q.width,q.height,Z.depth,gt,L,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,J,q.width,q.height,Z.depth,0,gt,L,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ct&&pt&&e.texStorage2D(s.TEXTURE_2D,Zt,J,_t[0].width,_t[0].height);for(let ot=0,zt=_t.length;ot<zt;ot++)q=_t[ot],S.format!==wn?gt!==null?ct?Ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,q.width,q.height,gt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,J,q.width,q.height,0,q.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Ot&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,q.width,q.height,gt,L,q.data):e.texImage2D(s.TEXTURE_2D,ot,J,q.width,q.height,0,gt,L,q.data)}else if(S.isDataArrayTexture)if(ct){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,J,Z.width,Z.height,Z.depth),Ot)if(S.layerUpdates.size>0){const ot=Dl(Z.width,Z.height,S.format,S.type);for(const zt of S.layerUpdates){const Kt=Z.data.subarray(zt*ot/Z.data.BYTES_PER_ELEMENT,(zt+1)*ot/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,zt,Z.width,Z.height,1,gt,L,Kt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,gt,L,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,gt,L,Z.data);else if(S.isData3DTexture)ct?(pt&&e.texStorage3D(s.TEXTURE_3D,Zt,J,Z.width,Z.height,Z.depth),Ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,gt,L,Z.data)):e.texImage3D(s.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,gt,L,Z.data);else if(S.isFramebufferTexture){if(pt)if(ct)e.texStorage2D(s.TEXTURE_2D,Zt,J,Z.width,Z.height);else{let ot=Z.width,zt=Z.height;for(let Kt=0;Kt<Zt;Kt++)e.texImage2D(s.TEXTURE_2D,Kt,J,ot,zt,0,gt,L,null),ot>>=1,zt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){const ot=s.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),Z.parentNode!==ot){ot.appendChild(Z),d.add(S),ot.onpaint=zt=>{const Kt=zt.changedElements;for(const bt of d)Kt.includes(bt.image)&&(bt.needsUpdate=!0)},ot.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{const Kt=s.RGBA,bt=s.RGBA,ue=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Kt,bt,ue,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(ct&&pt){const ot=Wt(_t[0]);e.texStorage2D(s.TEXTURE_2D,Zt,J,ot.width,ot.height)}for(let ot=0,zt=_t.length;ot<zt;ot++)q=_t[ot],ct?Ot&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,gt,L,q):e.texImage2D(s.TEXTURE_2D,ot,J,gt,L,q);S.generateMipmaps=!1}else if(ct){if(pt){const ot=Wt(Z);e.texStorage2D(s.TEXTURE_2D,Zt,J,ot.width,ot.height)}Ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,L,Z)}else e.texImage2D(s.TEXTURE_2D,0,J,gt,L,Z);E(S)&&S.mipmapsAutoUpdate===!0&&M(rt),Mt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Rt(A,S,k){if(S.image.length!==6)return;const rt=ne(A,S),j=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);const ft=n.get(j);if(j.version!==ft.__version||rt===!0){e.activeTexture(s.TEXTURE0+k);const Mt=ae.getPrimaries(ae.workingColorSpace),K=S.colorSpace===jn?null:ae.getPrimaries(S.colorSpace),Z=S.colorSpace===jn||Mt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const gt=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,J=[];for(let bt=0;bt<6;bt++)!gt&&!L?J[bt]=v(S.image[bt],!0,i.maxCubemapSize):J[bt]=L?S.image[bt].image:S.image[bt],J[bt]=Gt(S,J[bt]);const q=J[0],_t=r.convert(S.format,S.colorSpace),ct=r.convert(S.type);let pt=T(S.internalFormat,_t,ct,S.normalized,S.colorSpace);const Ot=S.isVideoTexture!==!0,Zt=ft.__version===void 0||rt===!0,ot=j.dataReady;let zt=b(S,q);Qt(s.TEXTURE_CUBE_MAP,S);let Kt;if(S.isDepthTexture){if(pt=_(S.format===ei,S.type),Zt)if(Ot)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,q.width,q.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,pt,q.width,q.height,0,_t,ct,null)}else if(gt){Ot&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,pt,q.width,q.height);for(let bt=0;bt<6;bt++){Kt=J[bt].mipmaps;for(let ue=0;ue<Kt.length;ue++){const Ue=Kt[ue];S.format!==wn?_t!==null?Ot?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,0,0,Ue.width,Ue.height,_t,Ue.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,pt,Ue.width,Ue.height,0,Ue.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,0,0,Ue.width,Ue.height,_t,ct,Ue.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,pt,Ue.width,Ue.height,0,_t,ct,Ue.data)}}}else{if(Kt=S.mipmaps,Ot&&Zt){Kt.length>0&&zt++;const bt=Wt(J[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,pt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(L){Ot?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,J[bt].width,J[bt].height,_t,ct,J[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,pt,J[bt].width,J[bt].height,0,_t,ct,J[bt].data);for(let ue=0;ue<Kt.length;ue++){const Yn=Kt[ue].image[bt].image;Ot?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,0,0,Yn.width,Yn.height,_t,ct,Yn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,pt,Yn.width,Yn.height,0,_t,ct,Yn.data)}}else{Ot?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,_t,ct,J[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,pt,_t,ct,J[bt]);for(let ue=0;ue<Kt.length;ue++){const Ue=Kt[ue];Ot?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,0,0,_t,ct,Ue.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,pt,_t,ct,Ue.image[bt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ft.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function yt(A,S,k,rt,j,ft){const Mt=r.convert(k.format,k.colorSpace),K=r.convert(k.type),Z=T(k.internalFormat,Mt,K,k.normalized,k.colorSpace),gt=n.get(S),L=n.get(k);if(L.__renderTarget=S,!gt.__hasExternalTextures){const J=Math.max(1,S.width>>ft),q=Math.max(1,S.height>>ft);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,ft,Z,J,q,S.depth,0,Mt,K,null):e.texImage2D(j,ft,Z,J,q,0,Mt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,j,L.__webglTexture,0,ge(S)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,j,L.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(A,S,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){const rt=S.depthTexture,j=rt&&rt.isDepthTexture?rt.type:null,ft=_(S.stencilBuffer,j),Mt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(S),ft,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(S),ft,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ft,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,A)}else{const rt=S.textures;for(let j=0;j<rt.length;j++){const ft=rt[j],Mt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),Z=T(ft.internalFormat,Mt,K,ft.normalized,ft.colorSpace);vt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(S),Z,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(S),Z,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Z,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(A,S,k){const rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(S.depthTexture);j.__renderTarget=S;const ft=rt?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||ft.width!==S.width||ft.height!==S.height)&&(ft.width=S.width,ft.height=S.height,S.depthTexture.needsUpdate=!0),rt?at(S.depthTexture,0):it(S.depthTexture,0);const Mt=j.__webglTexture,K=ge(S),Z=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,gt=S.depthTexture.format===ei?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===ii)vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Z,Mt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Z,Mt,0);else if(S.depthTexture.format===ei)vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Z,Mt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Z,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(A){const S=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const rt=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){const j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",j)};rt.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=rt}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let rt=0;rt<6;rt++)Ut(S.__webglFramebuffer[rt],A,rt);else A.texture.mipmaps.length>0?Ut(S.__webglFramebuffer[0],A,0):Ut(S.__webglFramebuffer,A,0);else if(k){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=s.createRenderbuffer(),$t(S.__webglDepthbuffer[rt],A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ft)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),$t(S.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function se(A,S,k){const rt=n.get(A);S!==void 0&&yt(rt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&ie(A)}function he(A){const S=A.texture,k=n.get(A),rt=n.get(S);A.addEventListener("dispose",F),D(A);const j=A.textures,ft=A.isWebGLCubeRenderTarget===!0,Mt=j.length>1;if(Mt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=S.version,o.memory.textures++),ft){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Z=0;Z<S.mipmaps.length;Z++)k.__webglFramebuffer[K][Z]=s.createFramebuffer()}else k.__webglFramebuffer[K]=s.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)k.__webglFramebuffer[K]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let K=0,Z=j.length;K<Z;K++){const gt=n.get(j[K]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&vt(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){const Z=j[K];k.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[K]);const gt=r.convert(Z.format,Z.colorSpace),L=r.convert(Z.type),J=T(Z.internalFormat,gt,L,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),q=ge(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,J,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,k.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),$t(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)yt(k.__webglFramebuffer[K][Z],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else yt(k.__webglFramebuffer[K],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(S)?M(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let K=0,Z=j.length;K<Z;K++){const gt=j[K],L=n.get(gt);let J=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,L.__webglTexture),Qt(J,gt),yt(k.__webglFramebuffer,A,gt,s.COLOR_ATTACHMENT0+K,J,0),E(gt)&&M(J)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,rt.__webglTexture),Qt(K,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)yt(k.__webglFramebuffer[Z],A,S,s.COLOR_ATTACHMENT0,K,Z);else yt(k.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,K,0);E(S)?M(K):S.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ie(A)}function N(A){const S=A.textures;for(let k=0,rt=S.length;k<rt;k++){const j=S[k];if(E(j)&&j.mipmapsAutoUpdate===!0){const ft=w(A),Mt=n.get(j).__webglTexture;e.bindTexture(ft,Mt),M(ft),e.unbindTexture()}}}const Pe=[];function te(A){if(A.samples>0){if(vt(A)===!1){const S=A.textures,k=A.width,rt=A.height;let j=s.COLOR_BUFFER_BIT;const ft=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(A),K=S.length>1;if(K)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const L=n.get(S[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,k,rt,0,0,k,rt,j,s.NEAREST),l===!0&&(Pe.length=0,Pe.push(s.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Pe.push(ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const L=n.get(S[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,L,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ge(A){return Math.min(i.maxSamples,A.samples)}function vt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(A){const S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Gt(A,S){const k=A.colorSpace,rt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==xr&&k!==jn&&(ae.getTransfer(k)===fe?(rt!==wn||j!==an)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",k)),S}function Wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=Q,this.getTextureUnits=et,this.setTextureUnits=At,this.setTexture2D=it,this.setTexture2DArray=ht,this.setTexture3D=Pt,this.setTextureCube=at,this.rebindTextures=se,this.setupRenderTarget=he,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=vt,this.dispose=z}function wg(s,t){function e(n,i=jn){let r;const o=ae.getTransfer(i);if(n===an)return s.UNSIGNED_BYTE;if(n===fa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Rc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return s.BYTE;if(n===Ac)return s.SHORT;if(n===Ms)return s.UNSIGNED_SHORT;if(n===ua)return s.INT;if(n===Tn)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===An)return s.HALF_FLOAT;if(n===Pc)return s.ALPHA;if(n===Lc)return s.RGB;if(n===wn)return s.RGBA;if(n===ii)return s.DEPTH_COMPONENT;if(n===ei)return s.DEPTH_STENCIL;if(n===Dc)return s.RED;if(n===ma)return s.RED_INTEGER;if(n===mi)return s.RG;if(n===ga)return s.RG_INTEGER;if(n===_a)return s.RGBA_INTEGER;if(n===hr||n===dr||n===ur||n===fr)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===To||n===Ao||n===Ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Po||n===Lo||n===Do||n===Io||n===gr||n===No)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Po)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Do)return r.COMPRESSED_R11_EAC;if(n===Io)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gr)return r.COMPRESSED_RG11_EAC;if(n===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fo||n===Uo||n===Oo||n===Bo||n===ko||n===zo||n===Go||n===Ho||n===Vo||n===Wo||n===Xo||n===Yo||n===qo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ko)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===Zo||n===Jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===jo||n===_r||n===ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`;class Ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new oi({vertexShader:Eg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new O(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rg extends xi{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",p=new Ag,g={},v=e.getContextAttributes();let E=null,M=null;const w=[],T=[],_=new dt;let b=null,D=null;const R=new en;R.viewport=new Ee;const C=new en;C.viewport=new Ee;const F=[R,C],V=new ku;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=w[$];return it===void 0&&(it=new Xr,w[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=w[$];return it===void 0&&(it=new Xr,w[$]=it),it.getGripSpace()},this.getHand=function($){let it=w[$];return it===void 0&&(it=new Xr,w[$]=it),it.getHandSpace()};function Y($){const it=T.indexOf($.inputSource);if(it===-1)return;const ht=w[it];ht!==void 0&&(ht.update($.inputSource,$.frame,c||o),ht.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",nt);for(let $=0;$<w.length;$++){const it=T[$];it!==null&&(T[$]=null,w[$].disconnect(it))}P=null,z=null,p.reset();for(const $ in g)delete g[$];if(t.setRenderTarget(E),f=null,u=null,d=null,i=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),D!==null){const $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",H),i.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Pt=null,at=null;v.depth&&(at=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=v.stencil?ei:ii,Pt=v.stencil?zi:Tn);const Lt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Lt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new En(u.textureWidth,u.textureHeight,{format:wn,type:an,depthTexture:new Gi(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new En(f.framebufferWidth,f.framebufferHeight,{format:wn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Bt.setContext(i),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt($){for(let it=0;it<$.removed.length;it++){const ht=$.removed[it],Pt=T.indexOf(ht);Pt>=0&&(T[Pt]=null,w[Pt].disconnect(ht))}for(let it=0;it<$.added.length;it++){const ht=$.added[it];let Pt=T.indexOf(ht);if(Pt===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=T.length){T.push(ht),Pt=Lt;break}else if(T[Lt]===null){T[Lt]=ht,Pt=Lt;break}if(Pt===-1)break}const at=w[Pt];at&&at.connect(ht)}}function X($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let it=$.near,ht=$.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),V.near=C.near=R.near=it,V.far=C.far=R.far=ht,(P!==V.near||z!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,z=V.far),V.layers.mask=$.layers.mask|6,R.layers.mask=V.layers.mask&-5,C.layers.mask=V.layers.mask&-3;const Pt=$.parent,at=V.cameras;X(V,Pt);for(let Lt=0;Lt<at.length;Lt++)X(at[Lt],Pt);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),Q($,V,Pt)};function Q($,it,ht){ht===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(ht.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ys*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function($){return g[$]};let et=null;function At($,it){if(h=it.getViewerPose(c||o),m=it,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Pt=!1;ht.length!==V.cameras.length&&(V.cameras.length=0,Pt=!0);for(let Ht=0;Ht<ht.length;Ht++){const Qt=ht[Ht];let ne=null;if(f!==null)ne=f.getViewport(Qt);else{const mt=d.getViewSubImage(u,Qt);ne=mt.viewport,Ht===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let tt=F[Ht];tt===void 0&&(tt=new en,tt.layers.enable(Ht),tt.viewport=new Ee,F[Ht]=tt),tt.matrix.fromArray(Qt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Qt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ne.x,ne.y,ne.width,ne.height),Ht===0&&(V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Pt===!0&&V.cameras.push(tt)}const at=i.enabledFeatures;if(at&&at.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Ht=d.getDepthInformation(ht[0]);Ht&&Ht.isValid&&Ht.texture&&p.init(Ht,i.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ht=0;Ht<ht.length;Ht++){const Qt=ht[Ht].camera;if(Qt){let ne=g[Qt];ne||(ne=new qc,g[Qt]=ne);const tt=d.getCameraImage(Qt);ne.sourceTexture=tt}}}}for(let ht=0;ht<w.length;ht++){const Pt=T[ht],at=w[ht];Pt!==null&&at!==void 0&&at.update(Pt,it,c||o)}et&&et($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),m=null}const Bt=new lh;Bt.setAnimationLoop(At),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}}const Cg=new be,xh=new Yt;xh.set(-1,0,0,0,1,0,0,0,1);function Pg(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,nh(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===nn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===nn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=t.get(g),E=v.envMap,M=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lg(s,t,e,n){let i={},r={};function o(v,E){const M=E.program;n.uniformBlockBinding(v,M,i[v.id])}function a(v,E){let M=i[v.id];M===void 0&&(m(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",p));const w=E.program;n.updateUBOMapping(v,w);const T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){const E=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(v){const E=i[v.id],M=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let T=0,_=M.length;T<_;T++){const b=M[T];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],T,D,w);else h(b,T,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,E,M,w){if(u(v,E,M,w)===!0){const T=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){const R=_[D],C=x(R,!0);d(R,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function d(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function u(v,E,M,w){const T=v.value,_=E+"_"+M;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);const b=w[_];let D=!1;for(let R=0;R<T.length;R++)f(T[R],b,R)===!0&&(D=!0);return D}return f(T,w,_)}function f(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{const w=E[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){const E=v.uniforms;let M=0;const w=16;for(let _=0,b=E.length;_<b;_++){const D=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,C=D.length;R<C;R++){const F=D[R],V=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(E[_])||Array.isArray(F.value);let z=M;for(let H=0,nt=V.length;H<nt;H++){const X=V[H],Q=x(X,P),et=M%w,At=et%Q.boundary,Bt=et+At;M+=At,Bt!==0&&w-Bt<Q.storage&&(M+=w-Bt),H===0&&(z=M),M+=Q.storage}const Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((M-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}const T=M%w;return T>0&&(M+=w-T),v.__size=M,v.__cache={},this}function x(v,E){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){const E=v.target;E.removeEventListener("dispose",p),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function g(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}const Dg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mn=null;function Ig(){return Mn===null&&(Mn=new $d(Dg,16,16,mi,An),Mn.name="DFG_LUT",Mn.minFilter=ye,Mn.magFilter=ye,Mn.wrapS=On,Mn.wrapT=On,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}class Ng{constructor(t={}){const{canvas:e=hd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=an}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=f,p=new Set([_a,ga,ma]),g=new Set([an,Tn,Ms,zi,fa,pa]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const _=[],b=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let C=!1,F=null,V=null,P=null,z=null;this._outputColorSpace=ze;let Y=0,H=0,nt=null,X=-1,Q=null;const et=new Ee,At=new Ee;let Bt=null;const $=new Xt(0);let it=0,ht=e.width,Pt=e.height,at=1,Lt=null,me=null;const Ht=new Ee(0,0,ht,Pt),Qt=new Ee(0,0,ht,Pt);let ne=!1;const tt=new bs,mt=new Ea;let ut=!1,Rt=!1;const yt=new be,$t=new U,Ut=new Ee,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function he(){return nt===null?at:1}let N=n;function Pe(y,I){return e.getContext(y,I)}let te,ge,vt,Re,Gt,Wt,A,S,k,rt,j,ft,Mt,K,Z,gt,L,J,q,_t,ct,pt,Ot;try{const y={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ha}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),N===null){const I="webgl2";if(N=Pe(I,y),N===null)throw Pe(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(y){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),ce("WebGLRenderer: "+y.message),y}function Zt(){te=new Om(N),te.init(),ct=new wg(N,te),ge=new Tm(N,te,t,ct),vt=new yg(N,te),ge.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),V=N.createFramebuffer(),P=N.createFramebuffer(),z=N.createFramebuffer(),Re=new zm(N),Gt=new lg,Wt=new bg(N,te,vt,Gt,ge,ct,Re),A=new Um(R),S=new Gu(N),pt=new wm(N,S),k=new Bm(N,S,Re,pt),rt=new Hm(N,k,S,pt,Re),J=new Gm(N,ge,Wt),Z=new Am(Gt),j=new ag(R,A,te,ge,pt,Z),ft=new Pg(R,Gt),Mt=new hg,K=new gg(te),L=new bm(R,A,vt,rt,m,l),gt=new Sg(R,rt,ge),Ot=new Lg(N,Re,ge,vt),q=new Em(N,te,Re),_t=new km(N,te,Re),Re.programs=j.programs,R.capabilities=ge,R.extensions=te,R.properties=Gt,R.renderLists=Mt,R.shadowMap=gt,R.state=vt,R.info=Re}x!==an&&(D=new Wm(x,e.width,e.height,a,i,r));const ot=new Rg(R,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const y=te.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=te.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(y){y!==void 0&&(at=y,this.setSize(ht,Pt,!1))},this.getSize=function(y){return y.set(ht,Pt)},this.setSize=function(y,I,W=!0){if(ot.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=y,Pt=I,e.width=Math.floor(y*at),e.height=Math.floor(I*at),W===!0&&(e.style.width=y+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(ht*at,Pt*at).floor()},this.setDrawingBufferSize=function(y,I,W){ht=y,Pt=I,at=W,e.width=Math.floor(y*W),e.height=Math.floor(I*W),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(x===an){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(et)},this.getViewport=function(y){return y.copy(Ht)},this.setViewport=function(y,I,W,B){y.isVector4?Ht.set(y.x,y.y,y.z,y.w):Ht.set(y,I,W,B),vt.viewport(et.copy(Ht).multiplyScalar(he()).round())},this.getScissor=function(y){return y.copy(Qt)},this.setScissor=function(y,I,W,B){y.isVector4?Qt.set(y.x,y.y,y.z,y.w):Qt.set(y,I,W,B),vt.scissor(At.copy(Qt).multiplyScalar(he()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){vt.setScissorTest(ne=y)},this.setOpaqueSort=function(y){Lt=y},this.setTransparentSort=function(y){me=y},this.getClearColor=function(y){return y.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,W=!0){let B=0;if(y){let G=!1;if(nt!==null){const St=nt.texture.format;G=p.has(St)}if(G){const St=nt.texture.type,Dt=g.has(St),xt=L.getClearColor(),Et=L.getClearAlpha(),Ft=xt.r,qt=xt.g,re=xt.b;Dt?(v[0]=Ft,v[1]=qt,v[2]=re,v[3]=Et,N.clearBufferuiv(N.COLOR,0,v)):(E[0]=Ft,E[1]=qt,E[2]=re,E[3]=Et,N.clearBufferiv(N.COLOR,0,E))}else B|=N.COLOR_BUFFER_BIT}I&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),L.dispose(),Mt.dispose(),K.dispose(),Wt.dispose(),Gt.dispose(),A.dispose(),rt.dispose(),k.dispose(),pt.dispose(),Ot.dispose(),j.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",ka),ot.removeEventListener("sessionend",za),ai.stop()};function zt(y){y.preventDefault(),el("WebGLRenderer: Context Lost."),C=!0}function Kt(){el("WebGLRenderer: Context Restored."),C=!1;const y=Re.autoReset,I=gt.enabled,W=gt.autoUpdate,B=gt.needsUpdate,G=gt.type;Zt(),Re.autoReset=y,gt.enabled=I,gt.autoUpdate=W,gt.needsUpdate=B,gt.type=G}function bt(y){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ue(y){const I=y.target;I.removeEventListener("dispose",ue),Ue(I)}function Ue(y){Yn(y),Gt.remove(y)}function Yn(y){const I=Gt.get(y).programs;I!==void 0&&(I.forEach(function(W){j.releaseProgram(W)}),y.isShaderMaterial&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,W,B,G,St){I===null&&(I=ie);const Dt=G.isMesh&&G.matrixWorld.determinantAffine()<0,xt=Ah(y,I,W,B,G);vt.setMaterial(B,Dt);let Et=W.index,Ft=1;if(B.wireframe===!0){if(Et=k.getWireframeAttribute(W),Et===void 0)return;Ft=2}const qt=W.drawRange,re=W.attributes.position;let It=qt.start*Ft,oe=(qt.start+qt.count)*Ft;St!==null&&(It=Math.max(It,St.start*Ft),oe=Math.min(oe,(St.start+St.count)*Ft)),Et!==null?(It=Math.max(It,0),oe=Math.min(oe,Et.count)):re!=null&&(It=Math.max(It,0),oe=Math.min(oe,re.count));const Le=oe-It;if(Le<0||Le===1/0)return;pt.setup(G,B,xt,W,Et);let Me,_e=q;if(Et!==null&&(Me=S.get(Et),_e=_t,_e.setIndex(Me)),G.isMesh)B.wireframe===!0?(vt.setLineWidth(B.wireframeLinewidth*he()),_e.setMode(N.LINES)):_e.setMode(N.TRIANGLES);else if(G.isLine){let We=B.linewidth;We===void 0&&(We=1),vt.setLineWidth(We*he()),G.isLineSegments?_e.setMode(N.LINES):G.isLineLoop?_e.setMode(N.LINE_LOOP):_e.setMode(N.LINE_STRIP)}else G.isPoints?_e.setMode(N.POINTS):G.isSprite&&_e.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(te.get("WEBGL_multi_draw"))_e.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const We=G._multiDrawStarts,Nt=G._multiDrawCounts,Qe=G._multiDrawCount,de=Et?S.get(Et).bytesPerElement:1,li=Gt.get(B).currentProgram.getUniforms();for(let Xe=0;Xe<Qe;Xe++)li.setValue(N,"_gl_DrawID",Xe),_e.render(We[Xe]/de,Nt[Xe])}else if(G.isInstancedMesh)_e.renderInstances(It,Le,G.count);else if(W.isInstancedBufferGeometry){const We=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Nt=Math.min(W.instanceCount,We);_e.renderInstances(It,Le,Nt)}else _e.render(It,Le)};function Ba(y,I,W,B){F!==null&&y.isNodeMaterial&&F.setObject(B,y),ut===!0&&Z.setState(y,W,!1),y.transparent===!0&&y.side===Se&&y.forceSinglePass===!1?(y.side=nn,y.needsUpdate=!0,Zi(y,I,B),y.side=ni,y.needsUpdate=!0,Zi(y,I,B),y.side=Se):Zi(y,I,B)}this.compile=function(y,I,W=null){W===null&&(W=y),F!==null&&F.renderStart(y,I,W),T=K.get(W),T.init(I),b.push(T),W.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),y!==W&&y.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Rt=this.localClippingEnabled,ut=Z.init(this.clippingPlanes,Rt),ut===!0&&Z.setGlobalState(this.clippingPlanes,I),F!==null&&gt.render(T.state.shadowsArray,W,I);const B=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const St=G.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){const xt=St[Dt];Ba(xt,W,I,G),B.add(xt)}else Ba(St,W,I,G),B.add(St)}),T=b.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(y,I,W=null){const B=this.compile(y,I,W);return new Promise(G=>{function St(){if(B.forEach(function(Dt){const Et=Gt.get(Dt).currentProgram;(Et===void 0||Et.isReady())&&B.delete(Dt)}),B.size===0){G(y);return}setTimeout(St,10)}te.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Nr=null;function Eh(y){Nr&&Nr(y)}function ka(){ai.stop()}function za(){ai.start()}const ai=new lh;ai.setAnimationLoop(Eh),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(y){Nr=y,ot.setAnimationLoop(y),y===null?ai.stop():ai.start()},ot.addEventListener("sessionstart",ka),ot.addEventListener("sessionend",za),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(y,I);const W=ot.enabled===!0&&ot.isPresenting===!0,B=D!==null&&(nt===null||W)&&D.begin(R,nt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(I),I=ot.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,I,nt),T=K.get(y,b.length),T.init(I),T.state.textureUnits=Wt.getTextureUnits(),b.push(T),yt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?mt.setFromArrayCamera(I):tt.setFromProjectionMatrix(yt,_n,I.reversedDepth),Rt=this.localClippingEnabled,ut=Z.init(this.clippingPlanes,Rt),w=Mt.get(y,_.length),w.init(),_.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){const Dt=R.xr.getDepthSensingMesh();Dt!==null&&Fr(Dt,I,-1/0,R.sortObjects)}Fr(y,I,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(Lt,me),se=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,se&&L.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Z.beginShadows();const G=T.state.shadowsArray;if(gt.render(G,y,I),ut===!0&&Z.endShadows(),(B&&D.hasRenderPass())===!1){const Dt=w.opaque,xt=w.transmissive;if(T.setupLights(),I.isArrayCamera){const Et=I.cameras;if(xt.length>0)for(let Ft=0,qt=Et.length;Ft<qt;Ft++){const re=Et[Ft];Ha(Dt,xt,y,re)}se&&L.render(y);for(let Ft=0,qt=Et.length;Ft<qt;Ft++){const re=Et[Ft];Ga(w,y,re,re.viewport)}}else xt.length>0&&Ha(Dt,xt,y,I),se&&L.render(y),Ga(w,y,I)}nt!==null&&H===0&&(Wt.updateMultisampleRenderTarget(nt),Wt.updateRenderTargetMipmap(nt)),B&&D.end(R),y.isScene===!0&&y.onAfterRender(R,y,I),pt.resetDefaultState(),X=-1,Q=null,b.pop(),b.length>0?(T=b[b.length-1],Wt.setTextureUnits(T.state.textureUnits),ut===!0&&Z.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function Fr(y,I,W,B){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){const Dt=I.isArrayCamera?mt:tt;if(!y.frustumCulled||y.intersectsFrustum(Dt)){B&&Ut.setFromMatrixPosition(y.matrixWorld).applyMatrix4(yt);const xt=rt.update(y),Et=y.material;Et.visible&&w.push(y,xt,Et,W,Ut.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){const Dt=I.isArrayCamera?mt:tt;if(!y.frustumCulled||y.intersectsFrustum(Dt)){const xt=rt.update(y),Et=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ut.copy(y.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ut.copy(xt.boundingSphere.center)),Ut.applyMatrix4(y.matrixWorld).applyMatrix4(yt)),Array.isArray(Et)){const Ft=xt.groups;for(let qt=0,re=Ft.length;qt<re;qt++){const It=Ft[qt],oe=Et[It.materialIndex];oe&&oe.visible&&w.push(y,xt,oe,W,Ut.z,It,I)}}else Et.visible&&w.push(y,xt,Et,W,Ut.z,null,I)}}}const St=y.children;for(let Dt=0,xt=St.length;Dt<xt;Dt++)Fr(St[Dt],I,W,B)}function Ga(y,I,W,B){const{opaque:G,transmissive:St,transparent:Dt}=y;T.setupLightsView(W),ut===!0&&Z.setGlobalState(R.clippingPlanes,W),B&&vt.viewport(et.copy(B)),G.length>0&&Fs(G,I,W),St.length>0&&Fs(St,I,W),Dt.length>0&&Fs(Dt,I,W),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ha(y,I,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){const It=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new En(1,1,{generateMipmaps:!0,type:It?An:an,minFilter:ti,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}const St=T.state.transmissionRenderTarget[B.id],Dt=B.viewport||et;St.setSize(Dt.z*R.transmissionResolutionScale,Dt.w*R.transmissionResolutionScale);const xt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(St),R.getClearColor($),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),se&&L.render(W);const qt=R.toneMapping;R.toneMapping=kn;const re=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),ut===!0&&Z.setGlobalState(R.clippingPlanes,B),Fs(y,W,B),Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St),te.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let oe=0,Le=I.length;oe<Le;oe++){const Me=I[oe],{object:_e,geometry:We,material:Nt,group:Qe}=Me;if(Nt.side===Se&&_e.layers.test(B.layers)){const de=Nt.side;Nt.side=nn,Nt.needsUpdate=!0,Va(_e,W,B,We,Nt,Qe),Nt.side=de,Nt.needsUpdate=!0,It=!0}}It===!0&&(Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St))}R.setRenderTarget(xt,Et,Ft),R.setClearColor($,it),re!==void 0&&(B.viewport=re),R.toneMapping=qt}function Fs(y,I,W){const B=I.isScene===!0?I.overrideMaterial:null;for(let G=0,St=y.length;G<St;G++){const Dt=y[G],{object:xt,geometry:Et,group:Ft}=Dt;let qt=Dt.material;qt.allowOverride===!0&&B!==null&&(qt=B),xt.layers.test(W.layers)&&Va(xt,I,W,Et,qt,Ft)}}function Va(y,I,W,B,G,St){F!==null&&G.isNodeMaterial&&F.setObject(y,G),y.onBeforeRender(R,I,W,B,G,St),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(R,I,W,B,y,St),G.transparent===!0&&G.side===Se&&G.forceSinglePass===!1?(G.side=nn,G.needsUpdate=!0,R.renderBufferDirect(W,I,B,G,y,St),G.side=ni,G.needsUpdate=!0,R.renderBufferDirect(W,I,B,G,y,St),G.side=Se):R.renderBufferDirect(W,I,B,G,y,St),y.onAfterRender(R,I,W,B,G,St)}function Wa(y){let I=0;for(const W of y)W.texture!==null&&I++;return I}function Zi(y,I,W){I.isScene!==!0&&(I=ie);const B=Gt.get(y),G=T.state.lights,St=T.state.shadowsArray,Dt=G.state.version,xt=j.getParameters(y,G.state,St,I,W,T.state.lightProbeGridArray),Et=j.getProgramCacheKey(xt);let Ft=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;const qt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=A.get(y.envMap||B.environment,qt),B.envMapRotation=B.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ft===void 0&&(y.addEventListener("dispose",ue),Ft=new Map,B.programs=Ft,B.programVariants=new Map);let re=Ft.get(Et);if(re!==void 0){if(B.currentProgram===re&&B.lightsStateVersion===Dt)return Ya(y,xt),re}else xt.uniforms=j.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,W,xt),y.onBeforeCompile(xt,R),re=j.acquireProgram(xt,Et),Ft.set(Et,re),B.uniforms=xt.uniforms;const It=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(It.clippingPlanes=Z.uniform),Ya(y,xt),B.needsLights=Ch(y),B.lightsStateVersion=Dt,B.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.lightProbe.value=G.state.probe,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Wa(T.state.lightProbeGridArray),B.currentProgram=re,B.uniformsList=null,re}function Th(y,I,W,B,G){const St=Gt.get(y),Dt=St.currentProgram.id+","+B+","+G;let xt=St.programVariants.get(Dt);return xt===void 0?(xt=Zi(y,I,W),St.programVariants.set(Dt,xt)):(St.currentProgram=xt,St.uniformsList=null,St.outputColorSpace=B,St.toneMapping=G),xt}function Xa(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=mr.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Ya(y,I){const W=Gt.get(y);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function Ah(y,I,W,B,G){I.isScene!==!0&&(I=ie),Wt.resetTextureUnits();const St=I.fog,Dt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,xt=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ae.workingColorSpace,Et=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ft=A.get(B.envMap||Dt,Et),qt=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,re=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),It=!!W.morphAttributes.position,oe=!!W.morphAttributes.normal,Le=!!W.morphAttributes.color;let Me=kn;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Me=R.toneMapping);const _e=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,We=_e!==void 0?_e.length:0,Nt=Gt.get(B),Qe=T.state.lights;if(ut===!0&&(Rt===!0||y!==Q)){const we=y===Q&&B.id===X;Z.setState(B,y,we)}let de=!1,li=!1;B.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Qe.state.version||G.isBatchedMesh&&Nt.batching===!1||!G.isBatchedMesh&&Nt.batching===!0||G.isBatchedMesh&&Nt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Nt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Nt.instancing===!1||!G.isInstancedMesh&&Nt.instancing===!0||G.isSkinnedMesh&&Nt.skinning===!1||!G.isSkinnedMesh&&Nt.skinning===!0||G.isInstancedMesh&&Nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Nt.instancingMorph===!1&&G.morphTexture!==null||Nt.envMap!==Ft||B.fog===!0&&Nt.fog!==St||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Z.numPlanes||Nt.numIntersection!==Z.numIntersection)||Nt.vertexAlphas!==qt||Nt.vertexTangents!==re||Nt.morphTargets!==It||Nt.morphNormals!==oe||Nt.morphColors!==Le||Nt.morphTargetsCount!==We||Nt.numLightProbeGrids!==Wa(T.state.lightProbeGridArray)?de=!0:(Nt.outputColorSpace!==xt||Nt.toneMapping!==Me)&&(li=!0):(de=!0,Nt.__version=B.version);let Xe=Nt.currentProgram;(de===!0||li===!0)&&(Xe=li===!0?Th(B,I,G,xt,Me):Zi(B,I,G),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Xe,Nt));let Us=!1,qn=!1,ci=!1;const le=Xe.getUniforms(),ke=Nt.uniforms;if(vt.useProgram(Xe.program)&&(Us=!0,qn=!0,ci=!0),B.id!==X&&(X=B.id,qn=!0),Us||Q!==y){vt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),le.setValue(N,"projectionMatrix",y.projectionMatrix),le.setValue(N,"viewMatrix",y.matrixWorldInverse);const Oe=le.map.cameraPosition;Oe!==void 0&&Oe.setValue(N,$t.setFromMatrixPosition(y.matrixWorld)),ge.logarithmicDepthBuffer&&le.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&le.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,qn=!0,ci=!0)}if(Nt.needsLights&&(Qe.state.sunShadowMap.length>0&&le.setValue(N,"sunShadowMap",Qe.state.sunShadowMap,Wt),Qe.state.directionalShadowMap.length>0&&le.setValue(N,"directionalShadowMap",Qe.state.directionalShadowMap,Wt),Qe.state.spotShadowMap.length>0&&le.setValue(N,"spotShadowMap",Qe.state.spotShadowMap,Wt),Qe.state.pointShadowMap.length>0&&le.setValue(N,"pointShadowMap",Qe.state.pointShadowMap,Wt)),G.isSkinnedMesh){le.setOptional(N,G,"bindMatrix"),le.setOptional(N,G,"bindMatrixInverse");const we=G.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),le.setValue(N,"boneTexture",we.boneTexture,Wt))}G.isBatchedMesh&&(le.setOptional(N,G,"batchingTexture"),le.setValue(N,"batchingTexture",G._matricesTexture,Wt),le.setOptional(N,G,"batchingIdTexture"),le.setValue(N,"batchingIdTexture",G._indirectTexture,Wt),le.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&le.setValue(N,"batchingColorTexture",G._colorsTexture,Wt));const un=W.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&J.update(G,W,Xe),(qn||Nt.receiveShadow!==G.receiveShadow)&&(Nt.receiveShadow=G.receiveShadow,le.setValue(N,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(ke.envMapIntensity.value=I.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=Ig()),qn){if(le.setValue(N,"toneMappingExposure",R.toneMappingExposure),Nt.needsLights&&Rh(ke,ci),St&&B.fog===!0&&ft.refreshFogUniforms(ke,St),ft.refreshMaterialUniforms(ke,B,at,Pt,T.state.transmissionRenderTarget[y.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){const we=M;let Oe=0;for(const Cn of T.state.lightProbeGridArray)Cn.texture!==null&&(we.textures[Oe]=Cn.texture,we.min[Oe]=Cn.boundingBox.min,we.max[Oe]=Cn.boundingBox.max,we.resolution[Oe]=Cn.resolution,Oe++);for(const Cn in we)we[Cn].length=Oe;ke.probesSH.value=we.textures,ke.probesMin.value=we.min,ke.probesMax.value=we.max,ke.probesResolution.value=we.resolution}mr.upload(N,Xa(Nt),ke,Wt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(mr.upload(N,Xa(Nt),ke,Wt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&le.setValue(N,"center",G.center),le.setValue(N,"modelViewMatrix",G.modelViewMatrix),le.setValue(N,"normalMatrix",G.normalMatrix),le.setValue(N,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){const we=B.uniformsGroups;for(let Oe=0,Cn=we.length;Oe<Cn;Oe++){const $a=we[Oe];Ot.update($a,Xe),Ot.bind($a,Xe)}}return Xe}function Rh(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Ch(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(y,I,W){const B=Gt.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Gt.get(y.texture).__webglTexture=I,Gt.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){const W=Gt.get(y);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,W=0){nt=y,Y=I,H=W;let B=null,G=!1,St=!1;if(y){const xt=Gt.get(y);if(xt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(N.FRAMEBUFFER,xt.__webglFramebuffer),et.copy(y.viewport),At.copy(y.scissor),Bt=y.scissorTest,vt.viewport(et),vt.scissor(At),vt.setScissorTest(Bt),X=-1;return}else if(xt.__webglFramebuffer===void 0)Wt.setupRenderTarget(y);else if(xt.__hasExternalTextures)Wt.rebindTextures(y,Gt.get(y.texture).__webglTexture,Gt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const qt=y.depthTexture;if(xt.__boundDepthTexture!==qt){if(qt!==null&&Gt.has(qt)&&(y.width!==qt.image.width||y.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(y)}}const Et=y.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(St=!0);const Ft=Gt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ft[I])?B=Ft[I][W]:B=Ft[I],G=!0):y.samples>0&&Wt.useMultisampledRTT(y)===!1?B=Gt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ft)?B=Ft[W]:B=Ft,et.copy(y.viewport),At.copy(y.scissor),Bt=y.scissorTest}else et.copy(Ht).multiplyScalar(at).floor(),At.copy(Qt).multiplyScalar(at).floor(),Bt=ne;if(W!==0&&(B=V),vt.bindFramebuffer(N.FRAMEBUFFER,B)&&vt.drawBuffers(y,B),vt.viewport(et),vt.scissor(At),vt.setScissorTest(Bt),G){const xt=Gt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,xt.__webglTexture,W)}else if(St){const xt=I;for(let Et=0;Et<y.textures.length;Et++){const Ft=Gt.get(y.textures[Et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Et,Ft.__webglTexture,W,xt)}}else if(y!==null&&W!==0){const xt=Gt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xt.__webglTexture,W)}X=-1};function qa(y){const I=Gt.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=ge.textureFormatReadable(y.format),I.__typeReadable=ge.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,W,B,G,St,Dt,xt=0){if(!(y&&y.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt],Array.isArray(Et)&&(Et=Et[0])),Et){vt.bindFramebuffer(N.FRAMEBUFFER,Et);try{const Ft=y.textures[xt],qt=Ft.format,re=Ft.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt);const It=qa(Ft);if(It.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-B&&W>=0&&W<=y.height-G&&N.readPixels(I,W,B,G,ct.convert(qt),ct.convert(re),St)}finally{const Ft=nt!==null?Gt.get(nt).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(y,I,W,B,G,St,Dt,xt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt],Array.isArray(Et)&&(Et=Et[0])),Et)if(I>=0&&I<=y.width-B&&W>=0&&W<=y.height-G){vt.bindFramebuffer(N.FRAMEBUFFER,Et);const Ft=y.textures[xt],qt=Ft.format,re=Ft.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt);const It=qa(Ft);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.bufferData(N.PIXEL_PACK_BUFFER,St.byteLength,N.STREAM_READ),N.readPixels(I,W,B,G,ct.convert(qt),ct.convert(re),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const Le=nt!==null?Gt.get(nt).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,Le);const Me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await dd(N,Me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,St),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(oe),N.deleteSync(Me),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,W=0){const B=Math.pow(2,-W),G=Math.floor(y.image.width*B),St=Math.floor(y.image.height*B),Dt=I!==null?I.x:0,xt=I!==null?I.y:0;Wt.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Dt,xt,G,St),vt.unbindTexture()},this.copyTextureToTexture=function(y,I,W=null,B=null,G=0,St=0){let Dt,xt,Et,Ft,qt,re,It,oe,Le;const Me=y.isCompressedTexture?y.mipmaps[St]:y.image;if(W!==null)Dt=W.max.x-W.min.x,xt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Ft=W.min.x,qt=W.min.y,re=W.isBox3?W.min.z:0;else{const le=Math.pow(2,-G);Dt=Math.floor(Me.width*le),xt=Math.floor(Me.height*le),y.isDataArrayTexture?Et=Me.depth:y.isData3DTexture?Et=Math.floor(Me.depth*le):Et=1,Ft=0,qt=0,re=0}B!==null?(It=B.x,oe=B.y,Le=B.z):(It=0,oe=0,Le=0);const _e=ct.convert(I.format),We=ct.convert(I.type);let Nt;I.isData3DTexture?(Wt.setTexture3D(I,0),Nt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Wt.setTexture2DArray(I,0),Nt=N.TEXTURE_2D_ARRAY):(Wt.setTexture2D(I,0),Nt=N.TEXTURE_2D),vt.activeTexture(N.TEXTURE0),vt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),vt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),vt.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const Qe=vt.getParameter(N.UNPACK_ROW_LENGTH),de=vt.getParameter(N.UNPACK_IMAGE_HEIGHT),li=vt.getParameter(N.UNPACK_SKIP_PIXELS),Xe=vt.getParameter(N.UNPACK_SKIP_ROWS),Us=vt.getParameter(N.UNPACK_SKIP_IMAGES);vt.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),vt.pixelStorei(N.UNPACK_SKIP_ROWS,qt),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,re);const qn=y.isDataArrayTexture||y.isData3DTexture,ci=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){const le=Gt.get(y),ke=Gt.get(I),un=Gt.get(le.__renderTarget),we=Gt.get(ke.__renderTarget);vt.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Oe=0;Oe<Et;Oe++)qn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.get(y).__webglTexture,G,re+Oe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.get(I).__webglTexture,St,Le+Oe)),N.blitFramebuffer(Ft,qt,Ft+Dt,qt+xt,It,oe,It+Dt,oe+xt,N.DEPTH_BUFFER_BIT,N.NEAREST);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Gt.has(y)){const le=Gt.get(y),ke=Gt.get(I);vt.bindFramebuffer(N.READ_FRAMEBUFFER,P),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let un=0;un<Et;un++)qn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,le.__webglTexture,G,re+un):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,le.__webglTexture,G),ci?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.__webglTexture,St,Le+un):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,St),G!==0?N.blitFramebuffer(Ft,qt,Ft+Dt,qt+xt,It,oe,It+Dt,oe+xt,N.COLOR_BUFFER_BIT,N.NEAREST):ci?N.copyTexSubImage3D(Nt,St,It,oe,Le+un,Ft,qt,Dt,xt):N.copyTexSubImage2D(Nt,St,It,oe,Ft,qt,Dt,xt);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ci?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Nt,St,It,oe,Le,Dt,xt,Et,_e,We,Me.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,St,It,oe,Le,Dt,xt,Et,_e,Me.data):N.texSubImage3D(Nt,St,It,oe,Le,Dt,xt,Et,_e,We,Me):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,St,It,oe,Dt,xt,_e,We,Me.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,St,It,oe,Me.width,Me.height,_e,Me.data):N.texSubImage2D(N.TEXTURE_2D,St,It,oe,Dt,xt,_e,We,Me);vt.pixelStorei(N.UNPACK_ROW_LENGTH,Qe),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,li),vt.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,Us),St===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Nt),vt.unbindTexture()},this.initRenderTarget=function(y){Gt.get(y).__webglFramebuffer===void 0&&Wt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Wt.setTextureCube(y,0):y.isData3DTexture?Wt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Wt.setTexture2DArray(y,0):Wt.setTexture2D(y,0),vt.unbindTexture()},this.resetState=function(){Y=0,H=0,nt=null,vt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const Fg='"LXGW WenKai TC", "BiauKai", "DFKai-SB", "PingFang TC", "Hiragino Maru Gothic ProN", "Microsoft JhengHei", serif',vh=16446954,Ug=6046773;let Bi=null;function tc(){if(Bi)return Bi;const s=256,t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=n.data,r=(l,c,h)=>{let d=l*374761393+c*668265263+h*1442695041|0;return d=(d^d>>>13)*1274126177,((d^d>>>16)>>>0)/4294967295},o=(l,c,h,d)=>{const u=l*h,f=c*h,m=Math.floor(u),x=Math.floor(f),p=u-m,g=f-x,v=p*p*(3-2*p),E=g*g*(3-2*g),M=(m%h+h)%h,w=(x%h+h)%h,T=(M+1)%h,_=(w+1)%h,b=r(M,w,d),D=r(T,w,d),R=r(M,_,d),C=r(T,_,d);return b+(D-b)*v+(R-b)*E+(b-D-R+C)*v*E};for(let l=0;l<s;l++){const c=l/s;for(let h=0;h<s;h++){const d=h/s,u=o(d,c,32,11),f=o(d,c,64,29),m=o(d*1,c*.5,48,53),x=Math.min(1,Math.max(0,u*.5+f*.32+m*.18)),p=o(d,c,4,71),g=o(d,c,8,97),v=o(d,c,16,131),E=Math.min(1,Math.max(0,p*.52+g*.31+v*.17)),M=o(d,c,12,163),w=o(d,c,24,199),T=Math.min(1,Math.max(0,M*.62+w*.38)),_=(l*s+h)*4;i[_]=Math.round(x*255),i[_+1]=Math.round(E*255),i[_+2]=Math.round(T*255),i[_+3]=255}}e.putImageData(n,0,0);const a=new qi(t);return a.wrapS=vs,a.wrapT=vs,a.generateMipmaps=!1,a.minFilter=ye,a.magFilter=ye,a.needsUpdate=!0,a.userData.keepAlive=!0,Bi=a,a}function Og(){if(Bi){try{Bi.dispose()}catch{}Bi=null}}const Bg=`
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
`,kg=`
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
`;function zg(s){const t=new Xt(s),e={h:0,s:0,l:0};return t.getHSL(e),e.l>.18&&e.l<.96&&(e.s=Math.min(e.s,.72)*.92+.04,e.l=Math.min(.92,e.l*.94+.06)),t.setHSL(e.h,e.s,e.l),t}function cn(s,t={}){const e=t.rawColor?new Xt(s):zg(s),n=new Xt(t.paperColor??vh),i=new Xt(t.inkColor??Ug),r=t.opacity??1,o=!!(t.transparent||r<.99),a=t.emissiveIntensity??t.glow??0,l=new oi({uniforms:{uColor:{value:e},uPaperColor:{value:n},uInkColor:{value:i},uLightDir:{value:new U(.45,.72,.82).normalize()},uPaperTex:{value:tc()},uOpacity:{value:r},uInkStrength:{value:t.inkStrength??.68},uWashLift:{value:t.washLift??.34},uEdgePool:{value:t.edgePool??.48},uGlow:{value:a},uPaperScale:{value:t.paperScale??.28}},vertexShader:Bg,fragmentShader:kg,transparent:o,depthWrite:t.depthWrite??!o,side:t.side??ni}),c=new Xt(t.emissive??s);Object.defineProperty(l,"color",{get:()=>l.uniforms.uColor.value,set:d=>{l.uniforms.uColor.value.set(d)}}),Object.defineProperty(l,"emissive",{get:()=>c,set:d=>c.set(d)}),Object.defineProperty(l,"emissiveIntensity",{get:()=>l.uniforms.uGlow.value,set:d=>{l.uniforms.uGlow.value=d}}),Object.defineProperty(l,"opacity",{get:()=>l.uniforms.uOpacity.value,set:d=>{l.uniforms.uOpacity.value=d}});const h=l.clone.bind(l);return l.clone=()=>{const d=h();return d.uniforms=ih.clone(l.uniforms),d.uniforms.uPaperTex.value=tc(),Object.defineProperty(d,"opacity",{get:()=>d.uniforms.uOpacity.value,set:u=>{d.uniforms.uOpacity.value=u}}),d},l}function Gg(s,t,e,n=48,i=38,r=-4.8,{isNight:o=!1,washes:a=[]}={}){const c=document.createElement("canvas");c.width=512,c.height=512;const h=c.getContext("2d"),d=h.createLinearGradient(0,0,0,512);d.addColorStop(0,s),d.addColorStop(.55,t),d.addColorStop(1,e),h.fillStyle=d,h.fillRect(0,0,512,512);const u=o?[[.2,.25,.48,"rgba(62, 92, 168, 0.36)"],[.78,.22,.44,"rgba(92, 76, 158, 0.32)"],[.5,.65,.56,"rgba(42, 78, 138, 0.28)"],[.15,.8,.42,"rgba(72, 64, 130, 0.25)"]]:[[.18,.2,.46,"rgba(255, 252, 242, 0.44)"],[.82,.26,.44,"rgba(255, 248, 232, 0.38)"],[.5,.45,.52,"rgba(255, 253, 245, 0.32)"],[.24,.78,.42,"rgba(246, 232, 206, 0.26)"],[.76,.82,.45,"rgba(235, 244, 224, 0.24)"]],f=a.length?a:u;for(const[w,T,_,b]of f){const D=w*512,R=T*512,C=_*512,F=h.createRadialGradient(D,R,C*.08,D,R,C);F.addColorStop(0,b),F.addColorStop(.7,b),F.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=F,h.fillRect(0,0,512,512)}h.save();for(let w=0;w<9;w++){const T=w/9*512+w*37%24,_=28+w%3*18;h.fillStyle=o?`rgba(${45+w%3*18}, ${64+w%2*20}, ${130+w%3*16}, 0.08)`:`rgba(255, 250, 240, ${.09+w%2*.05})`,h.beginPath(),h.ellipse(512*(.2+w*29%60/100),T,512*.55,_,(w%3-1)*.05,0,Math.PI*2),h.fill()}h.restore();const m=h.getImageData(0,0,512,512),x=m.data,p=o?10:12;let g=1337;for(let w=0;w<512;w++)for(let T=0;T<512;T++){g=g*1664525+1013904223>>>0;const _=((g>>>24)/255-.5)*p,b=Math.sin(T*.18+Math.sin(w*.07))*Math.cos(w*.22)*(o?3.5:4.5),D=_+b,R=(w*512+T)*4;x[R]=Math.min(255,Math.max(0,x[R]+D)),x[R+1]=Math.min(255,Math.max(0,x[R+1]+D*.96)),x[R+2]=Math.min(255,Math.max(0,x[R+2]+D*.88))}h.putImageData(m,0,0);const v=new qi(c);v.colorSpace=ze,v.generateMipmaps=!1,v.minFilter=ye,v.magFilter=ye;const E=new Ae({map:v,depthWrite:!1,toneMapped:!1}),M=new O(new Ce(n,i),E);return M.position.z=r,M}function Hg(s,{bg:t="#FFFDF7",border:e="#B69578",color:n="#523A2B",canvasW:i=256,canvasH:r=96,worldW:o=1.6,worldH:a=.6,fontSize:l=44}={}){const c=document.createElement("canvas");c.width=i,c.height=r;const h=c.getContext("2d"),d=(x,p={})=>{const g=p.bg||t,v=p.border||e,E=p.color||n;h.clearRect(0,0,i,r);const M=9,w=(r-M*2)/2;h.beginPath(),h.roundRect(M-3,M-2,i-M*2+6,r-M*2+5,w+3),h.fillStyle="rgba(138, 108, 82, 0.14)",h.fill(),h.beginPath(),h.roundRect(M,M,i-M*2,r-M*2,w),h.fillStyle=g,h.fill();const T=h.createLinearGradient(0,M,0,r-M);T.addColorStop(0,"rgba(255, 255, 255, 0.35)"),T.addColorStop(1,"rgba(196, 168, 134, 0.12)"),h.fillStyle=T,h.fill(),h.lineWidth=5,h.strokeStyle=v,h.stroke(),h.beginPath(),h.roundRect(M+5,M+5,i-(M+5)*2,r-(M+5)*2,Math.max(8,w-5)),h.lineWidth=1.6,h.strokeStyle="rgba(122, 92, 68, 0.32)",h.stroke(),h.fillStyle=E,h.font=`900 ${l}px ${Fg}`,h.textAlign="center",h.textBaseline="middle",h.fillText(x,i/2,r/2+2)};d(s);const u=new qi(c);u.colorSpace=ze,u.generateMipmaps=!1,u.minFilter=ye,u.magFilter=ye;const f=new Ae({map:u,transparent:!0,depthWrite:!1,toneMapped:!1}),m=new O(new Ce(o,a),f);return m.userData.updateText=(x,p)=>{d(x,p),u.needsUpdate=!0},m}function Vg(s=.22){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,5,32,32,29);n.addColorStop(0,`rgba(94, 84, 112, ${s})`),n.addColorStop(.65,`rgba(94, 84, 112, ${s*.58})`),n.addColorStop(.84,`rgba(82, 72, 102, ${s*.32})`),n.addColorStop(1,"rgba(94, 84, 112, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new qi(t);return i.generateMipmaps=!1,i.minFilter=ye,i.magFilter=ye,new Ae({map:i,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1})}function Tt(s,t={}){return cn(s,t)}function La(s,{skyColor:t=15398138,fogNear:e=28,fogFar:n=68}={}){s.background=new Xt(t),s.fog=new ba(t,e,n);const i=new rh(16776693,13230014,1.25);i.position.set(0,20,0),s.add(i);const r=new Sr(16775138,1.2);r.position.set(10,18,12),s.add(r);const o=new Sr(13164530,.45);return o.position.set(-10,8,-10),s.add(o),{hemi:i,sun:r,rim:o}}function Cr(s=.22){return Vg(s)}function kt(s,t,e,n=.14){const i=Math.min(n,s*.35,t*.35,e*.35),r=Math.max(.005,s/2-i),o=Math.max(.005,t/2-i),a=Math.min(i*.5,r*.8,o*.8),l=new Is;l.moveTo(-r+a,-o),l.lineTo(r-a,-o),l.quadraticCurveTo(r,-o,r,-o+a),l.lineTo(r,o-a),l.quadraticCurveTo(r,o,r-a,o),l.lineTo(-r+a,o),l.quadraticCurveTo(-r,o,-r,o-a),l.lineTo(-r,-o+a),l.quadraticCurveTo(-r,-o,-r+a,-o);const c=Math.max(.01,e-i*2),h=new _i(l,{depth:c,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:i,bevelThickness:i,curveSegments:4});return h.center(),h}function Pr(s=.55,t=.27,e=.18){const n=new Is;for(let r=0;r<10;r++){const o=r*Math.PI/5+Math.PI/2,a=r%2===0?s:t,l=Math.cos(o)*a,c=Math.sin(o)*a;r===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();const i=new _i(n,{depth:e,bevelEnabled:!0,bevelThickness:.08,bevelSize:.07,bevelSegments:3});return i.center(),i}function Mi(s=1){const t=new Ct,e=cn(16776696,{rawColor:!0,inkStrength:.22,washLift:.52,edgePool:.22,paperColor:vh}),n=[[0,.25,0,.72],[-.65,.05,.05,.52],[.65,.05,-.05,.54],[-.25,-.08,.35,.42],[.3,-.08,-.3,.42]],i=new ve(1,14,12);return n.forEach(([r,o,a,l])=>{const c=new O(i,e);c.position.set(r,o,a),c.scale.set(l*1.05,l*.88,l),t.add(c)}),t.scale.setScalar(s),t}function Lr(s=1,t=7788146){const e=new Ct,n=Tt(11564360),i=Tt(t),r=Tt(16737394,{}),o=new O(new jt(.14,.2,.72,14),n);o.position.y=.36,o.castShadow=!0,o.receiveShadow=!0,e.add(o);const a=new ve(1,14,12);return[[0,1.05,0,.46],[-.3,.86,.14,.34],[.3,.86,-.1,.34],[.05,.86,-.28,.32],[-.08,.88,.3,.3]].forEach(([l,c,h,d])=>{const u=new O(a,i);u.position.set(l,c,h),u.scale.setScalar(d),u.castShadow=!0,u.receiveShadow=!0,e.add(u)}),[[-.26,.96,.32],[.32,1.02,.2],[.02,1.24,.3]].forEach(([l,c,h])=>{const d=new O(a,r);d.position.set(l,c,h),d.scale.setScalar(.1),d.castShadow=!0,e.add(d)}),e.scale.setScalar(s),e}class xn{constructor(t,e=90){this.group=new Ct,t.add(this.group),this.starGeo=Pr(.16,.08,.05),this.dotGeo=new ve(.11,10,8),this.palette=[15235724,15911012,8175072,11440089,8307844,15440738,16775398],this.mats=this.palette.map(n=>cn(n,{glow:.22,inkStrength:.42,washLift:.35})),this.pool=[],this.active=[];for(let n=0;n<e;n++){const i=n%2===0,r=new O(i?this.starGeo:this.dotGeo,this.mats[n%this.mats.length]);r.visible=!1,this.group.add(r),this.pool.push({mesh:r,vx:0,vy:0,vz:0,vrx:0,vry:0,life:0,maxLife:1,baseScale:1})}}burst(t,e,n,{count:i=18,speed:r=4.5,upBoost:o=4.2,scale:a=1}={}){for(let l=0;l<i;l++){const c=this.pool.length>0?this.pool.pop():this.active.shift();if(!c)break;const h=Math.PI*2*l/i+(Math.random()-.5)*.4,d=r*(.45+Math.random()*.75);c.mesh.position.set(t,e,n),c.mesh.rotation.set(Math.random()*6,Math.random()*6,0),c.baseScale=a*(.7+Math.random()*.65),c.mesh.scale.setScalar(c.baseScale),c.mesh.visible=!0,c.vx=Math.cos(h)*d,c.vz=Math.sin(h)*d,c.vy=o*(.6+Math.random()*.7),c.vrx=(Math.random()-.5)*9,c.vry=(Math.random()-.5)*9,c.life=0,c.maxLife=.75+Math.random()*.45,this.active.push(c)}}update(t){for(let e=this.active.length-1;e>=0;e--){const n=this.active[e];n.life+=t;const i=n.life/n.maxLife;if(i>=1){n.mesh.visible=!1,this.active.splice(e,1),this.pool.push(n);continue}n.vy-=11.5*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.vrx*t,n.mesh.rotation.y+=n.vry*t;const r=n.baseScale*(i>.6?Math.max(.01,(1-i)/.4):1);n.mesh.scale.setScalar(r)}}}function Ve(s){if(!s)return;const t=new Set,e=new Set,n=new Set,i=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"];s.traverse(r=>{r.geometry&&!t.has(r.geometry)&&(t.add(r.geometry),r.geometry.dispose()),r.material&&(Array.isArray(r.material)?r.material:[r.material]).forEach(a=>{if(!(!a||e.has(a))){e.add(a);for(const l of i){const c=a[l];c&&!c.userData?.keepAlive&&!n.has(c)&&(n.add(c),c.dispose())}a.dispose()}}),r.shadow&&(r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null),r.shadow.mapPass&&(r.shadow.mapPass.dispose(),r.shadow.mapPass=null))})}const Mh={bear:{sharedKey:"bearIdle",url:"./assets/bear-idle.webp"},bear_open:{sharedKey:"bearOpen",url:"./assets/bear-open.webp"},bear_happy:{sharedKey:"bearHappy",url:"./assets/bear-happy.webp"},cat:{sharedKey:"cat",url:"./assets/animal-cat.webp"},dog:{sharedKey:"dog",url:"./assets/animal-dog.webp"},frog:{sharedKey:"frog",url:"./assets/animal-frog.webp"},duck:{sharedKey:"duck",url:"./assets/animal-duck.webp"},bunny:{sharedKey:"bunny",url:"./assets/animal-bunny.webp"},strawberry:{sharedKey:"foodStrawberry",url:"./assets/food-strawberry.webp"},apple:{sharedKey:"foodApple",url:"./assets/food-apple.webp"},banana:{sharedKey:"foodBanana",url:"./assets/food-banana.webp"},watermelon:{sharedKey:"foodWatermelon",url:"./assets/food-watermelon.webp"},cupcake:{sharedKey:"foodCupcake",url:"./assets/food-cupcake.webp"},cookie:{sharedKey:"foodCookie",url:"./assets/food-cookie.webp"},sun:{sharedKey:"sun",url:"./assets/sun.webp"},tree:{sharedKey:"spotTree",url:"./assets/spot-tree.webp"},barn:{sharedKey:"spotBarn",url:"./assets/spot-barn.webp"},bush:{sharedKey:"spotBush",url:"./assets/spot-bush.webp"},cloud:{sharedKey:"spotCloud",url:"./assets/spot-cloud.webp"},gift:{sharedKey:"spotGift",url:"./assets/spot-gift.webp"},mushroom:{sharedKey:"spotMushroom",url:"./assets/spot-mushroom.webp"}};let Sh={};const la=new Map,ar=new Map,Fi=new Map,fs=new Map,ps=new Map,ms=new Map,gs=new Map;function Wg(s={}){Sh=s||{}}function Dr(s){const t=Mh[s];if(!t)return null;const e=la.get(s);if(e&&e.complete&&e.naturalWidth>0)return e;const n=Sh[t.sharedKey];return n&&n.complete&&n.naturalWidth>0?(la.set(s,n),n):null}function Da(s,t){const e=Dr(s);if(e){t(e);return}const n=Mh[s];if(!n)return;let i=ar.get(s);if(i)i.callbacks.push(t);else{const r=[t],o=new Image;o.decoding="async",o.onload=()=>{la.set(s,o),ar.delete(s);for(const a of r)try{a(o)}catch(l){console.error("Popup image callback failed:",s,l)}},o.onerror=()=>{ar.delete(s)},i={img:o,callbacks:r},ar.set(s,i),o.src=n.url}}function yh(s){for(const t of s)Dr(t)||Da(t,()=>{})}function Wi(s){const t=new qi(s);return t.colorSpace=ze,t.generateMipmaps=!1,t.minFilter=ye,t.magFilter=ye,t.needsUpdate=!0,t.userData.keepAlive=!0,t}function ec(s,t,e){const n=s.width,i=s.getContext("2d"),r=t.getContext("2d");if(i.clearRect(0,0,n,n),r.clearRect(0,0,n,n),!e||!e.naturalWidth)return;const o=n*.82,a=Math.min(o/e.naturalWidth,o/e.naturalHeight),l=e.naturalWidth*a,c=e.naturalHeight*a,h=(n-l)/2,d=(n-c)/2,u=document.createElement("canvas");u.width=n,u.height=n,u.getContext("2d").drawImage(e,h,d,l,c);const m=document.createElement("canvas");m.width=n,m.height=n;const x=m.getContext("2d");x.drawImage(u,0,0),x.globalCompositeOperation="source-in",x.fillStyle="#FFFDF7",x.fillRect(0,0,n,n);const p=document.createElement("canvas");p.width=n,p.height=n;const g=p.getContext("2d");g.drawImage(u,0,0),g.globalCompositeOperation="source-in",g.fillStyle="rgba(136, 108, 84, 0.42)",g.fillRect(0,0,n,n);const v=12,E=n*.028,M=n*.022;for(let _=0;_<v;_++){const b=_*Math.PI*2/v;i.drawImage(p,Math.cos(b)*E,Math.sin(b)*E)}for(let _=0;_<v;_++){const b=_*Math.PI*2/v;i.drawImage(m,Math.cos(b)*M,Math.sin(b)*M)}i.drawImage(e,h,d,l,c);const w=document.createElement("canvas");w.width=n,w.height=n;const T=w.getContext("2d");T.drawImage(u,0,0),T.globalCompositeOperation="source-in",T.fillStyle="rgba(104, 80, 62, 0.28)",T.fillRect(0,0,n,n),r.globalAlpha=.85;for(let _=0;_<8;_++){const b=_*Math.PI*2/8;r.drawImage(w,Math.cos(b)*(M*1.1),Math.sin(b)*(M*1.1))}r.globalAlpha=1}function bh(s){if(Fi.has(s))return Fi.get(s);const t=256,e=document.createElement("canvas");e.width=t,e.height=t;const n=document.createElement("canvas");n.width=t,n.height=t;const i=Wi(e),r=Wi(n),o={frontTex:i,shadowTex:r};Fi.set(s,o);const a=Dr(s);return a?(ec(e,n,a),i.needsUpdate=!0,r.needsUpdate=!0):Da(s,l=>{Fi.get(s)===o&&(ec(e,n,l),i.needsUpdate=!0,r.needsUpdate=!0)}),o}function Ir(s,t=1,{baseSize:e=2.02}={}){const n=new Ct,{frontTex:i,shadowTex:r}=bh(s),o=new Ce(e,e),a=new Ae({map:r,transparent:!0,depthWrite:!1,toneMapped:!1,side:Se}),l=new O(o,a);l.position.set(.045,-.055,-.055),n.add(l);const c=new Ae({map:i,transparent:!0,alphaTest:.03,depthWrite:!0,toneMapped:!1,side:Se}),h=new O(o,c);return h.position.z=.025,n.add(h),n.scale.setScalar(t),n.userData.standee={frontMesh:h,shadowMesh:l,frontMat:c,shadowMat:a},n}function Xg(s=1){yh(["bear_open","bear_happy"]);const t=Ir("bear",s,{baseSize:2.08}),{frontMat:e,shadowMat:n}=t.userData.standee,i=r=>{const o=r==="open"?"bear_open":r==="happy"?"bear_happy":"bear",{frontTex:a,shadowTex:l}=bh(o);e.map=a,e.needsUpdate=!0,n.map=l,n.needsUpdate=!0};return t.userData.rig={setMood:i},t}function nc(s,t,e){const n=s.width,i=s.getContext("2d");if(i.clearRect(0,0,n,n),!t||!t.naturalWidth)return;const r=n*.82,o=Math.min(r/t.naturalWidth,r/t.naturalHeight),a=t.naturalWidth*o,l=t.naturalHeight*o,c=(n-a)/2,h=(n-l)/2;i.drawImage(t,c,h,a,l),i.globalCompositeOperation="source-in";const d=new Xt(e),u=Math.round(d.r*255),f=Math.round(d.g*255),m=Math.round(d.b*255),x=i.createRadialGradient(n*.42,n*.38,n*.08,n*.5,n*.52,n*.52);x.addColorStop(0,`rgba(${Math.min(255,u+32)}, ${Math.min(255,f+26)}, ${Math.min(255,m+36)}, 0.78)`),x.addColorStop(.65,`rgba(${u}, ${f}, ${m}, 0.88)`),x.addColorStop(1,`rgba(${Math.max(0,u-24)}, ${Math.max(0,f-22)}, ${Math.max(0,m-18)}, 0.94)`),i.fillStyle=x,i.fillRect(0,0,n,n),i.globalCompositeOperation="source-atop";const p=[[.34,.36,.24,`rgba(${Math.min(255,u+48)}, ${Math.min(255,f+42)}, ${Math.min(255,m+52)}, 0.25)`],[.66,.62,.28,`rgba(${Math.max(0,u-28)}, ${Math.max(0,f-24)}, ${Math.max(0,m-16)}, 0.26)`],[.52,.28,.22,`rgba(${Math.min(255,u+24)}, ${Math.min(255,f+16)}, ${Math.min(255,m+38)}, 0.22)`]];for(const[g,v,E,M]of p){const w=i.createRadialGradient(g*n,v*n,4,g*n,v*n,E*n);w.addColorStop(0,M),w.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=w,i.fillRect(0,0,n,n)}i.globalCompositeOperation="source-over"}function Yg(s,t=1,e=6049658,{baseSize:n=2.02}={}){const i=`${s}_${e}`;let r=fs.get(i);if(!r){const h=document.createElement("canvas");h.width=256,h.height=256,r=Wi(h),fs.set(i,r);const d=Dr(s);d?(nc(h,d,e),r.needsUpdate=!0):Da(s,u=>{fs.get(i)===r&&(nc(h,u,e),r.needsUpdate=!0)})}const o=new Ct,a=new Ae({map:r,transparent:!0,depthWrite:!1,toneMapped:!1,side:Se}),l=new O(new Ce(n,n),a);return o.add(l),o.scale.setScalar(t),o}function qg(s,t){const e=`${s}_${t?"f":"c"}`;if(ps.has(e))return ps.get(e);const n=256,i=document.createElement("canvas");i.width=n,i.height=n;const r=i.getContext("2d"),o=n/2,a=n/2,l=n*.44,c=new Xt(s),h={h:0,s:0,l:0};c.getHSL(h);const d=new Xt().setHSL(h.h,Math.min(.68,h.s*.85),.72),u=new Xt().setHSL((h.h+.28)%1,.62,.74),f=new Xt().setHSL((h.h+.62)%1,.66,.76),m=(v,E)=>`rgba(${Math.round(v.r*255)}, ${Math.round(v.g*255)}, ${Math.round(v.b*255)}, ${E})`;r.save(),r.beginPath(),r.arc(o,a,l,0,Math.PI*2),r.clip();const x=r.createRadialGradient(o-l*.2,a-l*.24,l*.12,o,a,l);x.addColorStop(0,"rgba(255, 253, 248, 0.26)"),x.addColorStop(.58,m(d,.22)),x.addColorStop(.84,m(d,.56)),x.addColorStop(1,m(u,.72)),r.fillStyle=x,r.fillRect(0,0,n,n);const p=[[o-l*.46,a-l*.34,l*.72,d,.58],[o+l*.48,a-l*.14,l*.68,u,.52],[o-l*.08,a+l*.52,l*.74,f,.54],[o+l*.28,a+l*.44,l*.54,d,.42]];for(const[v,E,M,w,T]of p){const _=r.createRadialGradient(v,E,M*.06,v,E,M);_.addColorStop(0,m(w,T)),_.addColorStop(.62,m(w,T*.52)),_.addColorStop(1,m(w,0)),r.fillStyle=_,r.fillRect(0,0,n,n)}if(r.strokeStyle="rgba(255, 254, 250, 0.88)",r.lineCap="round",r.lineWidth=10,r.beginPath(),r.arc(o,a,l*.78,Math.PI*1.13,Math.PI*1.38),r.stroke(),r.lineWidth=5,r.strokeStyle="rgba(255, 254, 250, 0.72)",r.beginPath(),r.arc(o,a,l*.78,Math.PI*1.44,Math.PI*1.49),r.stroke(),r.lineWidth=6,r.strokeStyle="rgba(255, 252, 244, 0.48)",r.beginPath(),r.arc(o,a,l*.82,Math.PI*.16,Math.PI*.42),r.stroke(),t){const v=r.createRadialGradient(o-l*.3,a+l*.1,1,o-l*.3,a+l*.1,l*.15);v.addColorStop(0,"rgba(232, 134, 148, 0.52)"),v.addColorStop(1,"rgba(232, 134, 148, 0)"),r.fillStyle=v,r.fillRect(0,0,n,n);const E=r.createRadialGradient(o+l*.3,a+l*.1,1,o+l*.3,a+l*.1,l*.15);E.addColorStop(0,"rgba(232, 134, 148, 0.52)"),E.addColorStop(1,"rgba(232, 134, 148, 0)"),r.fillStyle=E,r.fillRect(0,0,n,n),r.fillStyle="#5C4435",r.beginPath(),r.arc(o-l*.18,a+l*.01,l*.045,0,Math.PI*2),r.arc(o+l*.18,a+l*.01,l*.045,0,Math.PI*2),r.fill(),r.strokeStyle="#5C4435",r.lineWidth=3.2,r.lineCap="round",r.beginPath(),r.arc(o,a+l*.05,l*.11,Math.PI*.18,Math.PI*.82),r.stroke()}r.restore(),r.beginPath(),r.arc(o,a,l,0,Math.PI*2),r.lineWidth=2.6,r.strokeStyle="rgba(108, 84, 68, 0.58)",r.stroke(),r.beginPath(),r.arc(o+.8,a-.6,l-2.2,.1,Math.PI*1.9),r.lineWidth=1.2,r.strokeStyle="rgba(130, 102, 84, 0.28)",r.stroke();const g=Wi(i);return ps.set(e,g),g}function $g(s){if(ms.has(s))return ms.get(s);const t=128,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),i=t/2,r=t/2;if(s==="star"){n.save(),n.translate(i,r),n.beginPath();for(let l=0;l<10;l++){const c=l*Math.PI/5-Math.PI/2,h=l%2===0?44:21,d=Math.cos(c)*h,u=Math.sin(c)*h;l===0?n.moveTo(d,u):n.lineTo(d,u)}n.closePath();const a=n.createRadialGradient(-8,-10,4,0,0,46);a.addColorStop(0,"#FFF8D8"),a.addColorStop(.55,"#F5CD64"),a.addColorStop(1,"#D49A35"),n.fillStyle=a,n.fill(),n.lineJoin="round",n.lineWidth=3.2,n.strokeStyle="#6B503B",n.stroke(),n.restore()}else if(s==="heart"){n.save(),n.translate(i,r+4);const a=36;n.beginPath(),n.moveTo(0,a*.86),n.bezierCurveTo(-a*1.42,-a*.02,-a*.9,-a*1.18,0,-a*.36),n.bezierCurveTo(a*.9,-a*1.18,a*1.42,-a*.02,0,a*.86),n.closePath();const l=n.createRadialGradient(-10,-14,4,0,0,46);l.addColorStop(0,"#FFE4EA"),l.addColorStop(.58,"#EC8A9C"),l.addColorStop(1,"#C95E72"),n.fillStyle=l,n.fill(),n.lineWidth=3.2,n.strokeStyle="#6B503B",n.stroke(),n.restore()}else{for(let a=0;a<5;a++){const l=a*Math.PI*2/5-Math.PI/2,c=i+Math.cos(l)*20,h=r+Math.sin(l)*20,d=n.createRadialGradient(c-3,h-3,2,c,h,19);d.addColorStop(0,"#FFF2F6"),d.addColorStop(.65,"#F2A3B8"),d.addColorStop(1,"#D67690"),n.beginPath(),n.ellipse(c,h,16,13,l,0,Math.PI*2),n.fillStyle=d,n.fill(),n.lineWidth=2.2,n.strokeStyle="rgba(107, 80, 59, 0.72)",n.stroke()}n.beginPath(),n.arc(i,r,12,0,Math.PI*2),n.fillStyle="#F5CF64",n.fill(),n.lineWidth=2.4,n.strokeStyle="#6B503B",n.stroke()}const o=Wi(e);return ms.set(s,o),o}function Kg(s,t=.75,e=null){const n=new Ct,i=t*2.22;if(e){const l=$g(e),c=new Ae({map:l,transparent:!0,depthWrite:!1,toneMapped:!1,side:Se}),h=new O(new Ce(t*1.15,t*1.15),c);h.position.set(0,-t*.04,-.02),n.add(h),n.userData.charm=h}const r=qg(s,!e),o=new Ae({map:r,transparent:!0,depthWrite:!1,toneMapped:!1,side:Se}),a=new O(new Ce(i,i),o);return a.position.z=.04,n.add(a),n}function ns(s){if(gs.has(s))return gs.get(s);const t=128,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),i=t/2,r=t/2;if(s==="bloom"){const a=[[0,0,42,.85],[-10,-8,30,.55],[13,-5,28,.52],[-6,12,29,.52],[11,10,26,.48]];for(const[c,h,d,u]of a){const f=n.createRadialGradient(i+c-4,r+h-4,2,i+c,r+h,d);f.addColorStop(0,`rgba(255,255,255,${u*.65})`),f.addColorStop(.55,`rgba(255,255,255,${u*.88})`),f.addColorStop(.84,`rgba(245,242,238,${u})`),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.beginPath(),n.arc(i+c,r+h,d,0,Math.PI*2),n.fill()}const l=[[i+38,r-28,4.5],[i-40,r+22,3.8],[i+28,r+36,3.2],[i-32,r-34,3]];n.fillStyle="rgba(255,255,255,0.72)";for(const[c,h,d]of l)n.beginPath(),n.arc(c,h,d,0,Math.PI*2),n.fill()}else if(s==="star"){const a=n.createRadialGradient(i,r,4,i,r,56);a.addColorStop(0,"rgba(255,255,255,0.72)"),a.addColorStop(.45,"rgba(255,255,255,0.28)"),a.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,t,t),n.save(),n.translate(i,r),n.beginPath();for(let c=0;c<10;c++){const h=c*Math.PI/5-Math.PI/2,d=c%2===0?42:18,u=Math.cos(h)*d,f=Math.sin(h)*d;c===0?n.moveTo(u,f):n.lineTo(u,f)}n.closePath();const l=n.createRadialGradient(-4,-6,3,0,0,44);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.68,"rgba(255,252,244,0.92)"),l.addColorStop(1,"rgba(240,234,220,0.85)"),n.fillStyle=l,n.fill(),n.lineJoin="round",n.lineWidth=2.6,n.strokeStyle="rgba(255,248,225,0.85)",n.stroke(),n.restore()}else if(s==="flower"){for(let l=0;l<5;l++){const c=l*Math.PI*2/5-Math.PI/2,h=i+Math.cos(c)*23,d=r+Math.sin(c)*23,u=n.createRadialGradient(h-3,d-3,2,h,d,24);u.addColorStop(0,"rgba(255,255,255,0.68)"),u.addColorStop(.62,"rgba(255,252,250,0.92)"),u.addColorStop(.9,"rgba(242,235,235,0.98)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.beginPath(),n.ellipse(h,d,21,16,c,0,Math.PI*2),n.fillStyle=u,n.fill(),n.lineWidth=1.5,n.strokeStyle="rgba(255,255,255,0.55)",n.stroke()}const a=n.createRadialGradient(i,r,2,i,r,14);a.addColorStop(0,"rgba(255,250,210,1)"),a.addColorStop(.7,"rgba(255,230,130,0.92)"),a.addColorStop(1,"rgba(255,220,120,0)"),n.fillStyle=a,n.beginPath(),n.arc(i,r,14,0,Math.PI*2),n.fill()}else if(s==="splash"){const a=n.createRadialGradient(i,r,3,i,r,56);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.36,"rgba(255,253,246,0.56)"),a.addColorStop(.75,"rgba(255,250,240,0.16)"),a.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,t,t),n.strokeStyle="rgba(255,255,255,0.88)",n.lineCap="round";for(let l=0;l<12;l++){const c=l*Math.PI*2/12+l%2*.08,h=14+l%3*4,d=44+l%2*14;n.lineWidth=l%2===0?3.5:2.2,n.beginPath(),n.moveTo(i+Math.cos(c)*h,r+Math.sin(c)*h),n.lineTo(i+Math.cos(c)*d,r+Math.sin(c)*d),n.stroke(),n.fillStyle="rgba(255,255,255,0.9)",n.beginPath(),n.arc(i+Math.cos(c)*(d+4),r+Math.sin(c)*(d+4),l%2===0?3.4:2.2,0,Math.PI*2),n.fill()}}else if(s==="moon"){const a=n.createRadialGradient(i,r,10,i,r,60);a.addColorStop(0,"rgba(255, 240, 178, 0.42)"),a.addColorStop(.65,"rgba(246, 218, 134, 0.14)"),a.addColorStop(1,"rgba(246, 218, 134, 0)"),n.fillStyle=a,n.fillRect(0,0,t,t),n.save(),n.translate(i,r),n.beginPath(),n.moveTo(18,-42),n.bezierCurveTo(-40,-38,-42,40,20,42),n.bezierCurveTo(-12,26,-12,-26,18,-42),n.closePath();const l=n.createRadialGradient(-14,-10,4,-4,0,50);l.addColorStop(0,"#FFF8D6"),l.addColorStop(.55,"#F5D274"),l.addColorStop(1,"#D6A13C"),n.fillStyle=l,n.fill(),n.lineWidth=2.8,n.strokeStyle="#6E5038",n.lineJoin="round",n.stroke(),n.strokeStyle="#5E4432",n.lineWidth=2.4,n.lineCap="round",n.beginPath(),n.arc(-14,-4,4.2,Math.PI*1.1,Math.PI*1.9),n.stroke(),n.beginPath(),n.arc(-2,-4,4.2,Math.PI*1.1,Math.PI*1.9),n.stroke(),n.beginPath(),n.arc(-8,4,5,Math.PI*.15,Math.PI*.85),n.stroke(),n.fillStyle="rgba(235, 146, 152, 0.52)",n.beginPath(),n.ellipse(-20,3,4.5,2.8,0,0,Math.PI*2),n.ellipse(4,3,4.5,2.8,0,0,Math.PI*2),n.fill(),n.restore()}const o=Wi(e);return gs.set(s,o),o}function Zg(){for(const{frontTex:s,shadowTex:t}of Fi.values()){try{s.dispose()}catch{}try{t.dispose()}catch{}}Fi.clear();for(const s of fs.values())try{s.dispose()}catch{}fs.clear();for(const s of ps.values())try{s.dispose()}catch{}ps.clear();for(const s of ms.values())try{s.dispose()}catch{}ms.clear();for(const s of gs.values())try{s.dispose()}catch{}gs.clear()}const lt="#5E4636",ic={star:`
    <path d="M12 2.4 L14.8 8.3 L21.2 9.1 L16.5 13.6 L17.7 20 L12 16.9 L6.3 20 L7.5 13.6 L2.8 9.1 L9.2 8.3 Z" fill="#F2C864" fill-opacity="0.82" stroke="${lt}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M12 4.6 L13.8 8.4 L11.4 10.6 Z" fill="#FFFDF5" fill-opacity="0.55"/>
  `,sparkle:`
    <path d="M12 2.2 Q12.8 9.2 19.8 10 Q12.8 10.8 12 17.8 Q11.2 10.8 4.2 10 Q11.2 9.2 12 2.2 Z" fill="#F2CD6B" fill-opacity="0.86" stroke="${lt}" stroke-width="1.35" stroke-linejoin="round"/>
    <circle cx="18.2" cy="17.5" r="2.1" fill="#E8939E" fill-opacity="0.78" stroke="${lt}" stroke-width="1.1"/>
    <circle cx="5.4" cy="4.8" r="1.4" fill="#8BC4DE" fill-opacity="0.82" stroke="${lt}" stroke-width="1"/>
  `,celebrate:`
    <path d="M5 19.5 L8.6 8.4 L15.6 15.4 Z" fill="#F2C864" fill-opacity="0.84" stroke="${lt}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M7.8 11.4 L12.6 16.2" stroke="#D97C84" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="15.8" cy="6.2" r="1.8" fill="#E68A84" fill-opacity="0.85" stroke="${lt}" stroke-width="1"/>
    <circle cx="19.6" cy="10.4" r="1.5" fill="#7FBBD9" fill-opacity="0.85" stroke="${lt}" stroke-width="1"/>
    <path d="M11.8 4.2 Q13.2 6.8 11.4 8.2" fill="none" stroke="#85BD82" stroke-width="1.5" stroke-linecap="round"/>
  `,heart:`
    <path d="M12 19.6 C7 16.2 3.5 12.8 3.5 8.8 C3.5 5.9 5.8 4 8.4 4 C10.1 4 11.3 4.9 12 6.2 C12.7 4.9 13.9 4 15.6 4 C18.2 4 20.5 5.9 20.5 8.8 C20.5 12.8 17 16.2 12 19.6 Z" fill="#E6858D" fill-opacity="0.85" stroke="${lt}" stroke-width="1.5" stroke-linejoin="round"/>
    <ellipse cx="8.2" cy="8.2" rx="1.6" ry="1.1" transform="rotate(-28 8.2 8.2)" fill="#FFFDF7" fill-opacity="0.65"/>
  `,puzzle:`
    <rect x="4" y="4" width="7.5" height="7.5" rx="2.4" fill="#E88D86" fill-opacity="0.82" stroke="${lt}" stroke-width="1.4"/>
    <circle cx="16.2" cy="7.8" r="3.8" fill="#82BDD9" fill-opacity="0.82" stroke="${lt}" stroke-width="1.4"/>
    <path d="M7.8 12.8 L11.5 19.6 L4 19.6 Z" fill="#92C789" fill-opacity="0.84" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M16.2 12.8 L17.4 15.4 L20.2 15.8 L18.2 17.6 L18.7 20.2 L16.2 18.8 L13.7 20.2 L14.2 17.6 L12.2 15.8 L15 15.4 Z" fill="#F0C76B" fill-opacity="0.86" stroke="${lt}" stroke-width="1.2" stroke-linejoin="round"/>
  `,sizes:`
    <circle cx="7.4" cy="14" r="4.8" fill="#DBA674" fill-opacity="0.82" stroke="${lt}" stroke-width="1.4"/>
    <circle cx="5.2" cy="9.4" r="1.8" fill="#DBA674" fill-opacity="0.82" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="9.6" cy="9.4" r="1.8" fill="#DBA674" fill-opacity="0.82" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="15.2" cy="15.2" r="3.4" fill="#E8BF86" fill-opacity="0.86" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="13.7" cy="12" r="1.3" fill="#E8BF86" fill-opacity="0.86" stroke="${lt}" stroke-width="1.2"/>
    <circle cx="16.8" cy="12" r="1.3" fill="#E8BF86" fill-opacity="0.86" stroke="${lt}" stroke-width="1.2"/>
    <circle cx="20.4" cy="16.6" r="2.1" fill="#F2D7A8" fill-opacity="0.9" stroke="${lt}" stroke-width="1.2"/>
  `,tram:`
    <path d="M12 2.8 L9.2 5.4 L14.8 5.4 Z" fill="none" stroke="${lt}" stroke-width="1.2" stroke-linejoin="round"/>
    <rect x="4" y="6.2" width="16" height="11" rx="3" fill="#FAF0DA" stroke="${lt}" stroke-width="1.4"/>
    <path d="M4 12.4 H20 V15.2 C20 16.4 19 17.2 17.8 17.2 H6.2 C5 17.2 4 16.4 4 15.2 Z" fill="#DE766A" fill-opacity="0.85" stroke="${lt}" stroke-width="1.3"/>
    <rect x="6.2" y="8" width="4.6" height="3.2" rx="0.8" fill="#F7DC88" stroke="${lt}" stroke-width="1"/>
    <rect x="13.2" y="8" width="4.6" height="3.2" rx="0.8" fill="#F7DC88" stroke="${lt}" stroke-width="1"/>
    <circle cx="8" cy="18.6" r="1.8" fill="#63534A" stroke="${lt}" stroke-width="1.1"/>
    <circle cx="16" cy="18.6" r="1.8" fill="#63534A" stroke="${lt}" stroke-width="1.1"/>
  `,paw:`
    <ellipse cx="12" cy="15.2" rx="4.6" ry="3.8" fill="#B59FD1" fill-opacity="0.82" stroke="${lt}" stroke-width="1.4"/>
    <circle cx="6.2" cy="10.4" r="2.1" fill="#B59FD1" fill-opacity="0.82" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="10" cy="7.6" r="2.1" fill="#B59FD1" fill-opacity="0.82" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="14.2" cy="7.6" r="2.1" fill="#B59FD1" fill-opacity="0.82" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="17.8" cy="10.4" r="2.1" fill="#B59FD1" fill-opacity="0.82" stroke="${lt}" stroke-width="1.3"/>
  `,bubble:`
    <circle cx="10.5" cy="12.5" r="6.6" fill="#9BD1E8" fill-opacity="0.48" stroke="${lt}" stroke-width="1.4"/>
    <path d="M7.2 9.4 A4.2 4.2 0 0 1 11.4 7.6" fill="none" stroke="#FFFDF7" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="17.4" cy="7.4" r="3.4" fill="#F0B0C4" fill-opacity="0.54" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="17.6" cy="17.4" r="2.2" fill="#F4D884" fill-opacity="0.58" stroke="${lt}" stroke-width="1.2"/>
  `,peek:`
    <path d="M4.2 17.6 C4 12.6 7.4 10.6 9.8 11.6 C11 8.8 15 8.8 16.2 11.6 C18.8 11 20.6 13.6 19.8 17.6 Z" fill="#96C78B" fill-opacity="0.82" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="10.4" cy="7.4" r="1.5" fill="#E8A972" stroke="${lt}" stroke-width="1.1"/>
    <circle cx="13.8" cy="7.4" r="1.5" fill="#E8A972" stroke="${lt}" stroke-width="1.1"/>
    <circle cx="12" cy="9.6" r="3" fill="#E8A972" fill-opacity="0.9" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="11.1" cy="9.4" r="0.6" fill="${lt}"/>
    <circle cx="12.9" cy="9.4" r="0.6" fill="${lt}"/>
  `,bear:`
    <circle cx="6.6" cy="7.2" r="2.7" fill="#D99F6C" fill-opacity="0.86" stroke="${lt}" stroke-width="1.4"/>
    <circle cx="17.4" cy="7.2" r="2.7" fill="#D99F6C" fill-opacity="0.86" stroke="${lt}" stroke-width="1.4"/>
    <circle cx="12" cy="13" r="6.8" fill="#E0AB79" fill-opacity="0.88" stroke="${lt}" stroke-width="1.5"/>
    <ellipse cx="12" cy="14.6" rx="2.7" ry="2.1" fill="#FFF4DE"/>
    <circle cx="9.6" cy="11.8" r="0.95" fill="${lt}"/>
    <circle cx="14.4" cy="11.8" r="0.95" fill="${lt}"/>
    <ellipse cx="12" cy="13.6" rx="1.1" ry="0.75" fill="${lt}"/>
    <circle cx="7.8" cy="13.8" r="1.2" fill="#E68B94" fill-opacity="0.58"/>
    <circle cx="16.2" cy="13.8" r="1.2" fill="#E68B94" fill-opacity="0.58"/>
  `,rainbow:`
    <path d="M3.5 17.5 A8.5 8.5 0 0 1 20.5 17.5" fill="none" stroke="#E58585" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M6.2 17.5 A5.8 5.8 0 0 1 17.8 17.5" fill="none" stroke="#F0C869" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M8.8 17.5 A3.2 3.2 0 0 1 15.2 17.5" fill="none" stroke="#7EB8D4" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M3.2 17.8 A8.8 8.8 0 0 1 20.8 17.8" fill="none" stroke="${lt}" stroke-width="0.9" stroke-linecap="round" opacity="0.55"/>
  `,flower:`
    <circle cx="12" cy="6.6" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${lt}" stroke-width="1.2"/>
    <circle cx="17.1" cy="10.3" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${lt}" stroke-width="1.2"/>
    <circle cx="15.2" cy="16.3" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${lt}" stroke-width="1.2"/>
    <circle cx="8.8" cy="16.3" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${lt}" stroke-width="1.2"/>
    <circle cx="6.9" cy="10.3" r="3.1" fill="#F0A5B6" fill-opacity="0.86" stroke="${lt}" stroke-width="1.2"/>
    <circle cx="12" cy="12" r="2.7" fill="#F5D26B" stroke="${lt}" stroke-width="1.2"/>
  `,firework:`
    <circle cx="12" cy="12" r="2.2" fill="#F5D26B" stroke="${lt}" stroke-width="1.1"/>
    <path d="M12 3.2 V7.4 M12 16.6 V20.8 M3.2 12 H7.4 M16.6 12 H20.8" stroke="#F0C66B" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M5.8 5.8 L8.6 8.6 M15.4 15.4 L18.2 18.2 M18.2 5.8 L15.4 8.6 M8.6 15.4 L5.8 18.2" stroke="#E894A8" stroke-width="1.7" stroke-linecap="round"/>
    <circle cx="12" cy="3" r="1.2" fill="#8CC4DE"/>
    <circle cx="21" cy="12" r="1.2" fill="#9BD192"/>
    <circle cx="12" cy="21" r="1.2" fill="#E894A8"/>
    <circle cx="3" cy="12" r="1.2" fill="#C4A6E0"/>
  `,bee:`
    <ellipse cx="9.6" cy="7.4" rx="2.8" ry="2.1" transform="rotate(-24 9.6 7.4)" fill="#EAF5FC" fill-opacity="0.9" stroke="${lt}" stroke-width="1.2"/>
    <ellipse cx="14.4" cy="7.4" rx="2.8" ry="2.1" transform="rotate(24 14.4 7.4)" fill="#EAF5FC" fill-opacity="0.9" stroke="${lt}" stroke-width="1.2"/>
    <ellipse cx="12" cy="13.4" rx="6.2" ry="4.6" fill="#F2CB63" fill-opacity="0.92" stroke="${lt}" stroke-width="1.4"/>
    <path d="M10.2 9.1 V17.7 M13.8 9.1 V17.7" stroke="${lt}" stroke-width="1.8"/>
    <circle cx="8" cy="12.6" r="0.8" fill="${lt}"/>
  `,tiger:`
    <circle cx="6.6" cy="7.2" r="2.5" fill="#E6A463" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="17.4" cy="7.2" r="2.5" fill="#E6A463" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="12" cy="13" r="6.6" fill="#EDA965" fill-opacity="0.9" stroke="${lt}" stroke-width="1.4"/>
    <path d="M12 6.8 V9.2 M9.8 7.4 L10.6 9.3 M14.2 7.4 L13.4 9.3" stroke="${lt}" stroke-width="1.3" stroke-linecap="round"/>
    <ellipse cx="12" cy="15" rx="2.6" ry="2" fill="#FFF5E2"/>
    <circle cx="9.6" cy="12" r="0.9" fill="${lt}"/>
    <circle cx="14.4" cy="12" r="0.9" fill="${lt}"/>
    <path d="M11 14.2 L12 15 L13 14.2" fill="none" stroke="${lt}" stroke-width="1.2" stroke-linecap="round"/>
  `,target:`
    <circle cx="12" cy="12" r="8.4" fill="#F9EFE0" stroke="${lt}" stroke-width="1.4"/>
    <circle cx="12" cy="12" r="5.6" fill="#E68A82" fill-opacity="0.72" stroke="${lt}" stroke-width="1.2"/>
    <circle cx="12" cy="12" r="2.4" fill="#F2C864" stroke="${lt}" stroke-width="1.2"/>
  `,refresh:`
    <path d="M18.6 10.6 A7 7 0 1 0 17.6 16.4" fill="none" stroke="${lt}" stroke-width="2" stroke-linecap="round"/>
    <path d="M15.2 10.8 H19.4 V6.6" fill="none" stroke="${lt}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  `,cube:`
    <path d="M12 3.8 L19.2 7.6 L12 11.4 L4.8 7.6 Z" fill="#F0B19E" fill-opacity="0.9" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M4.8 7.6 L12 11.4 V19.6 L4.8 15.8 Z" fill="#E38A7C" fill-opacity="0.88" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M19.2 7.6 L12 11.4 V19.6 L19.2 15.8 Z" fill="#C96D63" fill-opacity="0.85" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
  `,roof:`
    <path d="M12 4.2 L20.2 17.8 H3.8 Z" fill="#DE7E78" fill-opacity="0.86" stroke="${lt}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M12 6.8 L15.4 16.4 H12 Z" fill="#FFFDF5" fill-opacity="0.32"/>
  `,tower:`
    <path d="M7.5 8.2 H16.5 V19.4 H7.5 Z" fill="#A6C8DC" fill-opacity="0.85" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M6.4 8.2 L12 3.2 L17.6 8.2 Z" fill="#E3887F" fill-opacity="0.88" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="10.4" y="13.2" width="3.2" height="6.2" rx="1.6" fill="#FFF8E8" stroke="${lt}" stroke-width="1.2"/>
  `,arch:`
    <path d="M4.5 19.4 V11 C4.5 6.8 7.8 4.2 12 4.2 C16.2 4.2 19.5 6.8 19.5 11 V19.4 H15.2 V12.4 C15.2 10.6 13.8 9.2 12 9.2 C10.2 9.2 8.8 10.6 8.8 12.4 V19.4 Z" fill="#E8BE78" fill-opacity="0.88" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
  `,tree:`
    <rect x="10.3" y="13.8" width="3.4" height="6.2" rx="1.2" fill="#B5835A" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="12" cy="9.2" r="5.2" fill="#8EC484" fill-opacity="0.86" stroke="${lt}" stroke-width="1.4"/>
    <circle cx="8.2" cy="11.4" r="3.4" fill="#9FD194" fill-opacity="0.84" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="15.8" cy="11.4" r="3.4" fill="#82B87A" fill-opacity="0.84" stroke="${lt}" stroke-width="1.3"/>
    <circle cx="13.4" cy="8.4" r="1.1" fill="#E67A78"/>
  `,eraser:`
    <path d="M6.4 14.8 L14.2 6.6 C15 5.8 16.4 5.8 17.2 6.6 L19.4 8.8 C20.2 9.6 20.2 11 19.4 11.8 L12.4 19 H6.8 L4.8 17 C4.1 16.3 5.6 15.6 6.4 14.8 Z" fill="#F2B4BC" fill-opacity="0.88" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M11 10 L16 15" stroke="${lt}" stroke-width="1.3"/>
    <path d="M5 19 H19.2" stroke="${lt}" stroke-width="1.4" stroke-linecap="round"/>
  `,horn:`
    <path d="M4.6 13.4 L14.6 8.4 V16.8 L4.6 13.4 Z" fill="#F2C864" fill-opacity="0.88" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
    <ellipse cx="15.2" cy="12.6" rx="2.2" ry="4.4" fill="#E8A94A" fill-opacity="0.86" stroke="${lt}" stroke-width="1.4"/>
    <path d="M19 9.8 Q20.8 12.6 19 15.4" fill="none" stroke="#D97C6C" stroke-width="1.6" stroke-linecap="round"/>
  `,pointer:`
    <path d="M9.6 18.8 L6.2 13.8 C5.6 12.9 6.8 11.8 7.7 12.6 L9.4 14 V6.4 C9.4 5.3 11.2 5.3 11.2 6.4 V11.2 L12.4 10.6 C13.2 10.2 14.2 10.8 14.2 11.6 L15.4 11.2 C16.2 10.9 17.1 11.5 17.1 12.4 L17.6 15.8 C17.8 17.8 16.4 19.4 14.2 19.4 H11 C10.3 19.4 9.9 19.1 9.6 18.8 Z" fill="#F7DEC4" stroke="${lt}" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="10.3" cy="3.8" r="1.4" fill="#F2C864" fill-opacity="0.85"/>
  `},Jg=[["🧩","puzzle"],["⭐","star"],["✨","sparkle"],["🎉","celebrate"],["🐘","sizes"],["🚂","tram"],["🐾","paw"],["🙈","peek"],["🐻","bear"],["❤️","heart"],["🌈","rainbow"],["🌸","flower"],["🎆","firework"],["🐝","bee"],["🐯","tiger"],["🎯","target"],["🔄","refresh"],["🧱","cube"],["🔺","roof"],["🏛️","tower"],["🌉","arch"],["🌳","tree"],["🧹","eraser"],["📯","horn"],["👆","pointer"]];function $e(s,t=20){const e=ic[s]||ic.star;return`<svg class="wc-ico" viewBox="0 0 24 24" width="${t}" height="${t}" aria-hidden="true">${e}</svg>`}function fo(s,t=20){let e=String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");for(const[n,i]of Jg)e.includes(n)&&(e=e.split(n).join($e(i,t)));return e}const is=6,Fn=1.28,Qg=5,jg=[{id:"cube",label:"方塊",iconKey:"cube"},{id:"roof",label:"屋頂",iconKey:"roof"},{id:"cylinder",label:"圓塔",iconKey:"tower"},{id:"arch",label:"拱門",iconKey:"arch"},{id:"tree",label:"小樹",iconKey:"tree"},{id:"star",label:"星星",iconKey:"star"},{id:"eraser",label:"橡皮擦",iconKey:"eraser"}],sc=[{hex:14712456,css:"#E07E88",name:"薔薇紅"},{hex:7516879,css:"#72B2CF",name:"天青藍"},{hex:15582820,css:"#EDC664",name:"暖鵝黃"},{hex:8568195,css:"#82BD83",name:"草葉綠"},{hex:11243721,css:"#AB90C9",name:"薰衣草"},{hex:14915935,css:"#E3995F",name:"暖杏橘"}],lr=[{text:"任務：放上 5 個積木蓋房子！",check:s=>s.length>=5},{text:"任務：疊出 3 層高的高塔！",check:s=>s.some(t=>t.level>=2)},{text:"任務：種 2 棵小樹＋放 1 顆星星！",check:s=>s.filter(t=>t.shape==="tree").length>=2&&s.filter(t=>t.shape==="star").length>=1},{text:"任務：打造 10 個積木的夢幻城堡！",check:s=>s.length>=10}];class t_{constructor({domElement:t,hudEl:e,width:n,height:i}){this.domElement=t,this.hudEl=e,this.scene=new dn,this.camera=new en(42,n/i,.1,100),this.selectedShape="cube",this.selectedColor=sc[0].hex,this.missionIdx=0,this.missionDone=!1,this.yaw=Math.PI*.25,this.pitch=.64,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.distance=this._calcDistance(n,i),this.blocks=[],this.clouds=[],this.animatingBlocks=[],this.pickables=[],this.timers=[],this.destroyed=!1,this.raycaster=new Tr,this.time=0,this.dragState=null,this._buildWorld(),this._buildStarterVillage(),this._buildHud(),this._bindInput(),this._updateCamera(1)}_buildWorld(){La(this.scene,{skyColor:15266549,fogNear:28,fogFar:68}),this.bursts=new xn(this.scene,48),this.shadowMat=Cr(.32),this.shadowGeo=new Ce(1.38,1.38);const t=is*Fn+1.2,e=new O(kt(t*.94,1.3,t*.94,.42),Tt(13933674));e.position.y=-.82,this.scene.add(e);const n=new O(kt(t,.56,t,.26),Tt(9166975));n.position.y=-.26,this.scene.add(n);const i=new xe(Fn*.93,.12,Fn*.93),r=Tt(10873751),o=Tt(9823112),a=(is-1)*Fn/2;for(let l=0;l<is;l++)for(let c=0;c<is;c++){const h=new O(i,(l+c)%2===0?r:o);h.position.set(l*Fn-a,.02,c*Fn-a),h.userData={isTile:!0,gx:l,gz:c},this.scene.add(h),this.pickables.push(h)}[[-9,3.2,-7,1.15,.35],[9.5,4.2,-5,1,-.28],[-7.5,-1.5,8.5,.95,.24],[8.5,1.2,8.2,1.2,-.22]].forEach(([l,c,h,d,u],f)=>{const m=Mi(d);m.position.set(l,c,h),this.scene.add(m),this.clouds.push({mesh:m,baseY:c,spd:u,phase:f*1.4})}),this.geos={cube:kt(1.06,1.06,1.06,.16),roof:new Ds(.76,1.05,4),cylinder:new jt(.46,.48,1.06,20),star:Pr(.44,.22,.16)},this.geos.roof.rotateY(Math.PI/4)}_buildStarterVillage(){this._placeBlock(1,1,"cube",7261183,!0),this._placeBlock(1,1,"roof",16743315,!0),this._placeBlock(4,1,"tree",8119186,!0)}_gridToWorld(t,e){const n=(is-1)*Fn/2;return{x:t*Fn-n,z:e*Fn-n}}_createBlockMesh(t,e){const n=Tt(e);let i;if(t==="cube")i=new O(this.geos.cube,n),i.position.y=.53;else if(t==="roof")i=new O(this.geos.roof,n),i.position.y=.56;else if(t==="cylinder")i=new O(this.geos.cylinder,n),i.position.y=.53;else if(t==="arch"){i=new Ct;const a=kt(.32,.92,.86,.08),l=kt(1.06,.34,.9,.1),c=new O(a,n);c.position.set(-.36,.46,0);const h=new O(a,n);h.position.set(.36,.46,0);const d=new O(l,n);d.position.set(0,.88,0),[c,h,d].forEach(u=>{u.castShadow=!0,u.receiveShadow=!0,i.add(u)})}else if(t==="tree")i=Lr(.84);else if(t==="star"){i=new Ct;const a=new O(new jt(.06,.08,.55,10),Tt(16774368));a.position.y=.28;const l=new O(this.geos.star,Tt(16767050,{emissive:16755200,emissiveIntensity:.25}));l.position.y=.82,l.userData.spinStar=!0,a.castShadow=!0,l.castShadow=!0,i.add(a,l)}const r=new Ct,o=new O(this.shadowGeo,this.shadowMat);return o.rotation.x=-Math.PI/2,o.position.y=.015,o.raycast=()=>{},r.add(o,i),r}_getStackHeight(t,e){let n=-1;for(const i of this.blocks)i.gx===t&&i.gz===e&&i.level>n&&(n=i.level);return n+1}_placeBlock(t,e,n,i,r=!1){const o=this._getStackHeight(t,e);if(o>=Qg){st.playBoing(.85);return}const{x:a,z:l}=this._gridToWorld(t,e),c=.08+o*1.06,h=this._createBlockMesh(n,i);h.position.set(a,r?c:c+2.2,l);const d={gx:t,gz:e,level:o,shape:n,colorHex:i,mesh:h,targetY:c};h.traverse(u=>{u.userData.blockRecord=d}),this.scene.add(h),this.blocks.push(d),this.pickables.push(h),r||(this.animatingBlocks.push({record:d,t:0,startY:c+2.2}),st.playBlockPlace(o),this.bursts.burst(a,c+.35,l,{count:14,speed:3.4,upBoost:3.2,scale:.9}),this._checkMission())}_disposeBlockMesh(t){const e=new Set([...Object.values(this.geos||{}),this.shadowGeo]),n=new Set([this.shadowMat]),i=new Set,r=new Set;t.traverse(o=>{o.geometry&&!e.has(o.geometry)&&!i.has(o.geometry)&&(i.add(o.geometry),o.geometry.dispose()),o.material&&(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>{l&&!n.has(l)&&!r.has(l)&&(r.add(l),l.dispose())})})}_removeBlock(t){const e=this.blocks.indexOf(t);if(e===-1)return;this.blocks.splice(e,1);const n=this.pickables.indexOf(t.mesh);n!==-1&&this.pickables.splice(n,1);const i=t.mesh.position;this.bursts.burst(i.x,i.y+.4,i.z,{count:12,speed:3.2,upBoost:2.8,scale:.8}),this.scene.remove(t.mesh),this._disposeBlockMesh(t.mesh),st.playPop(2)}_checkMission(){if(this.missionDone)return;const t=lr[this.missionIdx];if(t&&t.check(this.blocks)){this.missionDone=!0,st.playCelebrate(),st.playVoice("blocks_goal",{force:!0}),this.bursts.burst(0,2.5,0,{count:40,speed:6.5,upBoost:6.5,scale:1.3});const e=this.hudEl.querySelector("#blocks-mission");e&&(e.classList.add("done"),e.innerHTML=`${$e("celebrate",20)}<span>任務完成！你好棒！</span>`);const n=setTimeout(()=>{if(this.destroyed)return;this.missionIdx=(this.missionIdx+1)%lr.length,this.missionDone=!1;const i=this.hudEl.querySelector("#blocks-mission");i&&(i.classList.remove("done"),i.innerHTML=`${$e("target",20)}<span>${lr[this.missionIdx].text}</span>`)},3600);this.timers.push(n)}}_buildHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top">
        <div id="blocks-mission" class="clay-pill mission-pill">${$e("target",20)}<span>${lr[0].text}</span></div>
        <button id="blocks-clear" class="clay-pill action-pill" type="button">${$e("refresh",18)}<span>重蓋</span></button>
      </div>
      <div class="hud3d-bottom blocks-dock">
        <div class="dock-row colors-row" id="blocks-colors">
          ${sc.map((t,e)=>`<button class="color-dot ${e===0?"active":""}" data-hex="${t.hex}" style="background:${t.css}" aria-label="${t.name}" type="button"></button>`).join("")}
        </div>
        <div class="dock-row shapes-row" id="blocks-shapes">
          ${jg.map((t,e)=>`<button class="shape-btn ${e===0?"active":""}" data-shape="${t.id}" type="button">
                <span class="shape-ico">${$e(t.iconKey,24)}</span>
                <span class="shape-txt">${t.label}</span>
              </button>`).join("")}
        </div>
      </div>
    `,this.hudEl.querySelector("#blocks-colors").addEventListener("pointerdown",t=>{const e=t.target.closest(".color-dot");e&&(t.stopPropagation(),st.unlock(),st.playSoftTap(),this.selectedColor=Number(e.dataset.hex),this.selectedShape==="eraser"&&(this.selectedShape="cube",this.hudEl.querySelectorAll(".shape-btn").forEach(n=>n.classList.toggle("active",n.dataset.shape==="cube"))),this.hudEl.querySelectorAll(".color-dot").forEach(n=>n.classList.remove("active")),e.classList.add("active"))}),this.hudEl.querySelector("#blocks-shapes").addEventListener("pointerdown",t=>{const e=t.target.closest(".shape-btn");e&&(t.stopPropagation(),st.unlock(),st.playSoftTap(),this.selectedShape=e.dataset.shape,this.hudEl.querySelectorAll(".shape-btn").forEach(n=>n.classList.remove("active")),e.classList.add("active"))}),this.hudEl.querySelector("#blocks-clear").addEventListener("pointerdown",t=>{for(t.stopPropagation(),st.unlock(),st.playBoing(.95);this.blocks.length>0;){const e=this.blocks.pop(),n=this.pickables.indexOf(e.mesh);n!==-1&&this.pickables.splice(n,1),this.scene.remove(e.mesh),this._disposeBlockMesh(e.mesh)}this.bursts.burst(0,1.2,0,{count:22,speed:5,upBoost:4.5})})}_bindInput(){this._onDown=t=>{t.preventDefault(),st.unlock(),this.dragState={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,moved:0}},this._onMove=t=>{if(!this.dragState||t.pointerId!==this.dragState.pointerId)return;const e=t.clientX-this.dragState.lastX,n=t.clientY-this.dragState.lastY;this.dragState.moved+=Math.hypot(e,n),this.dragState.lastX=t.clientX,this.dragState.lastY=t.clientY,this.dragState.moved>8&&(this.targetYaw-=e*.0075,this.targetPitch=Math.max(.32,Math.min(1.18,this.targetPitch+n*.0055)))},this._onUp=t=>{if(!this.dragState||t.pointerId!==this.dragState.pointerId)return;const e=this.dragState.moved<12;this.dragState=null,e&&this._handleTap(t.clientX,t.clientY)},this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_handleTap(t,e){const n=this.domElement.getBoundingClientRect(),i=new dt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const r=this.raycaster.intersectObjects(this.pickables,!0);if(r.length===0)return;const o=r[0].object,a=o.userData.blockRecord;if(this.selectedShape==="eraser"){a&&this._removeBlock(a);return}a?this._placeBlock(a.gx,a.gz,this.selectedShape,this.selectedColor):o.userData.isTile&&this._placeBlock(o.userData.gx,o.userData.gz,this.selectedShape,this.selectedColor)}_updateCamera(t){this.yaw+=(this.targetYaw-this.yaw)*t,this.pitch+=(this.targetPitch-this.pitch)*t;const e=this.distance,n=Math.sin(this.yaw)*Math.cos(this.pitch)*e,i=Math.sin(this.pitch)*e+.8,r=Math.cos(this.yaw)*Math.cos(this.pitch)*e;this.camera.position.set(n,i,r),this.camera.lookAt(0,.8,0)}_calcDistance(t,e){const n=Math.max(.38,t/Math.max(1,e)),i=Ma.degToRad(this.camera.fov),r=2*Math.atan(Math.tan(i/2)*n),o=n<.7?12.4:11.4,a=o/2/Math.tan(r/2),l=o/2/Math.tan(i/2);return Math.max(13.2,Math.min(25.5,Math.max(a,l)*1.05))}resize(t,e){this.camera.aspect=t/e,this.distance=this._calcDistance(t,e),this.camera.updateProjectionMatrix(),this._updateCamera(1)}update(t){this.time+=t,this._updateCamera(Math.min(1,t*10));for(const e of this.clouds)e.mesh.position.y=e.baseY+Math.sin(this.time*.9+e.phase)*.32,e.mesh.rotation.y+=e.spd*t*.15;for(const e of this.blocks)e.shape==="star"&&(e.mesh.rotation.y+=t*1.4);for(let e=this.animatingBlocks.length-1;e>=0;e--){const n=this.animatingBlocks[e];n.t+=t/.34;const i=n.record.mesh;if(n.t>=1){i.position.y=n.record.targetY,i.scale.set(1,1,1),this.animatingBlocks.splice(e,1);continue}if(n.t<.6){const r=n.t/.6;i.position.y=n.startY+(n.record.targetY-n.startY)*(r*r),i.scale.set(.92,1.12,.92)}else{const r=(n.t-.6)/.4,o=Math.sin(r*Math.PI)*.24;i.position.y=n.record.targetY,i.scale.set(1+o,1-o,1+o)}}this.bursts.update(t)}destroy(){this.destroyed=!0,this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp)}}const e_=[{id:"dog",imgKey:"dog",url:"./assets/animal-dog.webp",accent:15784112},{id:"bear",imgKey:"bearIdle",url:"./assets/bear-idle.webp",accent:15912880},{id:"cat",imgKey:"cat",url:"./assets/animal-cat.webp",accent:15914152},{id:"tram",imgKey:"emblemColors",url:"./assets/emblem-colors.webp",accent:15127229},{id:"frog",imgKey:"frog",url:"./assets/animal-frog.webp",accent:12968892},{id:"duck",imgKey:"duck",url:"./assets/animal-duck.webp",accent:16115112},{id:"bunny",imgKey:"bunny",url:"./assets/animal-bunny.webp",accent:15912921},{id:"strawberry",imgKey:"foodStrawberry",url:"./assets/food-strawberry.webp",accent:15909574},{id:"sun",imgKey:"sun",url:"./assets/sun.webp",accent:16114344}],rc=[{id:"easy",stars:1,label:"6張",colsLand:3,rowsLand:2,colsPort:2,rowsPort:3},{id:"mid",stars:2,label:"12張",colsLand:4,rowsLand:3,colsPort:3,rowsPort:4},{id:"hard",stars:3,label:"16張",colsLand:4,rowsLand:4,colsPort:4,rowsPort:4}];class n_{constructor({domElement:t,hudEl:e,width:n,height:i,sharedImages:r={},options:o={}}){this.domElement=t,this.hudEl=e,this.sharedImages=r,this.width=n,this.height=i,this.isPortrait=i>n,this.destroyed=!1,this.scene=new dn,this.camera=new en(40,n/i,.1,100),this.levelIdx=0,this.cards=[],this.pickables=[],this.flipped=[],this.locked=!1,this.matchesFound=0,this.totalPairs=3,this.clouds=[],this.timers=[],this.roundGeos=[],this.roundMats=[],this.time=0,this.boardSpanW=8,this.boardSpanH=6,this.raycaster=new Tr,this.loadedTextures=new Map,this._buildWorld(),this._buildHud(),this._startLevel(0),this._bindInput(),this.resize(n,i),o.previewFlip&&this.cards.length>=2&&(this.cards[0].isFlipped=!0,this.cards[0].flipAngle=Math.PI,this.cards[0].targetAngle=Math.PI,this.cards[1].isFlipped=!0,this.cards[1].flipAngle=Math.PI,this.cards[1].targetAngle=Math.PI)}_getFaceTexture(t){if(this.loadedTextures.has(t.id))return this.loadedTextures.get(t.id);const e=192,n=document.createElement("canvas");n.width=e,n.height=e;const i=n.getContext("2d"),r=()=>{i.fillStyle="#FFFDF5",i.fillRect(0,0,e,e);const h=i.createRadialGradient(e/2,e/2,e*.08,e/2,e/2,e*.44),d=t.accent.toString(16).padStart(6,"0");h.addColorStop(0,`#${d}77`),h.addColorStop(.75,`#${d}44`),h.addColorStop(1,`#${d}00`),i.fillStyle=h,i.fillRect(0,0,e,e),i.strokeStyle="rgba(138, 108, 82, 0.48)",i.lineWidth=3,i.strokeRect(10,10,e-20,e-20)},o=h=>{r();const d=e*.8,u=Math.min(d/h.width,d/h.height),f=h.width*u,m=h.height*u;i.drawImage(h,(e-f)/2,(e-m)/2,f,m)};r();const a=this.sharedImages[t.imgKey],l=!!(a&&a.complete&&a.naturalWidth>0);l&&o(a);const c=new qi(n);if(c.colorSpace=ze,c.generateMipmaps=!1,c.minFilter=ye,c.magFilter=ye,c.needsUpdate=!0,this.loadedTextures.set(t.id,c),!l){const h=new Image;h.crossOrigin="anonymous",h.onload=()=>{this.destroyed||!this.loadedTextures.has(t.id)||(o(h),c.needsUpdate=!0)},h.src=t.url}return c}_buildWorld(){La(this.scene,{skyColor:16052196,fogNear:28,fogFar:75}),this.bursts=new xn(this.scene,48),this.shadowMat=Cr(.24),this.tableGroup=new Ct,this.scene.add(this.tableGroup),[[-9.5,2.2,-7.5,1.15],[9.5,2.8,-7,1.05],[-8.5,-1.2,7.5,.9],[8.5,-.5,7.2,1]].forEach(([t,e,n,i],r)=>{const o=Mi(i);o.position.set(t,e,n),this.scene.add(o),this.clouds.push({mesh:o,baseY:e,phase:r*1.3})}),this.cardLayer=new Ct,this.scene.add(this.cardLayer),this.starGeo=Pr(.38,.19,.08),this.backStarMat=Tt(16768870,{emissive:16755234,emissiveIntensity:.18})}_rebuildTable(t,e){for(;this.tableGroup.children.length>0;){const a=this.tableGroup.children[0];this.tableGroup.remove(a),Ve(a)}const n=t+1.8,i=e+1.8,r=new O(kt(n,.9,i,.36),Tt(15778454));r.position.y=-.56,r.receiveShadow=!0;const o=new O(kt(n-.5,.24,i-.5,.12),Tt(16773596));o.position.y=-.1,o.receiveShadow=!0,this.tableGroup.add(r,o),this.boardSpanW=n,this.boardSpanH=i}_clearCards(){for(this.timers.forEach(t=>clearTimeout(t)),this.timers=[];this.cardLayer.children.length>0;)this.cardLayer.remove(this.cardLayer.children[0]);this.roundGeos.forEach(t=>t.dispose()),this.roundGeos=[],this.roundMats.forEach(t=>t.dispose()),this.roundMats=[],this.cards=[],this.pickables=[],this.flipped=[],this.locked=!1}_startLevel(t){this._clearCards(),this.levelIdx=t;const e=rc[t],n=this.isPortrait?e.colsPort:e.colsLand,i=this.isPortrait?e.rowsPort:e.rowsLand;this.totalPairs=n*i/2,this.matchesFound=0;const r=[...e_].sort(()=>Math.random()-.5).slice(0,this.totalPairs),o=[...r,...r].sort(()=>Math.random()-.5),a=n<=3?2.05:1.7,l=i<=3?2.05:1.68,c=n<=3?.42:.32,h=n*a+(n-1)*c,d=i*l+(i-1)*c;this._rebuildTable(h,d);const u=kt(a,.28,l,.1),f=kt(a*.94,.04,l*.94,.02),m=new Ce(a*.84,l*.84),x=new Ce(a*1.18,l*1.18);this.roundGeos.push(u,f,m,x);const p=[10454527,8112895,16749752,8183960].map(E=>Tt(E)),g=Tt(16775146);this.roundMats.push(...p,g);const v=new Map;o.forEach((E,M)=>{const w=M%n,T=Math.floor(M/n),_=-h/2+w*(a+c)+a/2,b=-d/2+T*(l+c)+l/2,D=new O(x,this.shadowMat);D.rotation.x=-Math.PI/2,D.position.set(_+.06,.032,b+.08),D.raycast=()=>{},this.cardLayer.add(D);const R=new Ct;R.position.set(_,.18,b);const C=new O(u,p[(w+T)%p.length]);R.add(C);const F=new O(this.starGeo,this.backStarMat);F.rotation.x=-Math.PI/2,F.position.y=.16,F.scale.setScalar(n<=3?1:.82),R.add(F);const V=new O(f,g);V.position.y=-.14,R.add(V);let P=v.get(E.id);if(!P){const H=this._getFaceTexture(E);P=new Ae({map:H,side:Se}),v.set(E.id,P),this.roundMats.push(P)}const z=new O(m,P);z.rotation.x=Math.PI/2,z.scale.set(-1,-1,1),z.position.y=-.168,R.add(z);const Y={index:M,pairId:E.id,group:R,baseX:_,baseZ:b,isFlipped:!1,isMatched:!1,flipAngle:0,targetAngle:0,hopT:0,shakeT:0,matchCelebrateT:0};R.traverse(H=>{H.userData.cardRec=Y}),this.cardLayer.add(R),this.cards.push(Y),this.pickables.push(R)}),this._updateHudProgress(),this.hudEl.querySelectorAll(".lvl-btn").forEach((E,M)=>E.classList.toggle("active",M===t)),this._fitCamera()}_fitCamera(){const t=Math.max(.35,this.width/Math.max(1,this.height)),e=Ma.degToRad(this.camera.fov),n=2*Math.atan(Math.tan(e/2)*t),i=this.boardSpanW*(t<.7?1.12:1.16),r=this.boardSpanH*(t<.7?1.38:1.34),o=i/2/Math.tan(n/2),a=r/2/Math.tan(e/2),l=Math.max(o,a,10.5);this.camera.position.set(0,l*.9,l*.44),this.camera.lookAt(0,-.05,.25),this.camera.updateProjectionMatrix()}_updateHudProgress(){const t=this.hudEl.querySelector("#memory-progress");t&&(t.innerHTML=`${$e("star",20)}<span>配對進度：${this.matchesFound} / ${this.totalPairs}</span>`)}_buildHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top">
        <div id="memory-progress" class="clay-pill mission-pill">${$e("star",20)}<span>配對進度：0 / 3</span></div>
      </div>
      <div class="hud3d-bottom memory-dock">
        ${rc.map((t,e)=>`<button class="clay-pill lvl-btn ${e===0?"active":""}" data-lvl="${e}" type="button">${$e("star",16).repeat(t.stars)}<span>${t.label}</span></button>`).join("")}
        <button id="memory-reset" class="clay-pill action-pill" type="button">${$e("refresh",17)}<span>洗牌</span></button>
      </div>
    `,this.hudEl.querySelectorAll(".lvl-btn").forEach(t=>{t.addEventListener("pointerdown",e=>{e.stopPropagation(),st.unlock(),st.playSoftTap(),this._startLevel(Number(t.dataset.lvl))})}),this.hudEl.querySelector("#memory-reset").addEventListener("pointerdown",t=>{t.stopPropagation(),st.unlock(),st.playBoing(1.05),this._startLevel(this.levelIdx)})}_bindInput(){this._onDown=t=>{if(t.preventDefault(),st.unlock(),this.locked)return;const e=this.domElement.getBoundingClientRect(),n=new dt((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1);this.raycaster.setFromCamera(n,this.camera);const i=this.raycaster.intersectObjects(this.pickables,!0);if(i.length===0)return;const r=i[0].object.userData.cardRec;r&&this._flipCard(r)},this.domElement.addEventListener("pointerdown",this._onDown)}_flipCard(t){if(!(t.isFlipped||t.isMatched||this.flipped.length>=2)&&(t.isFlipped=!0,t.targetAngle=Math.PI,t.hopT=1,this.flipped.push(t),st.playCardFlip(),this.flipped.length===2)){this.locked=!0;const[e,n]=this.flipped;if(e.pairId===n.pairId){const i=setTimeout(()=>{if(!this.destroyed)if(e.isMatched=!0,n.isMatched=!0,e.matchCelebrateT=1,n.matchCelebrateT=1,this.matchesFound++,this._updateHudProgress(),this.bursts.burst(e.baseX,.9,e.baseZ,{count:16,speed:4,upBoost:4.2}),this.bursts.burst(n.baseX,.9,n.baseZ,{count:16,speed:4,upBoost:4.2}),this.flipped=[],this.locked=!1,this.matchesFound>=this.totalPairs){st.playCelebrate(),st.playVoice("memory_win",{force:!0});const r=setTimeout(()=>{this.destroyed||this.bursts.burst(0,2,0,{count:44,speed:6.5,upBoost:6.5,scale:1.3})},350);this.timers.push(r)}else st.playMatchSuccess(),st.playVoice("match_ok",{force:!0})},420);this.timers.push(i)}else{const i=setTimeout(()=>{if(this.destroyed)return;e.shakeT=1,n.shakeT=1,st.playBoing(.8);const r=setTimeout(()=>{this.destroyed||(e.isFlipped=!1,n.isFlipped=!1,e.targetAngle=0,n.targetAngle=0,e.hopT=.7,n.hopT=.7,this.flipped=[],this.locked=!1)},420);this.timers.push(r)},650);this.timers.push(i)}}}resize(t,e){const n=this.isPortrait;if(this.width=t,this.height=e,this.isPortrait=e>t,this.camera.aspect=t/e,n!==this.isPortrait&&this.cards.length>0&&this.matchesFound===0){this._startLevel(this.levelIdx);return}this._fitCamera()}update(t){this.time+=t;for(const e of this.clouds)e.mesh.position.y=e.baseY+Math.sin(this.time*.8+e.phase)*.3;for(const e of this.cards){e.flipAngle+=(e.targetAngle-e.flipAngle)*Math.min(1,t*12),e.group.rotation.z=e.flipAngle;let n=.18;if(e.hopT>0&&(e.hopT=Math.max(0,e.hopT-t*2.6),n+=Math.sin(e.hopT*Math.PI)*1.15),e.matchCelebrateT>0){e.matchCelebrateT=Math.max(0,e.matchCelebrateT-t*1.6),n+=Math.sin(e.matchCelebrateT*Math.PI)*1.25;const r=1+Math.sin(e.matchCelebrateT*Math.PI)*.16;e.group.scale.setScalar(r)}else e.group.scale.setScalar(e.isMatched?.96:1);let i=0;e.shakeT>0&&(e.shakeT=Math.max(0,e.shakeT-t*2.8),i=Math.sin(e.shakeT*Math.PI*5)*.16),e.group.position.set(e.baseX+i,n,e.baseZ)}this.bursts.update(t)}destroy(){this.destroyed=!0,this._clearCards(),this.domElement.removeEventListener("pointerdown",this._onDown),this.starGeo&&this.starGeo.dispose(),this.backStarMat&&this.backStarMat.dispose(),this.shadowMat&&(this.shadowMat.map&&this.shadowMat.map.dispose(),this.shadowMat.dispose()),this.loadedTextures.forEach(t=>t.dispose()),this.loadedTextures.clear()}}const ss=10,Un=10.6;class i_{constructor({domElement:t,hudEl:e,width:n,height:i}){this.domElement=t,this.hudEl=e,this.scene=new dn,this.camera=new en(44,n/i,.1,120),this.collected=0,this.round=1,this.time=0,this.stars=[],this.clouds=[],this.puffs=[],this.boostPads=[],this.timers=[],this.destroyed=!1,this.carPos=new U(0,0,5.2),this.carAngle=Math.PI*.5,this.carSpeed=0,this.carHopY=0,this.carHopVel=0,this.targetPos=null,this.isPointerDown=!1,this.puffTimer=0,this.raycaster=new Tr,this.groundPlane=new Sn(new U(0,1,0),0),this._buildWorld(),this._buildCar(),this._spawnStars(),this._buildHud(),this._bindInput(),this.resize(n,i),this._snapCamera()}_getDesiredCameraPos(){const t=Math.max(.38,this.camera.aspect||1),e=Ma.degToRad(this.camera.fov),n=2*Math.atan(Math.tan(e/2)*t),r=(t<.75?17.5:19.5)/2/Math.tan(n/2),o=Math.max(13.8,Math.min(26.5,r*.74)),a=Math.max(11.6,Math.min(22.5,r*.65));return{x:this.carPos.x*.4,y:a,z:this.carPos.z*.4+o}}_snapCamera(){const t=this._getDesiredCameraPos();this.camera.position.set(t.x,t.y,t.z),this.camera.lookAt(this.carPos.x*.35,.3,this.carPos.z*.35)}_buildWorld(){La(this.scene,{skyColor:15069941,fogNear:30,fogFar:80}),this.bursts=new xn(this.scene,56),this.shadowMat=Cr(.24);const t=new Ce(1,1),e=new O(new jt(36,36,1.2,40),Tt(8963289,{inkStrength:.15,washLift:.42}));e.position.y=-1.25,this.scene.add(e);const n=new O(new jt(Un+1.15,Un+1.6,.9,36),Tt(16114366,{inkStrength:.45}));n.position.y=-.58,this.scene.add(n);const i=new O(new jt(Un+.15,Un+.35,.65,36),Tt(10013063,{inkStrength:.48}));i.position.y=-.32,this.scene.add(i);const r=new O(new hn(4.4,6.7,40),Tt(16248022,{inkStrength:.35}));r.rotation.x=-Math.PI/2,r.position.y=.015,this.scene.add(r);const o=new O(new jt(2.6,3.1,.5,24),Tt(7852398));o.position.y=.18,this.scene.add(o);const a=this._createMiniClayBarn();a.position.set(0,.4,-.3),a.rotation.y=.3,this.scene.add(a);const l=new O(t,this.shadowMat);l.rotation.x=-Math.PI/2,l.scale.set(2.9,2.7,1),l.position.set(.08,.435,-.22),this.scene.add(l),[[-8.2,-3.5,1.05],[8.4,-2.8,1.1],[-7.6,5.2,.95],[7.8,5.4,1],[.4,-8.5,1.15],[-2,.8,.78],[2.1,.5,.82]].forEach(([d,u,f])=>{const m=Lr(f);m.position.set(d,0,u),this.scene.add(m);const x=new O(t,this.shadowMat);x.rotation.x=-Math.PI/2,x.scale.set(1.55*f,1.55*f,1),x.position.set(d+.06,.025,u+.06),this.scene.add(x)}),this.carShadow=new O(t,this.shadowMat),this.carShadow.rotation.x=-Math.PI/2,this.carShadow.scale.set(2.35,3,1),this.carShadow.position.set(this.carPos.x,.03,this.carPos.z),this.scene.add(this.carShadow),[{x:5.55,z:0},{x:-5.55,z:0}].forEach(d=>{const u=new O(new jt(1.05,1.15,.14,24),Tt(16751840,{emissive:16737988,emissiveIntensity:.2}));u.position.set(d.x,.06,d.z),u.receiveShadow=!0,this.scene.add(u);const f=new O(new jt(.65,.65,.16,20),Tt(16769126,{emissive:16759552,emissiveIntensity:.25}));f.position.set(d.x,.07,d.z),this.scene.add(f),this.boostPads.push({x:d.x,z:d.z,cooldown:0})}),[[-14,7,-12,1.8],[15,8.5,-10,1.6],[0,9,-17,2],[-16,6,6,1.4],[16,6.5,5,1.5]].forEach(([d,u,f,m],x)=>{const p=Mi(m);p.position.set(d,u,f),this.scene.add(p),this.clouds.push({mesh:p,baseY:u,phase:x*1.1})}),this.targetRing=new O(new ri(.7,.12,12,28),Tt(16769126,{emissive:16758528,emissiveIntensity:.45})),this.targetRing.rotation.x=Math.PI/2,this.targetRing.position.y=.12,this.targetRing.visible=!1,this.scene.add(this.targetRing);const c=new ve(.22,10,8),h=Tt(16777215,{});for(let d=0;d<16;d++){const u=new O(c,h);u.visible=!1,this.scene.add(u),this.puffs.push({mesh:u,life:0,maxLife:.55,vy:1.2})}}_createMiniClayBarn(){const t=new Ct,e=new O(kt(2,1.4,1.8,.18),Tt(15885421));e.position.y=.7,e.castShadow=!0,e.receiveShadow=!0,t.add(e);const n=new O(new Ds(1.65,1.1,4),Tt(13187911));n.rotation.y=Math.PI/4,n.position.y=1.9,n.castShadow=!0,t.add(n);const i=new O(kt(.72,.88,.14,.06),Tt(16773596));return i.position.set(0,.45,.88),t.add(i),t}_buildCar(){this.carGroup=new Ct,this.carBodyGroup=new Ct,this.carGroup.add(this.carBodyGroup);const t=new O(kt(1.38,.62,2.05,.24),Tt(16739977));t.position.y=.52,t.castShadow=!0,t.receiveShadow=!0,this.carBodyGroup.add(t);const e=new O(kt(1.12,.45,.18,.08),Tt(10216191,{}));e.position.set(0,.96,.35),e.rotation.x=-.25,e.castShadow=!0,this.carBodyGroup.add(e);const n=new ve(.16,12,10),i=Tt(16773529,{emissive:16766287,emissiveIntensity:.45});[-.42,.42].forEach(m=>{const x=new O(n,i);x.position.set(m,.56,1),this.carBodyGroup.add(x)});const r=new O(new ve(.36,14,12),Tt(13931864));r.position.set(0,1.12,-.14),r.castShadow=!0,this.carBodyGroup.add(r);const o=new ve(.13,10,8);[-.28,.28].forEach(m=>{const x=new O(o,Tt(13931864));x.position.set(m,1.4,-.14),this.carBodyGroup.add(x)});const a=new O(new ve(.14,10,8),Tt(16573901));a.position.set(0,1.06,.16),this.carBodyGroup.add(a);const l=Tt(2299924,{}),c=new ve(.055,8,8);[-.13,.13].forEach(m=>{const x=new O(c,l);x.position.set(m,1.16,.17),this.carBodyGroup.add(x)}),this.wheels=[];const h=new jt(.32,.32,.24,18);h.rotateZ(Math.PI/2);const d=new jt(.15,.15,.26,14);d.rotateZ(Math.PI/2);const u=Tt(4864048),f=Tt(16774628);[[-.72,.32,.6],[.72,.32,.6],[-.72,.32,-.6],[.72,.32,-.6]].forEach(([m,x,p])=>{const g=new Ct;g.position.set(m,x,p);const v=new O(h,u);v.castShadow=!0;const E=new O(d,f);g.add(v,E),this.carGroup.add(g),this.wheels.push(g)}),this.carGroup.position.copy(this.carPos),this.carGroup.rotation.y=this.carAngle,this.scene.add(this.carGroup)}_spawnStars(){for(const t of this.stars)this.scene.remove(t.group);this.stars=[],this.collected=0,this.starGeo||(this.starGeo=Pr(.56,.27,.2),this.starMat=Tt(16767821,{emissive:16754688,emissiveIntensity:.32}),this.ringGeo=new hn(.5,.72,24),this.ringMat=Tt(16774056,{emissive:16764992,emissiveIntensity:.3,side:Se}));for(let t=0;t<ss;t++){const e=t/ss*Math.PI*2+(this.round-1)*.35,n=t%2===0?5.55:8.2,i=Math.cos(e)*n,r=Math.sin(e)*n,o=new Ct;o.position.set(i,0,r);const a=new O(this.starGeo,this.starMat);a.position.y=.95,a.castShadow=!0;const l=new O(this.ringGeo,this.ringMat);l.rotation.x=-Math.PI/2,l.position.y=.04,o.add(a,l),this.scene.add(o),this.stars.push({group:o,starMesh:a,x:i,z:r,phase:t*.7,active:!0})}this._updateHudScore()}_buildHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top">
        <div id="driver-score" class="clay-pill mission-pill">${$e("star",20)}<span>收集星星：0 / ${ss}</span></div>
        <button id="driver-honk" class="clay-pill action-pill" type="button">${$e("horn",19)}<span>叭叭！</span></button>
      </div>
      <div class="hud3d-bottom driver-hint-wrap">
        <div class="clay-pill hint-pill">${$e("pointer",18)}<span>點一下或滑動草地，小車車就會開過去喔！</span></div>
      </div>
    `,this.hudEl.querySelector("#driver-honk").addEventListener("pointerdown",t=>{t.stopPropagation(),st.unlock(),st.playCarHonk(),this.carHopVel=5.4,this.bursts.burst(this.carPos.x,this.carPos.y+1.4,this.carPos.z,{count:12,speed:3.4,upBoost:3.5})})}_updateHudScore(){const t=this.hudEl.querySelector("#driver-score");t&&(t.innerHTML=`${$e("star",20)}<span>收集星星：${this.collected} / ${ss}</span>`)}_projectToIsland(t,e){const n=this.domElement.getBoundingClientRect(),i=new dt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const r=new U;if(!this.raycaster.ray.intersectPlane(this.groundPlane,r))return null;const o=Math.hypot(r.x,r.z);if(o>Un-.8){const a=(Un-.8)/o;r.x*=a,r.z*=a}return r}_bindInput(){this._onDown=t=>{t.preventDefault(),st.unlock(),this.isPointerDown=!0;const e=this._projectToIsland(t.clientX,t.clientY);e&&(this.targetPos=e,this.targetRing.position.set(e.x,.12,e.z),this.targetRing.visible=!0,st.playSoftTap())},this._onMove=t=>{if(!this.isPointerDown)return;const e=this._projectToIsland(t.clientX,t.clientY);e&&(this.targetPos=e,this.targetRing.position.set(e.x,.12,e.z),this.targetRing.visible=!0)},this._onUp=()=>{this.isPointerDown=!1},this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_spawnExhaustPuff(){const t=this.puffs.find(i=>!i.mesh.visible);if(!t)return;const e=this.carPos.x-Math.sin(this.carAngle)*1.15,n=this.carPos.z-Math.cos(this.carAngle)*1.15;t.mesh.position.set(e,.35+this.carHopY,n),t.mesh.scale.setScalar(.55),t.mesh.visible=!0,t.life=0}resize(t,e){this.camera.aspect=t/e,this.isPortrait=e>t,this.camera.updateProjectionMatrix()}update(t){this.time+=t;for(const i of this.clouds)i.mesh.position.y=i.baseY+Math.sin(this.time*.7+i.phase)*.4;if(this.targetRing.visible){const i=1+Math.sin(this.time*9)*.14;this.targetRing.scale.setScalar(i)}let e=0;if(this.targetPos){const i=this.targetPos.x-this.carPos.x,r=this.targetPos.z-this.carPos.z,o=Math.hypot(i,r);if(o>.45){let l=Math.atan2(i,r)-this.carAngle;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;const c=l*Math.min(1,t*8.5);this.carAngle+=c,e=Math.max(-.22,Math.min(.22,l*.25));const h=Math.min(8.6,3.2+o*1.15);this.carSpeed+=(h-this.carSpeed)*Math.min(1,t*7)}else this.carSpeed*=Math.pow(.08,t),!this.isPointerDown&&o<.55&&(this.targetRing.visible=!1,this.targetPos=null)}else this.carSpeed*=Math.pow(.06,t);if(this.carSpeed>.05){this.carPos.x+=Math.sin(this.carAngle)*this.carSpeed*t,this.carPos.z+=Math.cos(this.carAngle)*this.carSpeed*t;const i=Math.hypot(this.carPos.x,this.carPos.z);i<2.85&&i>.001&&(this.carPos.x=this.carPos.x/i*2.85,this.carPos.z=this.carPos.z/i*2.85),i>Un-.7&&(this.carPos.x=this.carPos.x/i*(Un-.7),this.carPos.z=this.carPos.z/i*(Un-.7));for(const r of this.wheels)r.rotation.x+=this.carSpeed*t*2.4;this.puffTimer+=t,this.puffTimer>.14&&(this.puffTimer=0,this._spawnExhaustPuff())}if((this.carHopY>0||this.carHopVel>0)&&(this.carHopY+=this.carHopVel*t,this.carHopVel-=18*t,this.carHopY<=0&&(this.carHopY=0,this.carHopVel=0)),this.carGroup.position.set(this.carPos.x,this.carHopY,this.carPos.z),this.carGroup.rotation.y=this.carAngle,this.carBodyGroup.rotation.z=-e,this.carBodyGroup.position.y=Math.sin(this.time*14)*Math.min(.04,this.carSpeed*.006),this.carShadow){const i=Math.max(.55,1-this.carHopY*.18);this.carShadow.position.set(this.carPos.x,.03,this.carPos.z),this.carShadow.rotation.z=-this.carAngle,this.carShadow.scale.set(2.35*i,3*i,1)}for(const i of this.boostPads)i.cooldown>0?i.cooldown-=t:Math.hypot(this.carPos.x-i.x,this.carPos.z-i.z)<1.35&&(i.cooldown=1.4,this.carHopVel=6.5,this.carSpeed=10.5,st.playBoing(1.3),this.bursts.burst(i.x,.5,i.z,{count:16,speed:4.5,upBoost:4.8}));for(const i of this.stars)if(i.active&&(i.starMesh.rotation.y+=t*2.2,i.starMesh.position.y=.95+Math.sin(this.time*3.2+i.phase)*.18,Math.hypot(this.carPos.x-i.x,this.carPos.z-i.z)<1.65&&(i.active=!1,i.group.visible=!1,this.collected++,this.carHopVel=4.2,this._updateHudScore(),this.bursts.burst(i.x,1,i.z,{count:22,speed:4.8,upBoost:5.2,scale:1.15}),st.playStarCollect(this.collected),st.playVoice(`count_${Math.min(10,this.collected)}`,{force:!0}),this.collected>=ss))){st.playCelebrate();const r=setTimeout(()=>{this.destroyed||this.bursts.burst(this.carPos.x,2.2,this.carPos.z,{count:48,speed:7,upBoost:7,scale:1.4})},300),o=setTimeout(()=>{this.destroyed||(this.round++,this._spawnStars())},3400);this.timers.push(r,o)}for(const i of this.puffs){if(!i.mesh.visible)continue;i.life+=t;const r=i.life/i.maxLife;if(r>=1){i.mesh.visible=!1;continue}i.mesh.position.y+=i.vy*t;const o=.55+r*.65;i.mesh.scale.setScalar(o*(1-r*.65))}const n=this._getDesiredCameraPos();this.camera.position.x+=(n.x-this.camera.position.x)*Math.min(1,t*3.5),this.camera.position.y+=(n.y-this.camera.position.y)*Math.min(1,t*3.5),this.camera.position.z+=(n.z-this.camera.position.z)*Math.min(1,t*3.5),this.camera.lookAt(this.carPos.x*.35,.3,this.carPos.z*.35),this.bursts.update(t)}destroy(){this.destroyed=!0,this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp)}}function Ke(s,t={}){return cn(s,{inkStrength:.76,washLift:.36,edgePool:.52,...t})}function Gn(s=14067314,t={}){return cn(s,{inkStrength:.72,washLift:.28,edgePool:.44,...t})}function As(s=15647842,t={}){return cn(s,{inkStrength:.65,washLift:.4,edgePool:.42,glow:.16,...t})}function Xi(s=5068392,t={}){return cn(s,{rawColor:!0,inkStrength:.72,washLift:.2,edgePool:.44,...t})}function Rs(s=16772016,t={}){return cn(s,{rawColor:!0,inkStrength:.62,washLift:.46,edgePool:.28,glow:t.emissiveIntensity??.52,...t})}function Hn(s=28){const t=new en(s,1,.1,120);return t.position.set(0,0,20),t.lookAt(0,0,0),t}function Vn(s,t,e,n,i,r=0){const o=Math.max(.35,t/Math.max(1,e));s.aspect=o;const a=s.fov*Math.PI/180,l=Math.tan(a/2),c=l*o,h=i/2/l,d=n/2/c,u=Math.max(h,d);s.position.set(0,r,u),s.lookAt(0,r,0),s.updateProjectionMatrix(),s.updateMatrixWorld();const f=2*u*l,m=f*o;return{dist:u,visibleW:m,visibleH:f,aspect:o,centerY:r}}const oc=new Tr,po=new dt,ac=new Sn(new U(0,0,1),0);function Je(s,t,e,n,i=0,r=new U){const o=e.getBoundingClientRect();return po.x=(s-o.left)/Math.max(1,o.width)*2-1,po.y=-((t-o.top)/Math.max(1,o.height))*2+1,ac.constant=-i,oc.setFromCamera(po,n),oc.ray.intersectPlane(ac,r),r}function Wn(s,{skyColor:t=12314879,hemiSky:e=16776693,hemiGround:n=11724464,hemiIntensity:i=1.25,sunColor:r=16774358,sunIntensity:o=1.32,rimColor:a=12115199,rimIntensity:l=.56}={}){s.background=new Xt(t);const c=new rh(e,n,i);c.position.set(0,16,8),s.add(c);const h=new Sr(r,o);h.position.set(7,12,16),s.add(h);const d=new Sr(a,l);return d.position.set(-10,-5,10),s.add(d),{hemi:c,sun:h,rim:d}}function Xn(s,t,e,n=44,i=34,r=-4.5,o={}){return Gg(s,t,e,n,i,r,o)}function Cs(s,t={}){return Hg(s,t)}function Ki(s=.7,t=.22,e=.24){const n=Cr(e);return new O(new Ce(s*2,t*2),n)}function s_(s,{z:t=.34,y:e=0,x:n=0,scale:i=1,happy:r=!1,smileColor:o=3875868}={}){const a=new Ct;a.position.set(n,e,t),a.scale.setScalar(i);const l=cn(3877408,{rawColor:!0,inkStrength:.2,washLift:.08,edgePool:.2}),c=new Ae({color:16776696}),h=cn(15436953,{rawColor:!0,inkStrength:0,washLift:.35,edgePool:.35,transparent:!0,opacity:.56}),d=cn(o,{rawColor:!0,inkStrength:.15,washLift:.05}),u=new ve(.11,10,8);[-.36,.36].forEach(M=>{const w=new O(u,h);w.position.set(M,-.09,.01),w.scale.set(1.15,.72,.45),a.add(w)});const f=new Ct,m=new ve(.088,12,10),x=new ve(.032,8,8);[-.22,.22].forEach(M=>{const w=new O(m,l);w.position.set(M,.06,.02),w.scale.set(1,1.08,.75),f.add(w);const T=new O(x,c);T.position.set(M-.026,.095,.075),f.add(T)}),f.visible=!r,a.add(f);const p=new Ct,g=new ri(.09,.025,8,14,Math.PI*.85);[-.22,.22].forEach(M=>{const w=new O(g,d);w.position.set(M,.03,.03),w.rotation.z=Math.PI*.075,p.add(w)}),p.visible=r,a.add(p);const v=new ri(.115,.024,8,14,Math.PI*.78),E=new O(v,d);return E.position.set(0,-.03,.025),E.rotation.z=Math.PI*1.11,a.add(E),s.add(a),{face:a,normalEyes:f,happyEyes:p,smile:E}}function br(s=.24,t=.14){const e=new Ct,n=Xi(3093314),i=Ke(16708568),r=As(16107596),o=new O(new jt(s,s,t,18),n);o.rotation.x=Math.PI/2,e.add(o);const a=new O(new jt(s*.76,s*.76,t+.02,16),i);a.rotation.x=Math.PI/2,e.add(a);const l=new xe(s*1.44,s*.14,t+.035);for(let h=0;h<3;h++){const d=new O(l,n);d.rotation.z=h*Math.PI/3,e.add(d)}const c=new O(new jt(s*.26,s*.26,t+.055,12),r);return c.rotation.x=Math.PI/2,e.add(c),e}function r_(){const s=new Ct,t=[],e=2.65,n=1.25,i=Ke(16774626),r=Ke(15227472),o=Ke(5005427),a=As(15911003),l=Xi(3554122),c=Rs(16768910,{emissive:16762460,emissiveIntensity:.62}),h=Gn(7227181),d=new O(kt(e+.16,.22,n*.92,.05),l);d.position.set(0,.34,0),s.add(d),[-.78,.78].forEach(it=>{const ht=new O(new xe(.95,.18,n*.82),l);ht.position.set(it,.24,0),s.add(ht),[-.22,.22].forEach(Pt=>{const at=new O(new jt(.055,.055,.14,8),a);at.position.set(it+Pt,.26,n*.44),s.add(at)}),[-.3,.3].forEach(Pt=>{const at=br(.22,.12);at.position.set(it+Pt,.22,n*.44),s.add(at),t.push(at);const Lt=br(.22,.1);Lt.position.set(it+Pt,.22,-n*.42),s.add(Lt),t.push(Lt)})});const u=new O(kt(e,.72,n,.12),r);u.position.set(0,.78,0),s.add(u);const f=new O(kt(e-.06,.96,n-.04,.1),i);f.position.set(0,1.54,0),s.add(f);const m=new O(new xe(e+.04,.075,n+.04),a);m.position.set(0,1.13,0),s.add(m);const x=new O(new xe(e+.03,.055,n+.03),i);x.position.set(0,.62,0),s.add(x);const p=n/2-.01;[-.78,0,.78].forEach((it,ht)=>{const Pt=ht===2?.66:.62,at=new O(kt(Pt+.1,.62,.07,.04),h);at.position.set(it,1.54,p),s.add(at);const Lt=new O(new xe(Pt,.52,.05),c);Lt.position.set(it,1.54,p+.02),s.add(Lt);const me=new O(new xe(Pt+.02,.04,.065),h);me.position.set(it,1.67,p+.03),s.add(me)});const g=new Ct,v=new O(new ve(.16,12,10),Tt(13930068));g.add(v),[-.12,.12].forEach(it=>{const ht=new O(new ve(.065,10,8),Tt(13930068));ht.position.set(it,.12,-.02),g.add(ht)});const E=new O(new ve(.075,10,8),Tt(16771012));E.position.set(.05,-.03,.11),g.add(E);const M=new O(new jt(.15,.16,.09,12),Ke(3033725));M.position.set(0,.15,0),g.add(M);const w=new O(new xe(.18,.03,.14),l);w.position.set(.08,.11,.04),g.add(w);const T=new O(new ve(.032,8,8),a);T.position.set(.06,.16,.13),g.add(T),g.position.set(.76,1.46,p+.06),g.scale.setScalar(.92),s.add(g);const _=new O(new xe(.06,.54,n*.72),c);_.position.set(e/2-.02,1.54,0),s.add(_);const b=new O(kt(e+.24,.14,n+.16,.05),i);b.position.set(0,2.04,0),s.add(b);const D=new O(kt(e+.06,.24,n*.88,.11),o);D.position.set(0,2.18,0),s.add(D);const R=new O(kt(.24,.22,.62,.04),l);R.position.set(e/2+.02,2.16,0),s.add(R);const C=new O(new xe(.06,.14,.48),Rs(16773048,{emissiveIntensity:.7}));C.position.set(e/2+.13,2.16,0),s.add(C);const F=new Ct;F.position.set(-.22,2.3,0);const V=new O(new xe(.76,.06,.56),l);F.add(V),[-.28,.28].forEach(it=>{const ht=new O(new jt(.045,.055,.09,8),i);ht.position.set(it,.06,.2),F.add(ht)});const P=Xi(5397102),z=new jt(.022,.022,.52,6);[-.2,.2].forEach(it=>{const ht=new O(z,P);ht.position.set(-.18,.22,it),ht.rotation.z=.74,F.add(ht);const Pt=new O(z,P);Pt.position.set(.18,.22,it),Pt.rotation.z=-.74,F.add(Pt);const at=new O(z,P);at.position.set(-.18,.54,it),at.rotation.z=-.74,F.add(at);const Lt=new O(z,P);Lt.position.set(.18,.54,it),Lt.rotation.z=.74,F.add(Lt)});const Y=As(15247445);[-.1,.1].forEach(it=>{const ht=new O(new xe(.08,.045,.68),Y);ht.position.set(it,.74,0),F.add(ht)}),s.add(F);const H=new O(new jt(.12,.09,.34,14),l);H.position.set(.84,2.42,0),s.add(H);const nt=new O(new ri(.12,.035,8,16),a);nt.rotation.x=Math.PI/2,nt.position.set(.84,2.58,0),s.add(nt);const X=new O(new ve(.12,12,10,0,Math.PI*2,0,Math.PI*.65),a);X.position.set(.42,2.34,0),s.add(X);const Q=new O(new jt(.19,.16,.22,16),a);Q.rotation.z=Math.PI/2,Q.position.set(e/2+.08,.94,0),s.add(Q);const et=new O(new ve(.15,14,12),new Nu({color:16775372,emissive:16770168,emissiveIntensity:.95,roughness:.1}));et.position.set(e/2+.17,.94,0),et.scale.set(.5,1,1),s.add(et);const At=new O(kt(.32,.24,n*.94,.06),r);At.position.set(e/2+.14,.42,0),s.add(At),[-.24,0,.24].forEach(it=>{const ht=new O(new xe(.35,.14,.1),i);ht.position.set(e/2+.15,.42,it),s.add(ht)});const Bt=new O(new jt(.05,.05,.42,10),l);Bt.rotation.z=Math.PI/2,Bt.position.set(-e/2-.18,.42,0),s.add(Bt);const $=new O(new jt(.16,.16,.05,16),a);return $.rotation.x=Math.PI/2,$.position.set(0,.82,n/2+.01),s.add($),{group:s,wheels:t,pantograph:F,headlight:et,puffOrigin:new U(.84,2.68,0),width:e+.35}}function o_(s,t,e=""){const n=new Ct,i=[],r=2.08,o=.78,a=1.2,l=Ke(s),c=Ke(t),h=Ke(16775142),d=As(15911003),u=Xi(3554122),f=Rs(16773290,{emissive:16765536,emissiveIntensity:.78}),m=new O(kt(r+.16,.2,a*.9,.05),u);m.position.set(0,.34,0),n.add(m),[-.58,.58].forEach(R=>{const C=br(.22,.12);C.position.set(R,.22,a*.44),n.add(C),i.push(C);const F=br(.22,.1);F.position.set(R,.22,-a*.42),n.add(F),i.push(F)});const x=new O(new xe(r-.1,.14,a-.1),Gn(13209429));x.position.set(0,.5,0),n.add(x);const p=new O(kt(r,o,.14,.06),l);p.position.set(0,.84,a/2-.07),n.add(p);const g=new O(kt(r,o+.18,.14,.06),c);g.position.set(0,.92,-a/2+.07),n.add(g),[-r/2+.07,r/2-.07].forEach(R=>{const C=new O(kt(.14,o,a,.05),l);C.position.set(R,.84,0),n.add(C)});const v=new O(kt(r+.08,.11,.18,.04),h);v.position.set(0,1.24,a/2-.07),n.add(v);const E=new O(new xe(r+.05,.06,.06),d);E.position.set(0,.64,a/2+.01),n.add(E);const M=new jt(.032,.036,.84,8);[[-r/2+.12,a/2-.12],[r/2-.12,a/2-.12],[-r/2+.12,-a/2+.12],[r/2-.12,-a/2+.12]].forEach(([R,C])=>{const F=new O(M,d);F.position.set(R,1.64,C),n.add(F)});const w=new O(kt(r+.2,.14,a+.12,.06),h);w.position.set(0,2.08,0),n.add(w);const T=new O(kt(r+.04,.1,a*.78,.04),l);T.position.set(0,2.18,0),n.add(T),[-r/2+.24,r/2-.24].forEach(R=>{const C=new O(new ve(.085,10,8),f);C.scale.set(.85,1.2,.85),C.position.set(R,1.94,a/2-.04),n.add(C)}),[-r/2-.16,r/2+.16].forEach(R=>{const C=new O(new jt(.048,.048,.34,8),u);C.rotation.z=Math.PI/2,C.position.set(R,.42,0),n.add(C)});let _=null;e&&(_=Cs(e,{bg:"#FFFDF8",border:`#${s.toString(16).padStart(6,"0")}`,color:"#4A3122",canvasW:220,canvasH:88,worldW:1.12,worldH:.44,fontSize:44}),_.position.set(0,.9,a/2+.04),n.add(_));const b=new O(new hn(.62,.76,28),new Ae({color:16770155,transparent:!0,opacity:.9,side:Se}));b.position.set(0,1.56,.1),b.visible=!1,n.add(b);const D=new Ct;return D.position.set(0,1.38,.04),n.add(D),{group:n,wheels:i,riderAnchor:D,badgeMesh:_,highlightRing:b,width:r+.32}}function a_(s=28,t=0){const e=new Ct;e.position.y=t;const n=Xi(8950952,{roughness:.25,metalness:.8}),i=Gn(9067320),r=Tt(15260101),o=Tt(13929578),a=Tt(16248024),l=Xi(4938862),c=Rs(16769172,{emissive:16757575,emissiveIntensity:.85});[-.42,.42].forEach(w=>{const T=new O(new xe(s,.08,.09),n);T.position.set(0,-.04,w),e.add(T)});const h=new xe(.24,.09,1.38),d=Math.floor(s/.65);for(let w=0;w<=d;w++){const T=-s/2+w*.65,_=new O(h,i);_.position.set(T,-.11,0),e.add(_)}const u=new O(new xe(s,.24,1.75),a);u.position.set(0,-.26,0),e.add(u);const f=new O(new xe(s,.56,1.56),o);f.position.set(0,-.66,-.04),e.add(f);const m=new xe(.68,1.6,1.15),x=3.2,p=Math.ceil(s/x);for(let w=-p/2;w<=p/2;w++){const T=w*x,_=new O(m,r);_.position.set(T,-1.55,-.92),e.add(_)}const g=5.4;for(let w=-10.8;w<=10.8;w+=g){const T=new O(new jt(.065,.085,3.85,10),l);T.position.set(w,1.75,-1.05),e.add(T);const _=new O(new xe(.08,.08,1.3),l);_.position.set(w,3.25,-.46),e.add(_);const b=new O(new jt(.025,.025,.85,6),l);b.position.set(w,2.95,-.75),b.rotation.x=.78,e.add(b);const D=new O(new ve(.15,12,10),c);D.scale.set(.85,1.22,.85),D.position.set(w,2.74,-.82),e.add(D);const R=new O(new jt(.09,.1,.05,10),l);R.position.set(w,2.92,-.82),e.add(R)}const v=new O(new jt(.018,.018,s,6),l);v.rotation.z=Math.PI/2,v.position.set(0,3.12,0),e.add(v);const E=Tt(10019734),M=Tt(8377478);return[[-6.5,-1.8,-3.2,6.2,2.4],[.5,-1.9,-3.6,7,2.8],[7.2,-1.7,-3.1,6,2.5]].forEach(([w,T,_,b,D],R)=>{const C=new O(new ve(1,18,12),R%2===0?E:M);C.position.set(w,T,_),C.scale.set(b,D,1.2),e.add(C)}),[[-5.8,-.25,-2.5,16771266,14247001],[5.6,-.2,-2.6,16773851,6064824]].forEach(([w,T,_,b,D])=>{const R=new Ct,C=new O(kt(1.15,.95,.8,.06),Tt(b));C.position.y=.48,R.add(C);const F=new O(new Ds(.92,.65,4),Ke(D));F.rotation.y=Math.PI/4,F.position.y=1.22,R.add(F);const V=new O(new xe(.32,.32,.05),Rs(16770457));V.position.set(0,.56,.41),R.add(V),R.position.set(w,T,_),e.add(R)}),[[-7.8,-.3,-2.3,1,7788146],[-3.6,-.2,-2.5,.82,9298043],[3.4,-.25,-2.4,.9,7260527],[7.8,-.3,-2.2,1.05,7788146]].forEach(([w,T,_,b,D])=>{const R=Lr(b,D);R.position.set(w,T,_),e.add(R)}),e}function wh(s,t=.85){const e=new Is;if(s==="circle")e.absarc(0,0,t*.9,0,Math.PI*2,!1);else if(s==="square"){const n=t*.78,i=t*.24;e.moveTo(-n+i,-n),e.lineTo(n-i,-n),e.quadraticCurveTo(n,-n,n,-n+i),e.lineTo(n,n-i),e.quadraticCurveTo(n,n,n-i,n),e.lineTo(-n+i,n),e.quadraticCurveTo(-n,n,-n,n-i),e.lineTo(-n,-n+i),e.quadraticCurveTo(-n,-n,-n+i,-n)}else if(s==="triangle"){const n=t*.88,i=-t*.72,r=t*.92;e.moveTo(0,n),e.lineTo(-r,i),e.lineTo(r,i),e.closePath()}else if(s==="star"){for(let n=0;n<10;n++){const i=n*Math.PI/5+Math.PI/2,r=n%2===0?t*.96:t*.47,o=Math.cos(i)*r,a=Math.sin(i)*r;n===0?e.moveTo(o,a):e.lineTo(o,a)}e.closePath()}else if(s==="heart"){const n=t*.88;e.moveTo(0,-n*.82),e.bezierCurveTo(-n*1.38,n*.05,-n*.88,n*1.12,0,n*.34),e.bezierCurveTo(n*.88,n*1.12,n*1.38,n*.05,0,-n*.82),e.closePath()}else if(s==="moon"){const n=t*.92;e.moveTo(n*.34,n*.86),e.bezierCurveTo(-n*.94,n*.8,-n*.96,-n*.82,n*.38,-n*.84),e.bezierCurveTo(-n*.24,-n*.54,-n*.26,n*.52,n*.34,n*.86),e.closePath()}return e}function l_(s,t,e,n=.82,i=!1){const r=new Ct,o=wh(s,n*.88),a=n*.34,l=n*.14,c=new _i(o,{depth:a,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:l,bevelThickness:l,curveSegments:10});c.center();const h=new O(c,Ke(t,{roughness:.34}));r.add(h);const d=new _i(o,{depth:a*.4,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:l*1.12,bevelThickness:l*.7,curveSegments:8});d.center();const u=new O(d,Ke(e,{roughness:.45}));u.position.z=-a*.42,r.add(u);const f=s==="moon"?-n*.2:0,m=s==="triangle"?-n*.16:s==="heart"?n*.04:0,x=s==="moon"?n*.52:n*.72,p=s_(r,{z:a/2+l-.02,x:f,y:m,scale:x,happy:i}),g=new O(new hn(n*.98,n*1.16,28),new Ae({color:16770155,transparent:!0,opacity:.9,side:Se}));return g.position.z=-a*.5,g.visible=!1,r.add(g),{group:r,mesh:h,faceRig:p,halo:g}}function c_(s,t,e=.86){const n=new Ct,i=wh(s,e*.92),r=new _i(i,{depth:.08,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:e*.13,bevelThickness:.05,curveSegments:10});r.center();const o=new O(r,Tt(t,{}));o.position.z=-.05,n.add(o);const a=new Ca(i,10),l=new O(a,cn(13215874,{rawColor:!0,inkStrength:.3,washLift:.25,edgePool:.45}));l.position.z=.045,n.add(l);const c=new O(new hn(e*.98,e*1.14,28),new Ae({color:16770155,transparent:!0,opacity:.85,side:Se}));return c.position.z=.06,c.visible=!1,n.add(c),{group:n,rimMesh:o,pocketMesh:l,hintRing:c}}function wr(s,t=1){return s==="bear"?Xg(t):Ir(s,t,{baseSize:2.02})}function ca(s,t=1){return Ir(s,t,{baseSize:1.9})}function Ia(s,t=1){return["bear","cat","dog","frog","duck","bunny"].includes(s)?wr(s,t):ca(s,t)}function h_(s,t=1,e=5983869){return Yg(s,t,e,{baseSize:1.98})}function d_(s,t=1){return Ir(s,t,{baseSize:2.22})}function u_(s=16767065,t=1){const e=new Ct,n=Ke(s,{emissive:s,emissiveIntensity:.14}),i=new O(new ve(.22,12,10),n);i.scale.set(1.22,.88,.72),i.rotation.z=.35,i.position.set(-.08,-.24,0),e.add(i);const r=new O(new jt(.055,.055,.74,8),n);r.position.set(.12,.1,0),e.add(r);const o=new O(new ri(.18,.052,8,12,Math.PI*.9),n);return o.position.set(.28,.32,0),o.rotation.z=-.4,e.add(o),e.scale.setScalar(t),e}function f_(s,t=.75,e=null){return Kg(s,t,e)}function Si(s,t=""){s.innerHTML=`
    <div class="hud3d-top">
      <div class="clay-pill mission-pill" id="flat-hud-pill">${fo(t,20)}</div>
    </div>
    <div class="flat-toast" id="flat-toast"></div>
  `;const e=s.querySelector("#flat-hud-pill"),n=s.querySelector("#flat-toast");let i=null;return{setPill(r,o=!1){e&&(e.innerHTML=fo(r,20),e.classList.toggle("done",o))},showToast(r,o=1350){n&&(n.innerHTML=fo(r,22),n.classList.add("show"),clearTimeout(i),i=setTimeout(()=>n.classList.remove("show"),o))},destroy(){clearTimeout(i)}}}const p_=[{id:"circle",name:"圓形",voiceId:"shape_circle",fill:16739194,rim:14041940},{id:"square",name:"正方形",voiceId:"shape_square",fill:6800895,rim:3839190},{id:"triangle",name:"三角形",voiceId:"shape_triangle",fill:7789436,rim:4631885},{id:"star",name:"星星",voiceId:"shape_star",fill:16767065,rim:14261790},{id:"heart",name:"愛心",voiceId:"shape_heart",fill:16745912,rim:13914761},{id:"moon",name:"月亮",voiceId:"shape_moon",fill:11832575,rim:8476886}],lc=[2,3,4,5];class m_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new dn,this.camera=Hn(28),Wn(this.scene,{skyColor:16774628,hemiGround:16242869}),this.hud=Si(this.hudEl,"🧩 形狀配對　⭐ 0 / 2"),this.bursts=new xn(this.scene,80),this.round=0,this.matchedCount=0,this.time=0,this.destroyed=!1,this.timers=[],this.slots=[],this.pieces=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new U,this._buildStage(),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_buildStage(){this.backdrop=Xn("#F8EFE0","#FCF8EE","#F2E2CA",44,34,-4.5),this.scene.add(this.backdrop),this.clouds=[],[[-4.2,4.75,-3.2,.85],[4.2,4.65,-3.4,.8]].forEach(([t,e,n,i])=>{const r=Mi(i);r.position.set(t,e,n),this.scene.add(r),this.clouds.push({mesh:r,baseX:t,phase:Math.random()*6})}),this.boardGroup=new Ct,this.scene.add(this.boardGroup),this.trayGroup=new Ct,this.scene.add(this.trayGroup),this.roundGroup=new Ct,this.scene.add(this.roundGroup)}_rebuildBoards(t,e,n,i,r,o){for(;this.boardGroup.children.length>0;){const f=this.boardGroup.children[0];this.boardGroup.remove(f),Ve(f)}for(;this.trayGroup.children.length>0;){const f=this.trayGroup.children[0];this.trayGroup.remove(f),Ve(f)}const a=new O(kt(t+.34,e+.34,.44,.2),Gn(12879435));a.position.set(0,n,-.34),this.boardGroup.add(a);const l=new O(kt(t,e,.3,.16),Gn(16043936));l.position.set(0,n,-.2),this.boardGroup.add(l);const c=new jt(.08,.08,.08,10),h=Tt(16774628);[[-t/2+.25,n+e/2-.25],[t/2-.25,n+e/2-.25],[-t/2+.25,n-e/2+.25],[t/2-.25,n-e/2+.25]].forEach(([f,m])=>{const x=new O(c,h);x.rotation.x=Math.PI/2,x.position.set(f,m,-.02),this.boardGroup.add(x)});const d=new O(kt(i+.24,r+.24,.3,.22),Tt(15783608));d.position.set(0,o,-.35),this.trayGroup.add(d);const u=new O(kt(i,r,.24,.18),Tt(16776438));u.position.set(0,o,-.22),this.trayGroup.add(u)}_clearRound(){for(this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[];this.roundGroup.children.length>0;){const t=this.roundGroup.children[0];this.roundGroup.remove(t),Ve(t)}this.slots=[],this.pieces=[]}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0;const e=lc[Math.min(t,lc.length-1)],n=[...p_].sort(()=>Math.random()-.5).slice(0,e),i=[...n].sort(()=>Math.random()-.5);e>1&&i.every((r,o)=>r.id===n[o].id)&&i.push(i.shift()),n.forEach((r,o)=>{const a=c_(r.id,r.fill,.85);this.roundGroup.add(a.group),this.slots.push({def:r,idx:o,cavity:a,x:0,y:0,filled:!1,spring:new Ie(1,280,14)})}),i.forEach((r,o)=>{const a=l_(r.id,r.fill,r.rim,.82,!1),l=Ki(.74,.24,.22);l.position.set(0,-.78,-.22),a.group.add(l),this.roundGroup.add(a.group),this.pieces.push({def:r,idx:o,sculpted:a,shadow:l,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new Ie(.84,270,14),wobblePhase:o*1.4}),this.pieces[this.pieces.length-1].spring.target=1}),this.pieces.forEach((r,o)=>{const a=setTimeout(()=>{this.destroyed||(r.spring.target=1,r.spring.impulse(3.6))},60+o*70);this.timers.push(a)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🧩 形狀配對　⭐ ${this.matchedCount} / ${this.slots.length}`,this.matchedCount===this.slots.length&&this.slots.length>0)}_layoutRound(){const t=this.h>this.w,e=this.slots.length||2,n=t?7.8:13.8,i=t?13:8.8;Vn(this.camera,this.w,this.h,n,i,t?.2:.1);const r=t&&e>=4,o=r?.84:t?e<=2?1.12:.92:e>=5?.92:1.08,a=t?1.85:1.32,l=t?-2.75:-2.15,c=r?4.35:3.2,h=r?4.1:t?3.1:2.95,d=t?6.9:Math.min(12.2,Math.max(7.2,e*2.38)),u=d;this._rebuildBoards(d,c,a,u,h,l);const f=(m,x,p)=>{if(r){const g=Math.ceil(m.length/2),v=m.length-g,E=Math.min(2.15,(d-1.3)/Math.max(1,g-1)),M=v>1?Math.min(2.15,(d-1.3)/(v-1)):0;m.forEach((w,T)=>{const _=T<g,b=_?g:v,D=_?T:T-g,R=_?E:M,C=b===1?0:-((b-1)*R)/2+D*R,F=x+(_?.92:-.92);this._applyPos(w,C,F,o,p)})}else{const g=m.length===1?0:Math.min(t?2.25:2.55,(d-1.6)/(m.length-1));m.forEach((v,E)=>{const M=-((m.length-1)*g)/2+E*g;this._applyPos(v,M,x,o,p)})}};f(this.slots,a,!0),f(this.pieces,l,!1),this.hitRadius=1.15*o}_applyPos(t,e,n,i,r){if(r)t.x=e,t.y=n,t.baseScale=i,t.cavity.group.position.set(e,n,-.02),t.cavity.group.scale.setScalar(i);else if(t.homeX=e,t.homeY=n,t.baseScale=i,!t.matched&&(!this.activeDrag||this.activeDrag.piece!==t))t.x=e,t.y=n,t.sculpted.group.position.set(e,n,.25);else if(t.matched){const o=this.slots.find(a=>a.def.id===t.def.id);o&&(t.x=o.x,t.y=o.y,t.sculpted.group.position.set(o.x,o.y,.22))}}_refreshHighlights(){const t=this.activeDrag?.piece?.def.id||this.selectedPiece?.def.id||null;for(const e of this.pieces)e.sculpted.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.slots)e.cavity.hintRing.visible=!e.filled&&t===e.def.id}_handleDown(t){if(this.destroyed)return;st.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.25,this.tmpVec);let n=null,i=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<i&&(i=o,n=r)}if(n){this.selectedPiece=n,this.activeDrag={pointerId:t.pointerId,piece:n,startX:e.x,startY:e.y,moved:!1},n.spring.impulse(5),n.sculpted.group.position.z=.95,st.playSoftTap(),st.playVoice(n.def.voiceId),this._refreshHighlights();return}if(this.selectedPiece){for(const r of this.slots)if(!r.filled&&Math.hypot(e.x-r.x,e.y-r.y)<this.hitRadius*1.15){r.def.id===this.selectedPiece.def.id?(this._snapPiece(this.selectedPiece,r),this.selectedPiece=null):(st.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=Je(t.clientX,t.clientY,this.domElement,this.camera,.95,this.tmpVec);Math.hypot(n.x-e.startX,n.y-e.startY)>.16&&(e.moved=!0);const i=e.piece;i.x=n.x,i.y=n.y,i.sculpted.group.position.set(n.x,n.y,.95);const r=this.slots.find(o=>!o.filled&&o.def.id===i.def.id);r&&Math.hypot(n.x-r.x,n.y-r.y)<this.hitRadius*.92&&(this.activeDrag=null,this.selectedPiece=null,this._snapPiece(i,r),this._refreshHighlights())}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const n=e.piece;if(n.matched)return;const i=this.slots.find(r=>!r.filled&&r.def.id===n.def.id);i&&Math.hypot(n.x-i.x,n.y-i.y)<this.hitRadius*1.25?(this.selectedPiece=null,this._snapPiece(n,i)):e.moved?(st.playBoing(.92),this._flyBackHome(n)):n.sculpted.group.position.z=.52,this._refreshHighlights()}_flyBackHome(t){this.flyingPieces=this.flyingPieces.filter(e=>e.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.sculpted.group.position.z,tx:t.homeX,ty:t.homeY,tz:.25,t:0,dur:.24})}_snapPiece(t,e){if(!(t.matched||e.filled))if(t.matched=!0,e.filled=!0,t.shadow.visible=!1,t.sculpted.faceRig.normalEyes.visible=!1,t.sculpted.faceRig.happyEyes.visible=!0,this.flyingPieces=this.flyingPieces.filter(n=>n.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.sculpted.group.position.z,tx:e.x,ty:e.y,tz:.22,t:0,dur:.2,onDone:()=>{t.spring.impulse(6.2),e.spring.impulse(4),this.bursts.burst(e.x,e.y,.6,{count:22,speed:4.4,upBoost:4.2,scale:1.05})}}),this.matchedCount++,this._updateHud(),st.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ ${t.def.name}！`),this.matchedCount>=this.slots.length){const n=setTimeout(()=>{this.destroyed||(st.playCelebrate(),st.playVoice("round_win",{force:!0}),this.hud.showToast("🎉 好棒喔！",1600),this.bursts.burst(-2.2,1.5,1,{count:22,speed:5,upBoost:5,scale:1.1}),this.bursts.burst(2.2,1.5,1,{count:22,speed:5,upBoost:5,scale:1.1}))},420),i=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2150);this.timers.push(n,i)}else st.playVoice(t.def.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.clouds)e.mesh.position.x=e.baseX+Math.sin(this.time*.35+e.phase)*.55;for(const e of this.slots){const n=e.spring.update(t)*(e.baseScale||1);if(e.cavity.group.scale.setScalar(Math.max(.01,n)),e.cavity.hintRing.visible){const i=1+Math.sin(this.time*6)*.06;e.cavity.hintRing.scale.setScalar(i)}}for(const e of this.pieces){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1),i=this.activeDrag?.piece===e,r=this.selectedPiece===e&&!e.matched?1.08:1;e.sculpted.group.scale.setScalar(n*r*(i?1.12:1)),!e.matched&&!i?(e.sculpted.group.rotation.y=Math.sin(this.time*1.8+e.wobblePhase)*.14,e.sculpted.group.rotation.z=Math.sin(this.time*2.2+e.wobblePhase)*.04):(e.sculpted.group.rotation.y*=.85,e.sculpted.group.rotation.z*=.85)}for(let e=this.flyingPieces.length-1;e>=0;e--){const n=this.flyingPieces[e];if(n.t+=t/n.dur,n.t>=1){n.piece.x=n.tx,n.piece.y=n.ty,n.piece.sculpted.group.position.set(n.tx,n.ty,n.tz),this.flyingPieces.splice(e,1),n.onDone&&n.onDone();continue}const i=1-Math.pow(1-n.t,3);n.piece.x=n.sx+(n.tx-n.sx)*i,n.piece.y=n.sy+(n.ty-n.sy)*i+Math.sin(n.t*Math.PI)*.45,n.piece.sculpted.group.position.set(n.piece.x,n.piece.y,n.sz+(n.tz-n.sz)*i)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound()}}const mo=[{id:"big",label:"大",fullName:"大的！",voiceId:"size_big",factor:1,badgeHex:"#DC7D7D"},{id:"medium",label:"中",fullName:"中的！",voiceId:"size_medium",factor:.72,badgeHex:"#DFB14B"},{id:"small",label:"小",fullName:"小的！",voiceId:"size_small",factor:.48,badgeHex:"#74B578"}],go=[{itemId:"bear",title:"小熊找小床",padCol:15454394,padRim:12094312,top:"#F7EFE2",bot:"#EFE0CA"},{itemId:"strawberry",title:"草莓裝籃子",padCol:15781334,padRim:12747669,top:"#F9F0F2",bot:"#F2DFE5"},{itemId:"duck",title:"小鴨跳池塘",padCol:12772077,padRim:7052981,top:"#EBF4F7",bot:"#D8EAF0"},{itemId:"bunny",title:"小兔坐草墊",padCol:13493186,padRim:8102764,top:"#F0F6EC",bot:"#DFECD8"},{itemId:"cat",title:"小貓躺抱枕",padCol:14471149,padRim:9403312,top:"#F3EFF7",bot:"#E5DDF0"},{itemId:"apple",title:"蘋果放盤子",padCol:15917496,padRim:12885842,top:"#F9F4E6",bot:"#F0E5C8"}];class g_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new dn,this.camera=Hn(28),Wn(this.scene,{skyColor:16773343}),this.hud=Si(this.hudEl,"🐘 大小排排站　⭐ 0 / 3"),this.bursts=new xn(this.scene,80),this.round=0,this.matchedCount=0,this.theme=go[0],this.time=0,this.destroyed=!1,this.timers=[],this.slots=[],this.pieces=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new U,this.backdropGroup=new Ct,this.stageGroup=new Ct,this.roundGroup=new Ct,this.scene.add(this.backdropGroup,this.stageGroup,this.roundGroup),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_clearGroup(t){for(;t.children.length>0;){const e=t.children[0];t.remove(e),Ve(e)}}_clearRound(){this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[],this._clearGroup(this.roundGroup),this.slots=[],this.pieces=[]}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0,this.theme=go[t%go.length],this._clearGroup(this.backdropGroup),this.backdropGroup.add(Xn(this.theme.top,"#FFFDF9",this.theme.bot,44,34,-4.5));const e=t<2?[...mo]:[...mo].sort(()=>Math.random()-.5);let n=[...mo].sort(()=>Math.random()-.5);n.every((i,r)=>i.id===e[r].id)&&n.push(n.shift()),e.forEach((i,r)=>{const o=new Ct,a=2.45*i.factor,l=new O(kt(a+.22,a+.22,.28,.24*i.factor),Tt(this.theme.padRim));l.position.z=-.18,o.add(l);const c=new O(kt(a,a,.22,.2*i.factor),Tt(this.theme.padCol));c.position.z=-.08,o.add(c);const h=new O(kt(a*.84,a*.84,.08,.16*i.factor),Tt(16775922));h.position.z=.04,o.add(h);const d=Cs(i.label,{bg:i.badgeHex,border:"#FFFFFF",color:"#FFFFFF",canvasW:120,canvasH:120,worldW:.62,worldH:.62,fontSize:58});d.position.set(0,-a/2-.34,.14),o.add(d);const u=new O(new hn(a*.54,a*.64,28),new Ae({color:16770155,transparent:!0,opacity:.9,side:Se}));u.position.z=.09,u.visible=!1,o.add(u),this.roundGroup.add(o),this.slots.push({tier:i,idx:r,group:o,hintRing:u,box:a,x:0,y:0,filled:!1,spring:new Ie(1,270,14)})}),n.forEach((i,r)=>{const o=new Ct,a=Ia(this.theme.itemId,1.1*i.factor);o.add(a);const l=Ki(.8*i.factor,.25*i.factor,.24);l.position.set(0,-.95*i.factor,-.2),o.add(l);const c=new O(new hn(.95*i.factor,1.14*i.factor,28),new Ae({color:16770155,transparent:!0,opacity:.9,side:Se}));c.position.z=-.15,c.visible=!1,o.add(c),this.roundGroup.add(o),this.pieces.push({tier:i,idx:r,group:o,model:a,shadow:l,halo:c,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new Ie(.84,260,14),phase:r*1.5}),this.pieces[this.pieces.length-1].spring.target=1}),this.pieces.forEach((i,r)=>{const o=setTimeout(()=>{this.destroyed||(i.spring.target=1,i.spring.impulse(3.6))},60+r*80);this.timers.push(o)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🐘 ${this.theme.title}　⭐ ${this.matchedCount} / 3`,this.matchedCount===3)}_layoutRound(){const t=this.h>this.w,e=t?8.2:13.6,n=t?13:8.8;Vn(this.camera,this.w,this.h,e,n,t?.2:.1);const i=t?7.4:11.4,r=t?3.9:3.85,o=t?1.9:1.42,a=t?-2.75:-2.28,l=t?3.35:3.18;this._clearGroup(this.stageGroup);const c=new O(kt(i,r,.22,.25),Tt(16776696));c.position.set(0,o,-.38),this.stageGroup.add(c);const h=new O(kt(i,l,.22,.25),Tt(16775148));h.position.set(0,a,-.38),this.stageGroup.add(h);const d=t?.9:1.02,u=t?2.38:3.35,f=o-.92*d;this.slots.forEach((m,x)=>{m.x=(x-1)*u,m.y=f+m.box*d/2,m.baseScale=d,m.group.position.set(m.x,m.y,-.02),m.group.scale.setScalar(d)}),this.pieces.forEach((m,x)=>{if(m.homeX=(x-1)*u,m.homeY=a,m.baseScale=d,!m.matched&&(!this.activeDrag||this.activeDrag.piece!==m))m.x=m.homeX,m.y=m.homeY,m.group.position.set(m.x,m.y,.35);else if(m.matched){const p=this.slots.find(g=>g.tier.id===m.tier.id);p&&(m.x=p.x,m.y=p.y+.08,m.group.position.set(m.x,m.y,.38))}}),this.hitRadius=1.25*d}_refreshHighlights(){const t=this.activeDrag?.piece?.tier.id||this.selectedPiece?.tier.id||null;for(const e of this.pieces)e.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.slots)e.hintRing.visible=!e.filled&&t===e.tier.id}_handleDown(t){if(this.destroyed)return;st.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.35,this.tmpVec);let n=null,i=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<i&&(i=o,n=r)}if(n){this.selectedPiece=n,this.activeDrag={pointerId:t.pointerId,piece:n,sx:e.x,sy:e.y,moved:!1},n.spring.impulse(5),n.group.position.z=1.1,st.playSoftTap(),st.playVoice(n.tier.voiceId),this._refreshHighlights();return}if(this.selectedPiece){for(const r of this.slots)if(!r.filled&&Math.hypot(e.x-r.x,e.y-r.y)<this.hitRadius*1.2){r.tier.id===this.selectedPiece.tier.id?(this._snapPiece(this.selectedPiece,r),this.selectedPiece=null):(st.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=Je(t.clientX,t.clientY,this.domElement,this.camera,1.1,this.tmpVec);Math.hypot(n.x-e.sx,n.y-e.sy)>.16&&(e.moved=!0);const i=e.piece;i.x=n.x,i.y=n.y,i.group.position.set(n.x,n.y,1.1);const r=this.slots.find(o=>!o.filled&&o.tier.id===i.tier.id);r&&Math.hypot(n.x-r.x,n.y-r.y)<this.hitRadius*.95&&(this.activeDrag=null,this.selectedPiece=null,this._snapPiece(i,r),this._refreshHighlights())}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const n=e.piece;if(n.matched)return;const i=this.slots.find(r=>!r.filled&&r.tier.id===n.tier.id);i&&Math.hypot(n.x-i.x,n.y-i.y)<this.hitRadius*1.3?(this.selectedPiece=null,this._snapPiece(n,i)):e.moved?(st.playBoing(.92),this.flyingPieces.push({piece:n,sx:n.x,sy:n.y,sz:n.group.position.z,tx:n.homeX,ty:n.homeY,tz:.35,t:0,dur:.24})):n.group.position.z=.65,this._refreshHighlights()}_snapPiece(t,e){if(!(t.matched||e.filled))if(t.matched=!0,e.filled=!0,t.shadow.visible=!1,this.flyingPieces=this.flyingPieces.filter(n=>n.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.group.position.z,tx:e.x,ty:e.y+.08,tz:.42,t:0,dur:.2,onDone:()=>{t.spring.impulse(6.2),e.spring.impulse(3.8),this.bursts.burst(e.x,e.y,.7,{count:22,speed:4.2,upBoost:4.2,scale:1})}}),this.matchedCount++,this._updateHud(),st.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ ${t.tier.fullName}`),this.matchedCount>=3){const n=setTimeout(()=>{this.destroyed||(st.playCelebrate(),st.playVoice("round_win",{force:!0}),this.hud.showToast("🎉 好棒喔！",1600),this.bursts.burst(0,1.5,1,{count:28,speed:5,upBoost:4.8,scale:1.1}))},420),i=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2150);this.timers.push(n,i)}else st.playVoice(t.tier.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.slots){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1);e.group.scale.setScalar(n),e.hintRing.visible&&e.hintRing.scale.setScalar(1+Math.sin(this.time*6)*.06)}for(const e of this.pieces){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1),i=this.activeDrag?.piece===e,r=this.selectedPiece===e&&!e.matched?1.08:1;e.group.scale.setScalar(n*r*(i?1.12:1)),i?e.model.rotation.y*=.85:e.model.rotation.y=Math.sin(this.time*1.9+e.phase)*.16}for(let e=this.flyingPieces.length-1;e>=0;e--){const n=this.flyingPieces[e];if(n.t+=t/n.dur,n.t>=1){n.piece.x=n.tx,n.piece.y=n.ty,n.piece.group.position.set(n.tx,n.ty,n.tz),this.flyingPieces.splice(e,1),n.onDone&&n.onDone();continue}const i=1-Math.pow(1-n.t,3);n.piece.x=n.sx+(n.tx-n.sx)*i,n.piece.y=n.sy+(n.ty-n.sy)*i+Math.sin(n.t*Math.PI)*.45,n.piece.group.position.set(n.piece.x,n.piece.y,n.sz+(n.tz-n.sz)*i)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound()}}const __=[{id:"red",name:"紅色",voiceId:"color_red",fill:15883371,rim:12728390,items:[{id:"apple",name:"蘋果"},{id:"strawberry",name:"草莓"}]},{id:"yellow",name:"黃色",voiceId:"color_yellow",fill:16766282,rim:13735961,items:[{id:"duck",name:"小鴨"},{id:"banana",name:"香蕉"},{id:"sun",name:"太陽"}]},{id:"green",name:"綠色",voiceId:"color_green",fill:6475628,rim:3841092,items:[{id:"frog",name:"青蛙"},{id:"tree",name:"大樹"}]},{id:"pink",name:"粉紅色",voiceId:"color_pink",fill:16745917,rim:13390476,items:[{id:"bunny",name:"小兔"},{id:"cupcake",name:"小蛋糕"}]},{id:"orange",name:"橘色",voiceId:"color_orange",fill:16751434,rim:13396253,items:[{id:"cat",name:"小貓"},{id:"dog",name:"小狗"}]}];class x_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new dn,this.camera=Hn(28),Wn(this.scene,{skyColor:13364991,hemiGround:10936478}),this.hud=Si(this.hudEl,"🚂 顏色小火車　⭐ 0 / 2"),this.bursts=new xn(this.scene,90),this.round=0,this.matchedCount=0,this.trainState="idle",this.trainOffsetX=0,this.wheelAngle=0,this.puffTimer=0,this.time=0,this.destroyed=!1,this.timers=[],this.wagons=[],this.pieces=[],this.wheels=[],this.steamPuffs=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new U,this.trackY=.25,this.trayY=-2.75,this._buildEnvironment(),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_buildEnvironment(){this.backdrop=Xn("#A1D1E8","#E9F3F4","#CEE5C2",50,38,-5.5),this.scene.add(this.backdrop),this.clouds=[],[[-5.6,4.1,-3.5,.95],[.6,4.5,-3.8,.8],[6.2,3.9,-3.4,.9]].forEach(([t,e,n,i])=>{const r=Mi(i);r.position.set(t,e,n),this.scene.add(r),this.clouds.push({mesh:r,baseX:t,phase:Math.random()*6})}),this.viaduct=a_(32,this.trackY),this.scene.add(this.viaduct),this.trayGroup=new Ct,this.scene.add(this.trayGroup),this.trainRoot=new Ct,this.trainRoot.position.y=this.trackY,this.scene.add(this.trainRoot),this.piecesGroup=new Ct,this.scene.add(this.piecesGroup),this.puffGroup=new Ct,this.scene.add(this.puffGroup),this.puffGeo=new ve(.24,10,8),this.puffMat=Tt(16776694,{rawColor:!0,inkStrength:.18,washLift:.55,edgePool:.25,transparent:!0,opacity:.85})}_rebuildTray(t,e,n){for(;this.trayGroup.children.length>0;){const o=this.trayGroup.children[0];this.trayGroup.remove(o),Ve(o)}const i=new O(kt(t+.24,e+.24,.28,.24),Tt(15060904));i.position.set(0,n,-.35),this.trayGroup.add(i);const r=new O(kt(t,e,.22,.2),Tt(16776436));r.position.set(0,n,-.22),this.trayGroup.add(r)}_clearRound(){for(this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[],this.wheels=[];this.trainRoot.children.length>0;){const t=this.trainRoot.children[0];this.trainRoot.remove(t),Ve(t)}for(;this.piecesGroup.children.length>0;){const t=this.piecesGroup.children[0];this.piecesGroup.remove(t),Ve(t)}for(;this.puffGroup.children.length>0;){const t=this.puffGroup.children[0];this.puffGroup.remove(t)}this.steamPuffs=[],this.wagons=[],this.pieces=[],this.loco=null}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0;const e=t===0?2:3,n=[...__].sort(()=>Math.random()-.5).slice(0,e);this.loco=r_(),this.trainRoot.add(this.loco.group),this.wheels.push(...this.loco.wheels),n.forEach((r,o)=>{const a=o_(r.fill,r.rim,r.name);this.trainRoot.add(a.group),this.wheels.push(...a.wheels),this.wagons.push({colDef:r,idx:o,car:a,localX:0,worldX:0,worldY:0,filled:!1,spring:new Ie(1,270,14)})});const i=[...n].sort(()=>Math.random()-.5);e>1&&i.every((r,o)=>r.id===n[o].id)&&i.push(i.shift()),i.forEach((r,o)=>{const a=r.items[Math.floor(Math.random()*r.items.length)],l=new Ct,c=Ia(a.id,.9);l.add(c);const h=Ki(.7,.22,.24);h.position.set(0,-.82,-.18),l.add(h);const d=new O(new hn(.84,1,28),new Ae({color:16770155,transparent:!0,opacity:.92,side:Se}));d.position.z=-.15,d.visible=!1,l.add(d),this.piecesGroup.add(l),this.pieces.push({colDef:r,pick:a,idx:o,group:l,model:c,shadow:h,halo:d,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new Ie(t===0?.84:.01,260,14),phase:o*1.4}),t===0&&(this.pieces[this.pieces.length-1].spring.target=1)}),t===0?(this.trainState="idle",this.trainOffsetX=0):(this.trainState="entering",this.trainOffsetX=-15,st.playTrainWhistle()),this.pieces.forEach((r,o)=>{const a=setTimeout(()=>{this.destroyed||(r.spring.target=1,r.spring.impulse(4.8))},(t===0?70:380)+o*75);this.timers.push(a)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🚂 顏色小火車　⭐ ${this.matchedCount} / ${this.wagons.length}`,this.matchedCount===this.wagons.length&&this.wagons.length>0)}_layoutRound(){const t=this.h>this.w,e=this.wagons.length||2,n=2.38,i=2.95,r=i+e*n,o=t?Math.max(8.6,r+.9):Math.max(13.2,r+2.2),a=t?13:8.6;Vn(this.camera,this.w,this.h,o,a,t?.3:.15),this.trackY=t?.45:-.15,this.trayY=t?-3.15:-2.65,this.viaduct.position.y=this.trackY,this.trainRoot.position.y=this.trackY;const l=r/2;this.loco&&this.loco.group.position.set(l-i/2,0,0);const c=l-i-n*.48;this.wagons.forEach((m,x)=>{const p=c-x*n;m.localX=p,m.car.group.position.set(p,0,0),m.worldX=p+this.trainOffsetX,m.worldY=this.trackY+1.35}),this.trainRoot.position.x=this.trainOffsetX;const h=t?Math.min(o-1.1,7.8):Math.min(10.8,Math.max(6.8,e*2.8)),d=t?2.85:2.55;this._rebuildTray(h,d,this.trayY);const u=t?.98:1.05,f=e===1?0:Math.min(2.65,(h-1.8)/(e-1));this.pieces.forEach((m,x)=>{m.homeX=-((e-1)*f)/2+x*f,m.homeY=this.trayY,m.baseScale=u,!m.matched&&(!this.activeDrag||this.activeDrag.piece!==m)&&(m.x=m.homeX,m.y=m.homeY,m.group.position.set(m.x,m.y,.6))}),this.hitRadius=1.25*u}_spawnSteamPuff(){if(!this.loco)return;const t=new O(this.puffGeo,this.puffMat.clone()),e=this.trainRoot.position.x+this.loco.group.position.x+this.loco.puffOrigin.x,n=this.trackY+this.loco.puffOrigin.y;t.position.set(e,n,.15),t.scale.setScalar(.5),this.puffGroup.add(t),this.steamPuffs.push({mesh:t,vx:-.9-Math.random()*.6,vy:1.25+Math.random()*.55,life:0,maxLife:1.05})}_refreshHighlights(){const t=this.activeDrag?.piece?.colDef.id||this.selectedPiece?.colDef.id||null;for(const e of this.pieces)e.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.wagons)e.car.highlightRing.visible=!e.filled&&t===e.colDef.id}_handleDown(t){if(this.destroyed||this.trainState==="departing")return;st.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.6,this.tmpVec);let n=null,i=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<i&&(i=o,n=r)}if(n){this.selectedPiece=n,this.activeDrag={pointerId:t.pointerId,piece:n,sx:e.x,sy:e.y,moved:!1},n.spring.impulse(5),n.group.position.z=1.25,st.playSoftTap(),st.playVoice(n.colDef.voiceId),this._refreshHighlights();return}for(const r of this.wagons){const o=this.trainRoot.position.x+r.localX,a=this.trackY+1.25;if(Math.hypot(e.x-o,e.y-a)<1.38){if(this.selectedPiece&&!r.filled){r.colDef.id===this.selectedPiece.colDef.id?(this._boardWagon(this.selectedPiece,r),this.selectedPiece=null):(st.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}r.spring.impulse(3.5),st.playSoftTap(),st.playVoice(r.colDef.voiceId);return}}if(this.loco){const r=this.trainRoot.position.x+this.loco.group.position.x,o=this.trackY+1.3;Math.hypot(e.x-r,e.y-o)<1.55&&(st.playTrainWhistle(),this._spawnSteamPuff(),this._spawnSteamPuff(),this.bursts.burst(r+.8,this.trackY+2.5,.5,{count:10,speed:2.8,upBoost:3.4,scale:.75}))}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=Je(t.clientX,t.clientY,this.domElement,this.camera,1.25,this.tmpVec);Math.hypot(n.x-e.sx,n.y-e.sy)>.16&&(e.moved=!0);const i=e.piece;if(i.x=n.x,i.y=n.y,i.group.position.set(n.x,n.y,1.25),this.trainState==="idle"){const r=this.wagons.find(o=>!o.filled&&o.colDef.id===i.colDef.id);if(r){const o=this.trainRoot.position.x+r.localX,a=this.trackY+1.3;Math.hypot(n.x-o,n.y-a)<1.28&&(this.activeDrag=null,this.selectedPiece=null,this._boardWagon(i,r),this._refreshHighlights())}}}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const n=e.piece;if(n.matched)return;const i=this.wagons.find(a=>!a.filled&&a.colDef.id===n.colDef.id),r=i?this.trainRoot.position.x+i.localX:999,o=this.trackY+1.3;i&&this.trainState==="idle"&&Math.hypot(n.x-r,n.y-o)<1.55?(this.selectedPiece=null,this._boardWagon(n,i)):e.moved?(st.playBoing(.92),this.flyingPieces.push({piece:n,sx:n.x,sy:n.y,sz:n.group.position.z,tx:n.homeX,ty:n.homeY,tz:.6,t:0,dur:.24})):n.group.position.z=.85,this._refreshHighlights()}_boardWagon(t,e){if(t.matched||e.filled)return;t.matched=!0,e.filled=!0,t.shadow.visible=!1,t.halo.visible=!1;const n=this.trainRoot.position.x+e.localX,i=this.trackY+1.48;if(this.flyingPieces=this.flyingPieces.filter(r=>r.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.group.position.z,tx:n,ty:i,tz:.2,t:0,dur:.22,onDone:()=>{this.piecesGroup.remove(t.group),t.group.position.set(0,.08,0),t.group.scale.setScalar(.86),e.car.riderAnchor.add(t.group),e.spring.impulse(5.5),this.bursts.burst(n,i,.7,{count:22,speed:4.5,upBoost:4.4,scale:1})}}),this.matchedCount++,this._updateHud(),st.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ ${e.colDef.name}！`),this.matchedCount>=this.wagons.length){const r=setTimeout(()=>{this.destroyed||(st.playTrainWhistle(),st.playCelebrate(),st.playVoice("train_go",{force:!0}),this.hud.showToast("🚂 嘟嘟！出發囉！",1800),this.trainState="departing",this.bursts.burst(0,this.trackY+2.1,1,{count:28,speed:5.2,upBoost:5,scale:1.1}))},450),o=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2750);this.timers.push(r,o)}else st.playVoice(e.colDef.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const i of this.clouds)i.mesh.position.x=i.baseX+Math.sin(this.time*.3+i.phase)*.6;let e=0;if(this.trainState==="entering"){const i=0-this.trainOffsetX;e=Math.max(4.5,i*3.8),this.trainOffsetX+=e*t,this.trainOffsetX>=-.05&&(this.trainOffsetX=0,this.trainState="idle",e=0),this.trainRoot.position.x=this.trainOffsetX}else this.trainState==="departing"&&(e=7.8,this.trainOffsetX+=e*t,this.trainRoot.position.x=this.trainOffsetX);if(e>.01){this.wheelAngle-=e*t*3.6;for(const i of this.wheels)i.rotation.z=this.wheelAngle;this.trainRoot.position.y=this.trackY+Math.abs(Math.sin(this.time*14))*.045}else this.trainRoot.position.y=this.trackY+Math.sin(this.time*3.2)*.015;this.puffTimer+=t;const n=this.trainState==="departing"?.14:.78;this.puffTimer>=n&&(this.puffTimer=0,this._spawnSteamPuff());for(let i=this.steamPuffs.length-1;i>=0;i--){const r=this.steamPuffs[i];r.life+=t;const o=r.life/r.maxLife;if(o>=1){this.puffGroup.remove(r.mesh),r.mesh.material.dispose(),this.steamPuffs.splice(i,1);continue}r.mesh.position.x+=r.vx*t,r.mesh.position.y+=r.vy*t,r.mesh.scale.setScalar(.5+o*1.15),r.mesh.material.opacity=(1-o)*.82}for(const i of this.wagons){const r=Math.max(.1,i.spring.update(t));i.car.group.scale.set(r,2-r,1),i.car.highlightRing.visible&&i.car.highlightRing.scale.setScalar(1+Math.sin(this.time*6)*.07)}for(const i of this.pieces){if(i.matched){i.model.rotation.y=Math.sin(this.time*3.2+i.phase)*.18;continue}const r=Math.max(.01,i.spring.update(t))*(i.baseScale||1),o=this.activeDrag?.piece===i,a=this.selectedPiece===i?1.08:1;i.group.scale.setScalar(r*a*(o?1.12:1)),o?i.model.rotation.y*=.85:i.model.rotation.y=Math.sin(this.time*1.9+i.phase)*.16}for(let i=this.flyingPieces.length-1;i>=0;i--){const r=this.flyingPieces[i];if(r.t+=t/r.dur,r.t>=1){r.piece.x=r.tx,r.piece.y=r.ty,r.piece.group.position.set(r.tx,r.ty,r.tz),this.flyingPieces.splice(i,1),r.onDone&&r.onDone();continue}const o=1-Math.pow(1-r.t,3);r.piece.x=r.sx+(r.tx-r.sx)*o,r.piece.y=r.sy+(r.ty-r.sy)*o+Math.sin(r.t*Math.PI)*.55,r.piece.group.position.set(r.piece.x,r.piece.y,r.sz+(r.tz-r.sz)*o)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound(),this.puffGeo&&this.puffGeo.dispose(),this.puffMat&&this.puffMat.dispose()}}const v_=[{id:"cat",name:"小貓",voiceId:"animal_cat",accent:16757611},{id:"dog",name:"小狗",voiceId:"animal_dog",accent:16762997},{id:"frog",name:"青蛙",voiceId:"animal_frog",accent:8249476},{id:"duck",name:"小鴨",voiceId:"animal_duck",accent:16769126},{id:"bunny",name:"小兔",voiceId:"animal_bunny",accent:16752327},{id:"bear",name:"小熊",voiceId:"animal_bear",accent:15115884},{id:"strawberry",name:"草莓",voiceId:"food_strawberry",accent:16741775},{id:"banana",name:"香蕉",voiceId:"food_banana",accent:16769126},{id:"watermelon",name:"西瓜",voiceId:"food_watermelon",accent:7133564},{id:"cupcake",name:"小蛋糕",voiceId:"food_cupcake",accent:16749762}],cc=[2,3,4];class M_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new dn,this.camera=Hn(28),Wn(this.scene,{skyColor:15854591,hemiGround:14272511}),this.hud=Si(this.hudEl,"🐾 影子找朋友　⭐ 0 / 2"),this.bursts=new xn(this.scene,80),this.round=0,this.matchedCount=0,this.time=0,this.destroyed=!1,this.timers=[],this.slots=[],this.pieces=[],this.selectedPiece=null,this.activeDrag=null,this.flyingPieces=[],this.tmpVec=new U,this.scene.add(Xn("#EFE9F5","#FAF6FA","#E7E0F0",44,34,-4.5)),this.stageGroup=new Ct,this.roundGroup=new Ct,this.scene.add(this.stageGroup,this.roundGroup),this._startRound(0),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_clearGroup(t){for(;t.children.length>0;){const e=t.children[0];t.remove(e),Ve(e)}}_clearRound(){this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.selectedPiece=null,this.flyingPieces=[],this._clearGroup(this.roundGroup),this.slots=[],this.pieces=[]}_startRound(t){this._clearRound(),this.round=t,this.matchedCount=0;const e=cc[Math.min(t,cc.length-1)],n=[...v_].sort(()=>Math.random()-.5).slice(0,e),i=[...n].sort(()=>Math.random()-.5);e>1&&i.every((r,o)=>r.id===n[o].id)&&i.push(i.shift()),n.forEach((r,o)=>{const a=new Ct,l=new O(kt(2.26,2.26,.24,.28),Tt(13680117));l.position.z=-.18,a.add(l);const c=new O(kt(2.08,2.08,.2,.24),Tt(16776697));c.position.z=-.08,a.add(c);const h=h_(r.id,.88,5983869);h.position.set(0,0,.08),a.add(h);const d=new O(new hn(1.06,1.2,28),new Ae({color:16770155,transparent:!0,opacity:.9,side:Se}));d.position.z=.06,d.visible=!1,a.add(d);const u=new O(new Ta(.95,24),new Ae({color:r.accent,transparent:!0,opacity:.35}));u.position.z=.05,u.visible=!1,a.add(u),this.roundGroup.add(a),this.slots.push({def:r,idx:o,group:a,silhouette:h,hintRing:d,bloomDisc:u,x:0,y:0,filled:!1,spring:new Ie(1,270,14)})}),i.forEach((r,o)=>{const a=new Ct,l=Ia(r.id,.88);a.add(l);const c=Ki(.7,.22,.22);c.position.set(0,-.82,-.2),a.add(c);const h=new O(new hn(.86,1.02,28),new Ae({color:16770155,transparent:!0,opacity:.92,side:Se}));h.position.z=-.15,h.visible=!1,a.add(h),this.roundGroup.add(a),this.pieces.push({def:r,idx:o,group:a,model:l,shadow:c,halo:h,x:0,y:0,homeX:0,homeY:0,matched:!1,spring:new Ie(.84,260,14),phase:o*1.4}),this.pieces[this.pieces.length-1].spring.target=1}),this.pieces.forEach((r,o)=>{const a=setTimeout(()=>{this.destroyed||(r.spring.target=1,r.spring.impulse(3.6))},60+o*75);this.timers.push(a)}),this._updateHud(),this._layoutRound()}_updateHud(){this.hud.setPill(`🐾 影子找朋友　⭐ ${this.matchedCount} / ${this.slots.length}`,this.matchedCount===this.slots.length&&this.slots.length>0)}_layoutRound(){const t=this.h>this.w,e=this.slots.length||2,n=t?7.8:13.8,i=t?13:8.8;Vn(this.camera,this.w,this.h,n,i,t?.2:.1);const r=t&&e>=4,o=r?.88:t?e<=2?1.1:.92:e>=4?.98:1.08,a=t?1.95:1.35,l=t?-2.75:-2.15,c=t?7:Math.min(12.2,Math.max(7.6,e*2.75)),h=r?4.4:3.2,d=r?4:2.95;this._clearGroup(this.stageGroup);const u=new O(kt(c,h,.2,.25),Tt(15195391));u.position.set(0,a,-.36),this.stageGroup.add(u);const f=new O(kt(c,d,.2,.25),Tt(16776697));f.position.set(0,l,-.36),this.stageGroup.add(f);const m=(x,p,g)=>{if(r)x.forEach((E,M)=>{const w=(M%2===0?-.5:.5)*2.45,T=p+(M<2?.95:-.95);this._setItemPos(E,w,T,o,g)});else{const v=x.length===1?0:Math.min(t?2.4:2.75,(c-1.8)/(x.length-1));x.forEach((E,M)=>{const w=-((x.length-1)*v)/2+M*v;this._setItemPos(E,w,p,o,g)})}};m(this.slots,a,!0),m(this.pieces,l,!1),this.hitRadius=1.2*o}_setItemPos(t,e,n,i,r){if(r)t.x=e,t.y=n,t.baseScale=i,t.group.position.set(e,n,-.02),t.group.scale.setScalar(i);else if(t.homeX=e,t.homeY=n,t.baseScale=i,!t.matched&&(!this.activeDrag||this.activeDrag.piece!==t))t.x=e,t.y=n,t.group.position.set(e,n,.35);else if(t.matched){const o=this.slots.find(a=>a.def.id===t.def.id);o&&(t.x=o.x,t.y=o.y,t.group.position.set(o.x,o.y,.35))}}_refreshHighlights(){const t=this.activeDrag?.piece?.def.id||this.selectedPiece?.def.id||null;for(const e of this.pieces)e.halo.visible=!e.matched&&(this.selectedPiece===e||this.activeDrag?.piece===e);for(const e of this.slots)e.hintRing.visible=!e.filled&&t===e.def.id}_handleDown(t){if(this.destroyed)return;st.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.35,this.tmpVec);let n=null,i=this.hitRadius;for(const r of this.pieces){if(r.matched)continue;const o=Math.hypot(e.x-r.x,e.y-r.y);o<i&&(i=o,n=r)}if(n){this.selectedPiece=n,this.activeDrag={pointerId:t.pointerId,piece:n,sx:e.x,sy:e.y,moved:!1},n.spring.impulse(5),n.group.position.z=1.1,st.playSoftTap(),st.playVoice(n.def.voiceId),this._refreshHighlights();return}if(this.selectedPiece){for(const r of this.slots)if(!r.filled&&Math.hypot(e.x-r.x,e.y-r.y)<this.hitRadius*1.18){r.def.id===this.selectedPiece.def.id?(this._snapPiece(this.selectedPiece,r),this.selectedPiece=null):(st.playBoing(.95),r.spring.impulse(-3.2)),this._refreshHighlights();return}}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=Je(t.clientX,t.clientY,this.domElement,this.camera,1.1,this.tmpVec);Math.hypot(n.x-e.sx,n.y-e.sy)>.16&&(e.moved=!0);const i=e.piece;i.x=n.x,i.y=n.y,i.group.position.set(n.x,n.y,1.1);const r=this.slots.find(o=>!o.filled&&o.def.id===i.def.id);r&&Math.hypot(n.x-r.x,n.y-r.y)<this.hitRadius*.95&&(this.activeDrag=null,this.selectedPiece=null,this._snapPiece(i,r),this._refreshHighlights())}_handleUp(t){const e=this.activeDrag;if(!e||t.pointerId!==void 0&&e.pointerId!==t.pointerId)return;this.activeDrag=null;const n=e.piece;if(n.matched)return;const i=this.slots.find(r=>!r.filled&&r.def.id===n.def.id);i&&Math.hypot(n.x-i.x,n.y-i.y)<this.hitRadius*1.3?(this.selectedPiece=null,this._snapPiece(n,i)):e.moved?(st.playBoing(.92),this.flyingPieces.push({piece:n,sx:n.x,sy:n.y,sz:n.group.position.z,tx:n.homeX,ty:n.homeY,tz:.35,t:0,dur:.24})):n.group.position.z=.65,this._refreshHighlights()}_snapPiece(t,e){if(!(t.matched||e.filled))if(t.matched=!0,e.filled=!0,t.shadow.visible=!1,e.silhouette.visible=!1,e.bloomDisc.visible=!0,this.flyingPieces=this.flyingPieces.filter(n=>n.piece!==t),this.flyingPieces.push({piece:t,sx:t.x,sy:t.y,sz:t.group.position.z,tx:e.x,ty:e.y,tz:.35,t:0,dur:.2,onDone:()=>{t.spring.impulse(6.2),e.spring.impulse(4),this.bursts.burst(e.x,e.y,.7,{count:22,speed:4.5,upBoost:4.2,scale:1})}}),this.matchedCount++,this._updateHud(),st.playSnapOk(this.matchedCount-1),this.hud.showToast(`✨ 找到${t.def.name}！`),this.matchedCount>=this.slots.length){const n=setTimeout(()=>{this.destroyed||(st.playCelebrate(),st.playVoice("round_win",{force:!0}),this.hud.showToast("🎉 好棒喔！",1600),this.bursts.burst(0,1.5,1,{count:28,speed:5,upBoost:4.8,scale:1.1}))},420),i=setTimeout(()=>{this.destroyed||this._startRound(this.round+1)},2150);this.timers.push(n,i)}else st.playVoice(t.def.voiceId,{force:!0})}resize(t,e){this.w=t,this.h=e,this._layoutRound()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.slots){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1);e.group.scale.setScalar(n),e.hintRing.visible&&e.hintRing.scale.setScalar(1+Math.sin(this.time*6)*.06)}for(const e of this.pieces){const n=Math.max(.01,e.spring.update(t))*(e.baseScale||1),i=this.activeDrag?.piece===e,r=this.selectedPiece===e&&!e.matched?1.08:1;e.group.scale.setScalar(n*r*(i?1.12:1)),i?e.model.rotation.y*=.85:e.model.rotation.y=Math.sin(this.time*1.9+e.phase)*.16}for(let e=this.flyingPieces.length-1;e>=0;e--){const n=this.flyingPieces[e];if(n.t+=t/n.dur,n.t>=1){n.piece.x=n.tx,n.piece.y=n.ty,n.piece.group.position.set(n.tx,n.ty,n.tz),this.flyingPieces.splice(e,1),n.onDone&&n.onDone();continue}const i=1-Math.pow(1-n.t,3);n.piece.x=n.sx+(n.tx-n.sx)*i,n.piece.y=n.sy+(n.ty-n.sy)*i+Math.sin(n.t*Math.PI)*.45,n.piece.group.position.set(n.piece.x,n.piece.y,n.sz+(n.tz-n.sz)*i)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this._clearRound()}}const hc=[{hex:16745129,voiceId:"color_pink"},{hex:7393023,voiceId:"color_blue"},{hex:16769126,voiceId:"color_yellow"},{hex:8119186,voiceId:"color_green"},{hex:12752639,voiceId:"color_purple"},{hex:16754268,voiceId:"color_orange"},{hex:16739194,voiceId:"color_red"}],dc=["star","heart","flower"];class S_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new dn,this.camera=Hn(28),Wn(this.scene,{skyColor:11986943,hemiGround:10348200}),this.hud=Si(this.hudEl,"✨ 泡泡 0"),this.bursts=new xn(this.scene,100),this.bubbles=[],this.popCount=0,this.spawnAccum=0,this.time=0,this.destroyed=!1,this.visW=14,this.visH=9,this.tmpVec=new U,this._buildEnvironment(),this.resize(this.w,this.h);for(let e=0;e<9;e++)this._spawnBubble({randomY:!0});this._onDown=e=>this._handleDown(e),this.domElement.addEventListener("pointerdown",this._onDown)}_buildEnvironment(){this.backdrop=Xn("#9ECFE8","#E6F3F8","#CBE5C0",52,42,-5),this.scene.add(this.backdrop);const t=Tt(9166987),e=Tt(7655805);[[-5.2,-5.8,-3.2,6.2,2.5],[.4,-6.1,-3.6,7.4,2.8],[5.8,-5.7,-3,6,2.5]].forEach(([n,i,r,o,a],l)=>{const c=new O(new ve(1,18,12),l%2===0?t:e);c.position.set(n,i,r),c.scale.set(o,a,1.2),this.scene.add(c)}),[[-5.4,-4.3,-2.4,1,7526002],[5.2,-4.4,-2.5,.95,8839032]].forEach(([n,i,r,o,a])=>{const l=Lr(o,a);l.position.set(n,i,r),this.scene.add(l)}),this.clouds=[],[[-5,3.4,-3.4,1],[.8,4.1,-3.8,.85],[5.5,3,-3.2,.9]].forEach(([n,i,r,o])=>{const a=Mi(o);a.position.set(n,i,r),this.scene.add(a),this.clouds.push({mesh:a,baseX:n,phase:Math.random()*6})}),this.bubbleLayer=new Ct,this.scene.add(this.bubbleLayer)}_spawnBubble({x:t,y:e,randomY:n=!1}={}){const i=hc[Math.floor(Math.random()*hc.length)],a=(this.h>this.w?.72:.78)*(.85+Math.random()*.34),l=Math.random()<.28?dc[Math.floor(Math.random()*dc.length)]:null,c=f_(i.hex,a,l),h=this.visW/2-a-.35,d=this.visH/2,u=t??(Math.random()*2-1)*Math.max(1.2,h),f=e??(n?(Math.random()*2-1)*(d-1.3):-d-a-.3);c.position.set(u,f,0),this.bubbleLayer.add(c);const m={mesh:c,theme:i,radius:a,isSpecial:!!l,vx:(Math.random()-.5)*.85,vy:.95+Math.random()*.95,wobblePhase:Math.random()*Math.PI*2,wobbleSpeed:1.5+Math.random()*1.1,scaleSpring:new Ie(1,240,14),squishX:new Ie(1,220,12)};m.scaleSpring.set(n?.86:.14),m.scaleSpring.target=1,this.bubbles.push(m)}_handleDown(t){if(this.destroyed)return;st.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,0,this.tmpVec);let n=null,i=1/0;for(const r of this.bubbles){const o=Math.hypot(e.x-r.mesh.position.x,e.y-r.mesh.position.y);o<r.radius*1.28&&o<i&&(i=o,n=r)}n?this._popBubble(n):(st.playBoing(1.1),this.bubbles.length<15&&this._spawnBubble({x:e.x,y:e.y}),this.bursts.burst(e.x,e.y,.2,{count:8,speed:2.4,upBoost:2.4,scale:.65}))}_popBubble(t){const e=this.bubbles.indexOf(t);if(e===-1)return;const{x:n,y:i}=t.mesh.position;this.bubbles.splice(e,1),this.bubbleLayer.remove(t.mesh),Ve(t.mesh),this.popCount++,this.hud.setPill(`✨ 泡泡 ${this.popCount}`,this.popCount>0&&this.popCount%10===0),st.playPop(this.popCount),this.bursts.burst(n,i,.3,{count:t.isSpecial?24:15,speed:4.5,upBoost:3.8,scale:t.isSpecial?1.15:.9}),this.popCount%10===0?(st.playCelebrate(),st.playVoice("praise_great",{force:!0}),this.hud.showToast("🎉 好棒喔！")):(this.popCount%3===1||t.isSpecial)&&st.playVoice(t.theme.voiceId),this.bubbles.length<7&&this._spawnBubble()}resize(t,e){this.w=t,this.h=e;const n=e>t,i=Vn(this.camera,t,e,n?7.4:13.6,n?12.6:8.6,0);this.visW=i.visibleW,this.visH=i.visibleH}update(t){this.time+=t,this.bursts.update(t);for(const i of this.clouds)i.mesh.position.x=i.baseX+Math.sin(this.time*.28+i.phase)*.6;this.spawnAccum+=t,this.spawnAccum>.8&&this.bubbles.length<13&&(this.spawnAccum=0,this._spawnBubble());const e=this.visW/2,n=this.visH/2;for(let i=this.bubbles.length-1;i>=0;i--){const r=this.bubbles[i];if(r.wobblePhase+=r.wobbleSpeed*t,r.mesh.position.x+=(r.vx+Math.sin(r.wobblePhase)*.45)*t,r.mesh.position.y+=r.vy*t,r.mesh.userData.charm&&(r.mesh.userData.charm.rotation.y+=t*1.8,r.mesh.userData.charm.rotation.z=Math.sin(this.time*3+i)*.2),r.mesh.position.x<-e+r.radius+.2?(r.mesh.position.x=-e+r.radius+.2,r.vx=Math.abs(r.vx)*.8+.25,r.squishX.impulse(-3)):r.mesh.position.x>e-r.radius-.2&&(r.mesh.position.x=e-r.radius-.2,r.vx=-Math.abs(r.vx)*.8-.25,r.squishX.impulse(-3)),r.mesh.position.y>n+r.radius+.6){this.bubbles.splice(i,1),this.bubbleLayer.remove(r.mesh),Ve(r.mesh);continue}const o=Math.max(.01,r.scaleSpring.update(t)),a=Math.max(.84,Math.min(1.16,r.squishX.update(t))),l=Math.sin(r.wobblePhase*1.4)*.03;r.mesh.scale.set(o*(a+l),o*(2-a-l),o)}for(let i=0;i<this.bubbles.length;i++){const r=this.bubbles[i];for(let o=i+1;o<this.bubbles.length;o++){const a=this.bubbles[o],l=a.mesh.position.x-r.mesh.position.x,c=a.mesh.position.y-r.mesh.position.y,h=(r.radius+a.radius)*.96,d=l*l+c*c;if(d>1e-4&&d<h*h){const u=Math.sqrt(d),f=l/u,m=c/u,x=(h-u)*.5;r.mesh.position.x-=f*x,r.mesh.position.y-=m*x,a.mesh.position.x+=f*x,a.mesh.position.y+=m*x,r.vx-=f*.9*t*8,a.vx+=f*.9*t*8,Math.abs(r.squishX.velocity)<1.2&&r.squishX.impulse(1.6),Math.abs(a.squishX.velocity)<1.2&&a.squishX.impulse(1.6)}}}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),this.bubbles=[]}}const y_=["barn","bush","cloud","gift","tree","mushroom"],uc=[{id:"cat",voiceId:"animal_cat",name:"小貓",sound:"喵喵！"},{id:"dog",voiceId:"animal_dog",name:"小狗",sound:"汪汪！"},{id:"frog",voiceId:"animal_frog",name:"青蛙",sound:"呱呱！"},{id:"bear",voiceId:"animal_bear",name:"小熊",sound:"哈囉！"},{id:"duck",voiceId:"animal_duck",name:"小鴨",sound:"呱呱！"},{id:"bunny",voiceId:"animal_bunny",name:"小兔",sound:"跳跳！"}];class b_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new dn,this.camera=Hn(28),Wn(this.scene,{skyColor:12774655,hemiGround:10675864}),this.hud=Si(this.hudEl,"🙈 誰躲在裡面？點點看！"),this.bursts=new xn(this.scene,90),this.slots=[],this.timers=new Set,this.time=0,this.destroyed=!1,this.tmpVec=new U,this._buildScene(),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this.domElement.addEventListener("pointerdown",this._onDown)}_buildScene(){this.scene.add(Xn("#A2D2E8","#EBF5F2","#C9E3BE",48,38,-4.8)),[[-3.8,4.45,-3.4,.78],[3.8,4.4,-3.5,.74]].forEach(([e,n,i,r])=>{const o=Mi(r);o.position.set(e,n,i),this.scene.add(o)});const t=[...uc].sort(()=>Math.random()-.5);y_.forEach((e,n)=>{const i=t[n%t.length],r=new Ct,o=new O(kt(3.08,2.84,.16,.34),Tt(13941408));o.position.z=-.35,r.add(o);const a=new O(kt(2.88,2.64,.12,.28),Tt(16776694));a.position.z=-.26,r.add(a);const l=Ki(.92,.24,.2);l.position.set(0,-.88,-.14),r.add(l);const c=new Ct,h=wr(i.id,.98);c.add(h),c.position.set(0,.08,.16),c.scale.setScalar(.001),c.visible=!1,r.add(c);const d=new Ct,u=d_(e,1);d.add(u),d.position.set(0,-.02,.36),r.add(d);const f=Cs(`${i.sound} ${i.name}`,{bg:"#FFFDF7",border:"#C9A984",color:"#B85646",canvasW:260,canvasH:80,worldW:2.15,worldH:.66,fontSize:34});f.position.set(0,-1.04,.65),f.visible=!1,r.add(f),this.scene.add(r),this.slots.push({idx:n,spotId:e,slotGroup:r,animalWrap:c,coverWrap:d,badge:f,animal:i,revealed:!1,hideTimer:null,x:0,y:0,animalScale:new Ie(.001,280,14),coverScale:new Ie(1,260,15),coverOffX:new Ie(0,220,15),coverOffY:new Ie(0,220,15),wigglePhase:n*1.15})})}_handleDown(t){if(this.destroyed)return;st.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.3,this.tmpVec);for(const n of this.slots)if(Math.abs(e.x-n.x)<this.hitHalfW&&Math.abs(e.y-n.y)<this.hitHalfH){this._tapSlot(n);return}}_tapSlot(t){if(t.hideTimer&&(clearTimeout(t.hideTimer),this.timers.delete(t.hideTimer),t.hideTimer=null),st.playPeekaboo(),st.playVoice(t.animal.voiceId,{force:!0}),this.bursts.burst(t.x,t.y+.1,.7,{count:20,speed:4.2,upBoost:4,scale:.95}),t.revealed){t.animalScale.impulse(5),t.hideTimer=setTimeout(()=>this._hideSlot(t),1750),this.timers.add(t.hideTimer);return}t.revealed=!0,t.animalWrap.visible=!0,t.animalScale.target=1,t.animalScale.impulse(5.5),t.coverScale.target=.42,t.coverOffX.target=.92,t.coverOffY.target=-.62,t.badge.visible=!0,t.hideTimer=setTimeout(()=>this._hideSlot(t),3800),this.timers.add(t.hideTimer)}_hideSlot(t){if(this.destroyed)return;t.revealed=!1,t.animalScale.target=.001,t.coverScale.target=1,t.coverOffX.target=0,t.coverOffY.target=0,t.badge.visible=!1;const e=setTimeout(()=>{if(this.destroyed||t.revealed)return;const n=uc.filter(r=>r.id!==t.animal.id),i=n[Math.floor(Math.random()*n.length)];for(t.animal=i;t.animalWrap.children.length>0;){const r=t.animalWrap.children[0];t.animalWrap.remove(r),Ve(r)}t.animalWrap.add(wr(i.id,.98)),t.animalWrap.visible=!1,t.badge.userData.updateText(`${i.sound} ${i.name}`)},420);this.timers.add(e)}resize(t,e){this.w=t,this.h=e;const n=e>t,i=n?2:3,r=n?3:2,o=n?7.6:12.6,a=n?12.4:8.4;Vn(this.camera,t,e,o,a,n?.35:.25);const l=n?1.02:1.08,c=n?3.45:3.72,h=n?3.22:3.28,d=n?-.25:-.2;this.slots.forEach((u,f)=>{const m=f%i,x=Math.floor(f/i);u.x=(m-(i-1)/2)*c,u.y=((r-1)/2-x)*h+d,u.slotGroup.position.set(u.x,u.y,0),u.slotGroup.scale.setScalar(l)}),this.hitHalfW=1.62*l,this.hitHalfH=1.48*l}update(t){this.time+=t,this.bursts.update(t);for(const e of this.slots){const n=Math.max(.001,e.animalScale.update(t)),i=Math.max(.1,e.coverScale.update(t)),r=e.coverOffX.update(t),o=e.coverOffY.update(t);if(e.animalWrap.scale.setScalar(n),e.revealed)e.animalWrap.position.y=.08+Math.abs(Math.sin(this.time*5.2+e.idx))*.16,e.animalWrap.rotation.y=Math.sin(this.time*3.4+e.idx)*.28,e.coverWrap.rotation.z=-.2;else{const a=Math.sin(this.time*2.2+e.wigglePhase);e.coverWrap.rotation.z=a>.72?Math.sin(this.time*20)*.1:0,e.coverWrap.rotation.y=Math.sin(this.time*1.4+e.wigglePhase)*.08}e.coverWrap.scale.setScalar(i),e.coverWrap.position.set(r,-.02+o,e.revealed?.45:.38)}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),this.timers.forEach(t=>clearTimeout(t)),this.timers.clear()}}const fc=[{id:"rainbow",iconKey:"rainbow",label:"彩虹",col:"#D97C84"},{id:"stars",iconKey:"star",label:"星星",col:"#DFB654"},{id:"flowers",iconKey:"flower",label:"花朵",col:"#7EB87F"},{id:"burst",iconKey:"firework",label:"煙火",col:"#8E7DC2",action:!0}],tn=[15899302,16103548,16441476,10279070,9425643,10664176,13215979,15904980,15500948,15912308,8837566,11197424];class w_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new dn,this.camera=Hn(28),Wn(this.scene,{skyColor:1779531,hemiSky:14213365,hemiGround:3162480,hemiIntensity:1.05,sunColor:16774612,sunIntensity:1.25,rimColor:10205416,rimIntensity:.6}),this.mode="rainbow",this.colorIdx=0,this.time=0,this.lastSoundAt=0,this.destroyed=!1,this.timers=[],this.pointers=new Map,this.bgStars=[],this.pool={bloom:[],star:[],flower:[],splash:[]},this.active=[],this.visW=14,this.visH=9,this.tmpVec=new U,this._buildScene(),this._mountHud(),this.resize(this.w,this.h),this._onDown=n=>this._handleDown(n),this._onMove=n=>this._handleMove(n),this._onUp=n=>this.pointers.delete(n.pointerId),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0});const e=setTimeout(()=>{this.destroyed||this._spawnFirework(0,.75,!0)},180);this.timers.push(e)}_buildScene(){this.backdrop=Xn("#152245","#1F315D","#2A3F70",54,42,-5,{isNight:!0}),this.scene.add(this.backdrop);const t=ns("moon"),e=new Ae({map:t,transparent:!0,depthWrite:!1,toneMapped:!1,side:Se});this.moon=new O(new Ce(2.45,2.45),e),this.scene.add(this.moon);const n=ns("star"),i=new Ce(.42,.42),r=new Ae({map:n,color:16509352,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1});for(let m=0;m<34;m++){const x=new O(i,r),p=(Math.random()-.5)*2,g=(Math.random()-.5)*2,v=.45+Math.random()*.85;x.position.set(p*7,g*5,-3.2),x.scale.setScalar(v),this.scene.add(x),this.bgStars.push({mesh:x,rx:p,ry:g,baseScale:v,phase:Math.random()*Math.PI*2})}const o=ns("bloom"),a=ns("flower"),l=ns("splash"),c=new Ce(.92,.92),h=new Ce(.84,.84),d=new Ce(.98,.98),u=new Ce(1.45,1.45),f=(m,x,p)=>{const g=new Ae({map:x,color:16777215,transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1,side:Se}),v=new O(m,g);return v.visible=!1,this.scene.add(v),{mesh:v,mat:g,kind:p,vx:0,vy:0,gravity:0,drag:.95,vrz:0,life:0,maxLife:1,startScale:1,endScale:.25,baseAlpha:.9,sway:0}};for(let m=0;m<110;m++)this.pool.bloom.push(f(c,o,"bloom"));for(let m=0;m<75;m++)this.pool.star.push(f(h,n,"star"));for(let m=0;m<40;m++)this.pool.flower.push(f(d,a,"flower"));for(let m=0;m<20;m++)this.pool.splash.push(f(u,l,"splash"))}_mountHud(){this.hudEl.innerHTML=`
      <div class="hud3d-bottom">
        <div class="magic-dock" id="magic-dock">
          ${fc.map(e=>`
              <button class="magic-btn ${e.id===this.mode?"active":""}" data-mode="${e.id}" style="--btn-col:${e.col}" type="button">
                <span class="magic-ico">${$e(e.iconKey,26)}</span>
                <span class="magic-lbl">${e.label}</span>
              </button>
            `).join("")}
        </div>
      </div>
    `;const t=this.hudEl.querySelector("#magic-dock");t.addEventListener("pointerdown",e=>{e.stopPropagation();const n=e.target.closest(".magic-btn");if(!n)return;st.unlock();const i=n.dataset.mode,r=fc.find(o=>o.id===i);r&&(r.action?this._grandFireworks():(this.mode=i,t.querySelectorAll(".magic-btn").forEach(o=>o.classList.toggle("active",o.dataset.mode===i)),st.playGiggle()))})}_acquire(t){const e=this.pool[t];if(e.length>0)return e.pop();const n=this.active.findIndex(i=>i.kind===t);return n!==-1?this.active.splice(n,1)[0]:null}_spawn(t,{x:e,y:n,z:i=0,colorHex:r,vx:o=0,vy:a=0,gravity:l=0,drag:c=.95,startScale:h=1,endScale:d=.25,baseAlpha:u=.9,maxLife:f=1.3,sway:m=0,spin:x=2.4}){const p=this._acquire(t);p&&(p.mat.color.setHex(r??tn[this.colorIdx%tn.length]),p.mat.opacity=u,p.mesh.position.set(e,n,i),p.mesh.rotation.set(0,0,Math.random()*Math.PI*2),p.mesh.scale.setScalar(h),p.mesh.visible=!0,p.vx=o,p.vy=a,p.gravity=l,p.drag=c,p.vrz=(Math.random()-.5)*x,p.life=0,p.maxLife=f,p.startScale=h,p.endScale=d,p.baseAlpha=u,p.sway=m,this.active.push(p))}_spawnFirework(t,e,n=!1){n||st.playFirework();const i=this.colorIdx;this.colorIdx=(this.colorIdx+2)%tn.length,this._spawn("splash",{x:t,y:e,z:.25,colorHex:tn[i%tn.length],startScale:.6,endScale:2.35,baseAlpha:.92,maxLife:.72,spin:1.2});const r=18;for(let o=0;o<r;o++){const a=Math.PI*2*o/r+(Math.random()-.5)*.24,l=2.2+Math.random()*3.8,c=this.mode==="flowers"&&o%3===0?"flower":this.mode==="stars"||o%3===0?"star":"bloom";this._spawn(c,{x:t,y:e,z:(Math.random()-.5)*.4,colorHex:tn[(i+o)%tn.length],vx:Math.cos(a)*l,vy:Math.sin(a)*l,gravity:-3.2,drag:.95,startScale:c==="bloom"?.62+Math.random()*.42:.78+Math.random()*.45,endScale:c==="bloom"?1.1:.25,baseAlpha:c==="bloom"?.78:.95,maxLife:.95+Math.random()*.5,spin:c==="flower"?3.2:2.2})}}_grandFireworks(){st.playCelebrate();for(let t=0;t<5;t++){const e=setTimeout(()=>{if(this.destroyed)return;const n=(Math.random()-.5)*this.visW*.62,i=(Math.random()-.25)*this.visH*.45;this._spawnFirework(n,i,!0)},t*160);this.timers.push(e)}}_handleDown(t){if(this.destroyed)return;st.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,0,this.tmpVec);this.pointers.set(t.pointerId,{x:e.x,y:e.y}),this._spawnFirework(e.x,e.y)}_handleMove(t){const e=this.pointers.get(t.pointerId);if(!e||this.destroyed)return;const n=Je(t.clientX,t.clientY,this.domElement,this.camera,0,this.tmpVec),i=Math.hypot(n.x-e.x,n.y-e.y);if(i<.14)return;this.colorIdx=(this.colorIdx+1)%tn.length;const r=performance.now();if(r-this.lastSoundAt>95){this.lastSoundAt=r;const a=Math.max(0,Math.min(1,(n.x+this.visW/2)/Math.max(1,this.visW)));st.playSparkleNote(a)}const o=Math.min(5,Math.max(1,Math.floor(i/.22)));for(let a=1;a<=o;a++){const l=a/o,c=e.x+(n.x-e.x)*l,h=e.y+(n.y-e.y)*l;this.mode==="rainbow"?(this._spawn("bloom",{x:c,y:h,z:.05,colorHex:tn[(this.colorIdx+a)%tn.length],startScale:.88,endScale:1.38,baseAlpha:.72,maxLife:1.9,spin:.8}),Math.random()<.3&&this._spawn("star",{x:c,y:h,z:.22,colorHex:16443036,vx:(Math.random()-.5)*1.4,vy:.6+Math.random()*1,gravity:-1.1,startScale:.65,endScale:.12,baseAlpha:.95,maxLife:1.05})):this.mode==="stars"?this._spawn("star",{x:c+(Math.random()-.5)*.25,y:h+(Math.random()-.5)*.25,z:.12,colorHex:tn[(this.colorIdx+a)%tn.length],vx:(Math.random()-.5)*1.3,vy:(Math.random()-.5)*1.1+.45,gravity:-.75,startScale:.82+Math.random()*.4,endScale:.15,baseAlpha:.96,maxLife:1.55}):(this._spawn("bloom",{x:c,y:h,z:.02,colorHex:10279070,startScale:.56,endScale:.82,baseAlpha:.6,maxLife:1.7,spin:.6}),a===o&&Math.random()<.75&&this._spawn("flower",{x:c,y:h,z:.25,colorHex:tn[(this.colorIdx+a)%tn.length],vx:(Math.random()-.5)*.55,vy:.55+Math.random()*.65,gravity:0,drag:.985,startScale:.9+Math.random()*.35,endScale:1.15,baseAlpha:.94,maxLife:2.25,sway:.45,spin:1.8}))}e.x=n.x,e.y=n.y}resize(t,e){this.w=t,this.h=e;const n=e>t,i=Vn(this.camera,t,e,n?7.4:13.6,n?12.6:8.6,0);this.visW=i.visibleW,this.visH=i.visibleH,this.moon.position.set(this.visW*.32,this.visH*.3,-2),this.moon.scale.setScalar(n?.85:1);for(const r of this.bgStars)r.mesh.position.set(r.rx*(this.visW*.52),r.ry*(this.visH*.5),-3.2)}update(t){this.time+=t,this.moon.rotation.z=Math.sin(this.time*.9)*.07;for(const e of this.bgStars){const n=.6+.45*Math.sin(this.time*2.4+e.phase);e.mesh.scale.setScalar(e.baseScale*n),e.mesh.rotation.z+=t*.25}for(let e=this.active.length-1;e>=0;e--){const n=this.active[e];n.life+=t;const i=n.life/n.maxLife;if(i>=1){n.mesh.visible=!1,this.active.splice(e,1),this.pool[n.kind].push(n);continue}const r=Math.pow(n.drag,t*60);n.vx*=r,n.vy=n.vy*r+n.gravity*t,n.mesh.position.x+=(n.vx+(n.sway?Math.sin(this.time*3.2+e)*n.sway:0))*t,n.mesh.position.y+=n.vy*t,n.mesh.rotation.z+=n.vrz*t;const o=1-Math.pow(1-i,2),a=n.startScale+(n.endScale-n.startScale)*o;n.mesh.scale.setScalar(Math.max(.01,a));const l=i<.55?n.baseAlpha:n.baseAlpha*Math.max(0,1-(i-.55)/.45);n.mat.opacity=l}}destroy(){this.destroyed=!0,this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.pointers.clear()}}const pc=[{note:"Do",freq:523.25,body:16739194,hPct:1},{note:"Re",freq:587.33,body:16752719,hPct:.94},{note:"Mi",freq:659.25,body:16767053,hPct:.88},{note:"Fa",freq:698.46,body:7199102,hPct:.82},{note:"Sol",freq:783.99,body:6539519,hPct:.76},{note:"La",freq:880,body:8690943,hPct:.7},{note:"Si",freq:987.77,body:12487935,hPct:.65},{note:"Do",freq:1046.5,body:16749788,hPct:.6}],mc=[{name:"小星星",iconKey:"star",voiceId:"song_star",col:"#DC8272",lip:"#B35D4F",tempo:360,seq:[0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0,-1,4,4,3,3,2,2,1,-1,4,4,3,3,2,2,1,-1,0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0]},{name:"小蜜蜂",iconKey:"bee",voiceId:"song_bee",col:"#6CA6C7",lip:"#4B82A3",tempo:330,seq:[4,2,2,-1,3,1,1,-1,0,1,2,3,4,4,4,-1,4,2,2,-1,3,1,1,-1,0,2,4,4,2]},{name:"兩隻老虎",iconKey:"tiger",voiceId:"song_tiger",col:"#A586C2",lip:"#7F629C",tempo:320,seq:[0,1,2,0,-1,0,1,2,0,-1,2,3,4,-1,2,3,4,-1,4,5,4,3,2,0,-1,4,5,4,3,2,0,-1,0,4,0,-1,0,4,0]}];class E_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new dn,this.camera=Hn(28),Wn(this.scene,{skyColor:16774624,hemiGround:15782568}),this.bursts=new xn(this.scene,80),this.barItems=[],this.floatingNotes=[],this.songTimers=[],this.activeSongIdx=-1,this.pointerLastBar=new Map,this.malletSwing=0,this.malletTarget=new U(0,0,1.2),this.time=0,this.destroyed=!1,this.tmpVec=new U,this.scene.add(Xn("#F8EFDC","#FCF7EB","#F3E3C8",48,38,-4.5)),this.xyloGroup=new Ct,this.notesGroup=new Ct,this.scene.add(this.xyloGroup,this.notesGroup),this._buildMallet(),this._mountHud(),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this.pointerLastBar.delete(e.pointerId),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0})}_buildMallet(){this.mallet=new Ct;const t=new O(new jt(.065,.075,2.2,10),Gn(14064476));t.position.y=-1.1,this.mallet.add(t);const e=new O(new ve(.28,14,12),Ke(16739194));this.mallet.add(e);const n=new O(new ri(.24,.04,8,16),Ke(16777215));n.rotation.x=Math.PI/2,this.mallet.add(n),this.mallet.position.set(0,-1.2,1.35),this.mallet.rotation.z=-.35,this.mallet.visible=!1,this.scene.add(this.mallet)}_mountHud(){this.hudEl.innerHTML=`
      <div class="hud3d-top xylo-songs" id="xylo-songs">
        ${mc.map((e,n)=>`
            <button class="clay-pill song-pill" data-song="${n}" style="--song-col:${e.col};--song-lip:${e.lip}" type="button">
              ${$e(e.iconKey,18)}<span>${e.name}</span>
            </button>
          `).join("")}
      </div>
    `,this.hudEl.querySelector("#xylo-songs").addEventListener("pointerdown",e=>{e.stopPropagation();const n=e.target.closest(".song-pill");n&&(st.unlock(),this._toggleSong(Number(n.dataset.song)))})}_refreshSongButtons(){this.hudEl.querySelectorAll(".song-pill").forEach(t=>{t.classList.toggle("active",Number(t.dataset.song)===this.activeSongIdx)})}_rebuildXylophone(){for(;this.xyloGroup.children.length>0;){const o=this.xyloGroup.children[0];this.xyloGroup.remove(o),Ve(o)}this.barItems=[];const t=this.h>this.w,e=t?7.8:13.8,n=t?13.2:8.8;Vn(this.camera,this.w,this.h,e,n,t?.35:.25);const i=Gn(13208402),r=As(16108892);if(!t)[-1.35,1.35].forEach(d=>{const u=new O(kt(10.9,.42,.36,.1),i);u.position.set(0,-.35+d,-.32),this.xyloGroup.add(u)}),pc.forEach((d,u)=>{const f=5.4*d.hPct,m=-11.4/2+1.2675/2+u*(1.2675+.18),x=-.35,p=new Ct;p.position.set(m,x,0);const g=new O(kt(1.2675,f,.36,.14),Ke(d.body,{roughness:.26}));p.add(g);const v=new jt(.11,.12,.12,14);[f/2-.42,-f/2+.42].forEach(M=>{const w=new O(v,r);w.rotation.x=Math.PI/2,w.position.set(0,M,.18),p.add(w)});const E=Cs(d.note,{bg:"rgba(255,255,255,0.92)",border:"#FFFFFF",color:"#5C3A21",canvasW:140,canvasH:84,worldW:1.2675*.78,worldH:1.2675*.46,fontSize:44});E.position.set(0,-f*.12,.2),p.add(E),this.xyloGroup.add(p),this.barItems.push({def:d,idx:u,group:p,slab:g,x:m,y:x,hw:1.2675/2+.18*.5,hh:f/2+.15,spring:new Ie(1,340,14),glowTimer:0})});else{const l=1.0350000000000001,c=6.6,h=4.05;[-1.45,1.45].forEach(d=>{const u=new O(kt(.38,9.1,.36,.1),i);u.position.set(d,h-9.4/2,-.32),this.xyloGroup.add(u)}),pc.forEach((d,u)=>{const f=c*d.hPct,m=0,x=h-l/2-u*(l+.16),p=new Ct;p.position.set(m,x,0);const g=new O(kt(f,l,.34,.14),Ke(d.body,{roughness:.26}));p.add(g);const v=new jt(.1,.11,.12,12);[-f/2+.42,f/2-.42].forEach(M=>{const w=new O(v,r);w.rotation.x=Math.PI/2,w.position.set(M,0,.17),p.add(w)});const E=Cs(d.note,{bg:"rgba(255,255,255,0.92)",border:"#FFFFFF",color:"#5C3A21",canvasW:140,canvasH:80,worldW:1.05,worldH:.6,fontSize:44});E.position.set(0,0,.19),p.add(E),this.xyloGroup.add(p),this.barItems.push({def:d,idx:u,group:p,slab:g,x:m,y:x,hw:f/2+.2,hh:l/2+.16*.5,spring:new Ie(1,340,14),glowTimer:0})})}}_hitTest(t,e){for(let n=0;n<this.barItems.length;n++){const i=this.barItems[n];if(Math.abs(t-i.x)<=i.hw&&Math.abs(e-i.y)<=i.hh)return n}return-1}_strikeBar(t,e,n){const i=this.barItems[t];if(!i)return;st.playMarimba(i.def.freq,.36,.82),i.spring.set(.92),i.spring.impulse(6.8),i.glowTimer=.28;const r=e??i.x,o=n??i.y;this.mallet.visible=!0,this.malletTarget.set(r,o,.45),this.malletSwing=1;const a=u_(i.def.body,.72);a.position.set(r+(Math.random()-.5)*.35,o+.2,.65),this.notesGroup.add(a),this.floatingNotes.push({mesh:a,vx:(Math.random()-.5)*1.1,vy:2.3+Math.random()*.8,life:0,maxLife:.95}),this.bursts.burst(r,o,.55,{count:12,speed:3.4,upBoost:3.6,scale:.85})}_toggleSong(t){if(this.activeSongIdx===t){this._stopSong();return}this._stopSong();const e=mc[t];if(!e)return;this.activeSongIdx=t,this._refreshSongButtons(),st.playVoice(e.voiceId,{force:!0});const n=700;e.seq.forEach((i,r)=>{const o=setTimeout(()=>{this.destroyed||(i>=0&&this._strikeBar(i),r===e.seq.length-1&&(this.activeSongIdx=-1,this._refreshSongButtons()))},n+r*e.tempo);this.songTimers.push(o)})}_stopSong(){this.songTimers.forEach(t=>clearTimeout(t)),this.songTimers=[],this.activeSongIdx=-1,this._refreshSongButtons()}_handleDown(t){if(this.destroyed)return;st.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.15,this.tmpVec),n=this._hitTest(e.x,e.y);n!==-1&&(this._stopSong(),this.pointerLastBar.set(t.pointerId,n),this._strikeBar(n,e.x,e.y))}_handleMove(t){if(!this.pointerLastBar.has(t.pointerId)||this.destroyed)return;const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.15,this.tmpVec),n=this._hitTest(e.x,e.y);n!==-1&&this.pointerLastBar.get(t.pointerId)!==n&&(this.pointerLastBar.set(t.pointerId,n),this._strikeBar(n,e.x,e.y))}resize(t,e){this.w=t,this.h=e,this._rebuildXylophone()}update(t){this.time+=t,this.bursts.update(t);for(const e of this.barItems){const n=e.spring.update(t);e.group.scale.set(n,2-n,1),e.glowTimer>0?(e.glowTimer=Math.max(0,e.glowTimer-t),e.slab.material.emissive.setHex(e.def.body),e.slab.material.emissiveIntensity=e.glowTimer/.28*.45):e.slab.material.emissiveIntensity=0}if(this.mallet.visible&&(this.mallet.position.lerp(this.malletTarget,Math.min(1,t*22)),this.malletSwing>0)){this.malletSwing=Math.max(0,this.malletSwing-t*4.5);const e=Math.sin(this.malletSwing*Math.PI);this.mallet.position.z=.45+e*.65,this.mallet.rotation.x=-e*.45}for(let e=this.floatingNotes.length-1;e>=0;e--){const n=this.floatingNotes[e];n.life+=t;const i=n.life/n.maxLife;if(i>=1){this.notesGroup.remove(n.mesh),Ve(n.mesh),this.floatingNotes.splice(e,1);continue}n.mesh.position.x+=(n.vx+Math.sin(this.time*6+e)*.35)*t,n.mesh.position.y+=n.vy*t,n.mesh.rotation.y+=t*2.5;const r=i<.2?i/.2:1-(i-.2)/.8;n.mesh.scale.setScalar(Math.max(.01,r*.72))}}destroy(){this.destroyed=!0,this._stopSong(),this.pointerLastBar.clear(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp)}}const T_=[{id:"strawberry",voiceId:"food_strawberry",name:"草莓"},{id:"apple",voiceId:"food_apple",name:"蘋果"},{id:"banana",voiceId:"food_banana",name:"香蕉"},{id:"watermelon",voiceId:"food_watermelon",name:"西瓜"},{id:"cupcake",voiceId:"food_cupcake",name:"小蛋糕"},{id:"cookie",voiceId:"food_cookie",name:"小餅乾"}];class A_{constructor(t){this.domElement=t.domElement,this.hudEl=t.hudEl,this.w=t.width||1180,this.h=t.height||820,this.scene=new dn,this.camera=Hn(28),Wn(this.scene,{skyColor:16773596,hemiGround:16240544}),this.hud=Si(this.hudEl,"🐻 ❤️ 0"),this.bursts=new xn(this.scene,90),this.fedCount=0,this.time=0,this.bearMood="idle",this.bearBusy=!1,this.bearDanceTime=0,this.bearSpringX=new Ie(1,240,12),this.bearSpringY=new Ie(1,240,12),this.foodItems=[],this.activeDrag=null,this.flyingFoods=[],this.timers=[],this.destroyed=!1,this.tmpVec=new U,this._buildScene(),this.resize(this.w,this.h),this._onDown=e=>this._handleDown(e),this._onMove=e=>this._handleMove(e),this._onUp=e=>this._handleUp(e),this.domElement.addEventListener("pointerdown",this._onDown),window.addEventListener("pointermove",this._onMove,{passive:!0}),window.addEventListener("pointerup",this._onUp,{passive:!0}),window.addEventListener("pointercancel",this._onUp,{passive:!0}),window.addEventListener("touchend",this._onUp,{passive:!0}),window.addEventListener("touchcancel",this._onUp,{passive:!0})}_buildScene(){this.scene.add(Xn("#F7EBD8","#FCF7EE","#F0DEC4",48,38,-4.5)),this.shelfGroup=new Ct;const t=new O(kt(16,.28,.6,.08),Gn(15119486));this.shelfGroup.add(t);const e=new O(new jt(.32,.38,.62,14),Tt(16765530));e.position.set(-4.2,.42,0),this.shelfGroup.add(e);const n=new O(new jt(.34,.34,.14,14),Tt(16743065));n.position.set(-4.2,.78,0),this.shelfGroup.add(n);const i=new O(new jt(.28,.26,.52,14),Tt(8968447));i.position.set(4.1,.38,0),this.shelfGroup.add(i),this.shelfGroup.position.set(0,4.4,-2.2),this.scene.add(this.shelfGroup),this.bearGroup=new Ct,this.bearModel=wr("bear",1.95),this.bearRig=this.bearModel.userData.rig||{},this.bearGroup.add(this.bearModel);const r=Ki(1.55,.38,.2);r.position.set(0,-1.9,-.35),this.bearGroup.add(r),this.scene.add(this.bearGroup),this.trayBgGroup=new Ct,this.scene.add(this.trayBgGroup),this.trayItemsGroup=new Ct,this.scene.add(this.trayItemsGroup),this.flyGroup=new Ct,this.scene.add(this.flyGroup),T_.forEach((o,a)=>{const l=new Ct,c=new O(kt(1.78,1.72,.2,.28),Tt(16776696));c.position.z=-.14,l.add(c);const h=new O(kt(1.9,1.84,.16,.3),Tt(15913905));h.position.z=-.22,l.add(h);const d=ca(o.id,.8);d.position.z=.22,l.add(d),this.trayItemsGroup.add(l),this.foodItems.push({food:o,idx:a,tile:l,model:d,x:0,y:0,spring:new Ie(1,300,15)})})}_setBearMood(t){if(this.bearMood=t,this.bearRig.setMood){this.bearRig.setMood(t);return}const{normalEyes:e,happyEyes:n,smile:i,mouthOpen:r}=this.bearRig;e&&(e.visible=t!=="happy"),n&&(n.visible=t==="happy"),r&&(r.visible=t==="open"),i&&(i.visible=t!=="open")}_getMouthPos(){return{x:this.bearGroup.position.x,y:this.bearGroup.position.y+.34*this.bearBaseScale,radius:1.65*this.bearBaseScale}}_handleDown(t){if(this.destroyed)return;st.unlock();const e=Je(t.clientX,t.clientY,this.domElement,this.camera,.25,this.tmpVec);for(const n of this.foodItems)if(Math.hypot(e.x-n.x,e.y-n.y)<this.tileHitR){this._startFood(n,t.pointerId,e.x,e.y);return}if(Math.hypot(e.x-this.bearGroup.position.x,e.y-this.bearGroup.position.y)<2.2*this.bearBaseScale){if(this.bearBusy)return;this._setBearMood("happy"),this.bearSpringX.impulse(5.5),this.bearSpringY.impulse(-4.5),st.playGiggle(),st.playVoice("bear_giggle",{force:!0}),this.hud.showToast("嘻嘻！好癢喔！"),this.bursts.burst(e.x,e.y,.8,{count:16,speed:4,upBoost:4,scale:.9});const n=setTimeout(()=>{!this.destroyed&&!this.bearBusy&&!this.activeDrag&&this._setBearMood("idle")},750);this.timers.push(n)}}_startFood(t,e,n,i){this.activeDrag&&this._launchIntoMouth(this.activeDrag),t.spring.impulse(5),t.model.visible=!1;const r=ca(t.food.id,.96*this.tileBaseScale);r.position.set(n,i,1.15),this.flyGroup.add(r),this._setBearMood("open"),this.bearSpringY.impulse(3.5),st.playBoing(1.18),this.activeDrag={pointerId:e,item:t,mesh:r,baseScale:.96*this.tileBaseScale,launched:!1}}_handleMove(t){const e=this.activeDrag;if(!e||t.pointerId!==e.pointerId)return;const n=Je(t.clientX,t.clientY,this.domElement,this.camera,1.15,this.tmpVec);e.mesh.position.set(n.x,n.y,1.15);const i=this._getMouthPos();Math.hypot(n.x-i.x,n.y-i.y)<i.radius&&this._launchIntoMouth(e)}_handleUp(t){const e=this.activeDrag;e&&(t.pointerId!==void 0&&e.pointerId!==void 0&&t.pointerId!==e.pointerId||this._launchIntoMouth(e))}_launchIntoMouth(t){if(!t||t.launched)return;t.launched=!0,this.activeDrag===t&&(this.activeDrag=null);const e=this._getMouthPos();this.flyingFoods.push({item:t.item,mesh:t.mesh,sx:t.mesh.position.x,sy:t.mesh.position.y,tx:e.x,ty:e.y,baseScale:t.baseScale,t:0,dur:.32})}_eatFood(t,e,n){this.bearBusy=!0,this.fedCount++,this.hud.setPill(`🐻 ❤️ ${this.fedCount}`,this.fedCount%5===0),this._setBearMood("happy"),this.bearSpringX.impulse(6.5),this.bearSpringY.impulse(-5.2),st.playChomp(),this.hud.showToast(`啊嗚！${t.name}！`);const i=this.fedCount%5===0;i||st.playVoice(t.voiceId,{force:!0}),this.bursts.burst(e,n,.9,{count:22,speed:4.5,upBoost:4.2,scale:1});const r=setTimeout(()=>{this.destroyed||(this.bearSpringX.impulse(-4.5),this.bearSpringY.impulse(4.8))},220),o=setTimeout(()=>{if(!this.destroyed)if(i){this.bearDanceTime=1.35,st.playCelebrate(),st.playVoice("bear_party",{force:!0}),this.hud.showToast("🎉 吃飽好開心！",1600),this.bursts.burst(0,1.5,1,{count:28,speed:5,upBoost:5,scale:1.1});const a=setTimeout(()=>{this.destroyed||(this.bearBusy=!1,!this.activeDrag&&this.flyingFoods.length===0&&this._setBearMood("idle"))},1350);this.timers.push(a)}else this.bearBusy=!1,!this.activeDrag&&this.flyingFoods.length===0&&this._setBearMood("idle")},780);this.timers.push(r,o)}resize(t,e){this.w=t,this.h=e;const n=e>t,i=n?7.8:13.8,r=n?13:8.8;for(Vn(this.camera,t,e,i,r,n?.2:.1),this.bearBaseScale=n?1.06:1.08,this.bearGroup.position.set(0,n?1.95:1.35,0),this.bearGroup.scale.setScalar(this.bearBaseScale),this.shelfGroup&&(this.shelfGroup.position.y=n?5.15:4.25);this.trayBgGroup.children.length>0;){const p=this.trayBgGroup.children[0];this.trayBgGroup.remove(p),Ve(p)}const o=n?3:6,a=n?2:1,l=n?1.02:.94;this.tileBaseScale=l;const c=n?2.18:1.98,h=2.05,d=n?-2.9:-2.35,u=o*c+.65,f=a*h+.45,m=new O(kt(u+.3,f+.3,.28,.3),Gn(13933411));m.position.set(0,d,-.42),this.trayBgGroup.add(m);const x=new O(kt(u,f,.22,.26),Tt(16775146));x.position.set(0,d,-.32),this.trayBgGroup.add(x),this.foodItems.forEach((p,g)=>{const v=g%o,E=Math.floor(g/o);p.x=(v-(o-1)/2)*c,p.y=d+((a-1)/2-E)*h,p.tile.position.set(p.x,p.y,0),p.tile.scale.setScalar(l)}),this.tileHitR=1.05*l}update(t){this.time+=t,this.bursts.update(t);const e=this.bearSpringX.update(t),n=this.bearSpringY.update(t),i=Math.sin(this.time*2.4)*.022;if(this.bearDanceTime>0?(this.bearDanceTime-=t,this.bearModel.rotation.z=Math.sin(this.time*16)*.16,this.bearModel.position.y=Math.abs(Math.sin(this.time*10))*.32):(this.bearModel.rotation.z*=.85,this.bearModel.position.y*=.85),this.bearRig.leftArm&&this.bearRig.rightArm){const r=this.bearMood==="happy"?Math.sin(this.time*14)*.4:Math.sin(this.time*2.2)*.08;this.bearRig.leftArm.rotation.z=.45+r,this.bearRig.rightArm.rotation.z=-.45-r}this.bearGroup.scale.set(this.bearBaseScale*(e+i),this.bearBaseScale*(n-i),this.bearBaseScale);for(const r of this.foodItems){const o=r.spring.update(t)*this.tileBaseScale;r.tile.scale.setScalar(Math.max(.01,o)),r.model.rotation.y=Math.sin(this.time*1.8+r.idx)*.18}for(let r=this.flyingFoods.length-1;r>=0;r--){const o=this.flyingFoods[r];if(o.t+=t/o.dur,o.t>=1){this.flyGroup.remove(o.mesh),Ve(o.mesh),o.item.model.visible=!0,this.flyingFoods.splice(r,1),this._eatFood(o.item.food,o.tx,o.ty);continue}const a=1-Math.pow(1-o.t,3),l=Math.sin(o.t*Math.PI)*1.25;o.mesh.position.x=o.sx+(o.tx-o.sx)*a,o.mesh.position.y=o.sy+(o.ty-o.sy)*a+l,o.mesh.rotation.z+=t*6,o.mesh.scale.setScalar(Math.max(.01,o.baseScale*(1-o.t*.45)))}}destroy(){this.destroyed=!0,this.hud.destroy(),this.domElement.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),window.removeEventListener("touchend",this._onUp),window.removeEventListener("touchcancel",this._onUp),this.timers.forEach(t=>clearTimeout(t)),this.timers=[],this.activeDrag=null,this.flyingFoods=[]}}const R_={shapes:{Ctor:m_,bgHex:16446438,bgCss:"#FAF3E6"},sizes:{Ctor:g_,bgHex:16511460,bgCss:"#FBF1E4"},colors:{Ctor:x_,bgHex:15135479,bgCss:"#E6F2F7"},shadows:{Ctor:M_,bgHex:16052216,bgCss:"#F4EFF8"},bubbles:{Ctor:S_,bgHex:15004665,bgCss:"#E4F3F9"},peekaboo:{Ctor:b_,bgHex:15267061,bgCss:"#E8F4F5"},fireworks:{Ctor:w_,bgHex:1779531,bgCss:"#1B274B"},xylophone:{Ctor:E_,bgHex:16446435,bgCss:"#FAF3E3"},feedbear:{Ctor:A_,bgHex:16446180,bgCss:"#FAF2E4"},blocks:{Ctor:t_,bgHex:15135480,bgCss:"#E6F2F8"},memory:{Ctor:n_,bgHex:16249318,bgCss:"#F7F1E6"},driver:{Ctor:i_,bgHex:14938870,bgCss:"#E3F2F6"}};function C_(){return navigator.maxTouchPoints>0&&Math.min(window.innerWidth||1024,window.innerHeight||768)<1024||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")}class L_{constructor(t,e,n={},i=null){this.mountEl=t,this.hudEl=e,this.sharedImages=n,Wg(n),this.onFatalContextLoss=i,this.renderer=null,this.activeScene=null,this.activeKey=null,this.activeOptions={},this.rafId=null,this.deferredResizeRaf=null,this.contextRecoveryTimer=null,this.contextLost=!1,this.paused=!1,this.lastTime=0,this._onResize=()=>this._handleResize(),this._onContextLost=r=>{r.preventDefault(),this.contextLost=!0,this._stopLoop(),clearTimeout(this.contextRecoveryTimer),this.contextRecoveryTimer=setTimeout(()=>{if(!(!this.contextLost||!this.activeKey))try{this._rebuildRendererAndRemount()}catch{this.onFatalContextLoss&&this.onFatalContextLoss(this.activeKey)}},950)},this._onContextRestored=()=>{if(clearTimeout(this.contextRecoveryTimer),this.contextLost=!1,this.activeKey)try{this.mount(this.activeKey,this.activeOptions)}catch{this.onFatalContextLoss&&this.onFatalContextLoss(this.activeKey)}}}_getTargetPixelRatio(){const t=Math.min(window.innerWidth||1024,window.innerHeight||768)<560;return Math.min(window.devicePixelRatio||1,t?1.5:2)}_disposeRendererCompletely(){if(!this.renderer)return;const t=this.renderer.domElement;t&&(t.removeEventListener("webglcontextlost",this._onContextLost),t.removeEventListener("webglcontextrestored",this._onContextRestored));try{this.renderer.renderLists.dispose(),this.renderer.dispose()}catch{}Og(),Zg(),this.renderer=null,this.mountEl.innerHTML=""}_rebuildRendererAndRemount(){const t=this.activeKey,e=this.activeOptions;this.unmountSceneOnly(),this._disposeRendererCompletely(),this.contextLost=!1,t&&this.mount(t,e)}_ensureRenderer(t,e){if(this.renderer){const r=this.renderer.getContext();if(r&&!r.isContextLost()){this.renderer.setPixelRatio(this._getTargetPixelRatio()),this.renderer.setSize(t,e,!1);return}this._disposeRendererCompletely()}const n=C_();this.renderer=new Ng({antialias:!n,powerPreference:"default",alpha:!1,stencil:!1,precision:n?"mediump":"highp"}),this.renderer.setPixelRatio(this._getTargetPixelRatio()),this.renderer.setSize(t,e,!1),this.renderer.shadowMap.enabled=!1,this.renderer.toneMapping=da,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=ze,this.renderer.setClearColor(12118271,1);const i=this.renderer.domElement;i.style.display="block",i.style.width="100%",i.style.height="100%",i.style.touchAction="none",i.addEventListener("webglcontextlost",this._onContextLost,!1),i.addEventListener("webglcontextrestored",this._onContextRestored,!1),this.mountEl.innerHTML="",this.mountEl.appendChild(i)}_stopLoop(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.deferredResizeRaf&&(cancelAnimationFrame(this.deferredResizeRaf),this.deferredResizeRaf=null)}mount(t,e={}){this.unmountSceneOnly(),this.activeKey=t,this.activeOptions=e,this.paused=!1;const n=this.mountEl.clientWidth||window.innerWidth||393,i=this.mountEl.clientHeight||window.innerHeight||852;this._ensureRenderer(n,i),this.renderer.renderLists.dispose(),this.hudEl.innerHTML="";const r={renderer:this.renderer,domElement:this.renderer.domElement,hudEl:this.hudEl,width:n,height:i,sharedImages:this.sharedImages,options:e},o={feedbear:["bear","bear_open","bear_happy","strawberry","apple","banana","watermelon","cupcake","cookie"],peekaboo:["barn","bush","cloud","gift","tree","mushroom","cat","dog","frog","bear","duck","bunny"],sizes:["bear","strawberry","duck","bunny","cat","apple"],shadows:["cat","dog","frog","duck","bunny","bear","strawberry","banana","watermelon","cupcake"],colors:["apple","strawberry","duck","banana","sun","frog","tree","bunny","cupcake","cat","dog"]};o[t]&&yh(o[t]);const a=R_[t];a&&(this.mountEl.style.background=a.bgCss,this.renderer.setClearColor(a.bgHex,1),this.activeScene=new a.Ctor(r)),this.activeScene&&!this.contextLost&&(this.activeScene.update(.016),this.renderer.render(this.activeScene.scene,this.activeScene.camera)),window.addEventListener("resize",this._onResize),this.deferredResizeRaf=requestAnimationFrame(()=>{this.deferredResizeRaf=null,this._handleResize()}),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(l=>this._loop(l))}_handleResize(){if(!this.renderer||!this.activeScene||this.contextLost)return;const t=this.mountEl.clientWidth||window.innerWidth,e=this.mountEl.clientHeight||window.innerHeight;t<10||e<10||(this.renderer.setPixelRatio(this._getTargetPixelRatio()),this.renderer.setSize(t,e,!1),this.activeScene.resize&&this.activeScene.resize(t,e),this.renderer.render(this.activeScene.scene,this.activeScene.camera))}_loop(t){if(this.paused||this.contextLost||!this.activeScene||!this.renderer){this.rafId=null;return}this.rafId=requestAnimationFrame(n=>this._loop(n));const e=Math.max(0,Math.min((t-this.lastTime)/1e3,.05));this.lastTime=t,this.activeScene.update(e),this.renderer.render(this.activeScene.scene,this.activeScene.camera)}pause(){this.paused=!0,this._stopLoop()}resume(){if(!(!this.activeKey||!this.activeScene)){if(this.paused=!1,this.contextLost||this.renderer?.getContext()?.isContextLost()){try{this._rebuildRendererAndRemount()}catch{this.onFatalContextLoss&&this.onFatalContextLoss(this.activeKey)}return}this.rafId||(this.lastTime=performance.now(),this.rafId=requestAnimationFrame(t=>this._loop(t)))}}unmountSceneOnly(){clearTimeout(this.contextRecoveryTimer),this._stopLoop(),window.removeEventListener("resize",this._onResize),this.activeScene&&(this.activeScene.destroy&&this.activeScene.destroy(),this.activeScene.scene&&(Ve(this.activeScene.scene),this.activeScene.scene.clear()),this.activeScene=null),this.renderer&&!this.contextLost&&this.renderer.renderLists.dispose(),this.hudEl.innerHTML=""}unmount(){if(this.activeKey=null,this.activeOptions={},this.unmountSceneOnly(),this.renderer&&!this.contextLost)try{this.renderer.clear()}catch{}}}export{L_ as ThreeHost};
