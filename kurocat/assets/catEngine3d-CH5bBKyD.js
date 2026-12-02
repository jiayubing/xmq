const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-Ck06QrgT.js","./index-C8hv2lh4.js","./index-CmV0Ub4S.css"])))=>i.map(i=>d[i]);
var Sh=Object.defineProperty;var yh=(s,t,e)=>t in s?Sh(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var _=(s,t,e)=>yh(s,typeof t!="symbol"?t+"":t,e);import{_ as bh,T as wh,P as Ah,d as Th,G as Me,p as ca,a as Hn,m as Sc,b as Eh,r as Ph,g as Ch,c as Rh,e as rl,D as Lh,f as $e,h as Vr,s as Dh,i as Ih}from"./index-C8hv2lh4.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uo="187",Nh=0,al=1,Uh=2,Nr=1,Fh=2,Is=3,Pn=0,mi=1,ki=2,ds=0,ks=1,ol=2,ll=3,cl=4,kh=5,cs=100,Oh=101,Bh=102,zh=103,Gh=104,Hh=200,Vh=201,Wh=202,Xh=203,yc=204,bc=205,Yh=206,qh=207,Zh=208,Kh=209,Jh=210,$h=211,Qh=212,jh=213,tu=214,Wa=0,Xa=1,Ya=2,Vs=3,qa=4,Za=5,Ka=6,Ja=7,wc=0,eu=1,iu=2,mn=0,Ac=1,Tc=2,Ec=3,Pc=4,Cc=5,Rc=6,Lc=7,Dc=300,ms=301,Ws=302,ha=303,ua=304,Xs=1e3,un=1001,$a=1002,si=1003,nu=1004,ir=1005,ri=1006,da=1007,dn=1008,Pi=1009,Ic=1010,Nc=1011,Ys=1012,Fo=1013,Ki=1014,Oi=1015,Ji=1016,ko=1017,Oo=1018,gs=1020,Uc=35902,Fc=35899,kc=1021,Oc=1022,qi=1023,Cn=1026,En=1027,Bo=1028,zo=1029,On=1030,Go=1031,Ho=1033,Ur=33776,Fr=33777,kr=33778,Or=33779,Qa=35840,ja=35841,to=35842,eo=35843,io=36196,no=37492,so=37496,ro=37488,ao=37489,Wr=37490,oo=37491,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,vo=37816,xo=37817,_o=37818,Mo=37819,So=37820,yo=37821,bo=36492,wo=36494,Ao=36495,To=36283,Eo=36284,Xr=36285,Po=36286,su=3200,hl=0,ru=1,Tn="",Ne="srgb",Yr="srgb-linear",qr="linear",Ie="srgb",fa=7680,au=519,ou=512,lu=513,cu=514,Bc=515,hu=516,uu=517,zc=518,Gc=519,Hc=35044,du=35048,ul="300 es",Bi=2e3,Zr=2001;function fu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pu(){const s=Kr("canvas");return s.style.display="block",s}const dl={};function Jr(...s){const t="THREE."+s.shift();console.log(t,...s)}function Vc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function se(...s){s=Vc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function be(...s){s=Vc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Br(...s){const t=s.join(" ");t in dl||(dl[t]=!0,se(...s))}function mu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const gu={[Wa]:Wa,[Ya]:Ka,[qa]:qa,[Vs]:Za,[Xa]:Xa,[Ka]:Ya,[Ja]:Ja,[Za]:Vs};class zn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fl=1234567;const Os=Math.PI/180,qs=180/Math.PI;function xn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[s&255]+oi[s>>8&255]+oi[s>>16&255]+oi[s>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function pe(s,t,e){return Math.max(t,Math.min(e,s))}function Vo(s,t){return(s%t+t)%t}function vu(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function xu(s,t,e){return s!==t?(e-s)/(t-s):0}function Bs(s,t,e){return(1-e)*s+e*t}function _u(s,t,e,i){return Bs(s,t,1-Math.exp(-e*i))}function Mu(s,t=1){return t-Math.abs(Vo(s,t*2)-t)}function Su(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function yu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function bu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function wu(s,t){return s+Math.random()*(t-s)}function Au(s){return s*(.5-Math.random())}function Tu(s){s!==void 0&&(fl=s);let t=fl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eu(s){return s*Os}function Pu(s){return s*qs}function Cu(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Ru(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lu(s,t,e,i,n){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*d,o*h,o*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function sa(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wo(s,t){if(t.constructor===Float32Array)return s;const e=sa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Xo(s,t){if(t.constructor===Float32Array)return s;const e=sa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Du={DEG2RAD:Os,RAD2DEG:qs,generateUUID:xn,clamp:pe,euclideanModulo:Vo,mapLinear:vu,inverseLerp:xu,lerp:Bs,damp:_u,pingpong:Mu,smoothstep:Su,smootherstep:yu,randInt:bu,randFloat:wu,randFloatSpread:Au,seededRandom:Tu,degToRad:Eu,radToDeg:Pu,isPowerOfTwo:Cu,ceilPowerOfTwo:Ru,floorPowerOfTwo:Wc,setQuaternionFromProperEuler:Lu,normalize:Xo,denormalize:Wo},tl=class tl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tl.prototype.isVector2=!0;let ut=tl;class zi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*x;m<0&&(f=-f,d=-d,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){const S=Math.acos(m),b=Math.sin(S);p=Math.sin(p*S)/b,o=Math.sin(o*S)/b,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+x*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+x*o;const S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),f=l(i/2),d=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const el=class el{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};el.prototype.isVector3=!0;let C=el;const pa=new C,pl=new zi,il=class il{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],S=n[1],b=n[4],M=n[7],P=n[2],E=n[5],v=n[8];return r[0]=a*x+o*S+l*P,r[3]=a*m+o*b+l*E,r[6]=a*p+o*M+l*v,r[1]=c*x+h*S+u*P,r[4]=c*m+h*b+u*E,r[7]=c*p+h*M+u*v,r[2]=f*x+d*S+g*P,r[5]=f*m+d*b+g*E,r[8]=f*p+d*M+g*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ma.makeScale(t,e)),this}rotate(t){return Br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ma.makeRotation(-t)),this}translate(t,e){return Br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};il.prototype.isMatrix3=!0;let ce=il;const ma=new ce,ml=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iu(){const s={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(n.r=gn(n.r),n.g=gn(n.g),n.b=gn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(n.r=fs(n.r),n.g=fs(n.g),n.b=fs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Tn?qr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Yr]:{primaries:t,whitePoint:i,transfer:qr,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),s}const Se=Iu();function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Vn;class Nu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vn===void 0&&(Vn=Kr("canvas")),Vn.width=t.width,Vn.height=t.height;const n=Vn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Vn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Kr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=gn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uu=0;class Yo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ga(n[a].image)):r.push(ga(n[a]))}else r=ga(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function ga(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}let Fu=0;const va=new C;class ci extends zn{constructor(t=ci.DEFAULT_IMAGE,e=ci.DEFAULT_MAPPING,i=un,n=un,r=ri,a=dn,o=qi,l=Pi,c=ci.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=xn(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=Dc;ci.DEFAULT_ANISOTROPY=1;const nl=class nl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(d+1)/2,P=(p+1)/2,E=(h+f)/4,v=(u+x)/4,y=(g+m)/4;return b>M&&b>P?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=E/i,r=v/i):M>P?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=E/n,r=y/n):P<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(P),i=v/r,n=y/r),this.set(i,n,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nl.prototype.isVector4=!0;let ze=nl;class ku extends zn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ci({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Yo(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends ku{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xc extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=si,this.minFilter=si,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ou extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=si,this.minFilter=si,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const na=class na{constructor(t,e,i,n,r,a,o,l,c,h,u,f,d,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,i,n,r,a,o,l,c,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new na().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Wn.setFromMatrixColumn(t,0).length(),r=1/Wn.setFromMatrixColumn(t,1).length(),a=1/Wn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bu,t,zu)}lookAt(t,e,i){const n=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Mn.crossVectors(i,Mi),Mn.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Mn.crossVectors(i,Mi)),Mn.normalize(),nr.crossVectors(Mi,Mn),n[0]=Mn.x,n[4]=nr.x,n[8]=Mi.x,n[1]=Mn.y,n[5]=nr.y,n[9]=Mi.y,n[2]=Mn.z,n[6]=nr.z,n[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],b=i[7],M=i[11],P=i[15],E=n[0],v=n[4],y=n[8],N=n[12],L=n[1],I=n[5],F=n[9],O=n[13],D=n[2],H=n[6],W=n[10],z=n[14],J=n[3],V=n[7],G=n[11],K=n[15];return r[0]=a*E+o*L+l*D+c*J,r[4]=a*v+o*I+l*H+c*V,r[8]=a*y+o*F+l*W+c*G,r[12]=a*N+o*O+l*z+c*K,r[1]=h*E+u*L+f*D+d*J,r[5]=h*v+u*I+f*H+d*V,r[9]=h*y+u*F+f*W+d*G,r[13]=h*N+u*O+f*z+d*K,r[2]=g*E+x*L+m*D+p*J,r[6]=g*v+x*I+m*H+p*V,r[10]=g*y+x*F+m*W+p*G,r[14]=g*N+x*O+m*z+p*K,r[3]=S*E+b*L+M*D+P*J,r[7]=S*v+b*I+M*H+P*V,r[11]=S*y+b*F+M*W+P*G,r[15]=S*N+b*O+M*z+P*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15],S=l*d-c*f,b=o*d-c*u,M=o*f-l*u,P=a*d-c*h,E=a*f-l*h,v=a*u-o*h;return e*(x*S-m*b+p*M)-i*(g*S-m*P+p*E)+n*(g*b-x*P+p*v)-r*(g*M-x*E+m*v)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=e*o-i*a,b=e*l-n*a,M=e*c-r*a,P=i*l-n*o,E=i*c-r*o,v=n*c-r*l,y=h*x-u*g,N=h*m-f*g,L=h*p-d*g,I=u*m-f*x,F=u*p-d*x,O=f*p-d*m,D=S*O-b*F+M*I+P*L-E*N+v*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/D;return t[0]=(o*O-l*F+c*I)*H,t[1]=(n*F-i*O-r*I)*H,t[2]=(x*v-m*E+p*P)*H,t[3]=(f*E-u*v-d*P)*H,t[4]=(l*L-a*O-c*N)*H,t[5]=(e*O-n*L+r*N)*H,t[6]=(m*M-g*v-p*b)*H,t[7]=(h*v-f*M+d*b)*H,t[8]=(a*F-o*L+c*y)*H,t[9]=(i*L-e*F-r*y)*H,t[10]=(g*E-x*M+p*S)*H,t[11]=(u*M-h*E-d*S)*H,t[12]=(o*N-a*I-l*y)*H,t[13]=(e*I-i*N+n*y)*H,t[14]=(x*b-g*P-m*S)*H,t[15]=(h*P-u*b+f*S)*H,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,S=l*c,b=l*h,M=l*u,P=i.x,E=i.y,v=i.z;return n[0]=(1-(x+p))*P,n[1]=(d+M)*P,n[2]=(g-b)*P,n[3]=0,n[4]=(d-M)*E,n[5]=(1-(f+p))*E,n[6]=(m+S)*E,n[7]=0,n[8]=(g+b)*v,n[9]=(m-S)*v,n[10]=(1-(f+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Wn.set(n[0],n[1],n[2]).length();const o=Wn.set(n[4],n[5],n[6]).length(),l=Wn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Di.copy(this);const c=1/a,h=1/o,u=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,e.setFromRotationMatrix(Di),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Bi,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Bi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Zr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Bi,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Bi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Zr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};na.prototype.isMatrix4=!0;let we=na;const Wn=new C,Di=new we,Bu=new C(0,0,0),zu=new C(1,1,1),Mn=new C,nr=new C,Mi=new C,vl=new we,xl=new zi;class vn{constructor(t=0,e=0,i=0,n=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xl.setFromEuler(this),this.setFromQuaternion(xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class qo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gu=0;const _l=new C,Xn=new zi,nn=new we,sr=new C,bs=new C,Hu=new C,Vu=new zi,Ml=new C(1,0,0),Sl=new C(0,1,0),yl=new C(0,0,1),bl={type:"added"},Wu={type:"removed"},Yn={type:"childadded",child:null},xa={type:"childremoved",child:null};class gi extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gi.DEFAULT_UP.clone();const t=new C,e=new vn,i=new zi,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new we},normalMatrix:{value:new ce}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=gi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xn.setFromAxisAngle(t,e),this.quaternion.multiply(Xn),this}rotateOnWorldAxis(t,e){return Xn.setFromAxisAngle(t,e),this.quaternion.premultiply(Xn),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return _l.copy(t).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sr.copy(t):sr.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(bs,sr,this.up):nn.lookAt(sr,bs,this.up),this.quaternion.setFromRotationMatrix(nn),n&&(nn.extractRotation(n.matrixWorld),Xn.setFromRotationMatrix(nn),this.quaternion.premultiply(Xn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bl),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wu),xa.child=t,this.dispatchEvent(xa),xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bl),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}gi.DEFAULT_UP=new C(0,1,0);gi.DEFAULT_MATRIX_AUTO_UPDATE=!0;gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ee extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xu={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xu)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Ma(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Dt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Se.workingColorSpace){if(t=Vo(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ma(a,r,t+1/3),this.g=Ma(a,r,t),this.b=Ma(a,r,t-1/3)}return Se.colorSpaceToWorking(this,n),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const i=Yc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Se.workingToColorSpace(li.copy(this),t),Math.round(pe(li.r*255,0,255))*65536+Math.round(pe(li.g*255,0,255))*256+Math.round(pe(li.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(li.copy(this),e);const i=li.r,n=li.g,r=li.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=Ne){Se.workingToColorSpace(li.copy(this),t);const e=li.r,i=li.g,n=li.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(rr);const i=Bs(Sn.h,rr.h,e),n=Bs(Sn.s,rr.s,e),r=Bs(Sn.l,rr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const li=new Dt;Dt.NAMES=Yc;class Yu extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ii=new C,sn=new C,Sa=new C,rn=new C,qn=new C,Zn=new C,wl=new C,ya=new C,ba=new C,wa=new C,Aa=new ze,Ta=new ze,Ea=new ze;class Ci{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ii.subVectors(t,e),n.cross(Ii);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ii.subVectors(n,e),sn.subVectors(i,e),Sa.subVectors(t,e);const a=Ii.dot(Ii),o=Ii.dot(sn),l=Ii.dot(Sa),c=sn.dot(sn),h=sn.dot(Sa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rn.x),l.addScaledVector(a,rn.y),l.addScaledVector(o,rn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Aa.setScalar(0),Ta.setScalar(0),Ea.setScalar(0),Aa.fromBufferAttribute(t,e),Ta.fromBufferAttribute(t,i),Ea.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(Ta,r.y),a.addScaledVector(Ea,r.z),a}static isFrontFacing(t,e,i,n){return Ii.subVectors(i,e),sn.subVectors(t,e),Ii.cross(sn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),Ii.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return Ci.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return Ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;qn.subVectors(n,i),Zn.subVectors(r,i),ya.subVectors(t,i);const l=qn.dot(ya),c=Zn.dot(ya);if(l<=0&&c<=0)return e.copy(i);ba.subVectors(t,n);const h=qn.dot(ba),u=Zn.dot(ba);if(h>=0&&u<=h)return e.copy(n);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(qn,a);wa.subVectors(t,r);const d=qn.dot(wa),g=Zn.dot(wa);if(g>=0&&d<=g)return e.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Zn,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return wl.subVectors(r,n),o=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(wl,o);const p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(qn,a).addScaledVector(Zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Gn{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ar.copy(i.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),or.subVectors(this.max,ws),Kn.subVectors(t.a,ws),Jn.subVectors(t.b,ws),$n.subVectors(t.c,ws),yn.subVectors(Jn,Kn),bn.subVectors($n,Jn),In.subVectors(Kn,$n);let e=[0,-yn.z,yn.y,0,-bn.z,bn.y,0,-In.z,In.y,yn.z,0,-yn.x,bn.z,0,-bn.x,In.z,0,-In.x,-yn.y,yn.x,0,-bn.y,bn.x,0,-In.y,In.x,0];return!Pa(e,Kn,Jn,$n,or)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,Kn,Jn,$n,or))?!1:(lr.crossVectors(yn,bn),e=[lr.x,lr.y,lr.z],Pa(e,Kn,Jn,$n,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const an=[new C,new C,new C,new C,new C,new C,new C,new C],Ni=new C,ar=new Gn,Kn=new C,Jn=new C,$n=new C,yn=new C,bn=new C,In=new C,ws=new C,or=new C,lr=new C,Nn=new C;function Pa(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Nn.fromArray(s,r);const o=n.x*Math.abs(Nn.x)+n.y*Math.abs(Nn.y)+n.z*Math.abs(Nn.z),l=t.dot(Nn),c=e.dot(Nn),h=i.dot(Nn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ze=new C,cr=new ut;let qu=0;class ei extends zn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hc,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=t!==void 0?sa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xo(t,this.array)}}class qc extends ei{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Zc extends ei{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class _e extends ei{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Zu=new Gn,As=new C,Ca=new C;class $s{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Zu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(As,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(Ca)),this.expandByPoint(As.copy(t.center).sub(Ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ku=0;const Ti=new we,Ra=new gi,Qn=new C,Si=new Gn,Ts=new Gn,ti=new C;class Ye extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fu(t)?Zc:qc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qn).negate(),this.translate(Qn.x,Qn.y,Qn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(ti.addVectors(Si.min,Ts.min),Si.expandByPoint(ti),ti.addVectors(Si.max,Ts.max),Si.expandByPoint(ti)):(Si.expandByPoint(Ts.min),Si.expandByPoint(Ts.max))}Si.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(Qn.fromBufferAttribute(t,c),ti.add(Qn)),n=Math.max(n,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new C,l[N]=new C;const h=new C,u=new C,f=new C,d=new ut,g=new ut,x=new ut,m=new C,p=new C;function S(N,L,I){c[N]=c[L]=c[I]=1,h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,L),f.fromBufferAttribute(i,I),d.fromBufferAttribute(r,N),g.fromBufferAttribute(r,L),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),g.sub(d),x.sub(d);const F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(F),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(F),o[N].add(m),o[L].add(m),o[I].add(m),l[N].add(p),l[L].add(p),l[I].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,L=b.length;N<L;++N){const I=b[N],F=I.start,O=I.count;for(let D=F,H=F+O;D<H;D+=3)S(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new C,P=new C,E=new C,v=new C;function y(N){E.fromBufferAttribute(n,N),v.copy(E);const L=o[N];M.copy(L),M.sub(E.multiplyScalar(E.dot(L))).normalize(),P.crossVectors(v,L);const F=P.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,F)}for(let N=0,L=i.count;N<L;++N)c[N]&&y(N);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ei(f,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ye,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ju{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Al(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Al(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Al(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=xn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const ui=new C;class $r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?sa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xo(t,this.data.array)}}const La=new C,$u=new C,Qu=new ce;class Wi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=La.subVectors(i,e).cross($u.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(La),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Qu.getNormalMatrix(t),n=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ju=0;class Qs extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=xn(),this.name="",this.type="Material",this.blending=ks,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=bc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ns extends Qs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let jn;const Es=new C,ts=new C,es=new C,is=new ut,Ps=new ut,Kc=new we,hr=new C,Cs=new C,ur=new C,Tl=new ut,Da=new ut,El=new ut;class dr extends gi{constructor(t=new Ns){if(super(),this.isSprite=!0,this.type="Sprite",jn===void 0){jn=new Ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ju(e,5);jn.setIndex([0,1,2,0,2,3]),jn.setAttribute("position",new $r(i,3,0,!1)),jn.setAttribute("uv",new $r(i,2,3,!1))}this.geometry=jn,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),Kc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-es.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;fr(hr.set(-.5,-.5,0),es,a,ts,n,r),fr(Cs.set(.5,-.5,0),es,a,ts,n,r),fr(ur.set(.5,.5,0),es,a,ts,n,r),Tl.set(0,0),Da.set(1,0),El.set(1,1);let o=t.ray.intersectTriangle(hr,Cs,ur,!1,Es);if(o===null&&(fr(Cs.set(-.5,.5,0),es,a,ts,n,r),Da.set(0,1),o=t.ray.intersectTriangle(hr,ur,Cs,!1,Es),o===null))return;const l=t.ray.origin.distanceTo(Es);l<t.near||l>t.far||e.push({distance:l,point:Es.clone(),uv:Ci.getInterpolation(Es,hr,Cs,ur,Tl,Da,El,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function fr(s,t,e,i,n,r){is.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Ps.x=r*is.x-n*is.y,Ps.y=n*is.x+r*is.y):Ps.copy(is),s.copy(t),s.x+=Ps.x,s.y+=Ps.y,s.applyMatrix4(Kc)}const on=new C,Ia=new C,pr=new C,mr=new C;class Zo{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ia.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),mr.copy(this.origin).sub(Ia);const r=t.distanceTo(e)*.5,a=-this.direction.dot(pr),o=mr.dot(this.direction),l=-mr.dot(pr),c=mr.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ia).addScaledVector(pr,f),d}intersectSphere(t,e){if(t.radius<0)return null;on.subVectors(t.center,this.origin);const i=on.dot(this.direction),n=on.dot(on)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,i,n,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=i.x-a.x,S=i.y-a.y,b=i.z-a.z,M=Math.abs(l),P=Math.abs(c),E=Math.abs(h);let v,y,N,L,I,F,O,D,H,W,z,J;if(M>=P&&M>=E?(N=l,F=u,H=g,J=p,l>=0?(v=c,y=h,L=f,I=d,O=x,D=m,W=S,z=b):(v=h,y=c,L=d,I=f,O=m,D=x,W=b,z=S)):P>=E?(N=c,F=f,H=x,J=S,c>=0?(v=h,y=l,L=d,I=u,O=m,D=g,W=b,z=p):(v=l,y=h,L=u,I=d,O=g,D=m,W=p,z=b)):(N=h,F=d,H=m,J=b,h>=0?(v=l,y=c,L=u,I=f,O=g,D=x,W=p,z=S):(v=c,y=l,L=f,I=u,O=x,D=g,W=S,z=p)),N===0)return null;const V=v/N,G=y/N,K=1/N,Mt=L-V*F,Ut=I-G*F,et=O-V*H,wt=D-G*H,Rt=W-V*J,zt=z-G*J,Et=Rt*wt-zt*et,Wt=Mt*zt-Ut*Rt,Ae=et*Ut-wt*Mt;if(n){if(Et<0||Wt<0||Ae<0)return null}else if((Et<0||Wt<0||Ae<0)&&(Et>0||Wt>0||Ae>0))return null;const Gt=Et+Wt+Ae;if(Gt===0)return null;const re=K*(Et*F+Wt*H+Ae*J);return(Gt>0?re<0:re>0)?null:this.at(re/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ft extends Qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pl=new we,Un=new Zo,gr=new $s,Cl=new C,vr=new C,xr=new C,_r=new C,Na=new C,Mr=new C,Rl=new C,Sr=new C;class _t extends gi{constructor(t=new Ye,e=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Na.fromBufferAttribute(u,t),a?Mr.addScaledVector(Na,h):Mr.addScaledVector(Na.sub(e),h))}e.add(Mr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(r),Un.copy(t.ray).recast(t.near),!(gr.containsPoint(Un.origin)===!1&&(Un.intersectSphere(gr,Cl)===null||Un.origin.distanceToSquared(Cl)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),Un.copy(t.ray).applyMatrix4(Pl),!(i.boundingBox!==null&&Un.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Un)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,P=b;M<P;M+=3){const E=o.getX(M),v=o.getX(M+1),y=o.getX(M+2);n=yr(this,p,t,i,c,h,u,E,v,y),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const S=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);n=yr(this,a,t,i,c,h,u,S,b,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,P=b;M<P;M+=3){const E=M,v=M+1,y=M+2;n=yr(this,p,t,i,c,h,u,E,v,y),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const S=m,b=m+1,M=m+2;n=yr(this,a,t,i,c,h,u,S,b,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function td(s,t,e,i,n,r,a,o){let l;if(t.side===mi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Pn,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Sr);return c<e.near||c>e.far?null:{distance:c,point:Sr.clone(),object:s}}function yr(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,vr),s.getVertexPosition(l,xr),s.getVertexPosition(c,_r);const h=td(s,t,e,i,vr,xr,_r,Rl);if(h){const u=new C;Ci.getBarycoord(Rl,vr,xr,_r,u),n&&(h.uv=Ci.getInterpolatedAttribute(n,o,l,c,u,new ut)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,l,c,u,new ut)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new C,materialIndex:0};Ci.getNormal(vr,xr,_r,f.normal),h.face=f,h.barycoord=u}return h}class Jc extends ci{constructor(t=null,e=1,i=1,n,r,a,o,l,c=si,h=si,u,f){super(null,a,o,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qr extends ei{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ns=new we,Ll=new we,br=[],Dl=new Gn,ed=new we,Rs=new _t,Ls=new $s;class Ua extends _t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ed)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ns),Dl.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Dl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ns),Ls.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),t.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ns),Ll.multiplyMatrices(i,ns),Rs.matrixWorld=Ll,Rs.raycast(t,br);for(let a=0,o=br.length;a<o;a++){const l=br[a];l.instanceId=r,l.object=this,e.push(l)}br.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jc(new Float32Array(n*this.count),n,this.count,Bo,Oi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fn=new $s,id=new ut(.5,.5),wr=new C;class jr{constructor(t=new Wi,e=new Wi,i=new Wi,n=new Wi,r=new Wi,a=new Wi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){const n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],b=r[13],M=r[14],P=r[15];if(n[0].setComponents(c-a,d-h,p-g,P-S).normalize(),n[1].setComponents(c+a,d+h,p+g,P+S).normalize(),n[2].setComponents(c+o,d+u,p+x,P+b).normalize(),n[3].setComponents(c-o,d-u,p-x,P-b).normalize(),i)n[4].setComponents(l,f,m,M).normalize(),n[5].setComponents(c-l,d-f,p-m,P-M).normalize();else if(n[4].setComponents(c-l,d-f,p-m,P-M).normalize(),e===Bi)n[5].setComponents(c+l,d+f,p+m,P+M).normalize();else if(e===Zr)n[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){Fn.center.set(0,0,0);const e=id.distanceTo(t.center);return Fn.radius=.7071067811865476+e,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(wr.x=n.normal.x>0?t.max.x:t.min.x,wr.y=n.normal.y>0?t.max.y:t.min.y,wr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Il=new we;class Ko{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const r=e[n];Il.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new jr),i[n].setFromProjectionMatrix(Il,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new jr),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Ko().copy(this)}}class $c extends ci{constructor(t=[],e=ms,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hi extends ci{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vs extends ci{constructor(t,e,i=Ki,n,r,a,o=si,l=si,c,h=Cn,u=1){if(h!==Cn&&h!==En)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Qc extends vs{constructor(t,e=Ki,i=ms,n,r,a=si,o=si,l,c=Cn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class jc extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yi extends Ye{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function g(x,m,p,S,b,M,P,E,v,y,N){const L=M/v,I=P/y,F=M/2,O=P/2,D=E/2,H=v+1,W=y+1;let z=0,J=0;const V=new C;for(let G=0;G<W;G++){const K=G*I-O;for(let Mt=0;Mt<H;Mt++){const Ut=Mt*L-F;V[x]=Ut*S,V[m]=K*b,V[p]=D,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[p]=E>0?1:-1,h.push(V.x,V.y,V.z),u.push(Mt/v),u.push(1-G/y),z+=1}}for(let G=0;G<y;G++)for(let K=0;K<v;K++){const Mt=f+K+H*G,Ut=f+K+H*(G+1),et=f+(K+1)+H*(G+1),wt=f+(K+1)+H*G;l.push(Mt,Ut,wt),l.push(Ut,et,wt),J+=6}o.addGroup(d,J,N),d+=J,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ta extends Ye{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=i*2+r,x=n+1,m=new C,p=new C;for(let S=0;S<=g;S++){let b=0,M=0,P=0,E=0;if(S<=i){const N=S/i,L=N*Math.PI/2;M=-h-t*Math.cos(L),P=t*Math.sin(L),E=-t*Math.cos(L),b=N*u}else if(S<=i+r){const N=(S-i)/r;M=-h+N*e,P=t,E=0,b=u+N*f}else{const N=(S-i-r)/i,L=N*Math.PI/2;M=h+t*Math.sin(L),P=t*Math.cos(L),E=t*Math.sin(L),b=u+f+N*u}const v=Math.max(0,Math.min(1,b/d));let y=0;S===0?y=.5/n:S===g&&(y=-.5/n);for(let N=0;N<=n;N++){const L=N/n,I=L*Math.PI*2,F=Math.sin(I),O=Math.cos(I);p.x=-P*O,p.y=M,p.z=P*F,o.push(p.x,p.y,p.z),m.set(-P*O,E,P*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(L+y,v)}if(S>0){const N=(S-1)*x;for(let L=0;L<n;L++){const I=N+L,F=N+L+1,O=S*x+L,D=S*x+L+1;a.push(I,F,O),a.push(F,D,O)}}}this.setIndex(a),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ps extends Ye{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new C,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class He extends Ye{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=i/2;let p=0;S(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(d,2));function S(){const M=new C,P=new C;let E=0;const v=(e-t)/i;for(let y=0;y<=r;y++){const N=[],L=y/r,I=L*(e-t)+t;for(let F=0;F<=n;F++){const O=F/n,D=O*l+o,H=Math.sin(D),W=Math.cos(D);P.x=I*H,P.y=-L*i+m,P.z=I*W,u.push(P.x,P.y,P.z),M.set(H,v,W).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-L),N.push(g++)}x.push(N)}for(let y=0;y<n;y++)for(let N=0;N<r;N++){const L=x[N][y],I=x[N+1][y],F=x[N+1][y+1],O=x[N][y+1];(t>0||N!==0)&&(h.push(L,I,O),E+=3),(e>0||N!==r-1)&&(h.push(I,F,O),E+=3)}c.addGroup(p,E,0),p+=E}function b(M){const P=g,E=new ut,v=new C;let y=0;const N=M===!0?t:e,L=M===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*L,0),f.push(0,L,0),d.push(.5,.5),g++;const I=g;for(let F=0;F<=n;F++){const D=F/n*l+o,H=Math.cos(D),W=Math.sin(D);v.x=N*W,v.y=m*L,v.z=N*H,u.push(v.x,v.y,v.z),f.push(0,L,0),E.x=H*.5+.5,E.y=W*.5*L+.5,d.push(E.x,E.y),g++}for(let F=0;F<n;F++){const O=P+F,D=I+F;M===!0?h.push(D,D+1,O):h.push(D+1,D,O),y+=3}c.addGroup(p,y,M===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const h=i[n],f=i[n+1]-h,d=(a-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new ut:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new C,n=[],r=[],a=[],o=new C,l=new we;for(let d=0;d<=t;d++){const g=d/t;n[d]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(pe(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(pe(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],d*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Jo extends $i{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class nd extends Jo{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function $o(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,n(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const Nl=new C,Ul=new C,Fa=new $o,ka=new $o,Oa=new $o;class ln extends $i{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Ul.subVectors(n[0],n[1]).add(n[0]),c=Ul);const u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Nl.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Nl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Fa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),ka.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Oa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ka.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Oa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Fa.calc(l),ka.calc(l),Oa.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fl(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function sd(s,t){const e=1-s;return e*e*t}function rd(s,t){return 2*(1-s)*s*t}function ad(s,t){return s*s*t}function zs(s,t,e,i){return sd(s,t)+rd(s,e)+ad(s,i)}function od(s,t){const e=1-s;return e*e*e*t}function ld(s,t){const e=1-s;return 3*e*e*s*t}function cd(s,t){return 3*(1-s)*s*s*t}function hd(s,t){return s*s*s*t}function Gs(s,t,e,i,n){return od(s,t)+ld(s,e)+cd(s,i)+hd(s,n)}class th extends $i{constructor(t=new ut,e=new ut,i=new ut,n=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ut){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(t,n.x,r.x,a.x,o.x),Gs(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ud extends $i{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(t,n.x,r.x,a.x,o.x),Gs(t,n.y,r.y,a.y,o.y),Gs(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eh extends $i{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dd extends $i{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ih extends $i{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(zs(t,n.x,r.x,a.x),zs(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nh extends $i{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(zs(t,n.x,r.x,a.x),zs(t,n.y,r.y,a.y),zs(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qo extends $i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Fl(o,l.x,c.x,h.x,u.x),Fl(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new ut().fromArray(n))}return this}}var ea=Object.freeze({__proto__:null,ArcCurve:nd,CatmullRomCurve3:ln,CubicBezierCurve:th,CubicBezierCurve3:ud,EllipseCurve:Jo,LineCurve:eh,LineCurve3:dd,QuadraticBezierCurve:ih,QuadraticBezierCurve3:nh,SplineCurve:Qo});class fd extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new ea[n.type]().fromJSON(n))}return this.cacheLengths=null,this}}class kl extends fd{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new eh(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new ih(this.currentPoint.clone(),new ut(t,e),new ut(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){const o=new th(this.currentPoint.clone(),new ut(t,e),new ut(i,n),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Qo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){const c=new Jo(t,e,i,n,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class yi extends kl{constructor(t){super(t),this.uuid=xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new kl().fromJSON(n))}return this}}function pd(s,t,e=2){const i=t&&t.length,n=i?t[0]*e:s.length;let r=sh(s,0,n,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=_d(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<n;f+=e){const d=s[f],g=s[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Zs(r,a,e,o,l,c,0),a}function sh(s,t,e,i,n){let r;if(n===Rd(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Ol(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Ol(a/i|0,s[a],s[a+1],r);return r&&xs(r,r.next)&&(Js(r),r=r.next),r}function Bn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(xs(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Zs(s,t,e,i,n,r,a){if(!s)return;!a&&r&&wd(s,i,n,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?gd(s,i,n,r):md(s)){t.push(l.i,s.i,c.i),Js(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=vd(Bn(s),t),Zs(s,t,e,i,n,r,2)):a===2&&xd(s,t,e,i,n,r):Zs(Bn(s),t,e,i,n,r,1);break}}}function md(s){const t=s.prev,e=s,i=s.next;if(Xe(t,e,i)>=0)return!1;const n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),f=Math.max(n,r,a),d=Math.max(o,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Us(n,o,r,l,a,c,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gd(s,t,e,i){const n=s.prev,r=s,a=s.next;if(Xe(n,r,a)>=0)return!1;const o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),p=Co(d,g,t,e,i),S=Co(x,m,t,e,i);let b=s.prevZ,M=s.nextZ;for(;b&&b.z>=p&&M&&M.z<=S;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==n&&b!==a&&Us(o,h,l,u,c,f,b.x,b.y)&&Xe(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==n&&M!==a&&Us(o,h,l,u,c,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==n&&b!==a&&Us(o,h,l,u,c,f,b.x,b.y)&&Xe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==n&&M!==a&&Us(o,h,l,u,c,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vd(s,t){let e=s;do{const i=e.prev,n=e.next.next;!xs(i,n)&&ah(i,e,e.next,n)&&Ks(i,n)&&Ks(n,i)&&(t.push(i.i,e.i,n.i),Js(e),Js(e.next),e=s=n),e=e.next}while(e!==s);return Bn(e)}function xd(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ed(a,o)){let l=oh(a,o);a=Bn(a,a.next),l=Bn(l,l.next),Zs(a,t,e,i,n,r,0),Zs(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function _d(s,t,e,i){const n=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=sh(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Td(c))}n.sort(Md);for(let r=0;r<n.length;r++)e=Sd(n[r],e);return e}function Md(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Sd(s,t){const e=yd(s,t);if(!e)return t;const i=oh(e,s);return Bn(i,i.next),Bn(e,e.next)}function yd(s,t){let e=t;const i=s.x,n=s.y;let r=-1/0,a;if(xs(s,e))return e;do{if(xs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){const u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&rh(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){const u=Math.abs(n-e.y)/(i-e.x);Ks(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&bd(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function bd(s,t){return Xe(s.prev,s,t.prev)<0&&Xe(t.next,s,s.next)<0}function wd(s,t,e,i){let n=s;do n.z===0&&(n.z=Co(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Ad(n)}function Ad(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Co(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Td(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function rh(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Us(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&rh(s,t,e,i,n,r,a,o)}function Ed(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Pd(s,t)&&(Ks(s,t)&&Ks(t,s)&&Cd(s,t)&&(Xe(s.prev,s,t.prev)||Xe(s,t.prev,t))||xs(s,t)&&Xe(s.prev,s,s.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function xs(s,t){return s.x===t.x&&s.y===t.y}function ah(s,t,e,i){const n=Tr(Xe(s,t,e)),r=Tr(Xe(s,t,i)),a=Tr(Xe(e,i,s)),o=Tr(Xe(e,i,t));return!!(n!==r&&a!==o||n===0&&Ar(s,e,t)||r===0&&Ar(s,i,t)||a===0&&Ar(e,s,i)||o===0&&Ar(e,t,i))}function Ar(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Tr(s){return s>0?1:s<0?-1:0}function Pd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ah(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ks(s,t){return Xe(s.prev,s,s.next)<0?Xe(s,t,s.next)>=0&&Xe(s,s.prev,t)>=0:Xe(s,t,s.prev)<0||Xe(s,s.next,t)<0}function Cd(s,t){let e=s,i=!1;const n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function oh(s,t){const e=Ro(s.i,s.x,s.y),i=Ro(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ol(s,t,e,i){const n=Ro(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Js(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ro(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rd(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}class Ld{static triangulate(t,e,i=2){return pd(t,e,i)}}class fn{static area(t){const e=t.length;let i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return fn.area(t)<0}static triangulateShape(t,e){const i=[],n=[],r=[];Bl(t),zl(i,t);let a=t.length;e.forEach(Bl);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,zl(i,e[l]);const o=Ld.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Bl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function zl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Rn extends Ye{constructor(t=new yi([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new _e(n,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Dd;let b,M=!1,P,E,v,y;if(p){b=p.getSpacedPoints(h),M=!0,f=!1;const st=p.isCatmullRomCurve3?p.closed:!1;P=p.computeFrenetFrames(h,st),E=new C,v=new C,y=new C}f||(m=0,d=0,g=0,x=0);const N=o.extractPoints(c);let L=N.shape;const I=N.holes;if(!fn.isClockWise(L)){L=L.reverse();for(let st=0,St=I.length;st<St;st++){const gt=I[st];fn.isClockWise(gt)&&(I[st]=gt.reverse())}}function O(st){const gt=10000000000000001e-36;let Nt=st[0];for(let Tt=1;Tt<=st.length;Tt++){const Qt=Tt%st.length,Ct=st[Qt],ee=Ct.x-Nt.x,ie=Ct.y-Nt.y,ve=ee*ee+ie*ie,B=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(Nt.x),Math.abs(Nt.y)),Le=gt*B*B;if(ve<=Le){st.splice(Qt,1),Tt--;continue}Nt=Ct}}O(L),I.forEach(O);const D=I.length,H=L;for(let st=0;st<D;st++){const St=I[st];L=L.concat(St)}function W(st,St,gt){return St||be("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(St,gt)}const z=L.length;function J(st,St,gt){let Nt,Tt,Qt;const Ct=st.x-St.x,ee=st.y-St.y,ie=gt.x-st.x,ve=gt.y-st.y,B=Ct*Ct+ee*ee,Le=Ct*ve-ee*ie;if(Math.abs(Le)>Number.EPSILON){const Ht=Math.sqrt(B),ye=Math.sqrt(ie*ie+ve*ve),yt=St.x-ee/Ht,xe=St.y+Ct/Ht,Xt=gt.x-ve/ye,$t=gt.y+ie/ye,R=((Xt-yt)*ve-($t-xe)*ie)/(Ct*ve-ee*ie);Nt=yt+Ct*R-st.x,Tt=xe+ee*R-st.y;const w=Nt*Nt+Tt*Tt;if(w<=2)return new ut(Nt,Tt);Qt=Math.sqrt(w/2)}else{let Ht=!1;Ct>Number.EPSILON?ie>Number.EPSILON&&(Ht=!0):Ct<-Number.EPSILON?ie<-Number.EPSILON&&(Ht=!0):Math.sign(ee)===Math.sign(ve)&&(Ht=!0),Ht?(Nt=-ee,Tt=Ct,Qt=Math.sqrt(B)):(Nt=Ct,Tt=ee,Qt=Math.sqrt(B/2))}return new ut(Nt/Qt,Tt/Qt)}const V=[];for(let st=0,St=H.length,gt=St-1,Nt=st+1;st<St;st++,gt++,Nt++)gt===St&&(gt=0),Nt===St&&(Nt=0),V[st]=J(H[st],H[gt],H[Nt]);const G=[];let K,Mt=V.concat();for(let st=0,St=D;st<St;st++){const gt=I[st];K=[];for(let Nt=0,Tt=gt.length,Qt=Tt-1,Ct=Nt+1;Nt<Tt;Nt++,Qt++,Ct++)Qt===Tt&&(Qt=0),Ct===Tt&&(Ct=0),K[Nt]=J(gt[Nt],gt[Qt],gt[Ct]);G.push(K),Mt=Mt.concat(K)}let Ut;if(m===0)Ut=fn.triangulateShape(H,I);else{const st=[],St=[];for(let gt=0;gt<m;gt++){const Nt=gt/m,Tt=d*Math.cos(Nt*Math.PI/2),Qt=g*Math.sin(Nt*Math.PI/2)+x;for(let Ct=0,ee=H.length;Ct<ee;Ct++){const ie=W(H[Ct],V[Ct],Qt);Wt(ie.x,ie.y,-Tt),Nt===0&&st.push(ie)}for(let Ct=0,ee=D;Ct<ee;Ct++){const ie=I[Ct];K=G[Ct];const ve=[];for(let B=0,Le=ie.length;B<Le;B++){const Ht=W(ie[B],K[B],Qt);Wt(Ht.x,Ht.y,-Tt),Nt===0&&ve.push(Ht)}Nt===0&&St.push(ve)}}Ut=fn.triangulateShape(st,St)}const et=Ut.length,wt=g+x;for(let st=0;st<z;st++){const St=f?W(L[st],Mt[st],wt):L[st];M?(v.copy(P.normals[0]).multiplyScalar(St.x),E.copy(P.binormals[0]).multiplyScalar(St.y),y.copy(b[0]).add(v).add(E),Wt(y.x,y.y,y.z)):Wt(St.x,St.y,0)}for(let st=1;st<=h;st++)for(let St=0;St<z;St++){const gt=f?W(L[St],Mt[St],wt):L[St];M?(v.copy(P.normals[st]).multiplyScalar(gt.x),E.copy(P.binormals[st]).multiplyScalar(gt.y),y.copy(b[st]).add(v).add(E),Wt(y.x,y.y,y.z)):Wt(gt.x,gt.y,u/h*st)}for(let st=m-1;st>=0;st--){const St=st/m,gt=d*Math.cos(St*Math.PI/2),Nt=g*Math.sin(St*Math.PI/2)+x;for(let Tt=0,Qt=H.length;Tt<Qt;Tt++){const Ct=W(H[Tt],V[Tt],Nt);Wt(Ct.x,Ct.y,u+gt)}for(let Tt=0,Qt=I.length;Tt<Qt;Tt++){const Ct=I[Tt];K=G[Tt];for(let ee=0,ie=Ct.length;ee<ie;ee++){const ve=W(Ct[ee],K[ee],Nt);M?Wt(ve.x,ve.y+b[h-1].y,b[h-1].x+gt):Wt(ve.x,ve.y,u+gt)}}}Rt(),zt();function Rt(){const st=n.length/3;if(f){let St=0,gt=z*St;for(let Nt=0;Nt<et;Nt++){const Tt=Ut[Nt];Ae(Tt[2]+gt,Tt[1]+gt,Tt[0]+gt)}St=h+m*2,gt=z*St;for(let Nt=0;Nt<et;Nt++){const Tt=Ut[Nt];Ae(Tt[0]+gt,Tt[1]+gt,Tt[2]+gt)}}else{for(let St=0;St<et;St++){const gt=Ut[St];Ae(gt[2],gt[1],gt[0])}for(let St=0;St<et;St++){const gt=Ut[St];Ae(gt[0]+z*h,gt[1]+z*h,gt[2]+z*h)}}i.addGroup(st,n.length/3-st,0)}function zt(){const st=n.length/3;let St=0;Et(H,St),St+=H.length;for(let gt=0,Nt=I.length;gt<Nt;gt++){const Tt=I[gt];Et(Tt,St),St+=Tt.length}i.addGroup(st,n.length/3-st,1)}function Et(st,St){let gt=st.length;for(;--gt>=0;){const Nt=gt;let Tt=gt-1;Tt<0&&(Tt=st.length-1);for(let Qt=0,Ct=h+m*2;Qt<Ct;Qt++){const ee=z*Qt,ie=z*(Qt+1),ve=St+Nt+ee,B=St+Tt+ee,Le=St+Tt+ie,Ht=St+Nt+ie;Gt(ve,B,Le,Ht)}}}function Wt(st,St,gt){l.push(st),l.push(St),l.push(gt)}function Ae(st,St,gt){re(st),re(St),re(gt);const Nt=n.length/3,Tt=S.generateTopUV(i,n,Nt-3,Nt-2,Nt-1);ue(Tt[0]),ue(Tt[1]),ue(Tt[2])}function Gt(st,St,gt,Nt){re(st),re(St),re(Nt),re(St),re(gt),re(Nt);const Tt=n.length/3,Qt=S.generateSideWallUV(i,n,Tt-6,Tt-3,Tt-2,Tt-1);ue(Qt[0]),ue(Qt[1]),ue(Qt[3]),ue(Qt[1]),ue(Qt[2]),ue(Qt[3])}function re(st){n.push(l[st*3+0]),n.push(l[st*3+1]),n.push(l[st*3+2])}function ue(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Id(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ea[n.type]().fromJSON(n)),new Rn(i,t.options)}}const Dd={generateTopUV:function(s,t,e,i,n){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-u),new ut(f,1-g),new ut(x,1-p)]:[new ut(o,1-l),new ut(h,1-u),new ut(d,1-g),new ut(m,1-p)]}};function Id(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Hs extends Ye{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=pe(n,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new C,f=new ut,d=new C,g=new C,x=new C;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let S=0;S<=e;S++){const b=i+S*h*n,M=Math.sin(b),P=Math.cos(b);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*P,a.push(u.x,u.y,u.z),f.x=S/e,f.y=E/(t.length-1),o.push(f.x,f.y);const v=l[3*E+0]*M,y=l[3*E+1],N=l[3*E+0]*P;c.push(v,y,N)}}for(let S=0;S<e;S++)for(let b=0;b<t.length-1;b++){const M=b+S*t.length,P=M,E=M+t.length,v=M+t.length+1,y=M+1;r.push(P,E,y),r.push(v,y,E)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.points,t.segments,t.phiStart,t.phiLength)}}class Ve extends Ye{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const S=p*f-a;for(let b=0;b<c;b++){const M=b*u-r;g.push(M,-S,0),x.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const b=S+c*p,M=S+c*(p+1),P=S+1+c*(p+1),E=S+1+c*p;d.push(b,M,E),d.push(M,P,E)}this.setIndex(d),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.widthSegments,t.heightSegments)}}class cn extends Ye{constructor(t=new yi([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],n=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new _e(n,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(a,2));function c(h){const u=n.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;fn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const S=g[m];fn.isClockWise(S)===!0&&(g[m]=S.reverse())}const x=fn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const S=g[m];d=d.concat(S)}for(let m=0,p=d.length;m<p;m++){const S=d[m];n.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){const S=x[m],b=S[0]+u,M=S[1]+u,P=S[2]+u;i.push(b,M,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Nd(e,t)}static fromJSON(t,e){const i=[];for(let n=0,r=t.shapes.length;n<r;n++){const a=e[t.shapes[n]];i.push(a)}return new cn(i,t.curveSegments)}}function Nd(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){const n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}class fi extends Ye{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new C,f=new C,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const S=[],b=p/i,M=a+b*o,P=t*Math.cos(M),E=Math.sqrt(t*t-P*P);let v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){const N=y/e,L=n+N*r;u.x=-E*Math.cos(L),u.y=P,u.z=E*Math.sin(L),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(N+v,1-b),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){const b=h[p][S+1],M=h[p][S],P=h[p+1][S],E=h[p+1][S+1];(p!==0||a>0)&&d.push(b,M,E),(p!==i-1||l<Math.PI)&&d.push(M,P,E)}this.setIndex(d),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pn extends Ye{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],u=[],f=new C,d=new C,g=new C;for(let x=0;x<=i;x++){const m=a+x/i*o;for(let p=0;p<=n;p++){const S=p/n*r;d.x=(t+e*Math.cos(m))*Math.cos(S),d.y=(t+e*Math.cos(m))*Math.sin(S),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(S),f.y=t*Math.sin(S),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){const p=(n+1)*x+m-1,S=(n+1)*(x-1)+m-1,b=(n+1)*(x-1)+m,M=(n+1)*x+m;l.push(p,S,M),l.push(S,b,M)}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class hs extends Ye{constructor(t=new nh(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new C,l=new C,c=new ut;let h=new C;const u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(d,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),S(),p()}function m(b){h=t.getPointAt(b/e,h);const M=a.normals[b],P=a.binormals[b];for(let E=0;E<=n;E++){const v=E/n*Math.PI*2,y=Math.sin(v),N=-Math.cos(v);l.x=N*M.x+y*P.x,l.y=N*M.y+y*P.y,l.z=N*M.z+y*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let M=1;M<=n;M++){const P=(n+1)*(b-1)+(M-1),E=(n+1)*b+(M-1),v=(n+1)*b+M,y=(n+1)*(b-1)+M;g.push(P,E,y),g.push(E,v,y)}}function S(){for(let b=0;b<=e;b++)for(let M=0;M<=n;M++)c.x=b/e,c.y=M/n,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new hs(new ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function _s(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(Gl(n))n.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Gl(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function di(s){const t={};for(let e=0;e<s.length;e++){const i=_s(s[e]);for(const n in i)t[n]=i[n]}return t}function Gl(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ud(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function lh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}const Fd={clone:_s,merge:di};var kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends Qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Dt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(n.value);break;case"m4":this.uniforms[i].value=new we().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Bd extends Ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zd extends Qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gd extends Qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Er=new C,Pr=new zi,Hi=new C;class ch extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Er,Pr,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,Pr,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Er,Pr,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,Pr,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wn=new C,Hl=new ut,Vl=new ut;class Fi extends ch{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-t/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wn.x,wn.y).multiplyScalar(-t/wn.z)}getViewSize(t,e){return this.getViewBounds(t,Hl,Vl),e.subVectors(Vl,Hl)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Os*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Hd extends ch{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ss=-90,rs=1;class Lo extends gi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Fi(ss,rs,t,e);n.layers=this.layers,this.add(n);const r=new Fi(ss,rs,t,e);r.layers=this.layers,this.add(r);const a=new Fi(ss,rs,t,e);a.layers=this.layers,this.add(a);const o=new Fi(ss,rs,t,e);o.layers=this.layers,this.add(o);const l=new Fi(ss,rs,t,e);l.layers=this.layers,this.add(l);const c=new Fi(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Vd extends Fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Wl=new we;class Wd{constructor(t,e,i=0,n=1/0){this.ray=new Zo(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wl),this}intersectObject(t,e=!0,i=[]){return Do(t,this,i,e),i.sort(Xl),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Do(t[n],this,i,e);return i.sort(Xl),i}}function Xl(s,t){return s.distance-t.distance}function Do(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Do(r[a],t,e,!0)}}function Yl(s,t,e,i){const n=Xd(i);switch(e){case kc:return s*t;case Bo:return s*t/n.components*n.byteLength;case zo:return s*t/n.components*n.byteLength;case On:return s*t*2/n.components*n.byteLength;case Go:return s*t*2/n.components*n.byteLength;case Oc:return s*t*3/n.components*n.byteLength;case qi:return s*t*4/n.components*n.byteLength;case Ho:return s*t*4/n.components*n.byteLength;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case kr:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ja:case eo:return Math.max(s,16)*Math.max(t,8)/4;case Qa:case to:return Math.max(s,8)*Math.max(t,8)/2;case io:case no:case ro:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case so:case Wr:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case _o:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case So:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case yo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bo:case wo:case Ao:return Math.ceil(s/4)*Math.ceil(t/4)*16;case To:case Eo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xr:case Po:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xd(s){switch(s){case Pi:case Ic:return{byteLength:1,components:1};case Ys:case Nc:case Ji:return{byteLength:2,components:1};case ko:case Oo:return{byteLength:2,components:4};case Ki:case Fo:case Oi:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uo}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hh(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Yd(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jd=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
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
#endif`,nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,of=`#ifdef USE_IRIDESCENCE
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
#endif`,lf=`#ifdef USE_BUMPMAP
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,xf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nf=`#ifdef USE_GRADIENTMAP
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
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wf=`PhysicalMaterial material;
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
#endif`,Xf=`uniform sampler2D dfgLUT;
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
}`,Yf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,op=`#if defined( USE_MORPHCOLORS )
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
#endif`,lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fp=`#ifndef FLAT_SHADED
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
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
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qp=`varying vec2 vUv;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform float backgroundBlurriness;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
}`,e0=`#define DISTANCE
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
}`,i0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,d0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,M0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,T0=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:qd,alphahash_pars_fragment:Zd,alphamap_fragment:Kd,alphamap_pars_fragment:Jd,alphatest_fragment:$d,alphatest_pars_fragment:Qd,aomap_fragment:jd,aomap_pars_fragment:tf,batching_pars_vertex:ef,batching_vertex:nf,begin_vertex:sf,beginnormal_vertex:rf,bsdfs:af,iridescence_fragment:of,bumpmap_pars_fragment:lf,clipping_planes_fragment:cf,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:uf,clipping_planes_vertex:df,color_fragment:ff,color_pars_fragment:pf,color_pars_vertex:mf,color_vertex:gf,common:vf,defaultnormal_vertex:xf,displacementmap_pars_vertex:_f,displacementmap_vertex:Mf,emissivemap_fragment:Sf,emissivemap_pars_fragment:yf,colorspace_fragment:bf,colorspace_pars_fragment:wf,envmap_fragment:Af,envmap_common_pars_fragment:Tf,envmap_pars_fragment:Ef,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Bf,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:If,gradientmap_pars_fragment:Nf,lightmap_pars_fragment:Uf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:kf,lights_pars_begin:Of,lights_toon_fragment:zf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Vf,lights_physical_fragment:Wf,lights_physical_pars_fragment:Xf,lights_fragment_begin:Yf,lights_fragment_maps:qf,lights_fragment_end:Zf,lightprobes_pars_fragment:Kf,logdepthbuf_fragment:Jf,logdepthbuf_pars_fragment:$f,logdepthbuf_pars_vertex:Qf,logdepthbuf_vertex:jf,map_fragment:tp,map_pars_fragment:ep,map_particle_fragment:ip,map_particle_pars_fragment:np,metalnessmap_fragment:sp,metalnessmap_pars_fragment:rp,morphinstance_vertex:ap,morphcolor_vertex:op,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:hp,normal_fragment_begin:up,normal_fragment_maps:dp,normal_pars_fragment:fp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:xp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:yp,premultiplied_alpha_fragment:bp,project_vertex:wp,dithering_fragment:Ap,dithering_pars_fragment:Tp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:Pp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Rp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Ip,skinning_pars_vertex:Np,skinning_vertex:Up,skinnormal_vertex:Fp,specularmap_fragment:kp,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:Gp,transmission_pars_fragment:Hp,uv_pars_fragment:Vp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:Yp,background_vert:qp,background_frag:Zp,backgroundCube_vert:Kp,backgroundCube_frag:Jp,cube_vert:$p,cube_frag:Qp,depth_vert:jp,depth_frag:t0,distance_vert:e0,distance_frag:i0,equirect_vert:n0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:a0,meshbasic_vert:o0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:h0,meshmatcap_vert:u0,meshmatcap_frag:d0,meshnormal_vert:f0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:v0,meshphysical_frag:x0,meshtoon_vert:_0,meshtoon_frag:M0,points_vert:S0,points_frag:y0,shadow_vert:b0,shadow_frag:w0,sprite_vert:A0,sprite_frag:T0},It={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Xi={basic:{uniforms:di([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:di([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:di([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:di([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:di([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Dt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:di([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:di([It.points,It.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:di([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:di([It.common,It.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:di([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:di([It.sprite,It.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:di([It.common,It.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:di([It.lights,It.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Xi.physical={uniforms:di([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Cr={r:0,b:0,g:0},E0=new we,uh=new ce;uh.set(-1,0,0,0,1,0,0,0,1);function P0(s,t,e,i,n,r){const a=new Dt(0);let o=n===!0?0:1,l,c,h=null,u=0,f=null;function d(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){const M=S.backgroundBlurriness>0;b=t.get(b,M)}return b}function g(S){let b=!1;const M=d(S);M===null?m(a,o):M&&M.isColor&&(m(M,1),b=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(S,b){const M=d(b);M&&M.isCubeTexture?(c===void 0&&(c=new _t(new Yi(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:_s(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uh),c.material.toneMapped=Se.getTransfer(M.colorSpace)!==Ie,(h!==M||u!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new _t(new Ve(2,2),new Ri({name:"BackgroundMaterial",uniforms:_s(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Se.getTransfer(M.colorSpace)!==Ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,b){S.getRGB(Cr,lh(s)),e.buffers.color.setClear(Cr.r,Cr.g,Cr.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:g,addToRenderList:x,dispose:p}}function C0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null);let r=n,a=!1;function o(I,F,O,D,H){let W=!1;const z=u(I,D,O,F);r!==z&&(r=z,c(r.object)),W=d(I,D,O,H),W&&g(I,D,O,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(I,F,O,D),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,F,O,D){const H=D.wireframe===!0;let W=i[F.id];W===void 0&&(W={},i[F.id]=W);const z=I.isInstancedMesh===!0?I.id:0;let J=W[z];J===void 0&&(J={},W[z]=J);let V=J[O.id];V===void 0&&(V={},J[O.id]=V);let G=V[H];return G===void 0&&(G=f(l()),V[H]=G),G}function f(I){const F=[],O=[],D=[];for(let H=0;H<e;H++)F[H]=0,O[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:D,object:I,attributes:{},index:null}}function d(I,F,O,D){const H=r.attributes,W=F.attributes;let z=0;const J=O.getAttributes();for(const V in J)if(J[V].location>=0){const K=H[V];let Mt=W[V];if(Mt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Mt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Mt=I.instanceColor)),K===void 0||K.attribute!==Mt||Mt&&K.data!==Mt.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function g(I,F,O,D){const H={},W=F.attributes;let z=0;const J=O.getAttributes();for(const V in J)if(J[V].location>=0){let K=W[V];K===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));const Mt={};Mt.attribute=K,K&&K.data&&(Mt.data=K.data),H[V]=Mt,z++}r.attributes=H,r.attributesNum=z,r.index=D}function x(){const I=r.newAttributes;for(let F=0,O=I.length;F<O;F++)I[F]=0}function m(I){p(I,0)}function p(I,F){const O=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;O[I]=1,D[I]===0&&(s.enableVertexAttribArray(I),D[I]=1),H[I]!==F&&(s.vertexAttribDivisor(I,F),H[I]=F)}function S(){const I=r.newAttributes,F=r.enabledAttributes;for(let O=0,D=F.length;O<D;O++)F[O]!==I[O]&&(s.disableVertexAttribArray(O),F[O]=0)}function b(I,F,O,D,H,W,z){z===!0?s.vertexAttribIPointer(I,F,O,H,W):s.vertexAttribPointer(I,F,O,D,H,W)}function M(I,F,O,D){x();const H=D.attributes,W=O.getAttributes(),z=F.defaultAttributeValues;for(const J in W){const V=W[J];if(V.location>=0){let G=H[J];if(G===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){const K=G.normalized,Mt=G.itemSize,Ut=t.get(G);if(Ut===void 0)continue;const et=Ut.buffer,wt=Ut.type,Rt=Ut.bytesPerElement,zt=wt===s.INT||wt===s.UNSIGNED_INT||G.gpuType===Fo;if(G.isInterleavedBufferAttribute){const Et=G.data,Wt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ae=G.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Gt=0;Gt<V.locationSize;Gt++)p(V.location+Gt,Et.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Gt=0;Gt<V.locationSize;Gt++)m(V.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Gt=0;Gt<V.locationSize;Gt++)b(V.location+Gt,Mt/V.locationSize,wt,K,Wt*Rt,(Ae+Mt/V.locationSize*Gt)*Rt,zt)}else{if(G.isInstancedBufferAttribute){for(let Et=0;Et<V.locationSize;Et++)p(V.location+Et,G.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Et=0;Et<V.locationSize;Et++)m(V.location+Et);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Et=0;Et<V.locationSize;Et++)b(V.location+Et,Mt/V.locationSize,wt,K,Mt*Rt,Mt/V.locationSize*Et*Rt,zt)}}else if(z!==void 0){const K=z[J];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(V.location,K);break;case 3:s.vertexAttrib3fv(V.location,K);break;case 4:s.vertexAttrib4fv(V.location,K);break;default:s.vertexAttrib1fv(V.location,K)}}}}S()}function P(){N();for(const I in i){const F=i[I];for(const O in F){const D=F[O];for(const H in D){const W=D[H];for(const z in W)h(W[z].object),delete W[z];delete D[H]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;const F=i[I.id];for(const O in F){const D=F[O];for(const H in D){const W=D[H];for(const z in W)h(W[z].object),delete W[z];delete D[H]}}delete i[I.id]}function v(I){for(const F in i){const O=i[F];for(const D in O){const H=O[D];if(H[I.id]===void 0)continue;const W=H[I.id];for(const z in W)h(W[z].object),delete W[z];delete H[I.id]}}}function y(I){for(const F in i){const O=i[F],D=I.isInstancedMesh===!0?I.id:0,H=O[D];if(H!==void 0){for(const W in H){const z=H[W];for(const J in z)h(z[J].object),delete z[J];delete H[W]}delete O[D],Object.keys(O).length===0&&delete i[F]}}}function N(){L(),a=!0,r!==n&&(r=n,c(r.object))}function L(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function R0(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==qi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const y=v===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Pi&&v!==Oi&&!y&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,maxSamples:P,samples:E}}function D0(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Wi,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:i,b=S*4;let M=p.clippingState||null;l.value=M,M=h(g,f,b,d);for(let P=0;P!==b;++P)M[P]=e[P];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,M=d;b!==x;++b,M+=4)a.copy(u[b]).applyMatrix4(S,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class jo extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new $c(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Yi(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mi,blending:ds});r.uniforms.tEquirect.value=e;const a=new _t(n,r),o=e.minFilter;return e.minFilter===dn&&(e.minFilter=ri),new Lo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const ql=256,I0=3,N0=20,dh=256,fh=16,U0=3,F0=new C,k0=new Dt;class ia{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lo(1,10,null),this._boxMesh=new _t(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){const{size:a=256,position:o=F0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(k0));const m=new Lo(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ql,Wc(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===Ws?this._setSize(t.image.length===0?ql:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Zl(t,!1,!1),i=Math.log2(t)-I0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ms||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kl()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O0(),this._integrationMaterial=B0());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fh);for(let a=0;a<=i;a++){const o=ia.lodToRoughness(a,i);if(a>i-U0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(dh*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=z0());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}}function Zl(s,t,e){return new jo(s,{minFilter:dn,generateMipmaps:t,type:Ji,colorSpace:Yr,depthBuffer:e})}function js(s,t,e){return new Ri({name:s,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:mi,blending:ds,depthTest:!1,depthWrite:!1})}function O0(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dh}u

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
	`)}function B0(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fh}},`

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
	`)}function z0(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N0}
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
	`)}function Kl(){return js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jl(){return js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===ha||d===ua)if(t.has(f)){const g=t.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new jo(g.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,g=d===ha||d===ua,x=d===ms||d===Ws;if(g||x){let m=e.get(f);const p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new ia(s)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const S=f.image;return g&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new ia(s)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===ha?f.mapping=ms:d===ua&&(f.mapping=Ws),f}function l(f){let d=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function H0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Br("WebGLRenderer: "+i+" extension not supported."),n}}}function V0(s,t,e,i){const n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);const x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){const x=g.attributes;for(const m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(g){const x=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const S=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?Zc:qc,M=new b(Math.ceil(S/3)*6,1),P=M.array;if(x!==null){const v=x.array;p=x.version;for(let y=0,N=0;y<S;y+=3){const L=v[y+0],I=v[y+1],F=v[y+2];P[N++]=L,P[N++]=I,P[N++]=I,P[N++]=F,P[N++]=F,P[N++]=L}}else{p=m.version;for(let v=0,y=0;v<S;v+=3){const N=v+0,L=v+1,I=v+2;P[y++]=N,P[y++]=L,P[y++]=L,P[y++]=I,P[y++]=I,P[y++]=N}}M.version=p;const E=r.get(g);E&&t.remove(E),r.set(g,M)}function f(g){const x=r.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(const g in n){const x=n[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function W0(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:be("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Y0(s,t,e){const i=new WeakMap,n=new ze;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let N=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*P*4*u),v=new Xc(E,M,P,u);v.type=Oi,v.needsUpdate=!0;const y=b*4;for(let L=0;L<u;L++){const I=m[L],F=p[L],O=S[L],D=M*P*4*L;for(let H=0;H<I.count;H++){const W=H*y;d===!0&&(n.fromBufferAttribute(I,H),E[D+W+0]=n.x,E[D+W+1]=n.y,E[D+W+2]=n.z,E[D+W+3]=0),g===!0&&(n.fromBufferAttribute(F,H),E[D+W+4]=n.x,E[D+W+5]=n.y,E[D+W+6]=n.z,E[D+W+7]=0),x===!0&&(n.fromBufferAttribute(O,H),E[D+W+8]=n.x,E[D+W+9]=n.y,E[D+W+10]=n.z,E[D+W+11]=O.itemSize===4?n.w:1)}}f={count:u,texture:v,size:new ut(M,P)},i.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function q0(s,t,e,i,n){let r=new WeakMap;function a(c){const h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Z0={[Ac]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Pc]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function K0(s,t,e,i,n,r){const a=new Zi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ye;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));const u=new Bd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _t(h,u),d=new Hd(-1,1,1,-1,0,1);let g=null,x=null,m=!1,p,S=null,b=[],M=!1;this.setSize=function(P,E){a.setSize(P,E),o!==null&&o.setSize(P,E),l!==null&&l.setSize(P,E);for(let v=0;v<b.length;v++){const y=b[v];y.setSize&&y.setSize(P,E)}},this.setEffects=function(P){b=P,M=b.length>0&&b[0].isRenderPass===!0;const E=a.width,v=a.height;b.length>0&&o===null&&(o=new Zi(E,v,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),l=new Zi(E,v,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));const y=n===!0&&b.some(N=>N.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new vs(E,v),r===!0&&(c.format=En,c.type=gs)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let N=0;N<b.length;N++){const L=b[N];L.setSize&&L.setSize(E,v),y&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(P,E){if(m||P.toneMapping===mn&&b.length===0)return!1;if(S=E,E!==null){const v=E.width,y=E.height;(a.width!==v||a.height!==y)&&this.setSize(v,y)}return M===!1&&P.setRenderTarget(a),p=P.toneMapping,P.toneMapping=mn,!0},this.hasRenderPass=function(){return M},this.end=function(P,E){P.toneMapping=p,m=!0;let v=a,y=o;for(let N=0;N<b.length;N++){const L=b[N];L.enabled!==!1&&(L.render(P,y,v,E),L.needsSwap!==!1&&(v=y,y=y===o?l:o))}if(g!==P.outputColorSpace||x!==P.toneMapping){g=P.outputColorSpace,x=P.toneMapping,u.defines={},Se.getTransfer(g)===Ie&&(u.defines.SRGB_TRANSFER="");const N=Z0[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,P.setRenderTarget(S),P.render(f,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const ph=new ci,mh=new vs(1,1),gh=new Qc(1),vh=new Xc,xh=new Ou,_h=new $c,$l=[],Ql=[],jl=new Float32Array(16),tc=new Float32Array(9),ec=new Float32Array(4);function Ms(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=$l[n];if(r===void 0&&(r=new Float32Array(n),$l[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function je(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function ra(s,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function J0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function $0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),je(e,t)}}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),je(e,t)}}function j0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),je(e,t)}}function tm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;ec.set(i),s.uniformMatrix2fv(this.addr,!1,ec),je(e,i)}}function em(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;tc.set(i),s.uniformMatrix3fv(this.addr,!1,tc),je(e,i)}}function im(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;jl.set(i),s.uniformMatrix4fv(this.addr,!1,jl),je(e,i)}}function nm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),je(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),je(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),je(e,t)}}function om(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),je(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),je(e,t)}}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),je(e,t)}}function aa(s){return s.version===0&&(s.compareFunction=Gc,s.needsUpdate=!0),s}function um(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=aa(mh):r=ph,e.setTexture2D(t||r,n)}function dm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||xh,n)}function fm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=aa(gh):r=_h,e.setTextureCube(t||r,n)}function pm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||vh,n)}function mm(s){switch(s){case 5126:return J0;case 35664:return $0;case 35665:return Q0;case 35666:return j0;case 35674:return tm;case 35675:return em;case 35676:return im;case 5124:case 35670:return nm;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(s,t){s.uniform1fv(this.addr,t)}function vm(s,t){const e=Ms(t,this.size,2);s.uniform2fv(this.addr,e)}function xm(s,t){const e=Ms(t,this.size,3);s.uniform3fv(this.addr,e)}function _m(s,t){const e=Ms(t,this.size,4);s.uniform4fv(this.addr,e)}function Mm(s,t){const e=Ms(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sm(s,t){const e=Ms(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ym(s,t){const e=Ms(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bm(s,t){s.uniform1iv(this.addr,t)}function wm(s,t){s.uniform2iv(this.addr,t)}function Am(s,t){s.uniform3iv(this.addr,t)}function Tm(s,t){s.uniform4iv(this.addr,t)}function Em(s,t){s.uniform1uiv(this.addr,t)}function Pm(s,t){s.uniform2uiv(this.addr,t)}function Cm(s,t){s.uniform3uiv(this.addr,t)}function Rm(s,t){s.uniform4uiv(this.addr,t)}function Lm(s,t,e){const i=this.cache,n=t.length,r=ra(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),je(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=aa(mh):a=ph;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Dm(s,t,e){const i=this.cache,n=t.length,r=ra(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||xh,r[a])}function Im(s,t,e){const i=this.cache,n=t.length,r=ra(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),je(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=aa(gh):a=_h;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Nm(s,t,e){const i=this.cache,n=t.length,r=ra(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||vh,r[a])}function Um(s){switch(s){case 5126:return gm;case 35664:return vm;case 35665:return xm;case 35666:return _m;case 35674:return Mm;case 35675:return Sm;case 35676:return ym;case 5124:case 35670:return bm;case 35667:case 35671:return wm;case 35668:case 35672:return Am;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return Pm;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Nm}}class Fm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mm(e.type)}}class km{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Um(e.type)}}class Om{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const Ba=/(\w+)(\])?(\[|\.)?/g;function ic(s,t){s.seq.push(t),s.map[t.id]=t}function Bm(s,t,e){const i=s.name,n=i.length;for(Ba.lastIndex=0;;){const r=Ba.exec(i),a=Ba.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){ic(e,c===void 0?new Fm(o,s,t):new km(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Om(o),ic(e,u)),e=u}}}class zr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Bm(o,l,this)}const n=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function nc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const zm=37297;let Gm=0;function Hm(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const sc=new ce;function Vm(s){Se._getMatrix(sc,Se.workingColorSpace,s);const t=`mat3( ${sc.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(s)){case qr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hm(s.getShaderSource(t),o)}else return r}function Wm(s,t){const e=Vm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Xm={[Ac]:"Linear",[Tc]:"Reinhard",[Ec]:"Cineon",[Pc]:"ACESFilmic",[Rc]:"AgX",[Lc]:"Neutral",[Cc]:"Custom"};function Ym(s,t){const e=Xm[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rr=new C;function qm(){Se.getLuminanceCoefficients(Rr);const s=Rr.x.toFixed(4),t=Rr.y.toFixed(4),e=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function Km(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jm(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Fs(s){return s!==""}function ac(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function oc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $m=/^[ \t]*#include +<([\w\d./]+)>/gm;function Io(s){return s.replace($m,Qm)}function Qm(s,t){const e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Io(e)}const jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(s){return s.replace(jm,tg)}function tg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function cc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const eg={[Nr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function ig(s){return eg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ng={[Ws]:"ENVMAP_MODE_REFRACTION"};function sg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ng[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const rg={[wc]:"ENVMAP_BLENDING_MULTIPLY",[eu]:"ENVMAP_BLENDING_MIX",[iu]:"ENVMAP_BLENDING_ADD"};function ag(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":rg[s.combine]||"ENVMAP_BLENDING_NONE"}function og(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=ig(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sg(e),u=ag(e),f=Zm(e),d=Km(r),g=n.createProgram();let x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fs).join(`
`),m.length>0&&(m+=`
`)):(x=[cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),m=[cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mn?"#define TONE_MAPPING":"",e.toneMapping!==mn?fe.tonemapping_pars_fragment:"",e.toneMapping!==mn?Ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),a=Io(a),a=ac(a,e),a=oc(a,e),o=Io(o),o=ac(o,e),o=oc(o,e),a=lc(a),o=lc(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=p+x+a,b=p+m+o,M=nc(n,n.VERTEX_SHADER,S),P=nc(n,n.FRAGMENT_SHADER,b);n.attachShader(g,M),n.attachShader(g,P),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function E(L){if(s.debug.checkShaderErrors){const I=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(M)||"",O=n.getShaderInfoLog(P)||"",D=I.trim(),H=F.trim(),W=O.trim();let z=!0,J=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,M,P);else{const V=rc(n,M,"vertex"),G=rc(n,P,"fragment");be("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+V+`
`+G)}else D!==""?se("WebGLProgram: Program Info Log:",D):(H===""||W==="")&&(J=!1);J&&(L.diagnostics={runnable:z,programLog:D,vertexShader:{log:H,prefix:x},fragmentShader:{log:W,prefix:m}})}n.deleteShader(M),n.deleteShader(P),v=new zr(n,g),y=Jm(n,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=n.getProgramParameter(g,zm)),N},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=P,this}let lg=0;class cg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new hg(t),e.set(t,i)),i}}class hg{constructor(t){this.id=lg++,this.code=t,this.usedTimes=0}}function ug(s){return s===On||s===Wr||s===Xr}function dg(s,t,e,i,n,r){const a=new qo,o=new cg,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,y,N,L,I,F){const O=L.fog,D=I.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||H,W),J=f[v.type];let V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&se("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,K=G!==void 0?G.length:0;let Mt=0;D.morphAttributes.position!==void 0&&(Mt=1),D.morphAttributes.normal!==void 0&&(Mt=2),D.morphAttributes.color!==void 0&&(Mt=3);let Ut,et,wt,Rt;if(J){const ot=Xi[J];Ut=ot.vertexShader,et=ot.fragmentShader}else{Ut=v.vertexShader,et=v.fragmentShader;const ot=o.getVertexShaderStage(v),jt=o.getFragmentShaderStage(v);o.update(v,ot,jt),wt=ot.id,Rt=jt.id}const zt=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Wt=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,Gt=!!v.map,re=!!v.matcap,ue=!!z,st=ue&&z.isPMREMTexture===!0,St=!!v.aoMap,gt=!!v.lightMap,Nt=!!v.bumpMap&&v.wireframe===!1,Tt=!!v.normalMap,Qt=!!v.displacementMap,Ct=!!v.emissiveMap,ee=!!v.metalnessMap,ie=!!v.roughnessMap,ve=v.anisotropy>0,B=v.clearcoat>0,Le=v.diffuseRoughness>0,Ht=v.dispersion>0,ye=v.retroreflectivity>0,yt=v.iridescence>0,xe=v.sheen>0,Xt=v.transmission>0,$t=ve&&!!v.anisotropyMap,R=B&&!!v.clearcoatMap,w=B&&!!v.clearcoatNormalMap,X=B&&!!v.clearcoatRoughnessMap,ht=Le&&!!v.diffuseRoughnessMap,nt=yt&&!!v.iridescenceMap,xt=yt&&!!v.iridescenceThicknessMap,At=xe&&!!v.sheenColorMap,j=xe&&!!v.sheenRoughnessMap,Q=!!v.specularMap,lt=!!v.specularColorMap,U=!!v.specularIntensityMap,it=Xt&&!!v.transmissionMap,tt=Xt&&!!v.thicknessMap,bt=!!v.gradientMap,ft=!!v.alphaMap,pt=v.alphaTest>0,Yt=!!v.alphaHash,ne=!!v.extensions;let Z=mn;v.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(Z=s.toneMapping);const vt=st?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,kt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Ut,fragmentShader:et,defines:v.defines,customVertexShaderID:wt,customFragmentShaderID:Rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&I.instanceColor!==null,instancingMorph:Wt&&I.morphTexture!==null,outputColorSpace:zt===null?s.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Gt,matcap:re,envMap:ue,envMapMode:ue&&z.mapping,envMapPMREM:st,envMapMaxLod:st?vt.length-1:null,envMapSize:st?vt[0].width:null,aoMap:St,lightMap:gt,bumpMap:Nt,normalMap:Tt,displacementMap:Qt,emissiveMap:Ct,normalMapObjectSpace:Tt&&v.normalMapType===ru,normalMapTangentSpace:Tt&&v.normalMapType===hl,packedNormalMap:Tt&&v.normalMapType===hl&&ug(v.normalMap.format),metalnessMap:ee,roughnessMap:ie,anisotropy:ve,anisotropyMap:$t,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Le,diffuseRoughnessMap:ht,dispersion:Ht,retroreflection:ye,iridescence:yt,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:xe,sheenColorMap:At,sheenRoughnessMap:j,specularMap:Q,specularColorMap:lt,specularIntensityMap:U,transmission:Xt,transmissionMap:it,thicknessMap:tt,gradientMap:bt,opaque:v.transparent===!1&&v.blending===ks&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:Yt,combine:v.combine,mapUv:Gt&&d(v.map.channel),aoMapUv:St&&d(v.aoMap.channel),lightMapUv:gt&&d(v.lightMap.channel),bumpMapUv:Nt&&d(v.bumpMap.channel),normalMapUv:Tt&&d(v.normalMap.channel),displacementMapUv:Qt&&d(v.displacementMap.channel),emissiveMapUv:Ct&&d(v.emissiveMap.channel),metalnessMapUv:ee&&d(v.metalnessMap.channel),roughnessMapUv:ie&&d(v.roughnessMap.channel),anisotropyMapUv:$t&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:lt&&d(v.specularColorMap.channel),specularIntensityMapUv:U&&d(v.specularIntensityMap.channel),transmissionMapUv:it&&d(v.transmissionMap.channel),thicknessMapUv:tt&&d(v.thicknessMap.channel),alphaMapUv:ft&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Tt||ve),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Gt||ft),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:F.filter(ot=>ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Z,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&Se.getTransfer(v.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ct&&v.emissiveMap.isVideoTexture===!0&&Se.getTransfer(v.emissiveMap.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ki,flipSided:v.side===mi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ne&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&v.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function x(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)y.push(N),y.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(m(y,v),p(y,v),y.push(s.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function p(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){const y=f[v.type];let N;if(y){const L=Xi[y];N=Fd.clone(L.uniforms)}else N=v.uniforms;return N}function b(v,y){let N=h.get(y);return N!==void 0?++N.usedTimes:(N=new og(s,y,v,n),c.push(N),h.set(y,N)),N}function M(v){if(--v.usedTimes===0){const y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function P(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:P,programs:c,dispose:E}}function fg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function pg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function hc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function uc(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,x,m,p){let S=s[t];return S===void 0?(S={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},s[t]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=g,S.materialVariant=a(f),S.groupOrder=x,S.renderOrder=f.renderOrder,S.z=m,S.group=p),t++,S}function l(f,d,g,x,m,p,S){S.reversedDepth===!0&&(m=-m);const b=o(f,d,g,x,m,p);g.transmission>0?i.push(b):g.transparent===!0?n.push(b):e.push(b)}function c(f,d,g,x,m,p){const S=o(f,d,g,x,m,p);g.transmission>0?i.unshift(S):g.transparent===!0?n.unshift(S):e.unshift(S)}function h(f,d){e.length>1&&e.sort(f||pg),i.length>1&&i.sort(d||hc),n.length>1&&n.sort(d||hc)}function u(){for(let f=t,d=s.length;f<d;f++){const g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function mg(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new uc,s.set(i,[a])):n>=r.length?(a=new uc,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function gg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Dt};break;case"SpotLight":e={position:new C,direction:new C,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function vg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let xg=0;function _g(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Mg(s){const t=new gg,e=vg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const n=new C,r=new we,a=new we;function o(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,b=0,M=0,P=0,E=0,v=0,y=0,N=0,L=0;c.sort(_g);for(let F=0,O=c.length;F<O;F++){const D=c[F],H=D.color,W=D.intensity,z=D.distance;let J=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===On?J=D.shadow.map.texture:J=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*W,u+=H.g*W,f+=H.b*W;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],W);L++}else if(D.isSunLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,K=e.get(D);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=J;const Mt=G.getViewportCount();for(let Ut=0;Ut<Mt;Ut++)i.sunShadowMatrix[x+Ut]=G.getMatrix(Ut),i.sunShadowCascade[x+Ut]=G._cascadeData[Ut];x+=Mt,g++}i.sun[d]=V,d++}else if(D.isDirectionalLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,K=e.get(D);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=J,i.directionalShadowMatrix[m]=D.shadow.matrix,P++}i.directional[m]=V,m++}else if(D.isSpotLight){const V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(H).multiplyScalar(W),V.distance=z,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[S]=V;const G=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,G.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[S]=G.matrix,D.castShadow){const K=e.get(D);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.spotShadow[S]=K,i.spotShadowMap[S]=J,v++}S++}else if(D.isRectAreaLight){const V=t.get(D);V.color.copy(H).multiplyScalar(W),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=V,b++}else if(D.isPointLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const G=D.shadow,K=e.get(D);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=J,i.pointShadowMatrix[p]=D.shadow.matrix,E++}i.point[p]=V,p++}else if(D.isHemisphereLight){const V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(W),V.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[M]=V,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==S||I.rectAreaLength!==b||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==P||I.numPointShadows!==E||I.numSpotShadows!==v||I.numSpotMaps!==y||I.numLightProbes!==L)&&(i.sun.length=d,i.directional.length=m,i.spot.length=S,i.rectArea.length=b,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-N,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=L,I.sunLength=d,I.directionalLength=m,I.pointLength=p,I.spotLength=S,I.rectAreaLength=b,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=P,I.numPointShadows=E,I.numSpotShadows=v,I.numSpotMaps=y,I.numLightProbes=L,i.version=xg++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=0;const p=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){const M=c[S];if(M.isSunLight){const P=i.sun[u];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(p),u++}else if(M.isDirectionalLight){const P=i.directional[f];P.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(n),P.direction.transformDirection(p),f++}else if(M.isSpotLight){const P=i.spot[g];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(n),P.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const P=i.rectArea[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const P=i.point[d];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const P=i.hemi[m];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function dc(s){const t=new Mg(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sg(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new dc(s),t.set(n,[o])):r>=a.length?(o=new dc(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`,wg=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Ag=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],fc=new we,Ds=new C,za=new C;function Tg(s,t,e){let i=new jr;const n=new ut,r=new ut,a=new ze,o=new zd,l=new Gd,c={},h=e.maxTextureSize,u={[Pn]:mi,[mi]:Pn,[ki]:ki},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:yg,fragmentShader:bg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ye;g.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new _t(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let p=this.type;this.render=function(E,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Fh&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);const N=s.getRenderTarget(),L=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ds),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=p!==this.type;O&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=E.length;D<H;D++){const W=E[D],z=W.shadow;if(z===void 0){se("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);const J=z.getFrameExtents();n.multiply(J),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/J.x),n.x=r.x*J.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/J.y),n.y=r.y*J.y,z.mapSize.y=r.y));const V=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Is){if(W.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Zi(n.x,n.y,{format:On,type:Ji,minFilter:ri,magFilter:ri,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new vs(n.x,n.y,Oi),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Cn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=si,z.map.depthTexture.magFilter=si}else W.isPointLight?(z.map=new jo(n.x),z.map.depthTexture=new Qc(n.x,Ki)):(z.map=new Zi(n.x,n.y),z.map.depthTexture=new vs(n.x,n.y,Ki)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Cn,this.type===Nr?(z.map.depthTexture.compareFunction=V?zc:Bc,z.map.depthTexture.minFilter=ri,z.map.depthTexture.magFilter=ri):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=si,z.map.depthTexture.magFilter=si);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);const G=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,y);const K=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Mt=0;Mt<G;Mt++){const Ut=z.getCamera(Mt);if(W.isPointLight){const et=z.camera,wt=z.matrix,Rt=W.distance||et.far;Rt!==et.far&&(et.far=Rt,et.updateProjectionMatrix()),Ds.setFromMatrixPosition(W.matrixWorld),et.position.copy(Ds),za.copy(et.position),za.add(wg[Mt]),et.up.copy(Ag[Mt]),et.lookAt(za),et.updateMatrixWorld(),wt.makeTranslation(-Ds.x,-Ds.y,-Ds.z),fc.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),z._frustum.setFromProjectionMatrix(fc,et.coordinateSystem,et.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,Mt),s.clear();else{Mt===0&&(s.setRenderTarget(z.map),s.clear());const et=z.getViewport(Mt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),F.viewport(a)}i=z.getFrustum(Mt),M(v,y,Ut,W,K,this.type)}z.isPointLightShadow!==!0&&this.type===Is&&S(z,y),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(N,L,I)};function S(E,v){const y=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Zi(n.x,n.y,{format:On,type:Ji}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(v,null,y,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(v,null,y,d,x,null)}function b(E,v,y,N){let L=null;const I=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)L=I;else if(L=y.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=L.uuid,O=v.uuid;let D=c[F];D===void 0&&(D={},c[F]=D);let H=D[O];H===void 0&&(H=L.clone(),D[O]=H,v.addEventListener("dispose",P)),L=H}if(L.visible=v.visible,L.wireframe=v.wireframe,N===Is?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:u[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const F=s.properties.get(L);F.light=y}return L}function M(E,v,y,N,L,I){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Is)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const D=t.update(E),H=E.material;if(Array.isArray(H)){const W=D.groups;for(let z=0,J=W.length;z<J;z++){const V=W[z],G=H[V.materialIndex];if(G&&G.visible){const K=b(E,G,N,I);E.onBeforeShadow(s,E,v,y,D,K,V),s.renderBufferDirect(y,null,D,K,E,V),E.onAfterShadow(s,E,v,y,D,K,V)}}}else if(H.visible){const W=b(E,H,N,I);E.onBeforeShadow(s,E,v,y,D,W,null),s.renderBufferDirect(y,null,D,W,E,null),E.onAfterShadow(s,E,v,y,D,W,null)}}const O=E.children;for(let D=0,H=O.length;D<H;D++)M(O[D],v,y,N,L,I)}function P(E){E.target.removeEventListener("dispose",P);for(const y in c){const N=c[y],L=E.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function Eg(s,t){function e(){let U=!1;const it=new ze;let tt=null;const bt=new ze(0,0,0,0);return{setMask:function(ft){tt!==ft&&!U&&(s.colorMask(ft,ft,ft,ft),tt=ft)},setLocked:function(ft){U=ft},setClear:function(ft,pt,Yt,ne,Z){Z===!0&&(ft*=ne,pt*=ne,Yt*=ne),it.set(ft,pt,Yt,ne),bt.equals(it)===!1&&(s.clearColor(ft,pt,Yt,ne),bt.copy(it))},reset:function(){U=!1,tt=null,bt.set(-1,0,0,0)}}}function i(){let U=!1,it=!1,tt=null,bt=null,ft=null;return{setReversed:function(pt){if(it!==pt){const Yt=t.get("EXT_clip_control");pt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),it=pt;const ne=ft;ft=null,this.setClear(ne)}},getReversed:function(){return it},setTest:function(pt){pt?Et(s.DEPTH_TEST):Wt(s.DEPTH_TEST)},setMask:function(pt){tt!==pt&&!U&&(s.depthMask(pt),tt=pt)},setFunc:function(pt){if(it&&(pt=gu[pt]),bt!==pt){switch(pt){case Wa:s.depthFunc(s.NEVER);break;case Xa:s.depthFunc(s.ALWAYS);break;case Ya:s.depthFunc(s.LESS);break;case Vs:s.depthFunc(s.LEQUAL);break;case qa:s.depthFunc(s.EQUAL);break;case Za:s.depthFunc(s.GEQUAL);break;case Ka:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}bt=pt}},setLocked:function(pt){U=pt},setClear:function(pt){ft!==pt&&(ft=pt,it&&(pt=1-pt),s.clearDepth(pt))},reset:function(){U=!1,tt=null,bt=null,ft=null,it=!1}}}function n(){let U=!1,it=null,tt=null,bt=null,ft=null,pt=null,Yt=null,ne=null,Z=null;return{setTest:function(vt){U||(vt?Et(s.STENCIL_TEST):Wt(s.STENCIL_TEST))},setMask:function(vt){it!==vt&&!U&&(s.stencilMask(vt),it=vt)},setFunc:function(vt,kt,ot){(tt!==vt||bt!==kt||ft!==ot)&&(s.stencilFunc(vt,kt,ot),tt=vt,bt=kt,ft=ot)},setOp:function(vt,kt,ot){(pt!==vt||Yt!==kt||ne!==ot)&&(s.stencilOp(vt,kt,ot),pt=vt,Yt=kt,ne=ot)},setLocked:function(vt){U=vt},setClear:function(vt){Z!==vt&&(s.clearStencil(vt),Z=vt)},reset:function(){U=!1,it=null,tt=null,bt=null,ft=null,pt=null,Yt=null,ne=null,Z=null}}}const r=new e,a=new i,o=new n;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,g=[],x=null,m=!1,p=null,S=null,b=null,M=null,P=null,E=null,v=null,y=new Dt(0,0,0),N=0,L=!1,I=null,F=null,O=null,D=null,H=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,J=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=J>=2);let G=null,K={};const Mt=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),et=new ze().fromArray(Mt),wt=new ze().fromArray(Ut);function Rt(U,it,tt,bt){const ft=new Uint8Array(4),pt=s.createTexture();s.bindTexture(U,pt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<tt;Yt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,bt,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(it+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return pt}const zt={};zt[s.TEXTURE_2D]=Rt(s.TEXTURE_2D,s.TEXTURE_2D,1),zt[s.TEXTURE_CUBE_MAP]=Rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[s.TEXTURE_2D_ARRAY]=Rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),zt[s.TEXTURE_3D]=Rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(s.DEPTH_TEST),a.setFunc(Vs),Nt(!1),Tt(al),Et(s.CULL_FACE),St(ds);function Et(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Wt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ae(U,it){return f[U]!==it?(s.bindFramebuffer(U,it),f[U]=it,U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=it),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Gt(U,it){let tt=g,bt=!1;if(U){tt=d.get(it),tt===void 0&&(tt=[],d.set(it,tt));const ft=U.textures;if(tt.length!==ft.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Yt=ft.length;pt<Yt;pt++)tt[pt]=s.COLOR_ATTACHMENT0+pt;tt.length=ft.length,bt=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,bt=!0);bt&&s.drawBuffers(tt)}function re(U){return x!==U?(s.useProgram(U),x=U,!0):!1}const ue={[cs]:s.FUNC_ADD,[Oh]:s.FUNC_SUBTRACT,[Bh]:s.FUNC_REVERSE_SUBTRACT};ue[zh]=s.MIN,ue[Gh]=s.MAX;const st={[Hh]:s.ZERO,[Vh]:s.ONE,[Wh]:s.SRC_COLOR,[yc]:s.SRC_ALPHA,[Jh]:s.SRC_ALPHA_SATURATE,[Zh]:s.DST_COLOR,[Yh]:s.DST_ALPHA,[Xh]:s.ONE_MINUS_SRC_COLOR,[bc]:s.ONE_MINUS_SRC_ALPHA,[Kh]:s.ONE_MINUS_DST_COLOR,[qh]:s.ONE_MINUS_DST_ALPHA,[$h]:s.CONSTANT_COLOR,[Qh]:s.ONE_MINUS_CONSTANT_COLOR,[jh]:s.CONSTANT_ALPHA,[tu]:s.ONE_MINUS_CONSTANT_ALPHA};function St(U,it,tt,bt,ft,pt,Yt,ne,Z,vt){if(U===ds){m===!0&&(Wt(s.BLEND),m=!1);return}if(m===!1&&(Et(s.BLEND),m=!0),U!==kh){if(U!==p||vt!==L){if((S!==cs||P!==cs)&&(s.blendEquation(s.FUNC_ADD),S=cs,P=cs),vt)switch(U){case ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ol:s.blendFunc(s.ONE,s.ONE);break;case ll:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:be("WebGLState: Invalid blending: ",U);break}else switch(U){case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ol:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ll:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",U);break}b=null,M=null,E=null,v=null,y.set(0,0,0),N=0,p=U,L=vt}return}ft=ft||it,pt=pt||tt,Yt=Yt||bt,(it!==S||ft!==P)&&(s.blendEquationSeparate(ue[it],ue[ft]),S=it,P=ft),(tt!==b||bt!==M||pt!==E||Yt!==v)&&(s.blendFuncSeparate(st[tt],st[bt],st[pt],st[Yt]),b=tt,M=bt,E=pt,v=Yt),(ne.equals(y)===!1||Z!==N)&&(s.blendColor(ne.r,ne.g,ne.b,Z),y.copy(ne),N=Z),p=U,L=!1}function gt(U,it){U.side===ki?Wt(s.CULL_FACE):Et(s.CULL_FACE);let tt=U.side===mi;it&&(tt=!tt),Nt(tt),U.blending===ks&&U.transparent===!1?St(ds):St(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const bt=U.stencilWrite;o.setTest(bt),bt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Et(s.SAMPLE_ALPHA_TO_COVERAGE):Wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(U){I!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),I=U)}function Tt(U){U!==Nh?(Et(s.CULL_FACE),U!==F&&(U===al?s.cullFace(s.BACK):U===Uh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Wt(s.CULL_FACE),F=U}function Qt(U){U!==O&&(z&&s.lineWidth(U),O=U)}function Ct(U,it,tt){U?(Et(s.POLYGON_OFFSET_FILL),(D!==it||H!==tt)&&(D=it,H=tt,a.getReversed()&&(it=-it,tt=-tt),s.polygonOffset(it,tt))):Wt(s.POLYGON_OFFSET_FILL)}function ee(U){U?Et(s.SCISSOR_TEST):Wt(s.SCISSOR_TEST)}function ie(U){U===void 0&&(U=s.TEXTURE0+W-1),G!==U&&(s.activeTexture(U),G=U)}function ve(U,it,tt){tt===void 0&&(G===null?tt=s.TEXTURE0+W-1:tt=G);let bt=K[tt];bt===void 0&&(bt={type:void 0,texture:void 0},K[tt]=bt),(bt.type!==U||bt.texture!==it)&&(G!==tt&&(s.activeTexture(tt),G=tt),s.bindTexture(U,it||zt[U]),bt.type=U,bt.texture=it)}function B(){const U=K[G];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Le(){try{s.compressedTexImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function Ht(){try{s.compressedTexImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function ye(){try{s.texSubImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function yt(){try{s.texSubImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function xe(){try{s.compressedTexSubImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function Xt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function $t(){try{s.texStorage2D(...arguments)}catch(U){be("WebGLState:",U)}}function R(){try{s.texStorage3D(...arguments)}catch(U){be("WebGLState:",U)}}function w(){try{s.texImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function X(){try{s.texImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function ht(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function nt(U,it){u[U]!==it&&(s.pixelStorei(U,it),u[U]=it)}function xt(U){et.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function At(U){wt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),wt.copy(U))}function j(U,it){let tt=c.get(it);tt===void 0&&(tt=new WeakMap,c.set(it,tt));let bt=tt.get(U);bt===void 0&&(bt=s.getUniformBlockIndex(it,U.name),s.uniformBlockBinding(it,bt,bt),tt.set(U,bt))}function Q(U,it,tt){const ft=c.get(it).get(U);l[ft]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,tt),l[ft]=tt)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,K={},f={},l={},d=new WeakMap,g=[],x=null,m=!1,p=null,S=null,b=null,M=null,P=null,E=null,v=null,y=new Dt(0,0,0),N=0,L=!1,I=null,F=null,O=null,D=null,H=null,et.set(0,0,s.canvas.width,s.canvas.height),wt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Wt,bindFramebuffer:Ae,drawBuffers:Gt,useProgram:re,setBlending:St,setMaterial:gt,setFlipSided:Nt,setCullFace:Tt,setLineWidth:Qt,setPolygonOffset:Ct,setScissorTest:ee,activeTexture:ie,bindTexture:ve,unbindTexture:B,compressedTexImage2D:Le,compressedTexImage3D:Ht,texImage2D:w,texImage3D:X,pixelStorei:nt,getParameter:ht,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:$t,texStorage3D:R,texSubImage2D:ye,texSubImage3D:yt,compressedTexSubImage2D:xe,compressedTexSubImage3D:Xt,scissor:xt,viewport:At,reset:lt}}function Pg(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set;let f;const d=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return m?new OffscreenCanvas(R,w):Kr("canvas")}function S(R,w,X){let ht=1;const nt=$t(R);if((nt.width>X||nt.height>X)&&(ht=X/Math.max(nt.width,nt.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const xt=Math.floor(ht*nt.width),At=Math.floor(ht*nt.height);f===void 0&&(f=p(xt,At));const j=w?p(xt,At):f;return j.width=xt,j.height=At,j.getContext("2d").drawImage(R,0,0,xt,At),se("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+xt+"x"+At+")."),j}else return"data"in R&&se("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function b(R){return R.generateMipmaps}function M(R){s.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,w,X,ht,nt,xt=!1){if(R!==null){if(s[R]!==void 0)return s[R];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let At;ht&&(At=t.get("EXT_texture_norm16"),At||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===s.RED&&(X===s.FLOAT&&(j=s.R32F),X===s.HALF_FLOAT&&(j=s.R16F),X===s.UNSIGNED_BYTE&&(j=s.R8),X===s.UNSIGNED_SHORT&&At&&(j=At.R16_EXT),X===s.SHORT&&At&&(j=At.R16_SNORM_EXT)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.R8UI),X===s.UNSIGNED_SHORT&&(j=s.R16UI),X===s.UNSIGNED_INT&&(j=s.R32UI),X===s.BYTE&&(j=s.R8I),X===s.SHORT&&(j=s.R16I),X===s.INT&&(j=s.R32I)),w===s.RG&&(X===s.FLOAT&&(j=s.RG32F),X===s.HALF_FLOAT&&(j=s.RG16F),X===s.UNSIGNED_BYTE&&(j=s.RG8),X===s.UNSIGNED_SHORT&&At&&(j=At.RG16_EXT),X===s.SHORT&&At&&(j=At.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.RG8UI),X===s.UNSIGNED_SHORT&&(j=s.RG16UI),X===s.UNSIGNED_INT&&(j=s.RG32UI),X===s.BYTE&&(j=s.RG8I),X===s.SHORT&&(j=s.RG16I),X===s.INT&&(j=s.RG32I)),w===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.RGB8UI),X===s.UNSIGNED_SHORT&&(j=s.RGB16UI),X===s.UNSIGNED_INT&&(j=s.RGB32UI),X===s.BYTE&&(j=s.RGB8I),X===s.SHORT&&(j=s.RGB16I),X===s.INT&&(j=s.RGB32I)),w===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),X===s.UNSIGNED_INT&&(j=s.RGBA32UI),X===s.BYTE&&(j=s.RGBA8I),X===s.SHORT&&(j=s.RGBA16I),X===s.INT&&(j=s.RGBA32I)),w===s.RGB&&(X===s.UNSIGNED_SHORT&&At&&(j=At.RGB16_EXT),X===s.SHORT&&At&&(j=At.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),w===s.RGBA){const Q=xt?qr:Se.getTransfer(nt);X===s.FLOAT&&(j=s.RGBA32F),X===s.HALF_FLOAT&&(j=s.RGBA16F),X===s.UNSIGNED_BYTE&&(j=Q===Ie?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&At&&(j=At.RGBA16_EXT),X===s.SHORT&&At&&(j=At.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(R,w){let X;return R?w===null||w===Ki||w===gs?X=s.DEPTH24_STENCIL8:w===Oi?X=s.DEPTH32F_STENCIL8:w===Ys&&(X=s.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ki||w===gs?X=s.DEPTH_COMPONENT24:w===Oi?X=s.DEPTH_COMPONENT32F:w===Ys&&(X=s.DEPTH_COMPONENT16),X}function y(R,w){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==si&&R.minFilter!==ri?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function N(R){const w=new WeakRef(R);i.get(R).__ref=w,g.add(w),x.register(R,w,w)}function L(R){const w=i.get(R).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function I(R){O(R.target)}function F(R){D(R.target)}function O(R){R.removeEventListener("dispose",I),L(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",F),L(R),J(R)}function H(){for(const R of g){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):O(w))}g.clear(),u.clear()}function W(R){const w=i.get(R);if(w.__webglInit===void 0)return;const X=R.source,ht=d.get(X);if(ht){const nt=ht[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(R),Object.keys(ht).length===0&&d.delete(X)}i.remove(R)}function z(R){const w=i.get(R);s.deleteTexture(w.__webglTexture);const X=R.source,ht=d.get(X);delete ht[w.__cacheKey],a.memory.textures--}function J(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const X=R.depthTexture;if(X&&X.renderTarget===R&&O(X),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let xt=0;xt<w.__webglFramebuffer[nt].length;xt++)s.deleteFramebuffer(w.__webglFramebuffer[nt][xt]);else s.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)s.deleteFramebuffer(w.__webglFramebuffer[nt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ht=R.textures;for(let nt=0,xt=ht.length;nt<xt;nt++){const At=i.get(ht[nt]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(ht[nt])}i.remove(R)}let V=0;function G(){V=0}function K(){return V}function Mt(R){V=R}function Ut(){const R=V;return R>=n.maxTextures&&se("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,R}function et(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function wt(R,w){const X=i.get(R);if(R.isVideoTexture&&xe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const ht=R.image;if(ht===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(X,R,w);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function Rt(R,w){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){gt(X,R,w);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function zt(R,w){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){gt(X,R,w);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function Et(R,w){const X=i.get(R);if(R.version>0&&X.__version!==R.version){Nt(X,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}const Wt={[Xs]:s.REPEAT,[un]:s.CLAMP_TO_EDGE,[$a]:s.MIRRORED_REPEAT},Ae={[si]:s.NEAREST,[nu]:s.NEAREST_MIPMAP_NEAREST,[ir]:s.NEAREST_MIPMAP_LINEAR,[ri]:s.LINEAR,[da]:s.LINEAR_MIPMAP_NEAREST,[dn]:s.LINEAR_MIPMAP_LINEAR},Gt={[ou]:s.NEVER,[Gc]:s.ALWAYS,[lu]:s.LESS,[Bc]:s.LEQUAL,[cu]:s.EQUAL,[zc]:s.GEQUAL,[hu]:s.GREATER,[uu]:s.NOTEQUAL};function re(R,w){if(w.type===Oi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ri||w.magFilter===da||w.magFilter===ir||w.magFilter===dn||w.minFilter===ri||w.minFilter===da||w.minFilter===ir||w.minFilter===dn)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Wt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Wt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Wt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ae[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ae[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===si||w.minFilter!==ir&&w.minFilter!==dn||w.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ue(R,w){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",I),N(w));const ht=w.source;let nt=d.get(ht);nt===void 0&&(nt={},d.set(ht,nt));const xt=et(w);if(xt!==R.__cacheKey){nt[xt]===void 0&&(nt[xt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),nt[xt].usedTimes++;const At=nt[R.__cacheKey];At!==void 0&&(nt[R.__cacheKey].usedTimes--,At.usedTimes===0&&z(w)),R.__cacheKey=xt,R.__webglTexture=nt[xt].texture}return X}function st(R,w,X){return Math.floor(Math.floor(R/X)/w)}function St(R,w,X,ht){const xt=R.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,X,ht,w.data);else{xt.sort((U,it)=>U.start-it.start);let At=0;for(let U=1;U<xt.length;U++){const it=xt[At],tt=xt[U],bt=it.start+it.count,ft=st(tt.start,w.width,4),pt=st(it.start,w.width,4);tt.start<=bt+1&&ft===pt&&st(tt.start+tt.count-1,w.width,4)===ft?it.count=Math.max(it.count,tt.start+tt.count-it.start):(++At,xt[At]=tt)}xt.length=At+1;const j=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let U=0,it=xt.length;U<it;U++){const tt=xt[U],bt=Math.floor(tt.start/4),ft=Math.ceil(tt.count/4),pt=bt%w.width,Yt=Math.floor(bt/w.width),ne=ft,Z=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(s.TEXTURE_2D,0,pt,Yt,ne,Z,X,ht,w.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function gt(R,w,X){let ht=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=s.TEXTURE_3D);const nt=ue(R,w),xt=w.source;e.bindTexture(ht,R.__webglTexture,s.TEXTURE0+X);const At=i.get(xt);if(xt.version!==At.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const Z=Se.getPrimaries(Se.workingColorSpace),vt=w.colorSpace===Tn?null:Se.getPrimaries(w.colorSpace),kt=w.colorSpace===Tn||Z===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=S(w.image,!1,n.maxTextureSize);Q=Xt(w,Q);const lt=r.convert(w.format,w.colorSpace),U=r.convert(w.type);let it=E(w.internalFormat,lt,U,w.normalized,w.colorSpace,w.isVideoTexture);re(ht,w);let tt;const bt=w.mipmaps,ft=w.isVideoTexture!==!0,pt=At.__version===void 0||nt===!0,Yt=xt.dataReady,ne=y(w,Q);if(w.isDepthTexture)it=v(w.format===En,w.type),pt&&(ft?e.texStorage2D(s.TEXTURE_2D,1,it,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,it,Q.width,Q.height,0,lt,U,null));else if(w.isDataTexture)if(bt.length>0){ft&&pt&&e.texStorage2D(s.TEXTURE_2D,ne,it,bt[0].width,bt[0].height);for(let Z=0,vt=bt.length;Z<vt;Z++)tt=bt[Z],ft?Yt&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,tt.width,tt.height,lt,U,tt.data):e.texImage2D(s.TEXTURE_2D,Z,it,tt.width,tt.height,0,lt,U,tt.data);w.generateMipmaps=!1}else ft?(pt&&e.texStorage2D(s.TEXTURE_2D,ne,it,Q.width,Q.height),Yt&&St(w,Q,lt,U)):e.texImage2D(s.TEXTURE_2D,0,it,Q.width,Q.height,0,lt,U,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,it,bt[0].width,bt[0].height,Q.depth);for(let Z=0,vt=bt.length;Z<vt;Z++)if(tt=bt[Z],w.format!==qi)if(lt!==null)if(ft){if(Yt)if(w.layerUpdates.size>0){const kt=Yl(tt.width,tt.height,w.format,w.type);for(const ot of w.layerUpdates){const jt=tt.data.subarray(ot*kt/tt.data.BYTES_PER_ELEMENT,(ot+1)*kt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,ot,tt.width,tt.height,1,lt,jt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,tt.width,tt.height,Q.depth,lt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,it,tt.width,tt.height,Q.depth,0,tt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,tt.width,tt.height,Q.depth,lt,U,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,it,tt.width,tt.height,Q.depth,0,lt,U,tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&pt&&e.texStorage2D(s.TEXTURE_2D,ne,it,bt[0].width,bt[0].height);for(let Z=0,vt=bt.length;Z<vt;Z++)tt=bt[Z],w.format!==qi?lt!==null?ft?Yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,tt.width,tt.height,lt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,it,tt.width,tt.height,0,tt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Yt&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,tt.width,tt.height,lt,U,tt.data):e.texImage2D(s.TEXTURE_2D,Z,it,tt.width,tt.height,0,lt,U,tt.data)}else if(w.isDataArrayTexture)if(ft){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,it,Q.width,Q.height,Q.depth),Yt)if(w.layerUpdates.size>0){const Z=Yl(Q.width,Q.height,w.format,w.type);for(const vt of w.layerUpdates){const kt=Q.data.subarray(vt*Z/Q.data.BYTES_PER_ELEMENT,(vt+1)*Z/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,vt,Q.width,Q.height,1,lt,U,kt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,U,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,it,Q.width,Q.height,Q.depth,0,lt,U,Q.data);else if(w.isData3DTexture)ft?(pt&&e.texStorage3D(s.TEXTURE_3D,ne,it,Q.width,Q.height,Q.depth),Yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,U,Q.data)):e.texImage3D(s.TEXTURE_3D,0,it,Q.width,Q.height,Q.depth,0,lt,U,Q.data);else if(w.isFramebufferTexture){if(pt)if(ft)e.texStorage2D(s.TEXTURE_2D,ne,it,Q.width,Q.height);else{let Z=Q.width,vt=Q.height;for(let kt=0;kt<ne;kt++)e.texImage2D(s.TEXTURE_2D,kt,it,Z,vt,0,lt,U,null),Z>>=1,vt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){const Z=s.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),Q.parentNode!==Z){Z.appendChild(Q),u.add(w),Z.onpaint=vt=>{const kt=vt.changedElements;for(const ot of u)kt.includes(ot.image)&&(ot.needsUpdate=!0)},Z.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{const kt=s.RGBA,ot=s.RGBA,jt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,kt,ot,jt,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(bt.length>0){if(ft&&pt){const Z=$t(bt[0]);e.texStorage2D(s.TEXTURE_2D,ne,it,Z.width,Z.height)}for(let Z=0,vt=bt.length;Z<vt;Z++)tt=bt[Z],ft?Yt&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,lt,U,tt):e.texImage2D(s.TEXTURE_2D,Z,it,lt,U,tt);w.generateMipmaps=!1}else if(ft){if(pt){const Z=$t(Q);e.texStorage2D(s.TEXTURE_2D,ne,it,Z.width,Z.height)}Yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,U,Q)}else e.texImage2D(s.TEXTURE_2D,0,it,lt,U,Q);b(w)&&w.mipmapsAutoUpdate===!0&&M(ht),At.__version=xt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Nt(R,w,X){if(w.image.length!==6)return;const ht=ue(R,w),nt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+X);const xt=i.get(nt);if(nt.version!==xt.__version||ht===!0){e.activeTexture(s.TEXTURE0+X);const At=Se.getPrimaries(Se.workingColorSpace),j=w.colorSpace===Tn?null:Se.getPrimaries(w.colorSpace),Q=w.colorSpace===Tn||At===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const lt=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,it=[];for(let ot=0;ot<6;ot++)!lt&&!U?it[ot]=S(w.image[ot],!0,n.maxCubemapSize):it[ot]=U?w.image[ot].image:w.image[ot],it[ot]=Xt(w,it[ot]);const tt=it[0],bt=r.convert(w.format,w.colorSpace),ft=r.convert(w.type);let pt=E(w.internalFormat,bt,ft,w.normalized,w.colorSpace);const Yt=w.isVideoTexture!==!0,ne=xt.__version===void 0||ht===!0,Z=nt.dataReady;let vt=y(w,tt);re(s.TEXTURE_CUBE_MAP,w);let kt;if(w.isDepthTexture){if(pt=v(w.format===En,w.type),ne)if(Yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,tt.width,tt.height);else for(let ot=0;ot<6;ot++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,pt,tt.width,tt.height,0,bt,ft,null)}else if(lt){Yt&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,pt,tt.width,tt.height);for(let ot=0;ot<6;ot++){kt=it[ot].mipmaps;for(let jt=0;jt<kt.length;jt++){const Pe=kt[jt];w.format!==qi?bt!==null?Yt?Z&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,jt,0,0,Pe.width,Pe.height,bt,Pe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,jt,pt,Pe.width,Pe.height,0,Pe.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,jt,0,0,Pe.width,Pe.height,bt,ft,Pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,jt,pt,Pe.width,Pe.height,0,bt,ft,Pe.data)}}}else{if(kt=w.mipmaps,Yt&&ne){kt.length>0&&vt++;const ot=$t(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,pt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(U){Yt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,it[ot].width,it[ot].height,bt,ft,it[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,pt,it[ot].width,it[ot].height,0,bt,ft,it[ot].data);for(let jt=0;jt<kt.length;jt++){const Ue=kt[jt].image[ot].image;Yt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,jt+1,0,0,Ue.width,Ue.height,bt,ft,Ue.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,jt+1,pt,Ue.width,Ue.height,0,bt,ft,Ue.data)}}else{Yt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,bt,ft,it[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,pt,bt,ft,it[ot]);for(let jt=0;jt<kt.length;jt++){const Pe=kt[jt];Yt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,jt+1,0,0,bt,ft,Pe.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,jt+1,pt,bt,ft,Pe.image[ot])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),xt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Tt(R,w,X,ht,nt,xt){const At=r.convert(X.format,X.colorSpace),j=r.convert(X.type),Q=E(X.internalFormat,At,j,X.normalized,X.colorSpace),lt=i.get(w),U=i.get(X);if(U.__renderTarget=w,!lt.__hasExternalTextures){const it=Math.max(1,w.width>>xt),tt=Math.max(1,w.height>>xt);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,xt,Q,it,tt,w.depth,0,At,j,null):e.texImage2D(nt,xt,Q,it,tt,0,At,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,nt,U.__webglTexture,0,ye(w)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,nt,U.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(R,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const ht=w.depthTexture,nt=ht&&ht.isDepthTexture?ht.type:null,xt=v(w.stencilBuffer,nt),At=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(w),xt,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(w),xt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,xt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,R)}else{const ht=w.textures;for(let nt=0;nt<ht.length;nt++){const xt=ht[nt],At=r.convert(xt.format,xt.colorSpace),j=r.convert(xt.type),Q=E(xt.internalFormat,At,j,xt.normalized,xt.colorSpace);yt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(w),Q,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(w),Q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Q,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(R,w,X){const ht=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const nt=i.get(w.depthTexture);nt.__renderTarget=w;const xt=ht?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),ht?Et(w.depthTexture,0):wt(w.depthTexture,0);const At=nt.__webglTexture,j=ye(w),Q=ht?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,lt=w.depthTexture.format===En?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Cn)yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Q,At,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Q,At,0);else if(w.depthTexture.format===En)yt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Q,At,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Q,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(R){const w=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ht=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){const nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",nt)};ht.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=ht}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ht=0;ht<6;ht++)Ct(w.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?Ct(w.__webglFramebuffer[0],R,0):Ct(w.__webglFramebuffer,R,0);else if(X){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=s.createRenderbuffer(),Qt(w.__webglDepthbuffer[ht],R,!1);else{const nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,xt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Qt(w.__webglDepthbuffer,R,!1);else{const nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(R,w,X){const ht=i.get(R);w!==void 0&&Tt(ht.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&ee(R)}function ve(R){const w=R.texture,X=i.get(R),ht=i.get(w);R.addEventListener("dispose",F),N(R);const nt=R.textures,xt=R.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=w.version,a.memory.textures++),xt){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let Q=0;Q<w.mipmaps.length;Q++)X.__webglFramebuffer[j][Q]=s.createFramebuffer()}else X.__webglFramebuffer[j]=s.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)X.__webglFramebuffer[j]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(At)for(let j=0,Q=nt.length;j<Q;j++){const lt=i.get(nt[j]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){const Q=nt[j];X.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[j]);const lt=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),it=E(Q.internalFormat,lt,U,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),tt=ye(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,it,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,X.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Qt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),re(s.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Tt(X.__webglFramebuffer[j][Q],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Tt(X.__webglFramebuffer[j],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(At){for(let j=0,Q=nt.length;j<Q;j++){const lt=nt[j],U=i.get(lt);let it=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,U.__webglTexture),re(it,lt),Tt(X.__webglFramebuffer,R,lt,s.COLOR_ATTACHMENT0+j,it,0),b(lt)&&M(it)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,ht.__webglTexture),re(j,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Tt(X.__webglFramebuffer[Q],R,w,s.COLOR_ATTACHMENT0,j,Q);else Tt(X.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,j,0);b(w)?M(j):w.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ee(R)}function B(R){const w=R.textures;for(let X=0,ht=w.length;X<ht;X++){const nt=w[X];if(b(nt)&&nt.mipmapsAutoUpdate===!0){const xt=P(R),At=i.get(nt).__webglTexture;e.bindTexture(xt,At),M(xt),e.unbindTexture()}}}const Le=[];function Ht(R){if(R.samples>0){if(yt(R)===!1){const w=R.textures,X=R.width,ht=R.height;let nt=s.COLOR_BUFFER_BIT;const xt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=i.get(R),j=w.length>1;if(j)for(let lt=0;lt<w.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let lt=0;lt<w.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[lt]);const U=i.get(w[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,X,ht,0,0,X,ht,nt,s.NEAREST),l===!0&&(Le.length=0,Le.push(s.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Le.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let lt=0;lt<w.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,At.__webglColorRenderbuffer[lt]);const U=i.get(w[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ye(R){return Math.min(n.maxSamples,R.samples)}function yt(R){const w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xe(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Xt(R,w){const X=R.colorSpace,ht=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Yr&&X!==Tn&&(Se.getTransfer(X)===Ie?(ht!==qi||nt!==Pi)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",X)),w}function $t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=Mt,this.setTexture2D=wt,this.setTexture2DArray=Rt,this.setTexture3D=zt,this.setTextureCube=Et,this.rebindTextures=ie,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=yt,this.dispose=H}function Cg(s,t){function e(i,n=Tn){let r;const a=Se.getTransfer(n);if(i===Pi)return s.UNSIGNED_BYTE;if(i===ko)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Oo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Uc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Fc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ic)return s.BYTE;if(i===Nc)return s.SHORT;if(i===Ys)return s.UNSIGNED_SHORT;if(i===Fo)return s.INT;if(i===Ki)return s.UNSIGNED_INT;if(i===Oi)return s.FLOAT;if(i===Ji)return s.HALF_FLOAT;if(i===kc)return s.ALPHA;if(i===Oc)return s.RGB;if(i===qi)return s.RGBA;if(i===Cn)return s.DEPTH_COMPONENT;if(i===En)return s.DEPTH_STENCIL;if(i===Bo)return s.RED;if(i===zo)return s.RED_INTEGER;if(i===On)return s.RG;if(i===Go)return s.RG_INTEGER;if(i===Ho)return s.RGBA_INTEGER;if(i===Ur||i===Fr||i===kr||i===Or)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===ja||i===to||i===eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===io||i===no||i===so||i===ro||i===ao||i===Wr||i===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===io||i===no)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===so)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ro)return r.COMPRESSED_R11_EAC;if(i===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return r.COMPRESSED_RG11_EAC;if(i===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===xo||i===_o||i===Mo||i===So||i===yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===co)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ho)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===go)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_o)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===So)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bo||i===wo||i===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bo)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===To||i===Eo||i===Xr||i===Po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===To)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const Rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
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

}`;class Dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new jc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ri({vertexShader:Rg,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _t(new Ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ig extends zn{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Dg,p={},S=e.getContextAttributes();let b=null,M=null;const P=[],E=[],v=new ut;let y=null,N=null;const L=new Fi;L.viewport=new ze;const I=new Fi;I.viewport=new ze;const F=[L,I],O=new Vd;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let wt=P[et];return wt===void 0&&(wt=new _a,P[et]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(et){let wt=P[et];return wt===void 0&&(wt=new _a,P[et]=wt),wt.getGripSpace()},this.getHand=function(et){let wt=P[et];return wt===void 0&&(wt=new _a,P[et]=wt),wt.getHandSpace()};function W(et){const wt=E.indexOf(et.inputSource);if(wt===-1)return;const Rt=P[wt];Rt!==void 0&&(Rt.update(et.inputSource,et.frame,c||a),Rt.dispatchEvent({type:et.type,data:et.inputSource}))}function z(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",J);for(let et=0;et<P.length;et++){const wt=E[et];wt!==null&&(E[et]=null,P[et].disconnect(wt))}D=null,H=null,m.reset();for(const et in p)delete p[et];if(t.setRenderTarget(b),d=null,f=null,u=null,n=null,M=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),N!==null){const et=N.camera;et.fov=N.fov,et.zoom=N.zoom,et.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(et){if(n=et,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",z),n.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,zt=null,Et=null;S.depth&&(Et=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=S.stencil?En:Cn,zt=S.stencil?gs:Ki);const Wt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Zi(f.textureWidth,f.textureHeight,{format:qi,type:Pi,depthTexture:new vs(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Rt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Zi(d.framebufferWidth,d.framebufferHeight,{format:qi,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ut.setContext(n),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(et){for(let wt=0;wt<et.removed.length;wt++){const Rt=et.removed[wt],zt=E.indexOf(Rt);zt>=0&&(E[zt]=null,P[zt].disconnect(Rt))}for(let wt=0;wt<et.added.length;wt++){const Rt=et.added[wt];let zt=E.indexOf(Rt);if(zt===-1){for(let Wt=0;Wt<P.length;Wt++)if(Wt>=E.length){E.push(Rt),zt=Wt;break}else if(E[Wt]===null){E[Wt]=Rt,zt=Wt;break}if(zt===-1)break}const Et=P[zt];Et&&Et.connect(Rt)}}function V(et,wt){wt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(wt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(n===null)return;let wt=et.near,Rt=et.far;m.texture!==null&&(m.depthNear>0&&(wt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),O.near=I.near=L.near=wt,O.far=I.far=L.far=Rt,(D!==O.near||H!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,H=O.far),O.layers.mask=et.layers.mask|6,L.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;const zt=et.parent,Et=O.cameras;V(O,zt);for(let Wt=0;Wt<Et.length;Wt++)V(Et[Wt],zt);O.projectionMatrix.copy(L.projectionMatrix),O.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&et.isPerspectiveCamera&&(N={camera:et,fov:et.fov,zoom:et.zoom}),G(et,O,zt)};function G(et,wt,Rt){Rt===null?et.matrix.copy(wt.matrixWorld):(et.matrix.copy(Rt.matrixWorld),et.matrix.invert(),et.matrix.multiply(wt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(wt.projectionMatrix),et.projectionMatrixInverse.copy(wt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=qs*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(et){return p[et]};let K=null;function Mt(et,wt){if(h=wt.getViewerPose(c||a),g=wt,h!==null){const Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let zt=!1;Rt.length!==O.cameras.length&&(O.cameras.length=0,zt=!0);for(let Gt=0;Gt<Rt.length;Gt++){const re=Rt[Gt];let ue=null;if(d!==null)ue=d.getViewport(re);else{const St=u.getViewSubImage(f,re);ue=St.viewport,Gt===0&&(t.setRenderTargetTextures(M,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(M))}let st=F[Gt];st===void 0&&(st=new Fi,st.layers.enable(Gt),st.viewport=new ze,F[Gt]=st),st.matrix.fromArray(re.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(re.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ue.x,ue.y,ue.width,ue.height),Gt===0&&(O.matrix.copy(st.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),zt===!0&&O.cameras.push(st)}const Et=n.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Gt=u.getDepthInformation(Rt[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,n.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Gt=0;Gt<Rt.length;Gt++){const re=Rt[Gt].camera;if(re){let ue=p[re];ue||(ue=new jc,p[re]=ue);const st=u.getCameraImage(re);ue.sourceTexture=st}}}}for(let Rt=0;Rt<P.length;Rt++){const zt=E[Rt],Et=P[Rt];zt!==null&&Et!==void 0&&Et.update(zt,wt,c||a)}K&&K(et,wt),wt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:wt}),g=null}const Ut=new hh;Ut.setAnimationLoop(Mt),this.setAnimationLoop=function(et){K=et},this.dispose=function(){}}}const Ng=new we,Mh=new ce;Mh.set(-1,0,0,0,1,0,0,0,1);function Ug(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,lh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,S,b,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),b=S.envMap,M=S.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Fg(s,t,e,i){let n={},r={};function a(S,b){const M=b.program;i.uniformBlockBinding(S,M,n[S.id])}function o(S,b){let M=n[S.id];M===void 0&&(g(S),M=l(S),n[S.id]=M,S.addEventListener("dispose",m));const P=b.program;i.updateUBOMapping(S,P);const E=t.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){const b=s.createBuffer(),M=S.__size,P=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,P),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(S){const b=n[S.id],M=S.uniforms,P=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,v=M.length;E<v;E++){const y=M[E];if(Array.isArray(y))for(let N=0,L=y.length;N<L;N++)h(y[N],E,N,P);else h(y,E,0,P)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,b,M,P){if(f(S,b,M,P)===!0){const E=S.__offset,v=S.value;if(Array.isArray(v)){let y=0;for(let N=0;N<v.length;N++){const L=v[N],I=x(L,!0);u(L,S.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,S.__data)}}function u(S,b,M){typeof S=="number"||typeof S=="boolean"?b[M]=S:S.isMatrix3?(b[M]=S.elements[0],b[M+1]=S.elements[1],b[M+2]=S.elements[2],b[M+3]=0,b[M+4]=S.elements[3],b[M+5]=S.elements[4],b[M+6]=S.elements[5],b[M+7]=0,b[M+8]=S.elements[6],b[M+9]=S.elements[7],b[M+10]=S.elements[8],b[M+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-M),M):S.toArray(b,M)}function f(S,b,M,P){const E=S.value,v=b+"_"+M;if(Array.isArray(E)){P[v]===void 0&&(P[v]=[]);const y=P[v];let N=!1;for(let L=0;L<E.length;L++)d(E[L],y,L)===!0&&(N=!0);return N}return d(E,P,v)}function d(S,b,M){if(b[M]===void 0)return typeof S=="number"||typeof S=="boolean"?b[M]=S:ArrayBuffer.isView(S)?b[M]=S.slice():b[M]=S.clone(),!0;{const P=b[M];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return b[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function g(S){const b=S.uniforms;let M=0;const P=16;for(let v=0,y=b.length;v<y;v++){const N=Array.isArray(b[v])?b[v]:[b[v]];for(let L=0,I=N.length;L<I;L++){const F=N[L],O=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(b[v])||Array.isArray(F.value);let H=M;for(let z=0,J=O.length;z<J;z++){const V=O[z],G=x(V,D),K=M%P,Mt=K%G.boundary,Ut=K+Mt;M+=Mt,Ut!==0&&P-Ut<G.storage&&(M+=P-Ut),z===0&&(H=M),M+=G.storage}const W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}const E=M%P;return E>0&&(M+=P-E),S.__size=M,S.__cache={},this}function x(S,b){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):se("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(S){const b=S.target;b.removeEventListener("dispose",m),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function p(){for(const S in n)s.deleteBuffer(n[S]);n={},r={}}return{bind:a,update:o,dispose:p}}const kg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vi=null;function Og(){return Vi===null&&(Vi=new Jc(kg,16,16,On,Ji),Vi.name="DFG_LUT",Vi.minFilter=ri,Vi.magFilter=ri,Vi.wrapS=un,Vi.wrapT=un,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}class Bg{constructor(t={}){const{canvas:e=pu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Pi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=d,m=new Set([Ho,Go,zo]),p=new Set([Pi,Ki,Ys,gs,ko,Oo]),S=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let P=null,E=null;const v=[],y=[];let N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let I=!1,F=null,O=null,D=null,H=null;this._outputColorSpace=Ne;let W=0,z=0,J=null,V=-1,G=null;const K=new ze,Mt=new ze;let Ut=null;const et=new Dt(0);let wt=0,Rt=e.width,zt=e.height,Et=1,Wt=null,Ae=null;const Gt=new ze(0,0,Rt,zt),re=new ze(0,0,Rt,zt);let ue=!1;const st=new jr,St=new Ko;let gt=!1,Nt=!1;const Tt=new we,Qt=new C,Ct=new ze,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function ve(){return J===null?Et:1}let B=i;function Le(T,k){return e.getContext(T,k)}let Ht,ye,yt,xe,Xt,$t,R,w,X,ht,nt,xt,At,j,Q,lt,U,it,tt,bt,ft,pt,Yt;try{const T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uo}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),B===null){const k="webgl2";if(B=Le(k,T),B===null)throw Le(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(T){throw e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),be("WebGLRenderer: "+T.message),T}function ne(){Ht=new H0(B),Ht.init(),ft=new Cg(B,Ht),ye=new L0(B,Ht,t,ft),yt=new Eg(B,Ht),ye.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),O=B.createFramebuffer(),D=B.createFramebuffer(),H=B.createFramebuffer(),xe=new X0(B),Xt=new fg,$t=new Pg(B,Ht,yt,Xt,ye,ft,xe),R=new G0(L),w=new Yd(B),pt=new C0(B,w),X=new V0(B,w,xe,pt),ht=new q0(B,X,w,pt,xe),it=new Y0(B,ye,$t),Q=new D0(Xt),nt=new dg(L,R,Ht,ye,pt,Q),xt=new Ug(L,Xt),At=new mg,j=new Sg(Ht),U=new P0(L,R,yt,ht,g,l),lt=new Tg(L,ht,ye),Yt=new Fg(B,xe,ye,yt),tt=new R0(B,Ht,xe),bt=new W0(B,Ht,xe),xe.programs=nt.programs,L.capabilities=ye,L.extensions=Ht,L.properties=Xt,L.renderLists=At,L.shadowMap=lt,L.state=yt,L.info=xe}x!==Pi&&(N=new K0(x,e.width,e.height,o,n,r));const Z=new Ig(L,B);this.xr=Z,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=Ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(T){T!==void 0&&(Et=T,this.setSize(Rt,zt,!1))},this.getSize=function(T){return T.set(Rt,zt)},this.setSize=function(T,k,$=!0){if(Z.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=T,zt=k,e.width=Math.floor(T*Et),e.height=Math.floor(k*Et),$===!0&&(e.style.width=T+"px",e.style.height=k+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Rt*Et,zt*Et).floor()},this.setDrawingBufferSize=function(T,k,$){Rt=T,zt=k,Et=$,e.width=Math.floor(T*$),e.height=Math.floor(k*$),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===Pi){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(Gt)},this.setViewport=function(T,k,$,Y){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,k,$,Y),yt.viewport(K.copy(Gt).multiplyScalar(ve()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,k,$,Y){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,k,$,Y),yt.scissor(Mt.copy(re).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){yt.setScissorTest(ue=T)},this.setOpaqueSort=function(T){Wt=T},this.setTransparentSort=function(T){Ae=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,$=!0){let Y=0;if(T){let q=!1;if(J!==null){const Pt=J.texture.format;q=m.has(Pt)}if(q){const Pt=J.texture.type,Ot=p.has(Pt),mt=U.getClearColor(),Lt=U.getClearAlpha(),Vt=mt.r,le=mt.g,me=mt.b;Ot?(S[0]=Vt,S[1]=le,S[2]=me,S[3]=Lt,B.clearBufferuiv(B.COLOR,0,S)):(b[0]=Vt,b[1]=le,b[2]=me,b[3]=Lt,B.clearBufferiv(B.COLOR,0,b))}else Y|=B.COLOR_BUFFER_BIT}k&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),U.dispose(),At.dispose(),j.dispose(),$t.dispose(),Xt.dispose(),R.dispose(),ht.dispose(),X.dispose(),pt.dispose(),Yt.dispose(),nt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ni),Z.removeEventListener("sessionend",Ln),wi.stop()};function vt(T){T.preventDefault(),Jr("WebGLRenderer: Context Lost."),I=!0}function kt(){Jr("WebGLRenderer: Context Restored."),I=!1;const T=xe.autoReset,k=lt.enabled,$=lt.autoUpdate,Y=lt.needsUpdate,q=lt.type;ne(),xe.autoReset=T,lt.enabled=k,lt.autoUpdate=$,lt.needsUpdate=Y,lt.type=q}function ot(T){be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function jt(T){const k=T.target;k.removeEventListener("dispose",jt),Pe(k)}function Pe(T){Ue(T),Xt.remove(T)}function Ue(T){const k=Xt.get(T).programs;k!==void 0&&(k.forEach(function($){nt.releaseProgram($)}),T.isShaderMaterial&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,$,Y,q,Pt){k===null&&(k=ee);const Ot=q.isMesh&&q.matrixWorld.determinantAffine()<0,mt=oa(T,k,$,Y,q);yt.setMaterial(Y,Ot);let Lt=$.index,Vt=1;if(Y.wireframe===!0){if(Lt=X.getWireframeAttribute($),Lt===void 0)return;Vt=2}const le=$.drawRange,me=$.attributes.position;let Bt=le.start*Vt,qt=(le.start+le.count)*Vt;Pt!==null&&(Bt=Math.max(Bt,Pt.start*Vt),qt=Math.min(qt,(Pt.start+Pt.count)*Vt)),Lt!==null?(Bt=Math.max(Bt,0),qt=Math.min(qt,Lt.count)):me!=null&&(Bt=Math.max(Bt,0),qt=Math.min(qt,me.count));const We=qt-Bt;if(We<0||We===1/0)return;pt.setup(q,Y,mt,$,Lt);let de,De=tt;if(Lt!==null&&(de=w.get(Lt),De=bt,De.setIndex(de)),q.isMesh)Y.wireframe===!0?(yt.setLineWidth(Y.wireframeLinewidth*ve()),De.setMode(B.LINES)):De.setMode(B.TRIANGLES);else if(q.isLine){let Je=Y.linewidth;Je===void 0&&(Je=1),yt.setLineWidth(Je*ve()),q.isLineSegments?De.setMode(B.LINES):q.isLineLoop?De.setMode(B.LINE_LOOP):De.setMode(B.LINE_STRIP)}else q.isPoints?De.setMode(B.POINTS):q.isSprite&&De.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))De.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Je=q._multiDrawStarts,A=q._multiDrawCounts,ct=q._multiDrawCount,rt=Lt?w.get(Lt).bytesPerElement:1,Zt=Xt.get(Y).currentProgram.getUniforms();for(let Kt=0;Kt<ct;Kt++)Zt.setValue(B,"_gl_DrawID",Kt),De.render(Je[Kt]/rt,A[Kt])}else if(q.isInstancedMesh)De.renderInstances(Bt,We,q.count);else if($.isInstancedBufferGeometry){const Je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,A=Math.min($.instanceCount,Je);De.renderInstances(Bt,We,A)}else De.render(Bt,We)};function ii(T,k,$,Y){F!==null&&T.isNodeMaterial&&F.setObject(Y,T),gt===!0&&Q.setState(T,$,!1),T.transparent===!0&&T.side===ki&&T.forceSinglePass===!1?(T.side=mi,T.needsUpdate=!0,Ai(T,k,Y),T.side=Pn,T.needsUpdate=!0,Ai(T,k,Y),T.side=ki):Ai(T,k,Y)}this.compile=function(T,k,$=null){$===null&&($=T),F!==null&&F.renderStart(T,k,$),E=j.get($),E.init(k),y.push(E),$.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),T!==$&&T.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Nt=this.localClippingEnabled,gt=Q.init(this.clippingPlanes,Nt),gt===!0&&Q.setGlobalState(this.clippingPlanes,k),F!==null&&lt.render(E.state.shadowsArray,$,k);const Y=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Pt=q.material;if(Pt)if(Array.isArray(Pt))for(let Ot=0;Ot<Pt.length;Ot++){const mt=Pt[Ot];ii(mt,$,k,q),Y.add(mt)}else ii(Pt,$,k,q),Y.add(Pt)}),E=y.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(T,k,$=null){const Y=this.compile(T,k,$);return new Promise(q=>{function Pt(){if(Y.forEach(function(Ot){const Lt=Xt.get(Ot).currentProgram;(Lt===void 0||Lt.isReady())&&Y.delete(Ot)}),Y.size===0){q(T);return}setTimeout(Pt,10)}Ht.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let vi=null;function Qi(T){vi&&vi(T)}function ni(){wi.stop()}function Ln(){wi.start()}const wi=new hh;wi.setAnimationLoop(Qi),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(T){vi=T,Z.setAnimationLoop(T),T===null?wi.stop():wi.start()},Z.addEventListener("sessionstart",ni),Z.addEventListener("sessionend",Ln),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(T,k);const $=Z.enabled===!0&&Z.isPresenting===!0,Y=N!==null&&(J===null||$)&&N.begin(L,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(k),k=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,k,J),E=j.get(T,y.length),E.init(k),E.state.textureUnits=$t.getTextureUnits(),y.push(E),Tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?St.setFromArrayCamera(k):st.setFromProjectionMatrix(Tt,Bi,k.reversedDepth),Nt=this.localClippingEnabled,gt=Q.init(this.clippingPlanes,Nt),P=At.get(T,v.length),P.init(),v.push(P),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){const Ot=L.xr.getDepthSensingMesh();Ot!==null&&_n(Ot,k,-1/0,L.sortObjects)}_n(T,k,0,L.sortObjects),P.finish(),F!==null&&F.updateLights(E.state.lightsArray),L.sortObjects===!0&&P.sort(Wt,Ae),ie=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ie&&U.addToRenderList(P,T),this.info.autoReset===!0&&this.info.reset(),gt===!0&&Q.beginShadows();const q=E.state.shadowsArray;if(lt.render(q,T,k),gt===!0&&Q.endShadows(),(Y&&N.hasRenderPass())===!1){const Ot=P.opaque,mt=P.transmissive;if(E.setupLights(),k.isArrayCamera){const Lt=k.cameras;if(mt.length>0)for(let Vt=0,le=Lt.length;Vt<le;Vt++){const me=Lt[Vt];ji(Ot,mt,T,me)}ie&&U.render(T);for(let Vt=0,le=Lt.length;Vt<le;Vt++){const me=Lt[Vt];xi(P,T,me,me.viewport)}}else mt.length>0&&ji(Ot,mt,T,k),ie&&U.render(T),xi(P,T,k)}J!==null&&z===0&&($t.updateMultisampleRenderTarget(J),$t.updateRenderTargetMipmap(J)),Y&&N.end(L),T.isScene===!0&&T.onAfterRender(L,T,k),pt.resetDefaultState(),V=-1,G=null,y.pop(),y.length>0?(E=y[y.length-1],$t.setTextureUnits(E.state.textureUnits),gt===!0&&Q.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,F!==null&&F.renderEnd()};function _n(T,k,$,Y){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const Ot=k.isArrayCamera?St:st;if(!T.frustumCulled||T.intersectsFrustum(Ot)){Y&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);const mt=ht.update(T),Lt=T.material;Lt.visible&&P.push(T,mt,Lt,$,Ct.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){const Ot=k.isArrayCamera?St:st;if(!T.frustumCulled||T.intersectsFrustum(Ot)){const mt=ht.update(T),Lt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ct.copy(mt.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(Lt)){const Vt=mt.groups;for(let le=0,me=Vt.length;le<me;le++){const Bt=Vt[le],qt=Lt[Bt.materialIndex];qt&&qt.visible&&P.push(T,mt,qt,$,Ct.z,Bt,k)}}else Lt.visible&&P.push(T,mt,Lt,$,Ct.z,null,k)}}}const Pt=T.children;for(let Ot=0,mt=Pt.length;Ot<mt;Ot++)_n(Pt[Ot],k,$,Y)}function xi(T,k,$,Y){const{opaque:q,transmissive:Pt,transparent:Ot}=T;E.setupLightsView($),gt===!0&&Q.setGlobalState(L.clippingPlanes,$),Y&&yt.viewport(K.copy(Y)),q.length>0&&_i(q,k,$),Pt.length>0&&_i(Pt,k,$),Ot.length>0&&_i(Ot,k,$),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ji(T,k,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){const Bt=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new Zi(1,1,{generateMipmaps:!0,type:Bt?Ji:Pi,minFilter:dn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}const Pt=E.state.transmissionRenderTarget[Y.id],Ot=Y.viewport||K;Pt.setSize(Ot.z*L.transmissionResolutionScale,Ot.w*L.transmissionResolutionScale);const mt=L.getRenderTarget(),Lt=L.getActiveCubeFace(),Vt=L.getActiveMipmapLevel();L.setRenderTarget(Pt),L.getClearColor(et),wt=L.getClearAlpha(),wt<1&&L.setClearColor(16777215,.5),L.clear(),ie&&U.render($);const le=L.toneMapping;L.toneMapping=mn;const me=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),gt===!0&&Q.setGlobalState(L.clippingPlanes,Y),_i(T,$,Y),$t.updateMultisampleRenderTarget(Pt),$t.updateRenderTargetMipmap(Pt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let qt=0,We=k.length;qt<We;qt++){const de=k[qt],{object:De,geometry:Je,material:A,group:ct}=de;if(A.side===ki&&De.layers.test(Y.layers)){const rt=A.side;A.side=mi,A.needsUpdate=!0,Gi(De,$,Y,Je,A,ct),A.side=rt,A.needsUpdate=!0,Bt=!0}}Bt===!0&&($t.updateMultisampleRenderTarget(Pt),$t.updateRenderTargetMipmap(Pt))}L.setRenderTarget(mt,Lt,Vt),L.setClearColor(et,wt),me!==void 0&&(Y.viewport=me),L.toneMapping=le}function _i(T,k,$){const Y=k.isScene===!0?k.overrideMaterial:null;for(let q=0,Pt=T.length;q<Pt;q++){const Ot=T[q],{object:mt,geometry:Lt,group:Vt}=Ot;let le=Ot.material;le.allowOverride===!0&&Y!==null&&(le=Y),mt.layers.test($.layers)&&Gi(mt,k,$,Lt,le,Vt)}}function Gi(T,k,$,Y,q,Pt){F!==null&&q.isNodeMaterial&&F.setObject(T,q),T.onBeforeRender(L,k,$,Y,q,Pt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(L,k,$,Y,T,Pt),q.transparent===!0&&q.side===ki&&q.forceSinglePass===!1?(q.side=mi,q.needsUpdate=!0,L.renderBufferDirect($,k,Y,q,T,Pt),q.side=Pn,q.needsUpdate=!0,L.renderBufferDirect($,k,Y,q,T,Pt),q.side=ki):L.renderBufferDirect($,k,Y,q,T,Pt),T.onAfterRender(L,k,$,Y,q,Pt)}function tn(T){let k=0;for(const $ of T)$.texture!==null&&k++;return k}function Ai(T,k,$){k.isScene!==!0&&(k=ee);const Y=Xt.get(T),q=E.state.lights,Pt=E.state.shadowsArray,Ot=q.state.version,mt=nt.getParameters(T,q.state,Pt,k,$,E.state.lightProbeGridArray),Lt=nt.getProgramCacheKey(mt);let Vt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;const le=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=R.get(T.envMap||Y.environment,le),Y.envMapRotation=Y.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",jt),Vt=new Map,Y.programs=Vt,Y.programVariants=new Map);let me=Vt.get(Lt);if(me!==void 0){if(Y.currentProgram===me&&Y.lightsStateVersion===Ot)return Ss(T,mt),me}else mt.uniforms=nt.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,$,mt),T.onBeforeCompile(mt,L),me=nt.acquireProgram(mt,Lt),Vt.set(Lt,me),Y.uniforms=mt.uniforms;const Bt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=Q.uniform),Ss(T,mt),Y.needsLights=tr(T),Y.lightsStateVersion=Ot,Y.needsLights&&(Bt.ambientLightColor.value=q.state.ambient,Bt.lightProbe.value=q.state.probe,Bt.sunLights.value=q.state.sun,Bt.sunLightShadows.value=q.state.sunShadow,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.sunShadowMatrix.value=q.state.sunShadowMatrix,Bt.sunShadowCascade.value=q.state.sunShadowCascade,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=tn(E.state.lightProbeGridArray),Y.currentProgram=me,Y.uniformsList=null,me}function Dn(T,k,$,Y,q){const Pt=Xt.get(T),Ot=Pt.currentProgram.id+","+Y+","+q;let mt=Pt.programVariants.get(Ot);return mt===void 0?(mt=Ai(T,k,$),Pt.programVariants.set(Ot,mt)):(Pt.currentProgram=mt,Pt.uniformsList=null,Pt.outputColorSpace=Y,Pt.toneMapping=q),mt}function en(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=zr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ss(T,k){const $=Xt.get(T);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function oa(T,k,$,Y,q){k.isScene!==!0&&(k=ee),$t.resetTextureUnits();const Pt=k.fog,Ot=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,mt=J===null?L.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Se.workingColorSpace,Lt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Vt=R.get(Y.envMap||Ot,Lt),le=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,me=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!$.morphAttributes.position,qt=!!$.morphAttributes.normal,We=!!$.morphAttributes.color;let de=mn;Y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(de=L.toneMapping);const De=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Je=De!==void 0?De.length:0,A=Xt.get(Y),ct=E.state.lights;if(gt===!0&&(Nt===!0||T!==G)){const Te=T===G&&Y.id===V;Q.setState(Y,T,Te)}let rt=!1,Zt=!1;Y.version===A.__version?A.needsLights&&A.lightsStateVersion!==ct.state.version||q.isBatchedMesh&&A.batching===!1||!q.isBatchedMesh&&A.batching===!0||q.isBatchedMesh&&A.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&A.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&A.instancing===!1||!q.isInstancedMesh&&A.instancing===!0||q.isSkinnedMesh&&A.skinning===!1||!q.isSkinnedMesh&&A.skinning===!0||q.isInstancedMesh&&A.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&A.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&A.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&A.instancingMorph===!1&&q.morphTexture!==null||A.envMap!==Vt||Y.fog===!0&&A.fog!==Pt||A.numClippingPlanes!==void 0&&(A.numClippingPlanes!==Q.numPlanes||A.numIntersection!==Q.numIntersection)||A.vertexAlphas!==le||A.vertexTangents!==me||A.morphTargets!==Bt||A.morphNormals!==qt||A.morphColors!==We||A.morphTargetsCount!==Je||A.numLightProbeGrids!==tn(E.state.lightProbeGridArray)?rt=!0:(A.outputColorSpace!==mt||A.toneMapping!==de)&&(Zt=!0):(rt=!0,A.__version=Y.version);let Kt=A.currentProgram;(rt===!0||Zt===!0)&&(Kt=Zt===!0?Dn(Y,k,q,mt,de):Ai(Y,k,q),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,Kt,A));let ge=!1,he=!1,ke=!1;const ae=Kt.getUniforms(),Ce=A.uniforms;if(yt.useProgram(Kt.program)&&(ge=!0,he=!0,ke=!0),Y.id!==V&&(V=Y.id,he=!0),ge||G!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ae.setValue(B,"projectionMatrix",T.projectionMatrix),ae.setValue(B,"viewMatrix",T.matrixWorldInverse);const Fe=ae.map.cameraPosition;Fe!==void 0&&Fe.setValue(B,Qt.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&ae.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ae.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),G!==T&&(G=T,he=!0,ke=!0)}if(A.needsLights&&(ct.state.sunShadowMap.length>0&&ae.setValue(B,"sunShadowMap",ct.state.sunShadowMap,$t),ct.state.directionalShadowMap.length>0&&ae.setValue(B,"directionalShadowMap",ct.state.directionalShadowMap,$t),ct.state.spotShadowMap.length>0&&ae.setValue(B,"spotShadowMap",ct.state.spotShadowMap,$t),ct.state.pointShadowMap.length>0&&ae.setValue(B,"pointShadowMap",ct.state.pointShadowMap,$t)),q.isSkinnedMesh){ae.setOptional(B,q,"bindMatrix"),ae.setOptional(B,q,"bindMatrixInverse");const Te=q.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),ae.setValue(B,"boneTexture",Te.boneTexture,$t))}q.isBatchedMesh&&(ae.setOptional(B,q,"batchingTexture"),ae.setValue(B,"batchingTexture",q._matricesTexture,$t),ae.setOptional(B,q,"batchingIdTexture"),ae.setValue(B,"batchingIdTexture",q._indirectTexture,$t),ae.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ae.setValue(B,"batchingColorTexture",q._colorsTexture,$t));const Ge=$.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&it.update(q,$,Kt),(he||A.receiveShadow!==q.receiveShadow)&&(A.receiveShadow=q.receiveShadow,ae.setValue(B,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Ce.envMapIntensity.value=k.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=Og()),he){if(ae.setValue(B,"toneMappingExposure",L.toneMappingExposure),A.needsLights&&ys(Ce,ke),Pt&&Y.fog===!0&&xt.refreshFogUniforms(Ce,Pt),xt.refreshMaterialUniforms(Ce,Y,Et,zt,E.state.transmissionRenderTarget[T.id]),A.needsLights&&A.numLightProbeGrids>0){const Te=M;let Fe=0;for(const ai of E.state.lightProbeGridArray)ai.texture!==null&&(Te.textures[Fe]=ai.texture,Te.min[Fe]=ai.boundingBox.min,Te.max[Fe]=ai.boundingBox.max,Te.resolution[Fe]=ai.resolution,Fe++);for(const ai in Te)Te[ai].length=Fe;Ce.probesSH.value=Te.textures,Ce.probesMin.value=Te.min,Ce.probesMax.value=Te.max,Ce.probesResolution.value=Te.resolution}zr.upload(B,en(A),Ce,$t)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(zr.upload(B,en(A),Ce,$t),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ae.setValue(B,"center",q.center),ae.setValue(B,"modelViewMatrix",q.modelViewMatrix),ae.setValue(B,"normalMatrix",q.normalMatrix),ae.setValue(B,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){const Te=Y.uniformsGroups;for(let Fe=0,ai=Te.length;Fe<ai;Fe++){const te=Te[Fe];Yt.update(te,Kt),Yt.bind(te,Kt)}}return Kt}function ys(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function tr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,k,$){const Y=Xt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Xt.get(T.texture).__webglTexture=k,Xt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){const $=Xt.get(T);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,$=0){J=T,W=k,z=$;let Y=null,q=!1,Pt=!1;if(T){const mt=Xt.get(T);if(mt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(B.FRAMEBUFFER,mt.__webglFramebuffer),K.copy(T.viewport),Mt.copy(T.scissor),Ut=T.scissorTest,yt.viewport(K),yt.scissor(Mt),yt.setScissorTest(Ut),V=-1;return}else if(mt.__webglFramebuffer===void 0)$t.setupRenderTarget(T);else if(mt.__hasExternalTextures)$t.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const le=T.depthTexture;if(mt.__boundDepthTexture!==le){if(le!==null&&Xt.has(le)&&(T.width!==le.image.width||T.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(T)}}const Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Pt=!0);const Vt=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Vt[k])?Y=Vt[k][$]:Y=Vt[k],q=!0):T.samples>0&&$t.useMultisampledRTT(T)===!1?Y=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[$]:Y=Vt,K.copy(T.viewport),Mt.copy(T.scissor),Ut=T.scissorTest}else K.copy(Gt).multiplyScalar(Et).floor(),Mt.copy(re).multiplyScalar(Et).floor(),Ut=ue;if($!==0&&(Y=O),yt.bindFramebuffer(B.FRAMEBUFFER,Y)&&yt.drawBuffers(T,Y),yt.viewport(K),yt.scissor(Mt),yt.setScissorTest(Ut),q){const mt=Xt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,mt.__webglTexture,$)}else if(Pt){const mt=k;for(let Lt=0;Lt<T.textures.length;Lt++){const Vt=Xt.get(T.textures[Lt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Lt,Vt.__webglTexture,$,mt)}}else if(T!==null&&$!==0){const mt=Xt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,$)}V=-1};function er(T){const k=Xt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=ye.textureFormatReadable(T.format),k.__typeReadable=ye.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,$,Y,q,Pt,Ot,mt=0){if(!(T&&T.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){yt.bindFramebuffer(B.FRAMEBUFFER,Lt);try{const Vt=T.textures[mt],le=Vt.format,me=Vt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);const Bt=er(Vt);if(Bt.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Y&&$>=0&&$<=T.height-q&&B.readPixels(k,$,Y,q,ft.convert(le),ft.convert(me),Pt)}finally{const Vt=J!==null?Xt.get(J).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(T,k,$,Y,q,Pt,Ot,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(k>=0&&k<=T.width-Y&&$>=0&&$<=T.height-q){yt.bindFramebuffer(B.FRAMEBUFFER,Lt);const Vt=T.textures[mt],le=Vt.format,me=Vt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);const Bt=er(Vt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,qt),B.bufferData(B.PIXEL_PACK_BUFFER,Pt.byteLength,B.STREAM_READ),B.readPixels(k,$,Y,q,ft.convert(le),ft.convert(me),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const We=J!==null?Xt.get(J).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,We);const de=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await mu(B,de,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,qt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Pt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(qt),B.deleteSync(de),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,$=0){const Y=Math.pow(2,-$),q=Math.floor(T.image.width*Y),Pt=Math.floor(T.image.height*Y),Ot=k!==null?k.x:0,mt=k!==null?k.y:0;$t.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Ot,mt,q,Pt),yt.unbindTexture()},this.copyTextureToTexture=function(T,k,$=null,Y=null,q=0,Pt=0){let Ot,mt,Lt,Vt,le,me,Bt,qt,We;const de=T.isCompressedTexture?T.mipmaps[Pt]:T.image;if($!==null)Ot=$.max.x-$.min.x,mt=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,le=$.min.y,me=$.isBox3?$.min.z:0;else{const ae=Math.pow(2,-q);Ot=Math.floor(de.width*ae),mt=Math.floor(de.height*ae),T.isDataArrayTexture?Lt=de.depth:T.isData3DTexture?Lt=Math.floor(de.depth*ae):Lt=1,Vt=0,le=0,me=0}Y!==null?(Bt=Y.x,qt=Y.y,We=Y.z):(Bt=0,qt=0,We=0);const De=ft.convert(k.format),Je=ft.convert(k.type);let A;k.isData3DTexture?($t.setTexture3D(k,0),A=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($t.setTexture2DArray(k,0),A=B.TEXTURE_2D_ARRAY):($t.setTexture2D(k,0),A=B.TEXTURE_2D),yt.activeTexture(B.TEXTURE0),yt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),yt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),yt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);const ct=yt.getParameter(B.UNPACK_ROW_LENGTH),rt=yt.getParameter(B.UNPACK_IMAGE_HEIGHT),Zt=yt.getParameter(B.UNPACK_SKIP_PIXELS),Kt=yt.getParameter(B.UNPACK_SKIP_ROWS),ge=yt.getParameter(B.UNPACK_SKIP_IMAGES);yt.pixelStorei(B.UNPACK_ROW_LENGTH,de.width),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de.height),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Vt),yt.pixelStorei(B.UNPACK_SKIP_ROWS,le),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,me);const he=T.isDataArrayTexture||T.isData3DTexture,ke=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const ae=Xt.get(T),Ce=Xt.get(k),Ge=Xt.get(ae.__renderTarget),Te=Xt.get(Ce.__renderTarget);yt.bindFramebuffer(B.READ_FRAMEBUFFER,Ge.__webglFramebuffer),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Fe=0;Fe<Lt;Fe++)he&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,q,me+Fe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(k).__webglTexture,Pt,We+Fe)),B.blitFramebuffer(Vt,le,Vt+Ot,le+mt,Bt,qt,Bt+Ot,qt+mt,B.DEPTH_BUFFER_BIT,B.NEAREST);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Xt.has(T)){const ae=Xt.get(T),Ce=Xt.get(k);yt.bindFramebuffer(B.READ_FRAMEBUFFER,D),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Ge=0;Ge<Lt;Ge++)he?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ae.__webglTexture,q,me+Ge):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ae.__webglTexture,q),ke?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,Pt,We+Ge):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,Pt),q!==0?B.blitFramebuffer(Vt,le,Vt+Ot,le+mt,Bt,qt,Bt+Ot,qt+mt,B.COLOR_BUFFER_BIT,B.NEAREST):ke?B.copyTexSubImage3D(A,Pt,Bt,qt,We+Ge,Vt,le,Ot,mt):B.copyTexSubImage2D(A,Pt,Bt,qt,Vt,le,Ot,mt);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ke?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(A,Pt,Bt,qt,We,Ot,mt,Lt,De,Je,de.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(A,Pt,Bt,qt,We,Ot,mt,Lt,De,de.data):B.texSubImage3D(A,Pt,Bt,qt,We,Ot,mt,Lt,De,Je,de):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Pt,Bt,qt,Ot,mt,De,Je,de.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Pt,Bt,qt,de.width,de.height,De,de.data):B.texSubImage2D(B.TEXTURE_2D,Pt,Bt,qt,Ot,mt,De,Je,de);yt.pixelStorei(B.UNPACK_ROW_LENGTH,ct),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,rt),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Zt),yt.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,ge),Pt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(A),yt.unbindTexture()},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&$t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$t.setTextureCube(T,0):T.isData3DTexture?$t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$t.setTexture2DArray(T,0):$t.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){W=0,z=0,J=null,yt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}const zg=["black","siamese","ragdoll","orange-tabby","calico","tuxedo"],Gg=.72,pc=5;function mc(s){return(s==null?void 0:s.builtin)===!0&&zg.some(t=>t===s.id)}const Hg=8.1,Vg=24.5*Math.PI/180,kn=2*Hg*Math.tan(11*Math.PI/180)/768;function Wg(s,t,e){return e.set((502.57-512)*kn,-176*kn,0).applyQuaternion(t).add(s)}function Xg(s){const i=document.createElement("canvas");i.width=Math.ceil(1536*s),i.height=Math.ceil(592*s);const n=i.getContext("2d");if(!n)throw new Error("Canvas 2D unavailable");const r=i.width/1536,a=i.height/592;n.setTransform(r,0,0,a,0,0);const o=new hi(i);o.colorSpace=Ne,o.generateMipmaps=!1,o.minFilter=ri;const l=new _t(new Ve(1536*kn,592*kn),new Ft({map:o,transparent:!0,depthWrite:!1,toneMapped:!1}));return l.position.set((1536/2-502.57)*kn,(560-592/2)*kn,0),{plane:l,ctx:n,clear(){n.clearRect(0,0,1536,592)},refresh(){o.needsUpdate=!0},dispose(){o.dispose(),l.geometry.dispose(),l.material.dispose(),i.width=i.height=1}}}class Yg{constructor(t,e,i,n,r,a){_(this,"mesh",new Ee);_(this,"state","pending");_(this,"requestedAt",performance.now());_(this,"cats");_(this,"actorScene");_(this,"startedAt");_(this,"startOffset",0);_(this,"drawnTime",0);_(this,"lastFrame",-1);_(this,"disposed",!1);this.mesh.visible=!1,this.mesh.rotation.x=-Vg,Wg(t,this.mesh.quaternion,this.mesh.position),this.prepare(e,i,n,r,a)}async prepare(t,e,i,n,r){try{const{prepareActorScene:a}=await bh(async()=>{const{prepareActorScene:h}=await import("./scene-Ck06QrgT.js").then(u=>u.a);return{prepareActorScene:h}},__vite__mapDeps([0,1,2]),import.meta.url);if(this.disposed||this.state!=="pending")return;const o=await a(t,e,r);if(this.disposed||this.state!=="pending"){o.dispose();return}let l=!1;if(n){const h=await n(this);if(!h)throw o.dispose(),new Error("Stage unavailable");l=h===!0}if(this.disposed||this.state!=="pending"){o.dispose();return}this.startOffset=l?0:.36;const c=Du.clamp(kn*i(),.5,1);this.cats=Xg(c),this.mesh.add(this.cats.plane),this.actorScene=o}catch{this.disposed||(this.state="failed")}}get currentTime(){return this.drawnTime}poll(t=50){if(this.disposed||this.state==="failed"||this.state==="ended")return this.state;if(!this.actorScene||!this.cats)return performance.now()-this.requestedAt>8e3&&(this.state="failed"),this.state;const e=performance.now();this.startedAt??(this.startedAt=e);const i=this.startOffset+(e-this.startedAt)/1e3;if(i>=pc)return this.state="ended",this.drawnTime=pc,this.state;const n=t<=30?30:50,r=Math.floor(i*n);return r!==this.lastFrame&&(this.lastFrame=r,this.drawnTime=r/n,this.cats.clear(),this.actorScene.paintCats(this.cats.ctx,this.drawnTime),this.cats.refresh()),this.state="playing",this.state}dispose(){var t,e;this.disposed=!0,this.mesh.removeFromParent(),this.mesh.clear(),(t=this.cats)==null||t.dispose(),this.cats=void 0,(e=this.actorScene)==null||e.dispose(),this.actorScene=void 0}}let gc=0;class qg{constructor(t,e,i){_(this,"active",null);this.host=t,this.canvas=e,this.onGeometry=i}get geometry(){var t;return((t=this.active)==null?void 0:t.geometry)??null}owns(t){var e;return((e=this.active)==null?void 0:e.id)===t&&!this.active.closing}async begin(){const t=this.geometry,e=this.canvas.getBoundingClientRect(),i=(t==null?void 0:t.baseWidth)??e.width,n=(t==null?void 0:t.baseHeight)??e.height,r=gc=Math.max(Date.now()*1e3,gc+1),a=this.active={id:r,closing:!1,geometry:{baseWidth:i,baseHeight:n,width:i,height:n,offsetX:0,offsetY:0}};this.onGeometry(a.geometry);try{const o=await this.host.begin(r);if(!this.owns(r))return!1;if(!o||![o.baseWidth,o.baseHeight,o.width,o.height].every(l=>Number.isFinite(l)&&l>0)||!Number.isFinite(o.offsetX)||!Number.isFinite(o.offsetY))throw new Error("Invalid stage geometry");a.geometry=o,this.onGeometry(o);for(let l=0;l<30&&this.owns(r);l++){const c=this.canvas.getBoundingClientRect();if(Math.abs(c.width-o.width)<=1&&Math.abs(c.height-o.height)<=1)return!0;await new Promise(h=>window.setTimeout(h,16))}}catch{}return this.owns(r)&&await this.end(),!1}async end(){const t=this.active;if(!(!t||t.closing)){t.closing=!0;try{await this.host.end(t.id);for(let e=0;e<30&&this.active===t;e++){const i=this.canvas.getBoundingClientRect(),n=t.geometry;if(Math.abs(i.width-n.baseWidth)<=1||Math.abs(i.width-n.width)>1||Math.abs(i.height-n.height)>1)break;await new Promise(r=>window.setTimeout(r,16))}}catch{}finally{this.active===t&&(this.active=null,this.onGeometry(null))}}}}const An=16,Zg=`
  float rootK = 1.0 - smoothstep(0.0, 0.28, along);
  float rootPush = 0.34 * rootK * rootK;
  mv.xyz += normalize(mv.xyz) * rootPush;
`;function Be(s,t){if(!s)return{hex:t};const e=s.trim();if(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(e))return{hex:e};const i=e.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)$/i);if(i){const n=Math.min(255,parseInt(i[1],10)),r=Math.min(255,parseInt(i[2],10)),a=Math.min(255,parseInt(i[3],10)),o=`#${n.toString(16).padStart(2,"0")}${r.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`,l=i[4]!==void 0?Math.max(.15,Math.min(1,parseFloat(i[4]))):void 0;return{hex:o,opacity:l}}return{hex:t}}function Kg(s,t){const e=t==="3d",i=s.accentColor||"#d4f044",n=s.accentSideColor||"#92ba12",a=/^#(f[a-f0-9][89a-c]|ff[789a-c]|e[89a-f][789a])/i.test(i)?"#58c7ff":"#ff7b3b";if(s.builtin!==!1)switch(s.id){case"black":return{id:"black",fur:"#0d0d0f",light:"#0d0d0f",dark:"#0d0d0f",patchA:"#0d0d0f",patchB:"#0d0d0f",point:"#0d0d0f",earOuter:null,tailBase:null,inner:"#1a1b22",stripes:0,muzzle:0,bib:0,calico:0,tuxedo:0,points:0,innerAmt:e?.42:0,shade:e?1:0,paw:"#0e0e11",pawTuckLine:null,toe:"#23252d",whisker:"#d4d8e0",whiskerOpacity:.56,nose:null,mouth:null,eyeTop:"#d7f346",eyeBottom:"#bde62c",pupil:"#0c0d0f",lid:"#d4f044",squintLine:"#d4f044",eyeCatchlight:!1,isDarkFur:!0,lightContour:null,accent:i,accentRight:a,accentSide:n};case"ragdoll":return{id:"ragdoll",fur:"#f7f3ea",light:"#fdfbf7",dark:"#7e6c5e",patchA:"#f7f3ea",patchB:"#f7f3ea",point:"#8a786a",earOuter:null,tailBase:null,inner:"#dec4be",stripes:0,muzzle:1,bib:1,calico:0,tuxedo:1,points:1,innerAmt:.92,shade:e?.85:0,paw:"#fdfbf7",pawTuckLine:"rgba(116, 102, 90, 0.28)",toe:"#d4c8bc",whisker:"#7e6f64",whiskerOpacity:.56,nose:"#ee8e9e",mouth:"#5c524c",eyeTop:"#2c5594",eyeBottom:"#a3d2f2",pupil:"#101624",lid:"#222736",squintLine:"#222736",eyeCatchlight:!0,isDarkFur:!1,lightContour:"#685b50",accent:i,accentRight:a,accentSide:n};case"orange-tabby":return{id:"orange-tabby",fur:"#ef9e4b",light:"#fff4e0",dark:"#b75816",patchA:"#ef9e4b",patchB:"#ef9e4b",point:"#ef9e4b",earOuter:null,tailBase:null,inner:"#f4b8ae",stripes:1,muzzle:1,bib:1,calico:0,tuxedo:0,points:0,innerAmt:.95,shade:e?.88:0,paw:"#fff5e4",pawTuckLine:"rgba(155, 84, 30, 0.26)",toe:"#d8ad84",whisker:"#fff9ee",whiskerOpacity:.68,nose:"#ee8d98",mouth:"#86502d",eyeTop:"#b96c14",eyeBottom:"#ffd66b",pupil:"#15120e",lid:"#6b3b15",squintLine:"#6b3b15",eyeCatchlight:!0,isDarkFur:!1,lightContour:"#a65c20",accent:i,accentRight:a,accentSide:n};case"calico":return{id:"calico",fur:"#fcfaf4",light:"#fcfaf4",dark:"#35302d",patchA:"#ea9445",patchB:"#262324",point:"#fcfaf4",earOuter:null,tailBase:null,inner:"#f2bcc1",stripes:0,muzzle:0,bib:1,calico:1,tuxedo:0,points:0,innerAmt:.95,shade:e?.82:0,paw:"#fcfaf4",pawTuckLine:"rgba(110, 98, 90, 0.28)",toe:"#d8c5be",whisker:"#85786f",whiskerOpacity:.56,nose:"#ef95a2",mouth:"#6b5e57",eyeTop:"#568d3a",eyeBottom:"#cbe87a",pupil:"#101412",lid:"#403632",squintLine:"#403632",eyeCatchlight:!0,isDarkFur:!1,lightContour:"#7c7067",accent:i,accentRight:a,accentSide:n};case"tuxedo":return{id:"tuxedo",fur:"#191a1f",light:"#faf9f5",dark:"#191a1f",patchA:"#191a1f",patchB:"#191a1f",point:"#191a1f",earOuter:null,tailBase:null,inner:"#dfb1b8",stripes:0,muzzle:1,bib:1,calico:0,tuxedo:1,points:0,innerAmt:.82,shade:e?.96:0,paw:"#faf9f5",pawTuckLine:"rgba(92, 96, 108, 0.28)",toe:"#c7c5bd",whisker:"#e6e9f0",whiskerOpacity:.64,nose:"#ee9aa6",mouth:"#6b6f7a",eyeTop:"#6ab83d",eyeBottom:"#daf66a",pupil:"#0d1014",lid:"#c8f052",squintLine:"#c8f052",eyeCatchlight:!0,isDarkFur:!0,lightContour:null,accent:i,accentRight:a,accentSide:n};case"siamese":return{id:"siamese",fur:"#efe3cf",light:"#f7efe0",dark:"#3b2c23",patchA:"#efe3cf",patchB:"#efe3cf",point:"#3d2c22",earOuter:null,tailBase:null,inner:"#7f675b",stripes:0,muzzle:0,bib:0,calico:0,tuxedo:0,points:1,innerAmt:.62,shade:e?.86:0,paw:"#3d2c22",pawTuckLine:"rgba(180, 158, 140, 0.30)",toe:"#695244",whisker:"#6c5a4f",whiskerOpacity:.56,nose:"#2d201a",mouth:"#5b453a",eyeTop:"#2462be",eyeBottom:"#8ed6ff",pupil:"#0c1220",lid:"#2c2019",squintLine:"#2c2019",eyeCatchlight:!0,isDarkFur:!1,lightContour:"#6d5848",accent:i,accentRight:a,accentSide:n}}{const o=s.pattern||"solid",l=Be(s.furColor,"#f2a452").hex,c=new Dt(l),h=.299*c.r+.587*c.g+.114*c.b<.16,u=Be(s.whiskerColor,h?"#d8dce4":"#7f7268"),f=s.blushColor?Be(s.blushColor,"#f4889e").hex:null;return{id:s.id||"custom",fur:l,light:Be(s.bellyBibColor,"#faf8f2").hex,dark:Be(s.stripeColor||s.furSecondaryColor||l,"#664422").hex,patchA:Be(s.maskColor,"#ea9445").hex,patchB:Be(s.calicoPatchColor,"#2e2927").hex,point:Be(s.maskColor||s.earOuterColor,"#5a4436").hex,earOuter:s.earOuterColor&&s.earOuterColor.toLowerCase()!==l.toLowerCase()?Be(s.earOuterColor,l).hex:null,earTip:s.earTipColor&&s.earTipColor.toLowerCase()!==(s.earOuterColor||l).toLowerCase()?Be(s.earTipColor,l).hex:null,tailBase:s.tailColor&&s.tailColor.toLowerCase()!==l.toLowerCase()?Be(s.tailColor,l).hex:null,tailTip:s.tailTipColor&&s.tailTipColor.toLowerCase()!==l.toLowerCase()?Be(s.tailTipColor,l).hex:null,tailStripes:s.tailStripes||o==="tabby"?1:0,armColor:s.armColor&&s.armColor.toLowerCase()!==l.toLowerCase()?Be(s.armColor,l).hex:null,blush:f,inner:Be(s.earInnerColor,"#f0bcc0").hex,stripes:o==="tabby"?1:0,muzzle:o==="tabby"||o==="bicolor"||o==="tuxedo"?1:0,bib:s.bellyBibColor||o==="bicolor"||o==="tuxedo"?1:0,calico:o==="calico"?1:0,tuxedo:o==="tuxedo"||o==="bicolor"?1:0,points:o==="siamese"||o==="bicolor"?1:0,innerAmt:s.earInnerColor?.9:0,shade:e?.86:0,paw:Be(s.pawColor||l,"#faf8f2").hex,pawTuckLine:h?"rgba(182, 188, 198, 0.34)":"rgba(110, 98, 90, 0.28)",toe:"#bdb5aa",whisker:u.hex,whiskerOpacity:u.opacity??.6,nose:s.noseColor?Be(s.noseColor,"#ee8e9e").hex:h?null:"#ee8e9e",mouth:s.mouthColor?Be(s.mouthColor,"#5e5550").hex:h?null:"#5e5550",eyebrow:Be(s.eyebrowColor,h?"#e8e2d4":s.outlineColor||"#4a3d35").hex,eyeTop:Be(s.eyeColorTop,"#4a88d8").hex,eyeBottom:Be(s.eyeColorBottom||s.eyeColorTop,"#a3d2f2").hex,rightEyeTop:s.rightEyeColorTop?Be(s.rightEyeColorTop,"#4a88d8").hex:void 0,rightEyeBottom:s.rightEyeColorBottom||s.rightEyeColorTop?Be(s.rightEyeColorBottom||s.rightEyeColorTop,"#a3d2f2").hex:void 0,pupil:Be(s.pupilColor,"#10141c").hex,lid:Be(s.squintColor,"#282c36").hex,squintLine:Be(s.squintColor,"#282c36").hex,eyeCatchlight:s.eyeCatchlight!==!1,isDarkFur:h,lightContour:h?null:Be(s.outlineColor,"#6b5e54").hex,accent:i,accentRight:a,accentSide:n}}}class Jg{constructor(){_(this,"uniforms");this.uniforms={uFur:{value:new Dt("#141315")},uLight:{value:new Dt("#f7f5ee")},uDark:{value:new Dt("#141315")},uPatchA:{value:new Dt("#141315")},uPatchB:{value:new Dt("#141315")},uPoint:{value:new Dt("#141315")},uInner:{value:new Dt("#272931")},uStripes:{value:0},uMuzzle:{value:0},uBib:{value:0},uCalico:{value:0},uTuxedo:{value:0},uPoints:{value:0},uInnerAmt:{value:.5},uShade:{value:1},uIsDarkFur:{value:1},uPawColor:{value:new Dt("#151417")},uEarOuter:{value:new Dt("#141315")},uEarOuterAmt:{value:0},uEarTip:{value:new Dt("#141315")},uEarTipAmt:{value:0},uArmColor:{value:new Dt("#141315")},uArmColorAmt:{value:0},uTailBase:{value:new Dt("#141315")},uTailBaseAmt:{value:0},uTailTip:{value:new Dt("#141315")},uTailTipAmt:{value:0},uTailStripes:{value:0},uSpotCount:{value:0},uSpotPos:{value:Array.from({length:An},()=>new ze)},uSpotCol:{value:Array.from({length:An},()=>new ze)},uSpotMeta:{value:Array.from({length:An},()=>new ze)},uBend:{value:new ze(0,0,0,0)},uHeadRot:{value:new C(-.04,0,0)}}}setBodyDeform(t,e,i,n,r,a,o){this.uniforms.uBend.value.set(t,e,i,n),this.uniforms.uHeadRot.value.set(r,a,o)}createMaterial(t,e=0){const i={[t]:1};e<0&&(i.LEFT=1);const n=`
      #include <morphtarget_pars_vertex>
      #include <skinning_pars_vertex>
      attribute vec3 rest;
      attribute float along;
      #ifdef QUADRUPED
        attribute vec4 quadPart;
        varying vec4 vQuadPart;
      #endif
      #ifdef CAT_BODY
        uniform vec4 uBend;
        uniform vec3 uHeadRot;
      #endif
      varying vec3 vRest;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying float vAlong;
      void main() {
        #if defined(CAT_BODY) || defined(QUADRUPED) || defined(EAR)
          vRest = rest;
        #else
          vRest = position;
        #endif
        vAlong = along;
        #ifdef QUADRUPED
          vQuadPart = quadPart;
        #endif

        vec3 transformed = position;
        vec3 objectNormal = normal;

        #include <morphnormal_vertex>
        #include <morphtarget_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <skinning_vertex>

        vec3 localPos = transformed;
        vec3 localNrm = objectNormal;

        #ifdef CAT_BODY
          const float HEAD_CY = 1.56;
          const float BODY_H = 1.98;
          const float W_HEAD = 0.8226517; // pow(smoothstep(0.14, 1.75, 1.56), 1.45)
          const float S_HEAD = 0.8588995; // smoothstep(0.18, 1.98, 1.56)

          float x0 = position.x;
          float y0 = position.y;
          float z0 = position.z;

          float headW = smoothstep(1.14, 1.44, y0);
          float sSpine = smoothstep(0.14, 1.75, y0);
          float wTorso = pow(max(0.0, sSpine), 1.45);
          float w = mix(wTorso, W_HEAD, headW);
          float sw = smoothstep(0.18, BODY_H, y0);
          float headSinkY = HEAD_CY * (1.0 - uBend.z * S_HEAD);
          float swell = 1.0 + uBend.w * smoothstep(1.30, 0.65, y0) * smoothstep(0.0, 0.25, y0);

          vec3 pDef = vec3(x0 * swell, y0, z0 * swell);

          if (headW > 0.001) {
            float ax = uHeadRot.x * headW;
            float ay = uHeadRot.y * headW;
            float az = uHeadRot.z * headW;
            float cx = cos(ax), sx = sin(ax);
            float cy = cos(ay), sy = sin(ay);
            float cz = cos(az), sz = sin(az);
            // Exact column-major R = Ry(ay) * Rx(ax) * Rz(az) matching THREE.Euler(..., 'YXZ')
            mat3 rot = mat3(
              cy * cz + sy * sx * sz,   cx * sz,   -sy * cz + cy * sx * sz,
              -cy * sz + sy * sx * cz,  cx * cz,    sy * sz + cy * sx * cz,
              sy * cx,                 -sx,         cy * cx
            );
            vec3 rel = vec3(pDef.x, pDef.y - HEAD_CY, pDef.z);
            rel = rot * rel;
            pDef = vec3(rel.x, rel.y + HEAD_CY, rel.z);
            localNrm = rot * localNrm;
          }

          // Subtle analytical normal tilt for torso spine shear + squash
          float torsoFactor = 1.0 - headW;
          if (torsoFactor > 0.001) {
            float dwApprox = 0.68 * torsoFactor;
            localNrm.y -= (uBend.x * localNrm.x + uBend.y * localNrm.z) * dwApprox;
            localNrm.y /= max(0.75, 1.0 - uBend.z * sw * torsoFactor);
          }

          float torsoY = pDef.y * (1.0 - uBend.z * sw);
          float headRigidY = pDef.y - HEAD_CY + headSinkY;
          localPos = vec3(pDef.x + uBend.x * w, mix(torsoY, headRigidY, headW), pDef.z + uBend.y * w);
        #endif

        vNormal = normalize(normalMatrix * localNrm);
        vec4 mv = modelViewMatrix * vec4(localPos, 1.0);
        #ifdef ARM
          ${Zg}
        #endif
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,r=`
      uniform vec3 uFur, uLight, uDark, uPatchA, uPatchB, uPoint, uInner, uPawColor, uEarOuter, uEarTip, uArmColor, uTailBase, uTailTip;
      uniform float uStripes, uMuzzle, uBib, uCalico, uTuxedo, uPoints, uInnerAmt, uShade, uIsDarkFur, uEarOuterAmt, uEarTipAmt, uArmColorAmt, uTailBaseAmt, uTailTipAmt, uTailStripes;
      uniform int uSpotCount;
      uniform vec4 uSpotPos[${An}];
      uniform vec4 uSpotCol[${An}];
      uniform vec4 uSpotMeta[${An}];
      varying vec3 vRest;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying float vAlong;
      #ifdef QUADRUPED
        varying vec4 vQuadPart;
      #endif

      float blob(vec2 p, vec2 c, vec2 r) {
        return 1.0 - smoothstep(0.92, 1.0, length((p - c) / r));
      }
      float blob3(vec3 p, vec3 c, float r) {
        return 1.0 - smoothstep(r * 0.92, r, length(p - c));
      }
      float stroke(vec2 p, vec2 a, vec2 b, float w, float taper) {
        vec2 ab = b - a;
        float h = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
        float r = w * mix(1.0, taper, h);
        return 1.0 - smoothstep(r * 0.84, r, length(p - a - ab * h));
      }
      float rings(float x, float n, float fill) {
        float f = fract(x * n);
        float d = abs(f - 0.5);
        return 1.0 - smoothstep(fill * 0.5 - 0.03, fill * 0.5, d);
      }

      void main() {
        vec3 col = uFur;
        vec3 p = vRest;
        float light = 0.0, dark = 0.0, inner = 0.0, point = 0.0;
        float pa = 0.0, pb = 0.0;

        #if defined(CAT_BODY) || defined(QUADRUPED)
          // Unified one-piece KuroCat body+head rest coordinates (y: 0.0 desk -> 1.98 crown, head center at y=1.56)
          vec3 hp = vec3(p.x / 0.62, (p.y - 1.56) / 0.44, p.z / 0.50);
          float headZone = smoothstep(1.22, 1.42, p.y);
          float torsoZone = 1.0 - smoothstep(1.18, 1.42, p.y);

          // Uniform-coherent early skips: solid Black Cat skips 100% of procedural pattern ALU ops!
          float hasHeadMark = uPoints + uMuzzle + uTuxedo + uStripes;
          if (hasHeadMark > 0.01 && hp.z > -0.10) {
            vec2 q = hp.xy;
            if (uPoints > 0.01) {
              // Colourpoint face mask (Siamese & Ragdoll upper cap/temples)
              float maskDist = length((q - vec2(0.0, 0.08)) / vec2(0.95, 0.86));
              float facePoint = (1.0 - smoothstep(0.62, 1.04, maskDist)) * smoothstep(-0.35, 0.05, q.y) * smoothstep(-0.08, 0.25, hp.z);
              point = max(point, facePoint * headZone);
            }

            if (uMuzzle > 0.01 || uTuxedo > 0.01) {
              // Soft pale cat muzzle pads & chin
              float m = max(
                max(blob(q, vec2(-0.18, -0.34), vec2(0.28, 0.24)), blob(q, vec2(0.18, -0.34), vec2(0.28, 0.24))),
                blob(q, vec2(0.0, -0.54), vec2(0.32, 0.24))
              );
              light = max(light, m * uMuzzle * headZone);

              if (uTuxedo > 0.01) {
                // Wide fluffy inverted-V Ragdoll / Tuxedo white blaze flowing smoothly down into the chest bib!
                float blazePeak = (1.0 - smoothstep(0.0, 0.14, abs(q.x) - max(0.0, (0.34 - q.y) * 0.72)))
                                * smoothstep(-0.75, -0.25, q.y)
                                * (1.0 - smoothstep(0.26, 0.42, q.y))
                                * smoothstep(0.12, 0.36, hp.z);
                light = max(light, max(m, blazePeak) * uTuxedo * headZone);
              }
            }

            if (uStripes > 0.01) {
              // Tabby forehead "M" & cheek whiskers-line streaks
              float mk = stroke(q, vec2(0.0, 0.36), vec2(0.0, 0.82), 0.072, 0.52);
              mk = max(mk, stroke(vec2(abs(q.x), q.y), vec2(0.16, 0.34), vec2(0.30, 0.80), 0.062, 0.44));
              mk = max(mk, stroke(vec2(abs(q.x), q.y), vec2(0.66, 0.04), vec2(0.96, 0.14), 0.058, 0.42));
              mk = max(mk, stroke(vec2(abs(q.x), q.y), vec2(0.68, -0.18), vec2(0.96, -0.12), 0.052, 0.42));
              dark = max(dark, mk * uStripes * headZone * smoothstep(0.05, 0.30, hp.z));
            }
          }

          // 2) Seamless chest bib & lower torso markings (skip atan() entirely on solid breeds!)
          float bib = 0.0;
          if (uBib > 0.01 || uTuxedo > 0.01 || uStripes > 0.01 || uCalico > 0.01 || (uPoints > 0.5 && uTuxedo > 0.5)) {
            float ang = abs(atan(p.x, p.z));
            if (uBib > 0.01 || uTuxedo > 0.01 || uCalico > 0.01) {
              float bibW = mix(0.46, 0.74, smoothstep(0.45, 1.35, p.y));
              bib = (1.0 - smoothstep(bibW * 0.88, bibW, ang)) * (1.0 - smoothstep(1.30, 1.48, p.y));
              light = max(light, bib * max(uBib, uTuxedo));
            }

            // Ragdoll soft warm taupe flanks along outer thighs
            if (uPoints > 0.5 && uTuxedo > 0.5) {
              float flank = smoothstep(0.75, 1.35, ang) * smoothstep(0.08, 0.45, p.y) * (1.0 - smoothstep(0.85, 1.25, p.y));
              point = max(point, flank * 0.62);
            }

            if (uStripes > 0.01) {
              // Tabby continuous flank & back rings
              float wave = p.y * 0.88 + 0.05 * sin(ang * 3.0);
              float reach = smoothstep(0.55, 1.05, ang);
              float band = rings(wave, 5.2, 0.36 * reach) * step(0.18, p.y) * torsoZone;
              dark = max(dark, band * uStripes);
            }
          }

          if (uCalico > 0.01) {
            // Calico organic head + side flank patches wrapping seamlessly into 3D shoulders!
            pa = max(
              blob3(p, vec3(-0.38, 1.82, 0.14), 0.44),
              blob3(p, vec3(-0.54, 0.76, 0.08), 0.62) * (1.0 - bib * 0.85)
            );
            pb = max(
              blob3(p, vec3(0.44, 1.76, 0.06), 0.40),
              blob3(p, vec3(0.56, 0.72, 0.06), 0.62) * (1.0 - bib * 0.85)
            );
          }
        #endif

        #ifdef EAR
          float earAbsY = abs(p.y);
          point = smoothstep(0.02, 0.15, earAbsY);
          float rMax = mix(0.24, 0.0, clamp((earAbsY + 0.05) / 0.36, 0.0, 1.0));
          inner = (1.0 - smoothstep(0.46, 0.58, abs(p.x) / max(rMax, 0.001)))
                * smoothstep(0.04, 0.08, p.y)
                * (1.0 - smoothstep(0.22, 0.25, p.y))
                * smoothstep(-0.02, 0.04, p.z);
          #ifdef LEFT
            pa = 1.0; pb = 0.0;
          #else
            pa = 0.0; pb = 1.0;
          #endif
        #endif

        #ifdef TAIL
          float tStrip = max(uStripes, uTailStripes);
          dark = max(dark, rings(vAlong, 5.0, 0.40) * step(0.16, vAlong) * tStrip);
          dark = max(dark, smoothstep(0.88, 0.91, vAlong) * tStrip);
          pa = rings(vAlong + 0.14, 1.0, 0.32);
          pb = 1.0 - pa;
          point = smoothstep(0.0, 0.34, vAlong);
          light = max(light, smoothstep(0.85, 0.90, vAlong) * uTuxedo * (1.0 - uPoints));
        #endif

        #ifdef ARM
          dark = max(dark, rings(vAlong, 3.0, 0.34) * step(0.32, vAlong) * uStripes);
          // Calico: upper shoulder flows seamlessly out of left orange / right charcoal flank patch into snow-white kitten mittens!
          #ifdef LEFT
            pa = (1.0 - smoothstep(0.24, 0.48, vAlong));
          #else
            pb = (1.0 - smoothstep(0.24, 0.48, vAlong));
          #endif
          // Siamese (uPoints && !uTuxedo): smooth toasted-cream flank -> chocolate stockings;
          // Ragdoll (uPoints && uTuxedo): snow-white mitten arms + signature warm taupe oval spot on viewer's RIGHT forearm!
          if (uPoints > 0.5 && uTuxedo < 0.5) {
            point = smoothstep(0.20, 0.78, vAlong);
          } else if (uPoints > 0.5 && uTuxedo > 0.5) {
            light = smoothstep(0.18, 0.48, vAlong);
            #ifndef LEFT
              float spotBand = 1.0 - smoothstep(0.05, 0.14, abs(vAlong - 0.62));
              float frontFace = smoothstep(-0.15, 0.45, normalize(vNormal).z);
              point = spotBand * frontFace * 0.82;
              light *= (1.0 - point);
            #endif
          }
        #endif

        #ifdef QUADRUPED
          // Smooth unified quadruped zone blending (legM = x, pawM = y, tailM = z, partAlong = w)
          float qLeg = vQuadPart.x;
          float qPaw = vQuadPart.y;
          float qTail = vQuadPart.z;
          float qAlong = vQuadPart.w;
          if (qLeg > 0.005) {
            float legStripe = rings(qAlong, 3.0, 0.34) * step(0.24, qAlong) * uStripes;
            dark = mix(dark, legStripe, qLeg);
            if (uPoints > 0.5 && uTuxedo < 0.5) {
              // Siamese chocolate stockings
              point = mix(point, smoothstep(0.18, 0.72, qAlong), qLeg);
            } else if (uPoints > 0.5 && uTuxedo > 0.5) {
              // Ragdoll pure snow-white plush legs & mittens
              light = mix(light, smoothstep(0.06, 0.36, qAlong), qLeg);
              point *= (1.0 - qLeg * smoothstep(0.04, 0.30, qAlong));
            }
          }
          if (qTail > 0.005) {
            float tStrip = max(uStripes, uTailStripes);
            float tDark = max(rings(qAlong, 5.0, 0.40) * step(0.16, qAlong) * tStrip, smoothstep(0.88, 0.91, qAlong) * tStrip);
            dark = mix(dark, tDark, qTail);
            pa = mix(pa, rings(qAlong + 0.14, 1.0, 0.32), qTail);
            pb = mix(pb, 1.0 - rings(qAlong + 0.14, 1.0, 0.32), qTail);
            point = mix(point, smoothstep(0.0, 0.34, qAlong), qTail);
            light = mix(light, smoothstep(0.85, 0.90, qAlong) * uTuxedo * (1.0 - uPoints), qTail);
          }
        #endif

        #ifdef PAW
          col = uPawColor;
        #else
          #ifdef EAR
            col = mix(col, uEarOuter, uEarOuterAmt * smoothstep(0.0, 0.12, abs(p.y)));
            col = mix(col, uEarTip, uEarTipAmt * smoothstep(0.16, 0.38, abs(p.y)));
          #endif
          #ifdef ARM
            col = mix(col, uArmColor, uArmColorAmt * smoothstep(0.04, 0.28, vAlong));
          #endif
          #ifdef TAIL
            col = mix(col, uTailBase, uTailBaseAmt * smoothstep(0.0, 0.24, vAlong));
          #endif
          #ifdef QUADRUPED
            col = mix(col, uArmColor, uArmColorAmt * vQuadPart.x * smoothstep(0.04, 0.28, vQuadPart.w));
            col = mix(col, uTailBase, uTailBaseAmt * vQuadPart.z * smoothstep(0.0, 0.24, vQuadPart.w));
          #endif
          col = mix(col, uPatchA, pa * uCalico);
          col = mix(col, uPatchB, pb * uCalico);
          col = mix(col, uPoint, point * uPoints);
          col = mix(col, uDark, dark);
          col = mix(col, uLight, light);
          col = mix(col, uInner, inner * uInnerAmt);
          #ifdef QUADRUPED
            col = mix(col, uTailTip, smoothstep(0.70, 0.90, vQuadPart.w) * uTailTipAmt * vQuadPart.z);
            col = mix(col, uPawColor, vQuadPart.y);
          #endif

          // Full MCP custom spots/birthmarks support on head, body, leftArm, and rightArm!
          if (uSpotCount > 0) {
            for (int si = 0; si < ${An}; si++) {
              if (si >= uSpotCount) break;
              vec4 spPos = uSpotPos[si];
              vec4 spCol = uSpotCol[si];
              vec4 spMeta = uSpotMeta[si];
              float partCode = spMeta.x;
              float rot = spMeta.y;
              float smask = 0.0;

              #if defined(CAT_BODY) || defined(QUADRUPED)
                if (partCode < 0.5) {
                  // Head spot (matches 2D head spot coordinates: +x right, -y up in 3D)
                  vec2 d = vec2(hp.x - spPos.x, hp.y - spPos.y);
                  float ca = cos(rot), sa = sin(rot);
                  vec2 rd = vec2(d.x * ca - d.y * sa, d.x * sa + d.y * ca);
                  float dist = length(rd / max(spPos.zw, vec2(0.04)));
                  smask = (1.0 - smoothstep(0.84, 1.0, dist)) * headZone * smoothstep(-0.05, 0.25, hp.z);
                } else if (partCode < 1.5) {
                  // Body spot (front torso)
                  vec2 bp = vec2(p.x / 0.68, (p.y - 0.66) / 0.56);
                  vec2 d = vec2(bp.x - spPos.x, bp.y - spPos.y);
                  float ca = cos(rot), sa = sin(rot);
                  vec2 rd = vec2(d.x * ca - d.y * sa, d.x * sa + d.y * ca);
                  float dist = length(rd / max(spPos.zw, vec2(0.04)));
                  smask = (1.0 - smoothstep(0.84, 1.0, dist)) * torsoZone * smoothstep(-0.05, 0.22, p.z);
                }
              #endif

              #ifdef ARM
                #ifdef LEFT
                  if (partCode > 1.5 && partCode < 2.5) {
                    float dAlong = abs(vAlong - spPos.x) / max(spPos.z, 0.05);
                    float fFace = smoothstep(-0.20, 0.35, normalize(vNormal).z);
                    smask = (1.0 - smoothstep(0.75, 1.0, dAlong)) * fFace;
                  }
                #else
                  if (partCode > 2.5) {
                    float dAlong = abs(vAlong - spPos.x) / max(spPos.z, 0.05);
                    float fFace = smoothstep(-0.20, 0.35, normalize(vNormal).z);
                    smask = (1.0 - smoothstep(0.75, 1.0, dAlong)) * fFace;
                  }
                #endif
              #endif

              if (smask > 0.001) {
                col = mix(col, spCol.rgb, clamp(smask * spCol.a, 0.0, 1.0));
              }
            }
          }
        #endif

        #ifdef TAIL
          // Fluffy tail tip colour (vAlong: 0 at root -> 1 at tip), feathered over the last stretch
          col = mix(col, uTailTip, smoothstep(0.70, 0.90, vAlong) * uTailTipAmt);
        #endif

        // Designer-vinyl / soft matte-velvet 3D studio lighting (inspired by KuroCat app icon — ZERO KeyCat white outline!)
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vViewDir);
        float ndv = clamp(dot(n, v), 0.0, 1.0);
        // Pre-normalized (-0.28, 0.74, 0.62) and (0.58, 0.24, 0.45)
        float keyLit = dot(n, vec3(-0.2785, 0.7361, 0.6167));
        float fillLit = dot(n, vec3(0.7510, 0.3108, 0.5827));

        // Keep crown-to-ear join seamlessly unified in value
        #if defined(CAT_BODY) || defined(QUADRUPED)
          float earJoin = smoothstep(1.66, 1.94, p.y);
          keyLit = mix(keyLit, max(keyLit, 0.56), earJoin * 0.55);
          // Subtle cozy contact AO right at desk base
          float baseAO = mix(0.84, 1.0, smoothstep(0.0, 0.24, p.y));
        #else
          float baseAO = 1.0;
        #endif
        #ifdef EAR
          keyLit = mix(keyLit, 0.56, 0.48);
        #endif

        if (uIsDarkFur > 0.5) {
          // True deep velvety jet-black in linear space (gamma-correct subtle sheen + crisp dark-velvet silhouette rim!)
          float velvetKey = pow(max(0.0, keyLit), 1.65);
          float velvetFill = max(0.0, fillLit) * 0.16;
          vec3 sheen = vec3(0.0115, 0.0125, 0.0165) * (velvetKey + velvetFill);
          vec3 rimGlow = vec3(0.022, 0.025, 0.034) * pow(1.0 - ndv, 2.7);
          col += (sheen + rimGlow) * uShade;
          col *= mix(1.0, baseAO, uShade);
        } else {
          // Soft sculptural plush illumination for Ragdoll, Orange Tabby, Calico & Siamese
          float wrap = keyLit * 0.5 + 0.5;
          float shadeMul = mix(0.84, 1.08, smoothstep(0.12, 0.92, wrap));
          col *= mix(1.0, shadeMul * baseAO, uShade);
          col += vec3(0.036, 0.032, 0.028) * max(0.0, keyLit) * uShade * 0.45;
          // Gentle warm-cool grazing edge softness
          col *= 1.0 - uShade * 0.14 * pow(1.0 - ndv, 2.2);
        }

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `;return new Ri({uniforms:this.uniforms,vertexShader:n,fragmentShader:r,defines:i})}applyPalette(t,e=[]){const i=(c,h)=>{this.uniforms[c].value.set(h)};i("uFur",t.fur),i("uLight",t.light),i("uDark",t.dark),i("uPatchA",t.patchA),i("uPatchB",t.patchB),i("uPoint",t.point),i("uInner",t.inner),i("uPawColor",t.paw),this.uniforms.uStripes.value=t.stripes,this.uniforms.uMuzzle.value=t.muzzle,this.uniforms.uBib.value=t.bib,this.uniforms.uCalico.value=t.calico,this.uniforms.uTuxedo.value=t.tuxedo,this.uniforms.uPoints.value=t.points,this.uniforms.uInnerAmt.value=t.innerAmt,this.uniforms.uShade.value=t.shade,this.uniforms.uIsDarkFur.value=t.isDarkFur?1:0,t.earOuter?(i("uEarOuter",t.earOuter),this.uniforms.uEarOuterAmt.value=1):this.uniforms.uEarOuterAmt.value=0,t.earTip?(i("uEarTip",t.earTip),this.uniforms.uEarTipAmt.value=1):this.uniforms.uEarTipAmt.value=0,t.armColor?(i("uArmColor",t.armColor),this.uniforms.uArmColorAmt.value=1):this.uniforms.uArmColorAmt.value=0,t.tailBase?(i("uTailBase",t.tailBase),this.uniforms.uTailBaseAmt.value=1):this.uniforms.uTailBaseAmt.value=0,t.tailTip?(i("uTailTip",t.tailTip),this.uniforms.uTailTipAmt.value=1):this.uniforms.uTailTipAmt.value=0,this.uniforms.uTailStripes.value=t.tailStripes??t.stripes;const n=Array.isArray(e)?e.slice(0,An):[],r=this.uniforms.uSpotPos.value,a=this.uniforms.uSpotCol.value,o=this.uniforms.uSpotMeta.value,l=new Dt;this.uniforms.uSpotCount.value=n.length;for(let c=0;c<n.length;c++){const h=n[c],u=h.part==="head"?0:h.part==="body"?1:h.part==="leftArm"?2:3;u===0?r[c].set(h.x,-h.y,Math.max(.06,h.rx/55),Math.max(.06,h.ry/45)):u===1?r[c].set(h.x,-h.y,Math.max(.06,h.rx/65),Math.max(.06,h.ry/65)):r[c].set(Math.max(.08,Math.min(.92,h.x)),h.y||0,Math.max(.06,h.rx/95),Math.max(.06,h.ry/30));try{l.set(h.color||"#3c3634")}catch{l.set("#3c3634")}a[c].set(l.r,l.g,l.b,h.opacity??.85),o[c].set(u,-(h.rotation||0),0,0)}}}class Ke{constructor(t=0,e=2,i=.7){_(this,"x");_(this,"v",0);_(this,"hz");_(this,"damping");this.x=t,this.hz=e,this.damping=i}step(t,e){const i=2*Math.PI*this.hz,n=Math.max(1,Math.ceil(e*240)),r=e/n;for(let a=0;a<n;a++)this.v+=(i*i*(t-this.x)-2*this.damping*i*this.v)*r,this.x+=this.v*r;return this.x}kick(t){this.v+=t}set(t){this.x=t,this.v=0}}class No{constructor(t,e=3.2,i=.78){_(this,"x");_(this,"v",new C);_(this,"hz");_(this,"damping");this.x=t.clone(),this.hz=e,this.damping=i}step(t,e){const i=2*Math.PI*this.hz,n=Math.max(1,Math.ceil(e*240)),r=e/n;for(let a=0;a<n;a++)this.v.x+=(i*i*(t.x-this.x.x)-2*this.damping*i*this.v.x)*r,this.v.y+=(i*i*(t.y-this.x.y)-2*this.damping*i*this.v.y)*r,this.v.z+=(i*i*(t.z-this.x.z)-2*this.damping*i*this.v.z)*r,this.x.x+=this.v.x*r,this.x.y+=this.v.y*r,this.x.z+=this.v.z*r;return this.x}}const Jt=(s,t)=>1-Math.exp(-s*t),at=(s,t,e)=>Math.max(t,Math.min(e,s)),dt=(s,t,e)=>s+(t-s)*e,oe=(s,t,e)=>{const i=at((e-s)/(t-s),0,1);return i*i*(3-2*i)};function Ei(s){let t=0,e=0,i=!1;const n=s.map(({geo:d,matrix:g,color:x})=>{const m=d.clone();g&&m.applyMatrix4(g),m.attributes.normal||m.computeVertexNormals(),x!==void 0&&(i=!0);const p=m.attributes.position,S=m.getIndex();return t+=p.count,e+=S?S.count:p.count,{g:m,color:x}}),r=new Float32Array(t*3),a=new Float32Array(t*3),o=i?new Float32Array(t*3):null,l=t>65535?new Uint32Array(e):new Uint16Array(e),c=new Dt;let h=0,u=0;for(const{g:d,color:g}of n){const x=d.attributes.position,m=d.attributes.normal,p=x.count;for(let b=0;b<p;b++){const M=(h+b)*3;r[M]=x.getX(b),r[M+1]=x.getY(b),r[M+2]=x.getZ(b),a[M]=m.getX(b),a[M+1]=m.getY(b),a[M+2]=m.getZ(b)}if(o){c.set(g??"#ffffff");for(let b=0;b<p;b++){const M=(h+b)*3;o[M]=c.r,o[M+1]=c.g,o[M+2]=c.b}}const S=d.getIndex();if(S)for(let b=0;b<S.count;b++)l[u++]=S.getX(b)+h;else for(let b=0;b<p;b++)l[u++]=h+b;h+=p,d.dispose()}const f=new Ye;return f.setAttribute("position",new ei(r,3)),f.setAttribute("normal",new ei(a,3)),o&&f.setAttribute("color",new ei(o,3)),f.setIndex(new ei(l,1)),f}class hn{constructor(t,e,i,n=0){_(this,"mesh");_(this,"n");_(this,"m");_(this,"pts");_(this,"cosTable");_(this,"sinTable");_(this,"T",new C);_(this,"N",new C);_(this,"B",new C);_(this,"tmp",new C);this.n=t,this.m=e,this.cosTable=new Float32Array(e),this.sinTable=new Float32Array(e);for(let l=0;l<e;l++){const c=l/e*Math.PI*2;this.cosTable[l]=Math.cos(c),this.sinTable[l]=Math.sin(c)}const r=new Ye,a=(t+1)*e;r.setAttribute("position",new ei(new Float32Array(a*3),3)),r.setAttribute("normal",new ei(new Float32Array(a*3),3)),r.setAttribute("along",new ei(Float32Array.from({length:a},(l,c)=>Math.floor(c/e)/t),1));const o=[];for(let l=0;l<t;l++)for(let c=0;c<e;c++){const h=l*e+c,u=l*e+(c+1)%e,f=h+e,d=u+e;o.push(h,u,f,u,d,f)}r.setIndex(o),this.mesh=new _t(r,i),this.mesh.renderOrder=n,this.mesh.frustumCulled=!1,this.pts=Array.from({length:t+1},()=>new C)}update(t,e,i=0){const{n,m:r,pts:a,cosTable:o,sinTable:l,T:c,N:h,B:u,tmp:f}=this;for(let m=0;m<=n;m++)t(m/n,a[m]);const d=this.mesh.geometry.attributes.position.array,g=this.mesh.geometry.attributes.normal.array,x=typeof i=="function";for(let m=0;m<=n;m++){c.subVectors(a[Math.min(n,m+1)],a[Math.max(0,m-1)]).normalize(),m===0?(f.set(0,1,0),Math.abs(c.dot(f))>.9&&f.set(1,0,0),h.crossVectors(c,f).normalize()):(u.crossVectors(h,c),h.crossVectors(c,u).normalize()),u.crossVectors(c,h).normalize();const p=m/n,S=x?i(p):i,b=Math.max(8e-4,e(p)+S),M=a[m].x,P=a[m].y,E=a[m].z,v=h.x,y=h.y,N=h.z,L=u.x,I=u.y,F=u.z;for(let O=0;O<r;O++){const D=o[O],H=l[O],W=D*b,z=H*b,J=(m*r+O)*3;d[J]=M+v*W+L*z,d[J+1]=P+y*W+I*z,d[J+2]=E+N*W+F*z,g[J]=v*D+L*H,g[J+1]=y*D+I*H,g[J+2]=N*D+F*H}}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.normal.needsUpdate=!0}}const us=new Map,Li=new Map;function $g(s,t,e,i){const n=`${s}|${e?1:0}|${i?1:0}`,r=us.get(n);if(r)return r;for(const[y,N]of us)y!==n&&(N.tex.dispose(),us.delete(y));const a=[],o=new Set;for(const y of t){const N=y.accent==="orange"?"orange":y.accent==="mod"?"mod":"base",L=y.id==="space"?"":y.id==="esc"?"Esc":y.label,I=s==="macbook"?y.id:`${L}|${N}`;o.has(I)||(o.add(I),a.push({key:I,label:L,accent:N,spec:y}))}const l=a.filter(y=>y.accent!=="orange"),c=a.filter(y=>y.accent==="orange"),h=s==="macbook"?128:96,u=l.length<=56?8:12,f=Math.ceil(l.length/u),d=Math.ceil(c.length/u),g=Math.max(1,f+d),x=u*h,m=g*h,p=document.createElement("canvas");p.width=x,p.height=m;const S=p.getContext("2d");S.fillStyle="#f9f8f3",S.fillRect(0,0,x,m);const b=new Map,M=7.5,P=(y,N,L)=>{const I=N*h,F=L*h;S.fillStyle=y.accent==="orange"?"#f59b2e":y.accent==="mod"?"#e6e4db":"#f9f8f3",S.fillRect(I,F,h,h);const O=S.createLinearGradient(0,F+M,0,F+h-M);if(O.addColorStop(0,"rgba(255,255,255,0.28)"),O.addColorStop(1,"rgba(0,0,0,0.08)"),S.fillStyle=O,S.fillRect(I,F,h,h),s==="macbook"){const J=Sc[i?"white":"black"];S.fillStyle=J.top,S.fillRect(I,F,h,h),S.save(),S.translate(I+h/2,F+h/2);const V=h-M*2,G=y.spec.uWidth/(y.spec.rowSpan??1);S.scale(1/G,1),Rh(S,y.spec,V*G,V,e,J.ink),S.restore()}else if(y.label){S.save(),S.translate(I+h*.5,F+h*.5),e&&S.rotate(Math.PI);const J=y.label.length,V=J>=4?22:J===3?26:J===2?32:39;S.font=`700 ${V}px "Segoe UI", system-ui, sans-serif`,S.fillStyle=y.accent==="orange"?"#ffffff":"#2b2d34",S.textAlign="center",S.textBaseline="middle",S.fillText(y.label,0,1.5),S.restore()}const D=(I+M)/x,H=(h-M*2)/x,W=1-(F+h-M)/m,z=(h-M*2)/m;b.set(y.key,[D,W,H,z])};for(let y=0;y<l.length;y++)P(l[y],y%u,Math.floor(y/u));if(c.length>0){S.fillStyle="#f59b2e",S.fillRect(0,f*h,x,d*h);for(let y=0;y<c.length;y++)P(c[y],y%u,f+Math.floor(y/u))}const E=new hi(p);E.generateMipmaps=s==="macbook",E.minFilter=E.generateMipmaps?dn:ri,E.generateMipmaps&&(E.anisotropy=4),E.magFilter=ri,E.colorSpace=Ne,E.needsUpdate=!0;const v={tex:E,rects:b};return us.set(n,v),v}function Qg(){const s=new yi,t=.12;s.moveTo(-.5+t,-.5),s.lineTo(.5-t,-.5),s.quadraticCurveTo(.5,-.5,.5,-.5+t),s.lineTo(.5,.5-t),s.quadraticCurveTo(.5,.5,.5-t,.5),s.lineTo(-.5+t,.5),s.quadraticCurveTo(-.5,.5,-.5,.5-t),s.lineTo(-.5,-.5+t),s.quadraticCurveTo(-.5,-.5,-.5+t,-.5);const e=new Rn(s,{depth:1,bevelEnabled:!1,curveSegments:4}),i=e.groups[1];e.setDrawRange(i.start,i.count),e.rotateX(-Math.PI/2);const n=new cn(s,4),r=n.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)+.5,r.getY(a)+.5);return n.rotateX(-Math.PI/2),n.translate(0,1,0),{side:e,top:n}}function jg(){for(const s of us.values())s.tex.dispose();us.clear();for(const s of Li.values())s.dispose();Li.clear()}function tv(){const s=Li.get("shadow:desk");if(s)return s;const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),i=e.createRadialGradient(128,128,22,128,128,122);i.addColorStop(0,"rgba(0, 0, 0, 0.44)"),i.addColorStop(.55,"rgba(0, 0, 0, 0.20)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=i,e.fillRect(0,0,256,256);const n=new hi(t);return n.colorSpace=Ne,Li.set("shadow:desk",n),n}function ev(){const s=Li.get("privacy:shield");if(s)return s;const t=document.createElement("canvas");t.width=512,t.height=160;const e=t.getContext("2d");e.fillStyle="rgba(15, 20, 32, 0.88)",e.fillRect(0,0,512,160),e.strokeStyle="rgba(244, 114, 182, 0.65)",e.lineWidth=6,e.strokeRect(6,6,500,148),e.font='bold 34px "Segoe UI", "PingFang SC", sans-serif',e.fillStyle="#fbcfe8",e.textAlign="center",e.textBaseline="middle",e.fillText("🔒 密码防偷窥 · 已隐藏按键",256,80);const i=new hi(t);return i.colorSpace=Ne,Li.set("privacy:shield",i),i}function Lr(s,t){const e=`mouse:${s}:1`,i=Li.get(e);if(i)return i;const n=document.createElement("canvas");n.width=64,n.height=64;const r=n.getContext("2d");r.save(),r.translate(32,32),r.rotate(Math.PI),r.font='800 36px "Segoe UI", system-ui, sans-serif',r.fillStyle="rgba(42, 46, 56, 0.56)",r.textAlign="center",r.textBaseline="middle",r.fillText(s,0,2),r.restore();const a=new hi(n);return a.colorSpace=Ne,Li.set(e,a),a}function Ui(s,t,e,i,n){const r=new yi,a=-s/2,o=-t/2;r.moveTo(a+i,o),r.lineTo(a+s-i,o),r.quadraticCurveTo(a+s,o,a+s,o+i),r.lineTo(a+s,o+t-i),r.quadraticCurveTo(a+s,o+t,a+s-i,o+t),r.lineTo(a+i,o+t),r.quadraticCurveTo(a,o+t,a,o+t-i),r.lineTo(a,o+i),r.quadraticCurveTo(a,o,a+i,o);const l=new Rn(r,{depth:e,bevelEnabled:!1,curveSegments:6});return l.rotateX(Math.PI/2),l.translate(0,n+e,0),l}function vc(s=1,t=1){const e=r=>r*s,i=r=>r*t,n=new yi;return n.moveTo(0,i(-.295)),n.bezierCurveTo(e(.16),i(-.295),e(.28),i(-.335),e(.42),i(-.305)),n.bezierCurveTo(e(.55),i(-.275),e(.61),i(-.14),e(.64),i(.04)),n.bezierCurveTo(e(.675),i(.22),e(.66),i(.41),e(.535),i(.45)),n.bezierCurveTo(e(.43),i(.48),e(.35),i(.39),e(.295),i(.255)),n.bezierCurveTo(e(.24),i(.165),e(.145),i(.155),0,i(.155)),n.bezierCurveTo(e(-.145),i(.155),e(-.24),i(.165),e(-.295),i(.255)),n.bezierCurveTo(e(-.35),i(.39),e(-.43),i(.48),e(-.535),i(.45)),n.bezierCurveTo(e(-.66),i(.41),e(-.675),i(.22),e(-.64),i(.04)),n.bezierCurveTo(e(-.61),i(-.14),e(-.55),i(-.275),e(-.42),i(-.305)),n.bezierCurveTo(e(-.28),i(-.335),e(-.16),i(-.295),0,i(-.295)),n}function iv(s,t,e){const i=`gp:btn:${s}`,n=Li.get(i);if(n)return n;const r=document.createElement("canvas");r.width=64,r.height=64;const a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,64,64);const o=a.createRadialGradient(24,20,4,32,32,34);o.addColorStop(0,"rgba(255,255,255,0.34)"),o.addColorStop(1,"rgba(0,0,0,0.12)"),a.fillStyle=o,a.fillRect(0,0,64,64),a.font='900 38px "Segoe UI", system-ui, sans-serif',a.fillStyle=e,a.textAlign="center",a.textBaseline="middle",a.fillText(s,32,34);const l=new hi(r);return l.colorSpace=Ne,Li.set(i,l),l}function xc(s,t,e,i,n,r){const a=Math.min(r,i/2,n/2);s.beginPath(),s.moveTo(t+a,e),s.arcTo(t+i,e,t+i,e+n,a),s.arcTo(t+i,e+n,t,e+n,a),s.arcTo(t,e+n,t,e,a),s.arcTo(t,e,t+i,e,a),s.closePath()}function nv(s){const t=new yi,e=n=>s*n;s>0?(t.moveTo(e(.145),-.296),t.bezierCurveTo(e(.24),-.324,e(.36),-.326,e(.475),-.285),t.quadraticCurveTo(e(.505),-.272,e(.495),-.242),t.bezierCurveTo(e(.37),-.268,e(.24),-.266,e(.15),-.252),t.quadraticCurveTo(e(.125),-.256,e(.145),-.296)):(t.moveTo(e(.145),-.296),t.quadraticCurveTo(e(.125),-.256,e(.15),-.252),t.bezierCurveTo(e(.24),-.266,e(.37),-.268,e(.495),-.242),t.quadraticCurveTo(e(.505),-.272,e(.475),-.285),t.bezierCurveTo(e(.36),-.326,e(.24),-.324,e(.145),-.296));const i=new Rn(t,{depth:.044,bevelEnabled:!0,bevelThickness:.011,bevelSize:.01,bevelSegments:3,curveSegments:14});return i.rotateX(Math.PI/2),i}function sv(s){const t=new yi,e=n=>s*n;s>0?(t.moveTo(e(.225),-.295),t.bezierCurveTo(e(.28),-.312,e(.39),-.31,e(.445),-.282),t.bezierCurveTo(e(.455),-.352,e(.425),-.415,e(.335),-.418),t.bezierCurveTo(e(.25),-.415,e(.215),-.358,e(.225),-.295)):(t.moveTo(e(.225),-.295),t.bezierCurveTo(e(.215),-.358,e(.25),-.415,e(.335),-.418),t.bezierCurveTo(e(.425),-.415,e(.455),-.352,e(.445),-.282),t.bezierCurveTo(e(.39),-.31,e(.28),-.312,e(.225),-.295));const i=new Rn(t,{depth:.056,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:3,curveSegments:14});return i.rotateX(Math.PI/2),i.translate(0,0,.31),i}function _c(s,t){const e=`gp:shpill:${s}`,i=Li.get(e);if(i)return i;const n=document.createElement("canvas");n.width=160,n.height=76;const r=n.getContext("2d");r.clearRect(0,0,160,76);const a=t?"#ff6b2b":"#22d3ee",o=t?"#7c2d12":"#0c4a6e",l=t?"#ffedd5":"#e0f2fe",c=t?"#ffffff":"#082f49";xc(r,8,8,144,60,26),r.fillStyle=o,r.fill(),xc(r,13,13,134,50,22),r.fillStyle=a,r.fill();const h=r.createLinearGradient(0,13,0,63);h.addColorStop(0,"rgba(255,255,255,0.34)"),h.addColorStop(.55,"rgba(255,255,255,0.0)"),h.addColorStop(1,"rgba(0,0,0,0.16)"),r.fillStyle=h,r.fill(),r.lineWidth=2.5,r.strokeStyle=l,r.stroke(),r.font='900 36px "Segoe UI", system-ui, sans-serif',r.fillStyle=c,r.textAlign="center",r.textBaseline="middle",r.fillText(s,80,t?35:39);const u=new hi(n);return u.colorSpace=Ne,Li.set(e,u),u}function rv(s){return new Ri({uniforms:{uAtlas:{value:s}},vertexShader:`
      attribute vec4 aUvRect;
      attribute vec3 aTint;
      varying vec2 vAtlasUv;
      varying vec3 vTint;
      void main() {
        vAtlasUv = aUvRect.xy + uv * aUvRect.zw;
        vTint = aTint;
        vec4 mvPosition = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      varying vec2 vAtlasUv;
      varying vec3 vTint;
      void main() {
        vec4 texel = texture2D(uAtlas, vAtlasUv);
        gl_FragColor = vec4(texel.rgb * vTint, 1.0);
        #include <colorspace_fragment>
      }
    `})}class av{constructor(t){_(this,"boardGroup",new Ee);_(this,"mouseGroup",new Ee);_(this,"deskGroup",new Ee);_(this,"capSideGeo");_(this,"capTopBaseGeo");_(this,"capSideMat",new Ft({color:"#ffffff"}));_(this,"chassisMat",new Ft({vertexColors:!0}));_(this,"kbShadowMat");_(this,"shadowTex",tv());_(this,"sideColorBase",new Dt("#dad7cd"));_(this,"sideColorMod",new Dt("#c4c0b4"));_(this,"sideColorOrange",new Dt("#c4741a"));_(this,"whiteColor",new Dt("#ffffff"));_(this,"keys",new Map);_(this,"keysByIndex",[]);_(this,"activeKeys",new Set);_(this,"sideInstanced",null);_(this,"topInstanced",null);_(this,"topTintAttr",null);_(this,"topTintArray",null);_(this,"boardDisposables",[]);_(this,"layoutId","65");_(this,"orientation","cat");_(this,"whiteKeyboard",!1);_(this,"macSideColor",new Dt);_(this,"pad",new wh);_(this,"padGroup",new Ee);_(this,"padWidth",.75);_(this,"padDepth",this.padWidth*Ah);_(this,"padHome",new C);_(this,"clickMarker");_(this,"padDots",new Ua(new He(.023,.023,.003,24),new Ft({color:"#217982"}),16));_(this,"dotMatrix",new we);_(this,"hitColor",new Dt("#d4f044"));_(this,"rightBtnColor",new Dt("#ff7b3b"));_(this,"boardH",.115);_(this,"capH",.056);_(this,"boardWidth",2.4);_(this,"tmpPos",new C);_(this,"tmpScale",new C);_(this,"tmpQuat",new zi);_(this,"tmpMat",new we);_(this,"tmpCol",new Dt);_(this,"hitInvMat",new we);_(this,"hitLocalRay",new Zo);_(this,"hitPlane",new Wi(new C(0,1,0),0));_(this,"hitPt",new C);_(this,"mouseShape",new Ee);_(this,"mouseBodyMat");_(this,"leftBtnMat");_(this,"rightBtnMat");_(this,"wheelMat");_(this,"mouseLabelLMat");_(this,"mouseLabelRMat");_(this,"mouseHome",new C(-1.32,.015,1.04));_(this,"mouseOffset",new C);_(this,"mouseTarget",new C);_(this,"mouseFollow",new No(new C,5.5,.78));_(this,"leftPress",0);_(this,"rightPress",0);_(this,"wheelGlow",0);_(this,"lastDeskHopY",Number.NaN);_(this,"tabletActive",!1);_(this,"tabletGroup",new Ee);_(this,"tabletHome",new C(-1.26,.015,1.04));_(this,"stylusGroup",new Ee);_(this,"tabletLedMat");_(this,"stylusRingMat");_(this,"tabletPadCanvas");_(this,"tabletPadCtx");_(this,"tabletPadTex");_(this,"tabletPadDirty",!0);_(this,"tabletClock",0);_(this,"tabletWasDrawing",!1);_(this,"tabletIdleBlend",0);_(this,"tabletPenTarget",new C(.055,0,0));_(this,"tabletPenPos",new C(.055,0,0));_(this,"tabletPenFollow",new No(new C(.055,0,0),7.2,.8));_(this,"tabletStrokes",[]);_(this,"tabletPadCenterX",.055);_(this,"tabletPadW",.4);_(this,"tabletPadD",.36);_(this,"tabletThickness",.032);_(this,"gamepadActive",!1);_(this,"gamepadGroup",new Ee);_(this,"gamepadBody",new Ee);_(this,"gamepadRig",new Ee);_(this,"gamepadHome",new C(0,.015,1.08));_(this,"gpLeftStick",new Ee);_(this,"gpRightStick",new Ee);_(this,"gpLeftStickCapMat",new Ft({color:"#4d566b"}));_(this,"gpRightStickCapMat",new Ft({color:"#4d566b"}));_(this,"gpHomeLedMat",new Ft({color:"#d4f044"}));_(this,"gpShoulderL");_(this,"gpShoulderR");_(this,"gpDpadMeshes");_(this,"gpFaceBtns",[]);_(this,"gpBackBtn");_(this,"gpStartBtn");_(this,"gpTarget",{lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,buttons:0});_(this,"gpSmLx",0);_(this,"gpSmLy",0);_(this,"gpSmRx",0);_(this,"gpSmRy",0);_(this,"gpSmLt",0);_(this,"gpSmRt",0);_(this,"gpBtnAnim",new Float32Array(12));_(this,"gpClock",0);_(this,"gpBounce",0);_(this,"gpTapL",0);_(this,"gpTapR",0);_(this,"gpPrevButtons",0);_(this,"gpPrevLtActive",!1);_(this,"gpPrevRtActive",!1);_(this,"gpBaseDark",new Dt("#282d3a"));_(this,"gpBumperDark",new Dt("#343c4e"));_(this,"gpBumperActive",new Dt("#22d3ee"));_(this,"gpTriggerDark",new Dt("#202634"));_(this,"gpTriggerActive",new Dt("#ff6b2b"));_(this,"gpStickRimIdle",new Dt("#4d566b"));_(this,"privacyPlate",null);_(this,"privacyMat");this.capSideGeo=new He(Math.SQRT1_2*.8,Math.SQRT1_2,1,4,1,!0),this.capSideGeo.rotateY(Math.PI/4),this.capSideGeo.translate(0,.5,0),this.capTopBaseGeo=new Ve(.8,.8),this.capTopBaseGeo.rotateX(-Math.PI/2),this.capTopBaseGeo.translate(0,1,0),this.kbShadowMat=new Ft({map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:.72}),this.privacyMat=new Ft({map:ev(),transparent:!0,opacity:0,depthTest:!1}),this.boardGroup.position.set(.24,.015,1.08),this.boardGroup.rotation.set(.06,-.042,0),this.deskGroup.add(this.boardGroup),this.mouseGroup.position.copy(this.mouseHome),this.mouseShape.rotation.y=-.1,this.mouseGroup.add(this.mouseShape);const e=.165,i=.098,n=.228,r=new fi(1,28,16,0,Math.PI*2,0,Math.PI/2),a=r.attributes.position,o=[],l=new Dt("#f7f7f2"),c=new Dt("#cbc8be"),h=new Dt;for(let Z=0;Z<a.count;Z++){const vt=a.getX(Z),kt=a.getY(Z),ot=a.getZ(Z);a.setXYZ(Z,vt*(1-.07*ot),kt*(1-.12*ot),ot),h.copy(c).lerp(l,oe(.08,.76,kt)),o.push(h.r,h.g,h.b)}r.setAttribute("color",new _e(o,3));const u=new _t(new Ve(e*3.1,n*2.8),new Ft({map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:.78}));u.rotation.x=-Math.PI/2,u.position.set(0,.002,.012);const f=new _t(new He(e*.96,e*.92,.018,24),new Ft({color:"#b7b5ac"}));f.scale.set(1,1,n/e),f.position.y=.008,this.mouseBodyMat=new Ft({vertexColors:!0,color:"#ffffff"});const d=new _t(r,this.mouseBodyMat);d.scale.set(e,i,n),d.position.y=.012;const g=(Z,vt)=>.012+i*(1-.12*vt/n)*Math.sqrt(Math.max(0,1-(Z/(e*(1-.07*vt/n)))**2-(vt/n)**2)),x=new Ft({color:"#8e9099",depthTest:!0}),m=new hn(12,4,x,6);m.update((Z,vt)=>{const kt=dt(-.01,n*.95,Z);vt.set(0,g(0,kt)+.003,kt)},()=>.0038);const p=new hn(14,4,x,6);p.update((Z,vt)=>{const kt=dt(-e*.94,e*.94,Z),ot=-.01+.012*Math.cos(Math.PI*(Z-.5));vt.set(kt,g(kt,ot)+.003,ot)},()=>.0036);const S=Ei([{geo:m.mesh.geometry},{geo:p.mesh.geometry}]);m.mesh.geometry.dispose(),p.mesh.geometry.dispose();const b=new _t(S,x);b.renderOrder=6,this.wheelMat=new Ft({color:"#555966",depthTest:!0});const M=new _t(new fi(1,14,8),this.wheelMat);M.scale.set(.016,.013,.036),M.position.set(0,g(0,n*.44)+.005,n*.44),M.renderOrder=7;const P=Z=>{const vt=new Ve(1,1,8,8),kt=vt.attributes.position;for(let ot=0;ot<kt.count;ot++){const jt=kt.getX(ot)+.5,Ue=(1-(kt.getY(ot)+.5))*(Math.PI*.46),ii=.08+jt*.85,vi=Z*Math.max(.01,Math.cos(Ue)*ii*e*.92),Qi=Math.max(.004,Math.sin(Ue)*ii*n*.92);kt.setXYZ(ot,vi,g(vi,Qi)+.004,Qi)}return vt.computeVertexNormals(),vt};this.leftBtnMat=new Ft({color:"#d4f044",transparent:!0,opacity:0,depthTest:!0,depthWrite:!1,side:ki});const E=new _t(P(1),this.leftBtnMat);E.renderOrder=5,E.visible=!1,this.rightBtnMat=new Ft({color:"#ff7b3b",transparent:!0,opacity:0,depthTest:!0,depthWrite:!1,side:ki});const v=new _t(P(-1),this.rightBtnMat);v.renderOrder=5,v.visible=!1,this.mouseLabelLMat=new Ft({map:Lr("L"),transparent:!0,depthTest:!0,depthWrite:!1}),this.mouseLabelRMat=new Ft({map:Lr("R"),transparent:!0,depthTest:!0,depthWrite:!1});const y=new Ve(.068,.068);y.rotateX(-Math.PI/2);const N=new _t(y,this.mouseLabelLMat);N.position.set(e*.42,g(e*.42,n*.48)+.009,n*.48),N.renderOrder=8;const L=new _t(y,this.mouseLabelRMat);L.position.set(-e*.42,g(-e*.42,n*.48)+.009,n*.48),L.renderOrder=8,this.mouseShape.add(u,f,d,E,v,b,M,N,L),this.mouseShape.userData.leftBtn=E,this.mouseShape.userData.rightBtn=v;const I=this.padWidth,F=this.padDepth,O=Ui(I,F,.036,.055,0),D=O.getAttribute("position");for(let Z=0;Z<D.count;Z++)D.getY(Z)<.001&&D.setY(Z,.017*(D.getZ(Z)/F+.5));const H=Ui(I-.012,F-.012,.006,.051,.036),W=H.getAttribute("position"),z=new Float32Array(W.count*3),J=new Dt("#fdfdfb"),V=new Dt("#e5e9ec"),G=new Dt;for(let Z=0;Z<W.count;Z++){const vt=.5+.28*(W.getZ(Z)/F)+.55*(W.getX(Z)/I);G.copy(J).lerp(V,vt).toArray(z,Z*3)}H.setAttribute("color",new ei(z,3));const K=document.createElement("canvas");K.width=K.height=96;const Mt=K.getContext("2d");Mt.translate(48,48),Th(Mt,46);const Ut=new hi(K);Ut.colorSpace=Ne,this.clickMarker=new _t(new Ve(1,1),new Ft({map:Ut,transparent:!0,depthTest:!1,depthWrite:!1})),this.clickMarker.rotation.x=-Math.PI/2,this.clickMarker.visible=!1,this.clickMarker.renderOrder=150,this.padGroup.add(new _t(O,new Ft({color:"#aeb5bb"})),new _t(H,new Ft({vertexColors:!0})),this.padDots,this.clickMarker),this.padDots.count=0,this.padDots.frustumCulled=!1,this.padGroup.visible=!1,this.mouseGroup.add(this.padGroup),this.deskGroup.add(this.mouseGroup),this.tabletGroup.position.copy(this.tabletHome),this.tabletGroup.rotation.set(.055,.04,0),this.tabletGroup.visible=!1;const et=.56,wt=.44,Rt=this.tabletThickness,zt=new _t(new Ve(et*1.32,wt*1.36),new Ft({map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:.72}));zt.rotation.x=-Math.PI/2,zt.position.set(0,.002,.015);const Et=Ui(et,wt,Rt*.82,.036,0),Wt=Ui(et-.012,wt-.012,Rt*.24,.03,Rt*.76),Ae=Ui(this.tabletPadW,this.tabletPadD,.005,.016,Rt-.002);Ae.translate(this.tabletPadCenterX,0,0);const Gt=[{geo:Et,color:"#1b1d24"},{geo:Wt,color:"#292d38"},{geo:Ae,color:"#353a48"}],re=[-.105,-.032,.041,.114];for(const Z of re){const vt=Ui(.062,.05,.008,.01,Rt);vt.translate(-.214,0,Z),Gt.push({geo:vt,color:"#4d5466"})}const ue=Ei(Gt);for(const Z of Gt)Z.geo.dispose();const st=new _t(ue,new Ft({vertexColors:!0}));this.tabletLedMat=new Ft({color:"#4a5264"});const St=new _t(new Yi(.036,.006,.012),this.tabletLedMat);St.position.set(-.214,Rt+.004,-.174),this.tabletPadCanvas=document.createElement("canvas"),this.tabletPadCanvas.width=256,this.tabletPadCanvas.height=224,this.tabletPadCtx=this.tabletPadCanvas.getContext("2d"),this.tabletPadTex=new hi(this.tabletPadCanvas),this.tabletPadTex.colorSpace=Ne,this.redrawTabletPadCanvas();const gt=new Ve(this.tabletPadW-.016,this.tabletPadD-.016);gt.rotateX(-Math.PI/2);const Nt=new _t(gt,new Ft({map:this.tabletPadTex,transparent:!0,depthWrite:!1,depthTest:!0}));Nt.position.set(this.tabletPadCenterX,Rt+.0055,0),Nt.renderOrder=6;const Tt=new _t(new He(.004,.0015,.018,10),new Ft({color:"#f3f5f8"}));Tt.position.y=.009;const Qt=new _t(new He(.019,.004,.068,14),new Ft({color:"#171920"}));Qt.position.y=.052,this.stylusRingMat=new Ft({color:"#d4f044"});const Ct=new _t(new He(.0205,.0195,.018,14),this.stylusRingMat);Ct.position.y=.095;const ee=new _t(new He(.022,.0205,.115,14),new Ft({color:"#1f232c"}));ee.position.y=.162;const ie=new _t(new Yi(.009,.064,.013),new Ft({color:"#6b7388"}));ie.position.set(.019,.168,.004);const ve=new _t(new He(.022,.023,.255,14),new Ft({color:"#586075"}));ve.position.y=.346;const B=new _t(new fi(.022,14,10),new Ft({color:"#a5b0c7"}));B.position.y=.474,this.stylusGroup.add(Tt,Qt,Ct,ee,ie,ve,B),this.stylusGroup.position.set(this.tabletPadCenterX,Rt+.024,0),this.stylusGroup.rotation.set(.22,0,-.34),this.tabletGroup.add(zt,st,St,Nt,this.stylusGroup),this.deskGroup.add(this.tabletGroup),this.gamepadGroup.position.copy(this.gamepadHome),this.gamepadGroup.visible=!1;const Le=new _t(new Ve(2.24,1.52),new Ft({map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:.72}));Le.rotation.x=-Math.PI/2,Le.position.set(0,.002,.04),this.gamepadGroup.add(Le),this.gamepadBody.position.set(0,.015,0),this.gamepadBody.rotation.set(.12,0,0),this.gamepadBody.scale.setScalar(1.3),this.gamepadRig.rotation.y=Math.PI,this.gamepadBody.add(this.gamepadRig),this.gamepadGroup.add(this.gamepadBody);const Ht=.145,ye=new Rn(vc(1,1),{depth:.092,bevelEnabled:!0,bevelThickness:.022,bevelSize:.02,bevelSegments:3,curveSegments:16});ye.rotateX(Math.PI/2),ye.translate(0,.118,0);const yt=new Rn(vc(.94,.94),{depth:.022,bevelEnabled:!0,bevelThickness:.012,bevelSize:.011,bevelSegments:2,curveSegments:16});yt.rotateX(Math.PI/2),yt.translate(0,Ht-.012,0);const xe=new ta(.056,.22,6,12);xe.rotateX(Math.PI/2),xe.rotateY(-.24),xe.scale(.85,.55,1),xe.translate(-.555,Ht-.032,.22);const Xt=new ta(.056,.22,6,12);Xt.rotateX(Math.PI/2),Xt.rotateY(.24),Xt.scale(.85,.55,1),Xt.translate(.555,Ht-.032,.22);const $t=new He(.114,.104,.012,22);$t.translate(-.335,Ht-.002,-.045);const R=new He(.114,.104,.012,22);R.translate(.165,Ht-.002,.105);const w=new pn(.116,.01,8,22);w.rotateX(Math.PI/2),w.translate(-.335,Ht+.004,-.045);const X=new pn(.116,.01,8,22);X.rotateX(Math.PI/2),X.translate(.165,Ht+.004,.105);const ht=new He(.112,.112,.006,22);ht.translate(-.165,Ht+.001,.105);const nt=new Yi(.056,.026,.056);nt.translate(-.165,Ht+.014,.105);const xt=new He(.044,.048,.01,18);xt.translate(0,Ht+.005,-.095);const At=[{geo:ye,color:"#222631"},{geo:yt,color:"#f3f2eb"},{geo:xe,color:"#2d3240"},{geo:Xt,color:"#2d3240"},{geo:$t,color:"#1b1f29"},{geo:R,color:"#1b1f29"},{geo:w,color:"#9ba5b8"},{geo:X,color:"#9ba5b8"},{geo:ht,color:"#dad8cf"},{geo:nt,color:"#242936"},{geo:xt,color:"#252a36"}],j=[{bit:Me.A,letter:"A",dx:0,dz:.094,bg:"#22c55e",fg:"#ffffff"},{bit:Me.B,letter:"B",dx:.094,dz:0,bg:"#ef4444",fg:"#ffffff"},{bit:Me.X,letter:"X",dx:-.094,dz:0,bg:"#3b82f6",fg:"#ffffff"},{bit:Me.Y,letter:"Y",dx:0,dz:-.094,bg:"#facc15",fg:"#1e222d"}];for(const Z of j){const vt=new He(.048,.05,.008,18);vt.translate(.335+Z.dx,Ht+.003,-.045+Z.dz),At.push({geo:vt,color:"#252a36"})}const Q=Ei(At);for(const Z of At)Z.geo.dispose();const lt=new _t(Q,new Ft({vertexColors:!0}));this.gamepadRig.add(lt);const U=new _t(new He(.032,.034,.012,18),this.gpHomeLedMat);U.position.set(0,Ht+.009,-.095),this.gamepadRig.add(U);const it=Z=>{const vt=new Ft({color:"#282d3a"}),kt=Ui(.056,.024,.016,.01,0),ot=new _t(kt,vt),jt=Ht+.002;return ot.position.set(Z,jt,-.088),this.gamepadRig.add(ot),{mesh:ot,mat:vt,baseY:jt}};this.gpBackBtn=it(-.112),this.gpStartBtn=it(.112);const tt=new _t(new Yi(.11,.022,.018),new Ft({color:"#141822"}));tt.position.set(0,Ht-.044,-.312),this.gamepadRig.add(tt);const bt=(Z,vt,kt)=>{const ot=new Ft({color:"#343c4e"}),jt=new Ee;jt.position.set(0,Ht+.002,-.018),jt.add(new _t(nv(Z),ot));const Pe=new Ft({color:"#58657f"}),Ue=new _t(new Yi(.24,.008,.012),Pe);Ue.position.set(Z*.315,-.016,-.314),Ue.rotation.y=-Z*.08,jt.add(Ue);const ii=new Ft({color:"#202634"}),vi=new Ee;vi.position.set(0,Ht-.05,-.315);const Qi=new _t(sv(Z),ii);Qi.rotation.x=.24,vi.add(Qi);const ni=new Ee;ni.position.set(Z*.335,Ht+.052,-.455),ni.rotation.set(.42,0,0),ni.visible=!1;const Ln=new Ve(.28,.132);Ln.rotateY(Math.PI);const wi=new Ft({map:_c(vt,!1),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),_n=new _t(Ln,wi);_n.renderOrder=32,ni.add(_n);const xi=new Ee;xi.position.set(Z*.335,Ht+.015,-.495),xi.rotation.set(.42,0,0),xi.visible=!1;const ji=new Ve(.3,.144);ji.rotateY(Math.PI);const _i=new Ft({map:_c(kt,!0),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),Gi=new _t(ji,_i);Gi.renderOrder=33,xi.add(Gi);const tn=new Ve(.2,.019);tn.rotateY(Math.PI);const Ai=new _t(tn,new Ft({color:"#431407",transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));Ai.position.set(0,-.044,-.002),Ai.renderOrder=34,xi.add(Ai);const Dn=new Ve(.192,.013);Dn.rotateY(Math.PI);const en=new _t(Dn,new Ft({color:"#fef08a",transparent:!0,opacity:.96,depthTest:!1,depthWrite:!1}));return en.position.set(0,-.044,-.003),en.renderOrder=35,xi.add(en),this.gamepadRig.add(jt,vi,ni,xi),{side:Z,bumperGroup:jt,bumperMat:ot,bumperAccentMat:Pe,triggerPivot:vi,triggerMat:ii,bBadgeGroup:ni,bBadgeMat:wi,tBadgeGroup:xi,tBadgeMat:_i,tGaugeFill:en}};this.gpShoulderL=bt(-1,"LB","LT"),this.gpShoulderR=bt(1,"RB","RT");const ft=(Z,vt,kt,ot)=>{Z.position.set(kt,Ht-.008,ot);const jt=new _t(new He(.026,.032,.066,14),new Ft({color:"#1b1f29"}));jt.position.y=.034;const Pe=new _t(new He(.088,.072,.03,20),new Ft({color:"#2b3140"}));Pe.position.y=.072;const Ue=new _t(new pn(.079,.013,8,22),vt);Ue.rotation.x=Math.PI/2,Ue.position.y=.086;const ii=new _t(new He(.064,.064,.006,18),new Ft({color:"#212633"}));ii.position.y=.085,Z.add(jt,Pe,Ue,ii),this.gamepadRig.add(Z)};ft(this.gpLeftStick,this.gpLeftStickCapMat,-.335,-.045),ft(this.gpRightStick,this.gpRightStickCapMat,.165,.105);const pt=(Z,vt,kt,ot)=>{const jt=new Ft({color:"#282d3a"}),Pe=Ui(kt,ot,.028,.01,0),Ue=new _t(Pe,jt),ii=Ht+.002;return Ue.position.set(-.165+Z,ii,.105+vt),this.gamepadRig.add(Ue),{mesh:Ue,mat:jt,baseY:ii}};this.gpDpadMeshes={up:pt(0,-.055,.056,.064),down:pt(0,.055,.056,.064),left:pt(-.055,0,.064,.056),right:pt(.055,0,.064,.056)};const Yt=new He(.041,.043,.032,18),ne=new ps(.039,18);ne.rotateX(-Math.PI/2);for(const Z of j){const vt=new Ee,kt=Ht+.018;vt.position.set(.335+Z.dx,kt,-.045+Z.dz);const ot=new Ft({color:Z.bg}),jt=new Ft({map:iv(Z.letter,Z.bg,Z.fg),color:"#ffffff"}),Pe=new _t(Yt.clone(),ot),Ue=new _t(ne.clone(),jt);Ue.position.y=.0165,vt.add(Pe,Ue),this.gamepadRig.add(vt),this.gpFaceBtns.push({bit:Z.bit,group:vt,sideMat:ot,topMat:jt,baseColor:new Dt(Z.bg),baseY:kt})}Yt.dispose(),ne.dispose(),this.deskGroup.add(this.gamepadGroup),t.add(this.deskGroup),this.rebuildBoard("65","cat")}syncDeskVisibility(){this.boardGroup.visible=!this.gamepadActive,this.mouseGroup.visible=!this.gamepadActive&&!this.tabletActive,this.tabletGroup.visible=!this.gamepadActive&&this.tabletActive,this.gamepadGroup.visible=this.gamepadActive}setGamepadActive(t){const e=!!t;this.gamepadActive!==e&&(this.gamepadActive=e,e||(this.gpTarget={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,buttons:0}),this.syncDeskVisibility())}setGamepadHome(t,e){this.gamepadHome.set(t,.015,e),this.gamepadGroup.position.copy(this.gamepadHome)}isGamepadActive(){return this.gamepadActive}setGamepadState(t){const e=(Number(t.buttons)||0)&65535,i=e&~this.gpPrevButtons;this.gpPrevButtons=e;const n=at(Number(t.lt)||0,0,1),r=at(Number(t.rt)||0,0,1),a=n>.18,o=r>.18,l=a&&!this.gpPrevLtActive,c=o&&!this.gpPrevRtActive;this.gpPrevLtActive=a,this.gpPrevRtActive=o,((i&(Me.A|Me.B|Me.X|Me.Y|Me.RB))!==0||c)&&(this.gpTapL=1,this.gpBounce=Math.min(1,this.gpBounce+.55)),((i&(Me.UP|Me.DOWN|Me.LEFT|Me.RIGHT|Me.LB))!==0||l)&&(this.gpTapR=1,this.gpBounce=Math.min(1,this.gpBounce+.55)),this.gpTarget.lx=at(Number(t.lx)||0,-1,1),this.gpTarget.ly=at(Number(t.ly)||0,-1,1),this.gpTarget.rx=at(Number(t.rx)||0,-1,1),this.gpTarget.ry=at(Number(t.ry)||0,-1,1),this.gpTarget.lt=n,this.gpTarget.rt=r,this.gpTarget.buttons=e}gamepadLimbTargets(t,e,i){this.deskGroup.updateMatrixWorld(!1),this.gamepadGroup.updateMatrixWorld(!1),this.gamepadBody.updateMatrixWorld(!1),this.gamepadRig.updateMatrixWorld(!1),this.gpLeftStick.updateMatrixWorld(!1),this.gpRightStick.updateMatrixWorld(!1);const n=.145,r=this.gpTarget.buttons,a=Math.hypot(this.gpSmLx,this.gpSmLy)>.05,o=Math.hypot(this.gpSmRx,this.gpSmRy)>.05,c=(r&(Me.UP|Me.DOWN|Me.LEFT|Me.RIGHT))!==0,u=(r&(Me.A|Me.B|Me.X|Me.Y))!==0,f=(r&Me.LB)!==0,d=(r&Me.RB)!==0,g=this.gpSmLt>.08,x=this.gpSmRt>.08,m=r&(Me.START|Me.BACK),p=y=>{let N=0,L=0,I=0;return r&Me.UP&&(L-=.058,I++),r&Me.DOWN&&(L+=.058,I++),r&Me.LEFT&&(N-=.058,I++),r&Me.RIGHT&&(N+=.058,I++),I>0&&(N/=I,L/=I),y.set(-.165+N,n+.044,.105+L)},S=y=>{let N=0,L=0,I=0;return r&Me.A&&(L+=.094,I++),r&Me.B&&(N+=.094,I++),r&Me.X&&(N-=.094,I++),r&Me.Y&&(L-=.094,I++),I>0&&(N/=I,L/=I),y.set(.335+N,n+.048,-.045+L)};let b=!1,M=!1;if(a)e.set(0,.112,0).applyMatrix4(this.gpLeftStick.matrixWorld),b=!0,M=!0;else if(c){const y=Math.sin(this.gpTapR*Math.PI)*.085;p(e),e.y+=y,e.applyMatrix4(this.gamepadRig.matrixWorld),b=!0,M=!0}else if(f||g){const y=Math.sin(this.gpTapR*Math.PI)*.06,N=g&&!f;e.set(-.335,n+(N?-.01:.025)+y,N?-.37:-.308).applyMatrix4(this.gamepadRig.matrixWorld),b=!0}else e.set(-.36,n+.095,.06).applyMatrix4(this.gamepadRig.matrixWorld);let P=!1,E=!1;if(u){const y=Math.sin(this.gpTapL*Math.PI)*.095;S(t),t.y+=y,t.applyMatrix4(this.gamepadRig.matrixWorld),P=!0,E=!0}else if(o)t.set(0,.112,0).applyMatrix4(this.gpRightStick.matrixWorld),P=!0,E=!0;else if(d||x){const y=Math.sin(this.gpTapL*Math.PI)*.06,N=x&&!d;t.set(.335,n+(N?-.01:.025)+y,N?-.37:-.308).applyMatrix4(this.gamepadRig.matrixWorld),P=!0}else t.set(.36,n+.075,.06).applyMatrix4(this.gamepadRig.matrixWorld);let v=!1;if((g||f)&&(M||E))i.set(-.335,n+(g?-.012:.025),g?-.382:-.312).applyMatrix4(this.gamepadRig.matrixWorld),v=!0;else if((x||d)&&E)i.set(.335,n+(x?-.012:.025),x?-.382:-.312).applyMatrix4(this.gamepadRig.matrixWorld),v=!0;else if(c&&a)p(i).applyMatrix4(this.gamepadRig.matrixWorld),v=!0;else if(o&&u)i.set(0,.112,0).applyMatrix4(this.gpRightStick.matrixWorld),v=!0;else if(m!==0){const y=(m&Me.START)!==0?.112:-.112;i.set(y,n+.026,-.088).applyMatrix4(this.gamepadRig.matrixWorld),v=!0}return{tailActive:v,leftPressed:P,rightPressed:b}}setTabletActive(t){const e=!!t;this.tabletActive!==e&&(this.tabletActive=e,this.syncDeskVisibility(),e?(this.tabletPadDirty=!0,this.redrawTabletPadCanvas()):(this.tabletStrokes.length=0,this.tabletWasDrawing=!1,this.tabletPadDirty=!0))}isTabletActive(){return this.tabletActive}redrawTabletPadCanvas(){const t=this.tabletPadCanvas,e=this.tabletPadCtx,i=t.width,n=t.height;e.clearRect(0,0,i,n),e.strokeStyle="rgba(218, 226, 245, 0.34)",e.lineWidth=3.2,e.lineCap="round";const r=12,a=14,o=[[r,r,1,1],[i-r,r,-1,1],[r,n-r,1,-1],[i-r,n-r,-1,-1]];for(const[l,c,h,u]of o)e.beginPath(),e.moveTo(l+h*a,c),e.lineTo(l,c),e.lineTo(l,c+u*a),e.stroke();if(this.tabletStrokes.length>1){const l=`#${this.hitColor.getHexString()}`;e.lineCap="round",e.lineJoin="round";for(let c=1;c<this.tabletStrokes.length;c++){const h=this.tabletStrokes[c-1],u=this.tabletStrokes[c];if(u.breakLine)continue;const f=this.tabletClock-u.t,d=Math.max(0,1-f/1.35);if(d<=.01)continue;const g=h.u*i,x=h.v*n,m=u.u*i,p=u.v*n;e.globalAlpha=d*.42,e.strokeStyle=l,e.lineWidth=9.5,e.beginPath(),e.moveTo(g,x),e.lineTo(m,p),e.stroke(),e.globalAlpha=d*.96,e.strokeStyle=l,e.lineWidth=4.2,e.beginPath(),e.moveTo(g,x),e.lineTo(m,p),e.stroke()}e.globalAlpha=1}this.tabletPadTex.needsUpdate=!0,this.tabletPadDirty=!1}setAccentColors(t,e){this.hitColor.set(t),this.rightBtnColor.set(e),this.leftBtnMat.color.set(t),this.rightBtnMat.color.set(e),this.stylusRingMat.color.set(t),this.tabletPadDirty=!0}setStyle(t){const e=t==="3d";this.mouseBodyMat.vertexColors=e,this.mouseBodyMat.color.set(e?"#ffffff":"#f4f4f0"),this.mouseBodyMat.needsUpdate=!0}setTrackpad(t){this.pad.setEnabled(t),this.padGroup.visible=t,this.mouseShape.visible=!t,t||(this.padDots.count=0)}setContacts(t){if(this.pad.enabled){this.pad.setContacts(t),this.padDots.count=Math.min(16,t.length);for(let e=0;e<this.padDots.count;e++){const i=ca(t[e],!1,this.padWidth*Hn,this.padDepth*Hn);this.padDots.setMatrixAt(e,this.dotMatrix.makeTranslation(i.x,.044,i.y))}this.padDots.instanceMatrix.needsUpdate=!0}}rebuildBoard(t,e,i=!1){if(i=i&&t==="macbook",this.sideInstanced&&this.layoutId===t&&this.orientation===e&&this.whiteKeyboard===i)return;this.whiteKeyboard=i;const n=Sc[i?"white":"black"];for(this.macSideColor.set(i?n.side:"#18191c"),this.layoutId=t,this.orientation=e,this.keys.clear(),this.keysByIndex.length=0,this.activeKeys.clear();this.boardGroup.children.length>0;)this.boardGroup.remove(this.boardGroup.children[0]);for(const W of this.boardDisposables)W.dispose();this.boardDisposables.length=0;const r=Ch(t),a=t==="macbook",o=e==="cat";this.padGroup.quaternion.copy(this.boardGroup.quaternion),o&&this.padGroup.rotateY(Math.PI),this.mouseShape.rotation.y=-.1,this.mouseLabelLMat.map=Lr("L"),this.mouseLabelRMat.map=Lr("R"),this.mouseLabelLMat.needsUpdate=!0,this.mouseLabelRMat.needsUpdate=!0;const l=t==="108"?.122:t==="98"?.134:.15,c=l*(a?.92:.87),h=r.totalUnits*l+.14,u=r.totalRows*l+.14;this.boardWidth=h,this.boardH=a?.042:.112,this.capH=a?.016:t==="108"?.048:t==="98"?.052:.056,this.boardGroup.position.set(.24,.015,1.08),this.padHome.set(-(h+this.padWidth)/2-.052,0,Eh(u,this.padDepth)).applyQuaternion(this.boardGroup.quaternion).add(this.boardGroup.position),this.mouseHome.set(t==="108"?-1.46:t==="98"?-1.32:-1.16,.015,.96),this.tabletHome.set(t==="108"?-1.56:t==="98"?-1.42:-1.26,.015,1.03),this.tabletGroup.position.copy(this.tabletHome);const f=new Ve(h*1.18,u*1.38),d=new _t(f,this.kbShadowMat);d.rotation.x=-Math.PI/2,d.position.set(0,.002,.025),this.boardDisposables.push(f);const g=Ui(h,u,this.boardH,.068,0),x=Ui(h-.014,u-.014,.014,.06,this.boardH-.008),m=Ui(h-.062,u-.062,.008,.044,this.boardH+.004),p=Ei([{geo:g,color:a?n.base:"#202229"},{geo:x,color:a?n.bezel:"#2c2f38"},{geo:m,color:a?n.plate:"#181a20"}]);if(a){const W=p.attributes.position,z=p.attributes.color;for(let J=0;J<z.count;J++){const V=.94+.2*W.getX(J)/h-.15*W.getZ(J)/u;z.setXYZ(J,z.getX(J)*V,z.getY(J)*V,z.getZ(J)*V)}}g.dispose(),x.dispose(),m.dispose();const S=new _t(p,this.chassisMat);this.boardDisposables.push(p),this.boardGroup.add(d,S);const b=r.keys.length,M=$g(t,r.keys,o,i),P=a?Qg():null;P&&this.boardDisposables.push(P.side);const E=new Ua((P==null?void 0:P.side)??this.capSideGeo,this.capSideMat,b);E.frustumCulled=!1;const v=(P==null?void 0:P.top)??this.capTopBaseGeo.clone(),y=new Float32Array(b*4),N=new Float32Array(b*3),L=new Qr(y,4),I=new Qr(N,3);I.setUsage(du),v.setAttribute("aUvRect",L),v.setAttribute("aTint",I);const F=rv(M.tex),O=new Ua(v,F,b);O.frustumCulled=!1,this.boardDisposables.push(E,O,v,F);const D=this.boardH+.008;for(let W=0;W<b;W++){const z=r.keys[W],J=z.rowY??z.row,V=z.rowSpan??1,G=z.uStart+z.uWidth*.5,K=J+V*.5,Mt=o?r.totalUnits-G:G,Ut=o?r.totalRows-K:K,et=(Mt-r.totalUnits*.5)*l,wt=(Ut-r.totalRows*.5)*l,Rt=Math.max(.06,z.uWidth*l-(l-c)),zt=this.capH,Et=Math.max(.06,V*l-(l-c));this.tmpPos.set(et,D,wt),this.tmpScale.set(Rt,zt,Et),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),E.setMatrixAt(W,this.tmpMat),O.setMatrixAt(W,this.tmpMat);const Wt=z.accent==="orange"?"orange":z.accent==="mod"?"mod":"base";E.setColorAt(W,a?this.macSideColor:Wt==="orange"?this.sideColorOrange:Wt==="mod"?this.sideColorMod:this.sideColorBase);const Ae=z.id==="space"?"":z.id==="esc"?"Esc":z.label,Gt=M.rects.get(a?z.id:`${Ae}|${Wt}`)??[0,0,.1,.1];y[W*4]=Gt[0],y[W*4+1]=Gt[1],y[W*4+2]=Gt[2],y[W*4+3]=Gt[3],N[W*3]=1,N[W*3+1]=1,N[W*3+2]=1;const re={spec:z,index:W,x:et,z:wt,scaleX:Rt,scaleY:zt,scaleZ:Et,down:!1,depth:0,glow:0};this.keys.set(z.id,re),this.keysByIndex.push(re)}E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),O.instanceMatrix.needsUpdate=!0,this.sideInstanced=E,this.topInstanced=O,this.topTintAttr=I,this.topTintArray=N,this.boardGroup.add(E,O);const H=new Ve(h-.08,u-.08);this.boardDisposables.push(H),this.privacyPlate=new _t(H,this.privacyMat),this.privacyPlate.rotation.x=-Math.PI/2,this.privacyPlate.position.set(0,this.boardH+this.capH+.025,0),this.privacyPlate.renderOrder=30,this.privacyPlate.visible=!1,this.boardGroup.add(this.privacyPlate),this.deskGroup.updateMatrixWorld(!1),this.boardGroup.updateMatrixWorld(!1)}getLayoutId(){return this.layoutId}getOrientation(){return this.orientation}getBoardWidth(){return this.boardWidth}resolveKey(t){const e=Ph(t,this.layoutId);return e&&this.keys.get(e.id)||null}getKeyById(t){return this.keys.get(t)||null}hitTestKey(t){var l;if(this.gamepadActive||!this.boardGroup.visible||!this.topInstanced||!this.sideInstanced||this.keysByIndex.length===0||(l=this.privacyPlate)!=null&&l.visible&&this.privacyMat.opacity>.15)return null;this.deskGroup.updateMatrixWorld(!1),this.boardGroup.updateMatrixWorld(!0);const e=t.intersectObjects([this.topInstanced,this.sideInstanced],!1);for(let c=0;c<e.length;c++){const h=e[c].instanceId;if(typeof h=="number"){const u=this.keysByIndex[h];if(u&&u.spec.vkCodes.length>0)return u.spec}}if(this.hitInvMat.copy(this.boardGroup.matrixWorld).invert(),this.hitLocalRay.copy(t.ray).applyMatrix4(this.hitInvMat),this.hitPlane.constant=-(this.boardH+.008+this.capH*.65),!this.hitLocalRay.intersectPlane(this.hitPlane,this.hitPt))return null;const i=this.hitPt.x,n=this.hitPt.z,r=.016;let a=null,o=1/0;for(let c=0;c<this.keysByIndex.length;c++){const h=this.keysByIndex[c];if(h.spec.vkCodes.length===0)continue;const u=h.scaleX*.5+r,f=h.scaleZ*.5+r;if(Math.abs(i-h.x)<=u&&Math.abs(n-h.z)<=f){const d=(i-h.x)**2+(n-h.z)**2;d<o&&(o=d,a=h)}}return a?a.spec:null}setKeyDown(t,e){const i=this.keys.get(t);i&&(i.down!==e?(i.down=e,this.activeKeys.add(i)):e&&this.activeKeys.add(i))}releaseAllKeys(){for(const t of this.keys.values())t.down&&(t.down=!1,this.activeKeys.add(t))}keyTopWorld(t,e=new C){const i=this.keys.get(t);return this.deskGroup.updateMatrixWorld(!1),this.boardGroup.updateMatrixWorld(!1),i?e.set(i.x,this.boardH+.008+this.capH-i.depth,i.z).applyMatrix4(this.boardGroup.matrixWorld):e.set(.24,this.boardH+this.capH,1.08)}isRightEdgeTailKey(t){const e=this.keys.get(t);return e?e.x>=this.boardWidth*.22:!1}setMouseNormalized(t,e){const i=at(t,0,1),n=at(e,0,1);this.pad.enabled&&this.pad.onPointerMove(i,n),this.mouseTarget.set((i-.5)*.22,0,(n-.5)*.14);const r=(this.tabletPadW-.06)*.5,a=(this.tabletPadD-.06)*.5;this.tabletPenTarget.set(this.tabletPadCenterX+(i-.5)*2*r,0,(n-.5)*2*a)}pulseScrollWheel(t=0){this.wheelGlow=1,this.pad.enabled&&t!==0&&this.pad.onScroll(t)}mouseTopWorld(t=new C){if(this.deskGroup.updateMatrixWorld(!1),this.tabletActive)return this.tabletGroup.updateMatrixWorld(!1),this.stylusGroup.updateMatrixWorld(!1),t.set(0,.165,0).applyMatrix4(this.stylusGroup.matrixWorld);if(this.mouseGroup.updateMatrixWorld(!1),this.pad.enabled){const e=ca(this.pad.target,!1,this.padWidth*Hn,this.padDepth*Hn);return this.padGroup.updateWorldMatrix(!0,!1),t.set(e.x,this.pad.pressed?.047:.067,e.y).applyMatrix4(this.padGroup.matrixWorld)}return this.mouseShape.updateMatrixWorld(!1),t.set(0,.115,-.05).applyMatrix4(this.mouseShape.matrixWorld)}update(t,e,i,n,r,a=!0){if(n!==this.lastDeskHopY&&(this.deskGroup.position.y=n,this.lastDeskHopY=n),this.activeKeys.size>0&&this.sideInstanced&&this.topInstanced&&this.topTintAttr&&this.topTintArray){let h=!1,u=!1;const f=this.boardH+.008,d=Jt(62,t),g=Jt(24,t),x=Jt(44,t),m=Jt(6.5,t);for(const p of this.activeKeys){const S=p.down?Math.min(.032,this.capH*.7):0;p.depth+=(S-p.depth)*(p.down?d:g),p.glow+=((p.down?1:0)-p.glow)*(p.down?x:m),!p.down&&p.depth<25e-5&&p.glow<.002&&(p.depth=0,p.glow=0,this.activeKeys.delete(p)),this.tmpPos.set(p.x,f-p.depth,p.z),this.tmpScale.set(p.scaleX,p.scaleY,p.scaleZ),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.sideInstanced.setMatrixAt(p.index,this.tmpMat),this.topInstanced.setMatrixAt(p.index,this.tmpMat),h=!0,this.tmpCol.copy(this.whiteColor).lerp(this.hitColor,p.glow*.9);const M=p.index*3;this.topTintArray[M]=this.tmpCol.r,this.topTintArray[M+1]=this.tmpCol.g,this.topTintArray[M+2]=this.tmpCol.b,u=!0}h&&(this.sideInstanced.instanceMatrix.needsUpdate=!0,this.topInstanced.instanceMatrix.needsUpdate=!0),u&&(this.topTintAttr.needsUpdate=!0)}if(this.privacyPlate&&(this.privacyPlate.visible=r>.02,this.privacyMat.opacity=r),this.mouseTarget.multiplyScalar(1-Jt(1.6,t)),this.mouseOffset.copy(this.mouseFollow.step(this.mouseTarget,t)),this.mouseGroup.position.copy(this.mouseHome),this.pad.enabled){this.mouseGroup.position.copy(this.padHome);const h=this.pad.clickMark();if(this.clickMarker.visible=!!h&&r<.02,h&&this.clickMarker.visible){const u=ca(h.point,!1,this.padWidth*Hn,this.padDepth*Hn);this.clickMarker.position.set(u.x,.049,u.y),this.clickMarker.scale.setScalar(.15*h.scale),this.clickMarker.material.opacity=h.opacity}this.padGroup.position.y=e||i||this.pad.pressed?-.012:0}else this.mouseGroup.position.add(this.mouseOffset);this.leftPress+=((e?1:0)-this.leftPress)*Jt(32,t),this.rightPress+=((i?1:0)-this.rightPress)*Jt(32,t),this.leftPress<.002&&!e&&(this.leftPress=0),this.rightPress<.002&&!i&&(this.rightPress=0),this.wheelGlow=Math.max(0,this.wheelGlow-t*3.8);const o=this.mouseShape.userData.leftBtn,l=this.mouseShape.userData.rightBtn;this.leftBtnMat.opacity=.88*this.leftPress,this.rightBtnMat.opacity=.88*this.rightPress,o&&(o.visible=this.leftPress>.005),l&&(l.visible=this.rightPress>.005),this.wheelMat.color.set("#555966").lerp(this.hitColor,this.wheelGlow);const c=Math.max(this.leftPress,this.rightPress);if(this.mouseShape.scale.set(1+.03*c,1-.1*c,1),this.tabletActive){this.tabletClock+=t;const h=a?0:1;this.tabletIdleBlend+=(h-this.tabletIdleBlend)*Jt(a?16:6.5,t);const u=this.tabletIdleBlend;a||(this.tabletPenTarget.x+=(this.tabletPadCenterX-this.tabletPenTarget.x)*Jt(1.4,t),this.tabletPenTarget.z+=(.02-this.tabletPenTarget.z)*Jt(1.4,t)),this.tabletPenPos.copy(this.tabletPenFollow.step(this.tabletPenTarget,t));const f=this.tabletThickness+dt(.024,.005,this.leftPress),d=this.tabletThickness+.022;this.stylusGroup.position.set(this.tabletPenPos.x,dt(f,d,u),this.tabletPenPos.z);const g=at(this.tabletPenFollow.v.z*.08,-.14,.14)*(1-u),x=at(-this.tabletPenFollow.v.x*.08,-.16,.16)*(1-u);this.stylusGroup.rotation.set(dt(.22+this.leftPress*.07+g,.12,u),dt(0,.48,u),dt(-.34-this.leftPress*.08+x,-1.32,u)),this.tabletLedMat.color.set("#4a5264").lerp(this.hitColor,Math.max(this.leftPress,this.rightPress*.6));const m=e&&a&&r<.2;if(m){const p=this.tabletPadW-.016,S=this.tabletPadD-.016,b=at((this.tabletPenPos.x-this.tabletPadCenterX)/p+.5,.04,.96),M=at(this.tabletPenPos.z/S+.5,.04,.96),P=this.tabletStrokes.length>0?this.tabletStrokes[this.tabletStrokes.length-1]:null;(!P||!this.tabletWasDrawing||Math.hypot(b-P.u,M-P.v)>=.012)&&(this.tabletStrokes.push({u:b,v:M,t:this.tabletClock,breakLine:!this.tabletWasDrawing}),this.tabletStrokes.length>72&&this.tabletStrokes.shift(),this.tabletPadDirty=!0)}if(this.tabletWasDrawing=m,this.tabletStrokes.length>0){let p=0;for(;p<this.tabletStrokes.length&&this.tabletClock-this.tabletStrokes[p].t>1.38;)p+=1;p>0&&this.tabletStrokes.splice(0,p),this.tabletPadDirty=!0}this.tabletPadDirty&&this.redrawTabletPadCanvas()}if(this.gamepadActive){this.gpClock+=t;const h=Jt(32,t);this.gpSmLx+=(this.gpTarget.lx-this.gpSmLx)*h,this.gpSmLy+=(this.gpTarget.ly-this.gpSmLy)*h,this.gpSmRx+=(this.gpTarget.rx-this.gpSmRx)*h,this.gpSmRy+=(this.gpTarget.ry-this.gpSmRy)*h,this.gpSmLt+=(this.gpTarget.lt-this.gpSmLt)*h,this.gpSmRt+=(this.gpTarget.rt-this.gpSmRt)*h;const u=Jt(48,t),f=Jt(20,t);let d=0;for(let P=0;P<12;P++){const E=(this.gpTarget.buttons&1<<P)!==0?1:0,v=this.gpBtnAnim[P],y=v+(E-v)*(E?u:f);this.gpBtnAnim[P]=!E&&y<.002?0:y,this.gpBtnAnim[P]>d&&(d=this.gpBtnAnim[P])}this.gpLeftStick.rotation.set(-this.gpSmLy*.48,0,-this.gpSmLx*.48),this.gpRightStick.rotation.set(-this.gpSmRy*.48,0,-this.gpSmRx*.48);const g=at(Math.hypot(this.gpSmLx,this.gpSmLy),0,1),x=at(Math.hypot(this.gpSmRx,this.gpSmRy),0,1);this.gpLeftStickCapMat.color.copy(this.gpStickRimIdle).lerp(this.hitColor,g*.85),this.gpRightStickCapMat.color.copy(this.gpStickRimIdle).lerp(this.hitColor,x*.85);const m=(P,E)=>{P.mesh.position.y=P.baseY-E*.015,P.mat.color.copy(this.gpBaseDark).lerp(this.hitColor,E*.92)};m(this.gpDpadMeshes.up,this.gpBtnAnim[6]),m(this.gpDpadMeshes.down,this.gpBtnAnim[7]),m(this.gpDpadMeshes.left,this.gpBtnAnim[8]),m(this.gpDpadMeshes.right,this.gpBtnAnim[9]);for(let P=0;P<this.gpFaceBtns.length;P++){const E=this.gpFaceBtns[P],v=this.gpBtnAnim[P];E.group.position.y=E.baseY-v*.022,E.sideMat.color.copy(E.baseColor).lerp(this.whiteColor,v*.55),E.topMat.color.copy(this.whiteColor).lerp(this.hitColor,v*.35)}this.gpBackBtn.mesh.position.y=this.gpBackBtn.baseY-this.gpBtnAnim[11]*.01,this.gpBackBtn.mat.color.copy(this.gpBaseDark).lerp(this.hitColor,this.gpBtnAnim[11]*.9),this.gpStartBtn.mesh.position.y=this.gpStartBtn.baseY-this.gpBtnAnim[10]*.01,this.gpStartBtn.mat.color.copy(this.gpBaseDark).lerp(this.hitColor,this.gpBtnAnim[10]*.9);const p=.145,S=(P,E,v)=>{P.bumperGroup.position.set(0,p+.002-E*.012,-.018+E*.028),P.bumperMat.color.copy(this.gpBumperDark).lerp(this.gpBumperActive,E*.96),P.bumperAccentMat.color.set(E>.1?"#e0f2fe":"#58657f"),P.triggerPivot.position.set(0,p-.05-v*.008,-.315+v*.032),P.triggerPivot.rotation.x=v*.42,P.triggerMat.color.copy(this.gpTriggerDark).lerp(this.gpTriggerActive,v*.98);const y=E>.08&&v>.08,N=E>.06;if(P.bBadgeGroup.visible=N,N){const I=oe(.06,.28,E);P.bBadgeMat.opacity=I,P.bBadgeGroup.scale.setScalar(.84+.2*I),P.bBadgeGroup.position.set(P.side*.335,p+(y?.105:.052)+I*.022,-.455)}const L=v>.06;if(P.tBadgeGroup.visible=L,L){const I=oe(.06,.28,v);P.tBadgeMat.opacity=I,P.tBadgeGroup.scale.setScalar(.84+.2*I),P.tBadgeGroup.position.set(P.side*.335,p+(y?-.036:.015)-I*.014,-.495);const F=at(v,.08,1),O=.192;P.tGaugeFill.scale.set(F,1,1),P.tGaugeFill.position.x=O*(1-F)*.5}};S(this.gpShoulderL,this.gpBtnAnim[4],this.gpSmLt),S(this.gpShoulderR,this.gpBtnAnim[5],this.gpSmRt);const b=.72+.16*Math.sin(this.gpClock*3.4)+d*.28;this.gpHomeLedMat.color.copy(this.hitColor).multiplyScalar(at(b,.55,1)),this.gpBounce=Math.max(0,this.gpBounce-t*5.2),this.gpTapL=Math.max(0,this.gpTapL-t*8.5),this.gpTapR=Math.max(0,this.gpTapR-t*8.5);const M=this.gpBounce*.055;this.gamepadBody.position.set(0,.015-M*.14,0),this.gamepadBody.scale.set(1.3*(1+M*.25),1.3*(1-M),1.3*(1+M*.2)),this.gamepadBody.rotation.set(.14,0,0)}}dispose(){var t;(t=this.clickMarker.material.map)==null||t.dispose(),this.deskGroup.traverse(e=>{const i=e;i.geometry&&i.geometry.dispose();const n=i.material;if(Array.isArray(n))for(const r of n)r.dispose();else n&&n.dispose()});for(const e of this.boardDisposables)e.dispose();this.boardDisposables.length=0,this.capSideGeo.dispose(),this.capTopBaseGeo.dispose(),this.capSideMat.dispose(),this.chassisMat.dispose(),this.tabletPadTex.dispose(),this.kbShadowMat.dispose(),jg()}}const ov={red:"#d9483b",blue:"#3d7cc9",pink:"#e57b98",green:"#4fa368"},Gr=.175,Hr=.16,as=.82,Dr=1.98,os=1.56;function Mc(s){const t=new fi(1,10,8),e=t.attributes.position.count;return t.setAttribute("along",new ei(new Float32Array(e).fill(s),1)),t}function Ga(s,t){const e=t.order??0,i=new hn(t.segments,t.radial,t.fill,e);s.add(i.mesh);const n=[],r=[];t.capStart!==!1&&r.push(0),t.capEnd!==!1&&r.push(1);for(let o=0;o<r.length;o++){const l=new _t(r[o]>=1?t.capGeoEnd:t.capGeoStart,t.fill);l.renderOrder=e,s.add(l),n.push(l)}const a=new C;return{fill:i,caps:n,update(o,l){i.update(o,l),r.forEach((c,h)=>{o(c,a);const u=Math.max(.002,l(c));n[h].position.copy(a),n[h].scale.setScalar(u)})}}}function Ir(s,t){return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`vec4 mvPosition = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      mvPosition = modelViewMatrix * mvPosition;
      mvPosition.xyz -= normalize(mvPosition.xyz) * ${t.toFixed(4)};
      gl_Position = projectionMatrix * mvPosition;`)},s}const bi=new Map,lv=48;function cv(){for(const s of bi.values())s.tex.dispose();bi.clear()}function hv(s){const t=`pop:${s}`,e=bi.get(t);if(e)return e;if(bi.size>=lv){for(const[f,d]of bi)if(f.startsWith("pop:")){d.tex.dispose(),bi.delete(f);break}}const i=110,n='700 48px "Segoe UI", system-ui, sans-serif',r=document.createElement("canvas").getContext("2d");r.font=n;const a=Math.max(114,Math.ceil(r.measureText(s).width)+52),o=document.createElement("canvas");o.width=a,o.height=i;const l=o.getContext("2d"),c=24;l.fillStyle="#fbfaf3",l.strokeStyle="#24262e",l.lineWidth=6,l.beginPath(),l.moveTo(c+4,5),l.lineTo(a-c-4,5),l.quadraticCurveTo(a-4,5,a-4,c+5),l.lineTo(a-4,i-c-5),l.quadraticCurveTo(a-4,i-5,a-c-4,i-5),l.lineTo(c+4,i-5),l.quadraticCurveTo(4,i-5,4,i-c-5),l.lineTo(4,c+5),l.quadraticCurveTo(4,5,c+4,5),l.closePath(),l.fill(),l.stroke(),l.fillStyle="#181a20",l.font=n,l.textAlign="center",l.textBaseline="middle",l.fillText(s,a/2,i/2+2);const h=new hi(o);h.colorSpace=Ne;const u={tex:h,aspect:a/i};return bi.set(t,u),u}function Ha(s){const t=`fx:${s}`,e=bi.get(t);if(e)return e.tex;const i=document.createElement("canvas");i.width=128,i.height=128;const n=i.getContext("2d");if(s==="z")n.font='800 84px "Segoe UI", system-ui, sans-serif',n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=14,n.strokeStyle="#15161c",n.strokeText("Z",64,68),n.fillStyle="#f8f8f2",n.fillText("Z",64,68);else if(s==="anger"){n.lineCap="round";const a=()=>{for(const[o,l,c,h]of[[24,24,.1,1.45],[104,24,1.7,3.05],[104,104,3.25,4.6],[24,104,4.82,6.18]])n.beginPath(),n.arc(o,l,31,c,h),n.stroke()};n.strokeStyle="#14151a",n.lineWidth=28,a(),n.stroke(),n.strokeStyle="#e5483d",n.lineWidth=14,a(),n.stroke()}else if(s==="bang"){n.beginPath();for(let a=0;a<20;a++){const o=a/20*Math.PI*2,l=a%2?26:58;a===0?n.moveTo(64+Math.cos(o)*l,64+Math.sin(o)*l):n.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l)}n.closePath(),n.fillStyle="#fbfaf3",n.fill(),n.strokeStyle="#1d1d1b",n.lineWidth=7,n.stroke()}else if(s==="heart")n.beginPath(),n.moveTo(64,108),n.bezierCurveTo(6,62,16,12,64,42),n.bezierCurveTo(112,12,122,62,64,108),n.closePath(),n.fillStyle="#ffcb52",n.fill(),n.strokeStyle="#241f1c",n.lineWidth=9,n.lineJoin="round",n.stroke();else if(s==="sparkle"){n.beginPath();for(let a=0;a<8;a++){const o=a/8*Math.PI*2,l=a%2===0?54:15;a===0?n.moveTo(64+Math.cos(o)*l,64+Math.sin(o)*l):n.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l)}n.closePath(),n.fillStyle="#fff5b8",n.fill(),n.strokeStyle="#332e22",n.lineWidth=6,n.lineJoin="round",n.stroke()}else if(s==="sneeze")n.beginPath(),n.arc(64,64,38,0,Math.PI*2),n.fillStyle="#e7f5ff",n.fill(),n.strokeStyle="#fbfaf3",n.lineWidth=10,n.stroke();else if(s==="sweat")n.beginPath(),n.moveTo(64,14),n.bezierCurveTo(92,54,102,76,94,96),n.bezierCurveTo(86,114,42,114,34,96),n.bezierCurveTo(26,76,36,54,64,14),n.closePath(),n.fillStyle="#58c8ff",n.fill(),n.strokeStyle="#182433",n.lineWidth=10,n.lineJoin="round",n.stroke(),n.beginPath(),n.ellipse(52,74,8,16,-.22,0,Math.PI*2),n.fillStyle="rgba(255,255,255,0.85)",n.fill();else if(s==="dizzyStar"){n.beginPath();for(let a=0;a<10;a++){const o=a/10*Math.PI*2-Math.PI/2,l=a%2===0?52:23,c=64+Math.cos(o)*l,h=64+Math.sin(o)*l;a===0?n.moveTo(c,h):n.lineTo(c,h)}n.closePath(),n.fillStyle="#ffe14d",n.fill(),n.strokeStyle="#251d14",n.lineWidth=10,n.lineJoin="round",n.stroke(),n.beginPath(),n.arc(54,52,9,0,Math.PI*2),n.fillStyle="rgba(255, 255, 255, 0.78)",n.fill()}else s==="clash"?(n.beginPath(),n.moveTo(74,10),n.lineTo(36,62),n.lineTo(62,62),n.lineTo(48,118),n.lineTo(94,56),n.lineTo(68,56),n.closePath(),n.fillStyle="#ffd63b",n.fill(),n.strokeStyle="#201812",n.lineWidth=10,n.lineJoin="round",n.stroke()):(n.beginPath(),n.arc(64,64,44,0,Math.PI*2),n.fillStyle="#f4f1e6",n.fill(),n.strokeStyle="#b9b4a4",n.lineWidth=8,n.stroke());const r=new hi(i);return r.colorSpace=Ne,bi.set(t,{tex:r,aspect:1}),r}function uv(){const s="shadow:cat",t=bi.get(s);if(t)return t.tex;const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d"),n=i.createRadialGradient(128,128,28,128,128,122);n.addColorStop(0,"rgba(0, 0, 0, 0.50)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.22)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=n,i.fillRect(0,0,256,256);const r=new hi(e);return r.colorSpace=Ne,bi.set(s,{tex:r,aspect:1}),r}function dv(){const s="blush:soft",t=bi.get(s);if(t)return t.tex;const e=document.createElement("canvas");e.width=64,e.height=64;const i=e.getContext("2d"),n=i.createRadialGradient(32,32,4,32,32,30);n.addColorStop(0,"rgba(255, 255, 255, 1)"),n.addColorStop(.55,"rgba(255, 255, 255, 0.52)"),n.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=n,i.fillRect(0,0,64,64);const r=new hi(e);return r.colorSpace=Ne,bi.set(s,{tex:r,aspect:1}),r}function fv(s){return new Ri({uniforms:{uSide:{value:s},uScale:{value:new ut(.156/Gr,.136/Hr)},uTilt:{value:s*-.09},uEyeTop:{value:new Dt("#d7f346")},uEyeBottom:{value:new Dt("#bde62c")},uPupilCol:{value:new Dt("#0c0d0f")},uLashCol:{value:new Dt("#0b0c10")},uPupilCenter:{value:new ut(0,0)},uPupilRad:{value:new ut(.43,.67)},uPupilShape:{value:0},uCross:{value:0},uRestSquint:{value:0},uCurious:{value:0},uDizzy:{value:0},uDizzyPhase:{value:0},uShineAmt:{value:0},uIs3D:{value:1},uLimbalAmt:{value:.28}},transparent:!0,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Pn,vertexShader:`
      varying vec2 vEye;
      void main() {
        vEye = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uSide;
      uniform vec2 uScale;
      uniform float uTilt;
      uniform vec3 uEyeTop;
      uniform vec3 uEyeBottom;
      uniform vec3 uPupilCol;
      uniform vec3 uLashCol;
      uniform vec2 uPupilCenter;
      uniform vec2 uPupilRad;
      uniform float uPupilShape;
      uniform float uCross;
      uniform float uRestSquint;
      uniform float uCurious;
      uniform float uDizzy;
      uniform float uDizzyPhase;
      uniform float uShineAmt;
      uniform float uIs3D;
      uniform float uLimbalAmt;
      varying vec2 vEye;

      void main() {
        // Apply KuroCat's subtle cheeky outward eye tilt
        float ct = cos(uTilt);
        float st = sin(uTilt);
        vec2 rotEye = vec2(vEye.x * ct - vEye.y * st, vEye.x * st + vEye.y * ct);
        vec2 p = rotEye / max(uScale, vec2(0.05));

        float r = length(p);
        float aa = max(fwidth(r), 0.016);
        float outerMask = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
        if (outerMask < 0.004) discard;

        // Zero-seam upper eyelid (grumpy angled brow + optional Tibetan-fox resting half-lidded squint)
        float lidAlpha = 1.0;
        float lashMask = 0.0;
        float lidShadow = 0.0;
        if (uCross > 0.01 || uRestSquint > 0.01) {
          float crossY = uCross > 0.01 ? (mix(1.18, 0.22, uCross) + uSide * p.x * 0.34 * uCross) : 2.0;
          float restY = uRestSquint > 0.01 ? mix(1.06, -0.08, uRestSquint) : 2.0;
          float lidY = min(crossY, restY);
          float lidAmt = max(uCross, uRestSquint);
          float lashH = 0.105 * smoothstep(0.05, 0.32, lidAmt);
          float lidDist = p.y - lidY;
          if (lidDist > lashH + aa) discard;
          lidAlpha = 1.0 - smoothstep(lashH - aa, lashH + aa, lidDist);
          lashMask = smoothstep(-aa, aa, lidDist);
          lidShadow = smoothstep(-0.24, 0.0, lidDist) * 0.22 * lidAmt;
        }

        // Luminous glass-cabochon iris gradient
        float ty = clamp(0.5 - p.y * 0.5, 0.0, 1.0);
        vec3 col = mix(uEyeTop, uEyeBottom, ty);
        if (uIs3D > 0.5) {
          col *= mix(1.0, 0.88, smoothstep(0.26, 0.94, p.y));
          float crescent = smoothstep(0.08, 0.85, -p.y) * (1.0 - smoothstep(0.68, 0.94, r));
          col = mix(col, min(col * 1.18 + vec3(0.04), vec3(1.0)), crescent * 0.36);
        }
        float limbal = smoothstep(0.84, 0.98, r);
        col = mix(col, col * 0.50 + vec3(0.01), limbal * uLimbalAmt);

        // Crisp analytical pupil strictly clipped inside iris boundary (oval / round / sharp cat slit / dot / star)
        vec2 pd = (p - uPupilCenter) / max(uPupilRad, vec2(0.05));
        float pr;
        if (uPupilShape > 1.5 && uPupilShape < 2.5) {
          // Sharp vertical feline slit
          float pinch = max(0.24, 1.0 - 0.66 * clamp(pd.y * pd.y, 0.0, 1.0));
          pr = length(vec2(pd.x / pinch, pd.y));
        } else {
          pr = length(pd);
        }
        float paa = max(fwidth(pr), 0.032);
        float pupilMask = (1.0 - smoothstep(1.0 - paa, 1.0 + paa, pr)) * (1.0 - smoothstep(0.90, 0.96, r));
        col = mix(col, uPupilCol, pupilMask);

        if (uPupilShape > 3.5) {
          // Sparkling 4-point star highlight inside pupil
          vec2 sp = abs(pd) * 1.18;
          float starR = pow(pow(sp.x, 0.52) + pow(sp.y, 0.52), 1.92);
          float starMask = (1.0 - smoothstep(0.68, 0.84, starR)) * pupilMask;
          col = mix(col, vec3(1.0), starMask * 0.92);
        }

        col *= (1.0 - lidShadow);

        // Specular catchlights (off on calm Black Cat for iconic KuroCat gaze; sparkles in Curious & light breeds!)
        if (uShineAmt > 0.02) {
          float sAmt = clamp(uShineAmt, 0.0, 1.35);
          vec2 d1 = p - (uPupilCenter * 0.42 + vec2(-0.28, 0.32));
          float r1 = 0.205 * sAmt;
          float h1 = 1.0 - smoothstep(r1 - 0.026, r1 + 0.020, length(d1));

          vec2 d2 = p - (uPupilCenter * 0.34 + vec2(0.29, -0.30));
          float r2 = 0.10 * sAmt;
          float h2 = 1.0 - smoothstep(r2 - 0.022, r2 + 0.018, length(d2));

          float h3 = 0.0;
          if (uCurious > 0.15) {
            vec2 d3 = p - (uPupilCenter * 0.30 + vec2(-0.36, -0.17));
            float r3 = 0.085 * uCurious;
            h3 = 1.0 - smoothstep(r3 - 0.020, r3 + 0.016, length(d3));
          }
          float hi = clamp(max(h1, max(h2, h3)), 0.0, 1.0) * (1.0 - smoothstep(0.90, 0.97, r));
          col = mix(col, vec3(1.0), hi * min(1.0, uShineAmt * 1.15));
        }

        // Hypnotic spinning Archimedean spiral eyes (蚊香眼 🌀) when shaken dizzy!
        if (uDizzy > 0.01) {
          float turns = 2.25;
          float ang = atan(p.y, p.x);
          float spiralCoord = r * turns + (uSide * ang - uDizzyPhase) / 6.2831853;
          float dArm = abs(fract(spiralCoord + 0.5) - 0.5);
          float fw = max(fwidth(r) * turns, 0.045);
          float armW = mix(0.24, 0.19, r);
          float armMask = 1.0 - smoothstep(armW - fw, armW + fw, dArm);
          float centerDot = 1.0 - smoothstep(0.06, 0.12, r);
          float spiralMask = max(armMask, centerDot) * (1.0 - smoothstep(0.84, 0.94, r));
          vec3 dizzyBg = min(mix(uEyeTop, uEyeBottom, ty) * 1.08 + vec3(0.03), vec3(1.0));
          dizzyBg = mix(dizzyBg, dizzyBg * 0.50 + vec3(0.01), limbal * uLimbalAmt);
          vec3 dizzyCol = mix(dizzyBg, uPupilCol, spiralMask);
          vec2 glintPos = vec2(cos(uDizzyPhase * 0.45 * uSide), sin(uDizzyPhase * 0.45 * uSide)) * 0.34;
          float glint = (1.0 - smoothstep(0.11, 0.17, length(p - glintPos))) * (1.0 - smoothstep(0.84, 0.94, r));
          dizzyCol = mix(dizzyCol, vec3(1.0), glint * 0.52);
          col = mix(col, dizzyCol, uDizzy);
        }

        col = mix(col, uLashCol, lashMask);

        float alpha = outerMask * lidAlpha;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
        #include <colorspace_fragment>
      }
    `})}function ls(s,t=.22,e=.24,i="#8ea2c4"){return new Ri({uniforms:{uBase:{value:new Dt(s)},uRim:{value:new Dt(i)},uSpec:{value:t},uRimAmt:{value:e},uIs3D:{value:1}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uBase;
      uniform vec3 uRim;
      uniform float uSpec;
      uniform float uRimAmt;
      uniform float uIs3D;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec3 col = uBase;
        if (uIs3D > 0.5) {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(-0.35, 0.72, 0.60));
          float ndl = dot(N, L);
          float wrap = clamp(ndl * 0.52 + 0.58, 0.22, 1.15);
          col = uBase * mix(0.62, 1.18, wrap);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 26.0) * uSpec;
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.4) * uRimAmt;
          col += vec3(spec) + uRim * fres;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function Va(s,t=.2,e=.16,i="#ffffff",n=30){return new Ri({uniforms:{uMap:{value:s},uRim:{value:new Dt(i)},uSpec:{value:t},uSpecPow:{value:n},uRimAmt:{value:e},uIs3D:{value:1}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec3 uRim;
      uniform float uSpec;
      uniform float uSpecPow;
      uniform float uRimAmt;
      uniform float uIs3D;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vec3 baseCol = texture2D(uMap, vUv).rgb;
        vec3 col = baseCol;
        if (uIs3D > 0.5) {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(-0.32, 0.74, 0.58));
          float ndl = dot(N, L);
          float wrap = clamp(ndl * 0.44 + 0.64, 0.34, 1.12);
          col = baseCol * mix(0.70, 1.12, wrap);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), uSpecPow) * uSpec;
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6) * uRimAmt;
          col += vec3(spec) + uRim * fres;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function pv(s){const t=Vr[s],e=512,i=512,n=document.createElement("canvas");n.width=e,n.height=i;const r=n.getContext("2d");r.fillStyle=t.pouchBase,r.fillRect(0,0,e,i);const a=r.createLinearGradient(0,0,0,265);a.addColorStop(0,t.tubeDark),a.addColorStop(.32,t.tubePrimary),a.addColorStop(.92,t.tubePrimary),a.addColorStop(1,t.tubeLight),r.fillStyle=a,r.fillRect(0,0,e,252);const o=r.createLinearGradient(0,444,0,512);o.addColorStop(0,t.pouchBase),o.addColorStop(.38,t.tubeLight),o.addColorStop(1,t.tubePrimary),r.fillStyle=o,r.fillRect(0,444,e,68),r.fillStyle=t.stripeColor,r.fillRect(0,250,e,9),r.fillStyle="rgba(255, 250, 236, 0.75)",r.fillRect(0,259,e,3),r.fillStyle=t.stripeColor,r.fillRect(0,441,e,6);const l=r.createLinearGradient(0,0,e,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.36,"rgba(255,255,255,0.16)"),l.addColorStop(.45,"rgba(255,255,255,0.03)"),l.addColorStop(.62,"rgba(0,0,0,0.06)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,e,i),(u=>{r.save(),r.translate(u,348),r.rotate(-Math.PI*.5),r.fillStyle=t.tubePrimary,r.beginPath(),r.roundRect(-64,-26,128,36,18),r.fill(),r.fillStyle="#fffaf2",r.font='800 22px "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(t.shortName,0,-7),r.fillStyle=t.tubeDark,r.font='700 13px "Segoe UI", system-ui, sans-serif',r.fillText(t.labelEn,0,24),r.restore(),r.save(),r.translate(u,138),r.rotate(-Math.PI*.5),r.fillStyle="rgba(255, 248, 236, 0.86)",r.beginPath(),r.ellipse(-6,0,26,14,0,0,Math.PI*2),r.fill(),r.beginPath(),r.moveTo(16,0),r.lineTo(32,-13),r.lineTo(29,0),r.lineTo(32,13),r.closePath(),r.fill(),r.fillStyle=t.tubeDark,r.beginPath(),r.arc(-18,-3,2.8,0,Math.PI*2),r.fill(),r.restore()})(e*.5);for(const u of[e*.25,e*.75])r.fillStyle="rgba(232, 227, 218, 0.72)",r.fillRect(u-10,0,20,i),r.fillStyle="rgba(130, 122, 114, 0.22)",r.fillRect(u-11,0,2,i),r.fillRect(u+9,0,2,i);const h=new hi(n);return h.colorSpace=Ne,h.anisotropy=4,h.needsUpdate=!0,h}function mv(s){const t=Vr[s],e=128,i=document.createElement("canvas");i.width=e,i.height=e;const n=i.getContext("2d");n.fillStyle=t.pureeColor,n.fillRect(0,0,e,e);let r=s.charCodeAt(0)*137+19;const a=()=>(r=r*16807%2147483647,(r-1)/2147483646);for(let l=0;l<64;l++)n.fillStyle=l%3===0?t.pureeHighlight:t.pureeSpeck,n.globalAlpha=.14+a()*.16,n.beginPath(),n.ellipse(a()*e,a()*e,2+a()*5,1.5+a()*3,a()*Math.PI,0,Math.PI*2),n.fill();n.globalAlpha=1;const o=new hi(i);return o.colorSpace=Ne,o.needsUpdate=!0,o}function gv(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#cfd5dd",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=6)e.fillStyle="rgba(255,255,255,0.42)",e.fillRect(0,n,128,2),e.fillStyle="rgba(72,82,96,0.22)",e.fillRect(0,n+3,128,2);const i=new hi(t);return i.colorSpace=Ne,i.wrapS=Xs,i.wrapT=Xs,i.needsUpdate=!0,i}class vv{constructor(t,e){_(this,"showKeyBubbles",!0);_(this,"privacyMode",!1);_(this,"canvas");_(this,"renderer");_(this,"scene",new Yu);_(this,"camera");_(this,"desk");_(this,"furSystem",new Jg);_(this,"catRoot",new Ee);_(this,"homePos",new C(.02,0,-.02));_(this,"capGeoStart",Mc(0));_(this,"capGeoEnd",Mc(1));_(this,"bodyGeo");_(this,"earGeo");_(this,"disposed",!1);_(this,"bodyMesh");_(this,"outlineSamplePts");_(this,"currentContour",rl(null));_(this,"lastContourKey","");_(this,"tailFluffy",!1);_(this,"earMountX",.295);_(this,"earMountY",.255);_(this,"earBaseTilt",.06);_(this,"earBaseScale",1);_(this,"eyePatchRx",Gr);_(this,"eyePatchRy",Hr);_(this,"noseBaseY",-.042);_(this,"mouthEnabled",!0);_(this,"whiskerMesh");_(this,"eyebrowMesh");_(this,"noseMesh");_(this,"mouthTube");_(this,"blepMesh");_(this,"eyebrowMat",new Ft({color:"#4a3d35",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));_(this,"blepMat",new Ft({color:"#f489a0",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));_(this,"yawnGroup",new Ee);_(this,"yowlGroup",new Ee);_(this,"lickTongueMesh");_(this,"catShadow");_(this,"hindPaws",[]);_(this,"tailHitMeshes",[]);_(this,"headMount",new Ee);_(this,"headsetGroup",new Ee);_(this,"headsetShaderMats",[]);_(this,"headsetLedMat",new Ft({color:"#d4f53d"}));_(this,"headsetMicLedMat",new Ft({color:"#52f7d4"}));_(this,"sHeadset",new Ke(0,5.4,.7));_(this,"headsetOn",!1);_(this,"collarGroup",new Ee);_(this,"collarMat");_(this,"bellGroup",new Ee);_(this,"collarY",1.32);_(this,"collarR");_(this,"ears",[]);_(this,"eyes",[]);_(this,"faceGroup",new Ee);_(this,"pawMat");_(this,"toeMat",new Ft({color:"#343640",depthTest:!0}));_(this,"lidArcMat",new Ft({color:"#d4f044",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));_(this,"squintMat",new Ft({color:"#d4f044",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));_(this,"whiskerMat",new Ft({color:"#d4d8e0",transparent:!0,opacity:.62,depthTest:!0,depthWrite:!1}));_(this,"noseMat",new Ft({color:"#ee8e9e",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));_(this,"mouthMat",new Ft({color:"#5c524c",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));_(this,"blushMat",new Ft({color:"#f4889e",map:dv(),transparent:!0,opacity:0,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));_(this,"tuckLineMat",new Ft({color:"#aeb4c0",transparent:!0,opacity:.36,depthTest:!0,depthWrite:!1}));_(this,"arms",[]);_(this,"tailLimb");_(this,"tailCurve");_(this,"tailRestPts",[new C(.56,.24,-.14),new C(.84,.16,-.18),new C(1.1,.24,-.2),new C(1.26,.42,-.18),new C(1.36,.56,-.16),new C(1.48,.62,-.14)]);_(this,"tailSleepPts",[new C(.56,.12,-.14),new C(.96,.1,.02),new C(1.14,.1,.3),new C(1.04,.1,.58),new C(.82,.1,.72),new C(.56,.1,.76)]);_(this,"tailThumpPts",[new C(.56,.24,-.14),new C(.84,.12,-.12),new C(1.08,.06,-.02),new C(1.26,.05,.1),new C(1.42,.05,.18),new C(1.56,.06,.22)]);_(this,"tailStretchPts",[new C(.54,.28,-.16),new C(.76,.56,-.24),new C(.92,.92,-.28),new C(.98,1.24,-.26),new C(.9,1.46,-.2),new C(.76,1.54,-.14)]);_(this,"tailScruffPts",[new C(.5,.14,-.16),new C(.68,-.06,-.18),new C(.78,-.26,-.16),new C(.82,-.44,-.12),new C(.76,-.56,-.06),new C(.66,-.62,0)]);_(this,"tailRecoilPts",[new C(.52,.16,-.12),new C(.68,.12,.04),new C(.72,.1,.22),new C(.62,.1,.36),new C(.46,.1,.42),new C(.32,.1,.42)]);_(this,"angerSprite");_(this,"dizzyStars",[]);_(this,"popups",[]);_(this,"fxList",[]);_(this,"petMeshes",[]);_(this,"raycaster",new Wd);_(this,"sShift",new Ke(0,1.85,.72));_(this,"sHunch",new Ke(0,1.75,.78));_(this,"sSquash",new Ke(0,2.3,.54));_(this,"sYaw",new Ke(0,2.8,.72));_(this,"sPitch",new Ke(-.04,2.6,.7));_(this,"sRoll",new Ke(0,2.4,.62));_(this,"sGazeX",new Ke(0,9.2,.94));_(this,"sGazeY",new Ke(0,9.2,.94));_(this,"sEars",new Ke(0,5.2,.36));_(this,"sCross",new Ke(0,1.8,.88));_(this,"sCurious",new Ke(0,3.6,.74));_(this,"sDeskHop",new Ke(0,9.2,.34));_(this,"sScruff",new Ke(0,5,.72));_(this,"sScruffSwing",new Ke(0,2.9,.24));_(this,"sTailRecoil",new Ke(0,7.6,.42));_(this,"sPeek",new Ke(0,4.4,.72));_(this,"sPeekHover",new Ke(0,5.8,.74));_(this,"orbitAzimuthTarget",0);_(this,"orbitElevTarget",24.5);_(this,"sOrbitAz",new Ke(0,4.2,.86));_(this,"sOrbitEl",new Ke(24.5,4.2,.86));_(this,"camAnchor",new C(.06,.82,.36));_(this,"currentSkin",null);_(this,"privacyTypingAt",-1/0);_(this,"currentPalette",null);_(this,"renderStyle","3d");_(this,"collarId","none");_(this,"chromaKeyBg",null);_(this,"embedded",!1);_(this,"renderScale",1);_(this,"tailKeyMode","smart");_(this,"tailKeyIdSet",new Set(Lh));_(this,"bend",{x:0,z:0,squash:0,bellySwell:0});_(this,"headRot",{pitch:-.04,yaw:0,roll:0});_(this,"paws");_(this,"tailTap",{keyId:null,t0:-100,dur:.17,from:0,down:!1,landAt:-100,reach:0,hover:.12,tip:new C});_(this,"rafId",null);_(this,"idleTimer",null);_(this,"isIdlePacing",!1);_(this,"lastFrameMs",0);_(this,"nextActiveFrameMs",0);_(this,"directRafMs",null);_(this,"refreshMs",1e3/60);_(this,"gameActive",!1);_(this,"lastCamKey","");_(this,"elapsed",0);_(this,"lastInput",0);_(this,"lastKey",-100);_(this,"lastMouse",-100);_(this,"lastMouseNX",.5);_(this,"lastMouseNY",.5);_(this,"hasGlobalScreenCursor",!1);_(this,"eyeGazeMode","screen");_(this,"cursorOverCat",!1);_(this,"lastCursorRelX",.5);_(this,"lastCursorRelY",.5);_(this,"leftMouseDown",!1);_(this,"rightMouseDown",!1);_(this,"cursorNdc",new ut(0,0));_(this,"cursorActiveAt",-100);_(this,"pointerSamples",[]);_(this,"lastSampleX",null);_(this,"lastSampleY",null);_(this,"lastSampleT",-100);_(this,"petting",!1);_(this,"petUntil",-100);_(this,"petX",0);_(this,"rub",0);_(this,"petStrokePrevX",null);_(this,"petStrokePrevY",null);_(this,"petStrokeDirX",0);_(this,"petStrokeDirY",0);_(this,"petStrokeTravel",0);_(this,"petStrokeCount",0);_(this,"petStrokeLastT",-100);_(this,"squintAmt",0);_(this,"asleep",!1);_(this,"sleepAmt",0);_(this,"wakeAt",-100);_(this,"nextBlink",2.8);_(this,"nextZ",0);_(this,"privacyClose",0);_(this,"strokes",[]);_(this,"excite",0);_(this,"tailPhase",0);_(this,"annoy",0);_(this,"lastPoke",-100);_(this,"isCross",!1);_(this,"crossSince",-100);_(this,"crossHuffDir",-1);_(this,"thumpPhase",0);_(this,"thumpLift",0);_(this,"thumpLash",0);_(this,"lastSlam",-100);_(this,"curiousUntil",-100);_(this,"idleAct",null);_(this,"nextIdleAct",4.5);_(this,"dozeLidClose",0);_(this,"dozeNod",0);_(this,"dozeJoltFired",!1);_(this,"yawnAmt",0);_(this,"stretchAmt",0);_(this,"groomAmt",0);_(this,"groomLickAmt",0);_(this,"groomEarPressL",0);_(this,"groomEarPressR",0);_(this,"groomSparkleFired",!1);_(this,"kneadAmt",0);_(this,"kneadPhase",0);_(this,"hadHeartyPet",!1);_(this,"petEndedAt",-100);_(this,"yawnDoneThisIdle",!1);_(this,"dozeDoneThisIdle",!1);_(this,"isDragging",!1);_(this,"scruffDemoUntil",-100);_(this,"scruffAmt",0);_(this,"scruffSwing",0);_(this,"scruffDragVelX",0);_(this,"dizzyUntil",-100);_(this,"dizzyAmt",0);_(this,"dizzyPhase",0);_(this,"dizzyWobblePhase",0);_(this,"dizzyStarPhase",0);_(this,"lastDizzySfxAt",-100);_(this,"scruffShakeXDir",0);_(this,"scruffShakeXOpp",0);_(this,"scruffShakeXTimes",[]);_(this,"scruffShakeYDir",0);_(this,"scruffShakeYOpp",0);_(this,"scruffShakeYTimes",[]);_(this,"scruffShakeLastAt",-100);_(this,"boopStartAt",-100);_(this,"boopUntil",-100);_(this,"boopAmt",0);_(this,"boopCrossEye",0);_(this,"boopSneezeFired",!1);_(this,"boopShake",0);_(this,"chinUntil",-100);_(this,"chinAmt",0);_(this,"nextHeartAt",0);_(this,"tailRecoil",0);_(this,"tailGlanceUntil",-100);_(this,"tailGlanceAmt",0);_(this,"tailPokeTimes",[]);_(this,"tailLastPokeCurve",null);_(this,"tailLastPokeAt",-100);_(this,"tailYowlStartAt",-100);_(this,"tailYowlAmt",0);_(this,"tailYowlWidth",1);_(this,"peekEdge","none");_(this,"peekPreviewEdge","none");_(this,"peekVisualEdge","left");_(this,"peekAmt",0);_(this,"peekHover",0);_(this,"peekHoveredNow",!1);_(this,"tmpV1",new C);_(this,"tmpV2",new C);_(this,"tmpV3",new C);_(this,"tmpVec2",new ut);_(this,"tmpTailAttached",new C);_(this,"tmpTailLoose",new C);_(this,"tmpTailScratch",new C);_(this,"tmpTailPath",[new C,new C,new C,new C]);_(this,"tmpPawLocal",new C);_(this,"tmpPawQuatBase",new zi);_(this,"tmpPawQuatPriv",new zi);_(this,"tmpPawEuler",new vn);_(this,"tmpArmOff",new C);_(this,"tmpFxPos",new C);_(this,"tmpMat4",new we);_(this,"tmpPeekC1",new C);_(this,"tmpPeekC2",new C);_(this,"tmpGpL",new C);_(this,"tmpGpR",new C);_(this,"tmpGpTail",new C);_(this,"gpTailTipSmooth",new C);_(this,"gpTailReach",0);_(this,"gpTailHasPos",!1);_(this,"lastGamepadInput",-100);_(this,"gpLastButtons",0);_(this,"gpLastLtActive",!1);_(this,"gpLastRtActive",!1);_(this,"gpStickX",0);_(this,"gpStickY",0);_(this,"gpInputLive",!1);_(this,"fpsCap",0);_(this,"sleepTrimSent",!1);_(this,"onDeepSleep",null);_(this,"onInteractionSync",null);_(this,"onTreatUpdate",null);_(this,"treatGroup",new Ee);_(this,"treatBodyMesh");_(this,"treatNozzleMesh");_(this,"treatRolledMesh");_(this,"treatPureeMesh");_(this,"treatBodyMat");_(this,"treatPureeMat");_(this,"treatPouchTexCache",new Map);_(this,"treatPureeTexCache",new Map);_(this,"treatActive",!1);_(this,"treatFlavor","tuna");_(this,"treatPhase","idle");_(this,"treatAmount",1);_(this,"treatFedCount",0);_(this,"treatAutoDemo",!1);_(this,"treatAutoStartMs",0);_(this,"treatSqueezing",!1);_(this,"treatHasPointer",!1);_(this,"treatPointerClientX",0);_(this,"treatPointerClientY",0);_(this,"treatNearTime",0);_(this,"treatSwatUntil",-100);_(this,"treatSwatSide",1);_(this,"treatAfterglowUntil",-100);_(this,"treatLickAmt",0);_(this,"treatHugAmt",0);_(this,"treatBlissAmt",0);_(this,"treatImpatientAmt",0);_(this,"treatPopScale",0);_(this,"treatLickPhase",0);_(this,"treatPawBouncePhase",0);_(this,"treatSniffPhase",0);_(this,"treatLastLickCycle",0);_(this,"treatNextHeartAt",0);_(this,"treatLastEmitMs",0);_(this,"treatPos",new C(.65,1.32,.56));_(this,"treatGoalPos",new C(.65,1.32,.56));_(this,"treatMouthWorld",new C(0,1.36,.25));_(this,"treatDirVec",new C(.86,-.42,.24).normalize());_(this,"treatGripL",new C);_(this,"treatGripR",new C);_(this,"treatPlane",new Wi(new C(0,0,1),-.56));_(this,"treatHit",new C);_(this,"treatNdc",new ut);_(this,"treatQuat",new zi);_(this,"treatXAxis",new C(1,0,0));_(this,"desktopStage");_(this,"viewportSize",new ut);_(this,"film",null);_(this,"handleContextRestored",()=>{this.applyChromaKeyState(),this.wakeRendering()});_(this,"renderFrame",t=>{var u;if(this.disposed)return;const e=this.rafId;if(this.directRafMs!==null&&t>this.directRafMs){const f=t-this.directRafMs;f>=2.5&&f<=25&&(this.refreshMs=Math.min(1e3/60,f))}this.directRafMs=t;const i=this.gameActive||this.fpsCap===30;if(!this.isIdlePacing&&this.nextActiveFrameMs>0){const f=Math.min(2.2,this.refreshMs*.35);if(t+f<this.nextActiveFrameMs){this.rafId=requestAnimationFrame(this.renderFrame);return}}const n=performance.now(),r=Math.min(.05,Math.max(.001,(t-this.lastFrameMs)/1e3));if(this.lastFrameMs=t,this.update(r),this.renderer.render(this.scene,this.camera),this.rafId!==e)return;const a=Math.abs(this.sHeadset.v)>.02||Math.abs(this.sHeadset.x-(this.headsetOn?1:0))>.01,o=this.elapsed-this.lastInput<3||this.elapsed-this.cursorActiveAt<2.4||this.isCross||this.petting||this.idleAct!==null||this.scruffAmt>.02||this.dizzyAmt>.02||this.peekAmt>.01&&this.peekAmt<.99||Math.abs(this.sPeek.v)>.02||Math.abs(this.sPeekHover.v)>.02||this.boopAmt>.02||this.chinAmt>.02||this.tailGlanceAmt>.02||this.tailYowlAmt>.02||this.tailRecoil>.02||this.isHandoverActive()||this.treatActive||this.treatPopScale>.01||this.treatLickAmt>.01||this.treatBlissAmt>.01||this.elapsed<this.curiousUntil||this.desk.isGamepadActive()&&(this.gpInputLive||this.gpTailReach>.02||this.elapsed-this.lastGamepadInput<1.25)||this.popups.length>0||this.fxList.some(f=>f.kind!=="z")||this.sleepAmt>.02&&this.sleepAmt<.98||this.privacyClose>.01&&this.privacyClose<.99||this.privacyMode&&this.elapsed-this.privacyTypingAt<.5||a||Math.abs(this.sOrbitAz.v)>.05||Math.abs(this.sOrbitEl.v)>.05;if(this.sleepAmt>.96?this.sleepTrimSent||(this.sleepTrimSent=!0,(u=this.onDeepSleep)==null||u.call(this)):this.sleepAmt<.2&&(this.sleepTrimSent=!1),o){const f=1e3/(i?30:60),d=this.nextActiveFrameMs;this.nextActiveFrameMs=d>0&&t-d<f?d+f:t+f,this.isIdlePacing=!1,this.rafId=requestAnimationFrame(this.renderFrame);return}this.nextActiveFrameMs=0,this.directRafMs=null;const l=performance.now()-n,c=this.sleepAmt>.95?85:55,h=Math.max(4,Math.round(c-l-this.refreshMs*.35));this.rafId=null,this.isIdlePacing=!0,this.idleTimer=window.setTimeout(()=>{this.idleTimer=null,this.isIdlePacing=!1,this.rafId=requestAnimationFrame(this.renderFrame)},h)});this.canvas=t,this.embedded=!!(e!=null&&e.embedded),!this.embedded&&(e!=null&&e.stageHost)&&(this.desktopStage=new qg(e.stageHost,t,()=>{this.disposed||this.resize()})),this.renderer=new Bg({canvas:t,antialias:!0,alpha:!0,stencil:!1,premultipliedAlpha:!0,powerPreference:"low-power"}),this.renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Ne,this.camera=new Fi(22,1.35,.1,100),this.desk=new av(this.scene),this.desk.setGamepadHome(this.homePos.x,this.homePos.z+.98),this.pawMat=this.furSystem.createMaterial("PAW"),this.catRoot.position.copy(this.homePos),this.catRoot.scale.setScalar(.9),this.scene.add(this.catRoot),this.catShadow=new _t(new Ve(2.15,1.75),new Ft({map:uv(),transparent:!0,depthWrite:!1,opacity:.78})),this.catShadow.rotation.x=-Math.PI/2,this.catShadow.position.set(0,.003,.02),this.catRoot.add(this.catShadow);const i=new ln([[0,0],[.46,.006],[.6,.06],[.74,.19],[.8,.43],[.76,.67],[.68,.91],[.6,1.12],[.57,1.32],[.65,1.5],[.61,1.69],[.52,1.87],[.34,1.948],[0,Dr]].map(([d,g])=>new C(d,g,0)),!1,"centripetal");this.outlineSamplePts=i.getSpacedPoints(360);const n=i.getSpacedPoints(48).map(d=>new ut(Math.max(0,d.x),d.y));n[0].x=0,n[n.length-1].x=0,this.bodyGeo=new Hs(n,56);const r=this.bodyGeo.attributes.position;for(let d=0;d<r.count;d++)r.setZ(d,r.getZ(d)*as);this.bodyGeo.computeVertexNormals(),this.bodyGeo.setAttribute("rest",this.bodyGeo.attributes.position.clone()),this.bodyMesh=new _t(this.bodyGeo,this.furSystem.createMaterial("CAT_BODY")),this.bodyMesh.frustumCulled=!1,this.catRoot.add(this.bodyMesh),this.petMeshes.push(this.bodyMesh);const a=this.makePlushPawGeo();for(const d of[-1,1]){const g=new _t(a,this.pawMat);g.scale.set(.185,.11,.165);const x=d*.56,m=.065,p=.34;g.position.set(x,m,p),g.rotation.y=d*.24,this.catRoot.add(g),this.hindPaws.push({mesh:g,baseX:x,baseY:m,baseZ:p})}this.collarR=this.radiusAtY(this.collarY);const o=.055;this.collarMat=Ir(new Ft({color:"#d9483b"}),o);const l=Ir(new Ft({color:"#edb938"}),o);Ga(this.collarGroup,{segments:38,radial:8,fill:this.collarMat,capGeoStart:this.capGeoStart,capGeoEnd:this.capGeoEnd,order:2}).update((d,g)=>{const x=dt(-1.35,1.35,d);g.set(Math.sin(x)*(this.collarR+.012),.012*(1-Math.cos(x)),Math.cos(x)*(this.collarR+.012)*as)},d=>.032*(.28+.72*oe(0,.22,Math.min(d,1-d))));{const g=new _t(new fi(.068,20,14),l),x=M=>Ir(new Ft({color:M,depthTest:!1}),o+.01),m=new _t(new Ve(.068,.012),x("#1d1d1b"));m.position.set(0,-.02,Math.sqrt(.068*.068-.02*.02)+.002),m.rotation.x=-.33;const p=new _t(new ps(.014,12),x("#fff6d8"));p.position.set(-.02,.022,Math.sqrt(.068*.068-.02*.02-.022*.022)+.002),p.rotation.set(-.35,-.35,0);const S=new _t(new pn(.019,.006,8,16),Ir(new Ft({color:"#1d1d1b"}),o));S.position.y=.068+.009;const b=new Ee;b.position.y=-.084,b.add(g,m,p,S),this.bellGroup.add(b),this.bellGroup.position.set(0,-.012,(this.collarR+.044)*as)}this.collarGroup.add(this.bellGroup),this.collarGroup.visible=!1,this.catRoot.add(this.collarGroup),this.headMount.position.set(0,os,0),this.catRoot.add(this.headMount),this.earGeo=this.buildEarGeometry("cat");for(const d of[-1,1]){const g=new Ee;g.position.set(d*.295,.255,-.015),g.rotation.set(-.06,0,-d*.06),g.scale.set(1,1.04,1);const x=new _t(this.earGeo,this.furSystem.createMaterial("EAR",d));x.scale.set(1,1,.56),g.add(x),this.headMount.add(g),this.ears.push({group:g,mesh:x,s:d,tilt:.06}),this.petMeshes.push(x)}for(const d of[-1,1]){const g=d*.232,x=.105,m=this.makeCurvedFacePatchGeo(g,x,Gr,Hr,.024,20),p=fv(d),S=new _t(m,p);S.renderOrder=10;const b=new hn(18,6,this.lidArcMat,14);b.update((y,N)=>{const L=g+dt(-.132,.132,y),I=x-.042*Math.sin(y*Math.PI);N.set(L,I,this.surfaceZ(L,I)+.028)},y=>.012+.005*Math.sin(y*Math.PI)),b.mesh.visible=!1;const M=new hn(18,6,this.squintMat,14);M.update((y,N)=>{const L=g+dt(-.132,.132,y),I=x-.012*Math.sin(y*Math.PI)-d*(y-.5)*.016;N.set(L,I,this.surfaceZ(L,I)+.028)},y=>.011+.004*Math.sin(y*Math.PI)),M.mesh.visible=!1;const P=new hn(18,6,this.lidArcMat,14);P.update((y,N)=>{const L=g+dt(-.128,.128,y),I=x-.014+.05*Math.sin(y*Math.PI);N.set(L,I,this.surfaceZ(L,I)+.028)},y=>.012+.005*Math.sin(y*Math.PI)),P.mesh.visible=!1;const E=this.makeCurvedFacePatchGeo(g+d*.06,x-.155,.1,.056,.016,8),v=new _t(E,this.blushMat);v.renderOrder=9,v.visible=!1,this.headMount.add(v,S,b.mesh,M.mesh,P.mesh),this.eyes.push({s:d,mesh:S,mat:p,closedArc:b.mesh,closedArcTube:b,squintSlit:M.mesh,squintSlitTube:M,happyArc:P.mesh,happyArcTube:P,blush:v})}this.whiskerMesh=new _t(this.buildWhiskersGeometry(),this.whiskerMat),this.whiskerMesh.renderOrder=12,this.eyebrowMesh=new _t(new Ye,this.eyebrowMat),this.eyebrowMesh.renderOrder=13,this.eyebrowMesh.visible=!1,this.headMount.add(this.whiskerMesh,this.eyebrowMesh);{this.noseMesh=new _t(this.buildNoseGeometry("cat",1),this.noseMat),this.noseMesh.position.set(0,-.042,this.surfaceZ(0,-.042)+.024),this.noseMesh.renderOrder=12,this.mouthTube=new hn(24,4,this.mouthMat,12),this.updateMouthTube("w",1,-.042,0);const g=new yi;g.moveTo(-.024,0),g.bezierCurveTo(-.028,-.052,.028,-.052,.024,0),g.closePath(),this.blepMesh=new _t(new cn(g,10),this.blepMat),this.blepMesh.position.set(0,-.042-.036,this.surfaceZ(0,-.042-.046)+.022),this.blepMesh.renderOrder=11,this.blepMesh.visible=!1,this.faceGroup.add(this.noseMesh,this.mouthTube.mesh,this.blepMesh),this.headMount.add(this.faceGroup);const x=-.092,m=Math.max(this.surfaceZ(0,x),this.surfaceZ(0,x-.06))+.03,p=new yi;p.moveTo(0,-.008),p.quadraticCurveTo(.036,.005,.068,-.014),p.bezierCurveTo(.082,-.048,.058,-.104,0,-.104),p.bezierCurveTo(-.058,-.104,-.082,-.048,-.068,-.014),p.quadraticCurveTo(-.036,.005,0,-.008);const S=new _t(new cn(p,18),new Ft({color:"#6d2c3e",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));S.renderOrder=15;const b=new yi;b.moveTo(-.046,-.064),b.quadraticCurveTo(0,-.045,.046,-.064),b.bezierCurveTo(.042,-.097,-.042,-.097,-.046,-.064);const M=new _t(new cn(b,14),new Ft({color:"#ff9bb3",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));M.position.set(0,0,.004),M.renderOrder=16,this.yawnGroup.add(S,M),this.yawnGroup.position.set(0,x,m),this.yawnGroup.rotation.x=.14,this.yawnGroup.visible=!1,this.headMount.add(this.yawnGroup);const P=new yi;P.moveTo(0,-.009),P.quadraticCurveTo(.032,.004,.062,-.014),P.bezierCurveTo(.072,-.044,.048,-.094,0,-.094),P.bezierCurveTo(-.048,-.094,-.072,-.044,-.062,-.014),P.quadraticCurveTo(-.032,.004,0,-.009);const E=new _t(new cn(P,18),new Ft({color:"#632234",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));E.renderOrder=16;const v=new yi;v.moveTo(-.039,-.056),v.quadraticCurveTo(0,-.04,.039,-.056),v.bezierCurveTo(.035,-.088,-.035,-.088,-.039,-.056);const y=new _t(new cn(v,14),new Ft({color:"#ff8fa8",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));y.position.set(0,0,.004),y.renderOrder=17,this.yowlGroup.add(E,y),this.yowlGroup.position.set(0,x,m+.001),this.yowlGroup.rotation.x=.14,this.yowlGroup.visible=!1,this.headMount.add(this.yowlGroup),this.lickTongueMesh=new _t(new ps(.04,16),new Ft({color:"#ff9bb3",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.lickTongueMesh.scale.set(.88,1.08,1),this.lickTongueMesh.position.set(0,-.112,this.surfaceZ(0,-.112)+.032),this.lickTongueMesh.renderOrder=16,this.lickTongueMesh.visible=!1,this.headMount.add(this.lickTongueMesh)}this.buildGamingHeadset(),this.tailCurve=new ln(this.tailRestPts.map(d=>d.clone()),!1,"catmullrom",.5),this.tailLimb=Ga(this.scene,{segments:22,radial:10,fill:this.furSystem.createMaterial("TAIL"),capGeoStart:this.capGeoStart,capGeoEnd:this.capGeoEnd,capStart:!1}),this.tailHitMeshes.push(this.tailLimb.fill.mesh,...this.tailLimb.caps);const h=new Ve(.024,.28);h.rotateX(-Math.PI/2);const u=Ei([{geo:h,matrix:new we().makeTranslation(-.28,.68,.7)},{geo:h,matrix:new we().makeTranslation(.28,.68,.7)}]);h.dispose();for(const d of[-1,1]){const g=Ga(this.scene,{segments:16,radial:10,fill:this.furSystem.createMaterial("ARM",d),capGeoStart:this.capGeoStart,capGeoEnd:this.capGeoEnd,order:18}),x=new _t(a,this.pawMat);x.renderOrder=20;const m=new _t(u,this.toeMat);m.renderOrder=21,x.add(m);const p=new _t;p.visible=!1,this.scene.add(x),this.arms.push({s:d,limb:g,paw:x,tuckArc:p,shoulderLocal:new C(d*.54,.78,.22),shoulder:new C,c1:new C,c2:new C,hand:new C})}const f=d=>{const g=new C(d*.28,.34,.62);return{side:d,pos:g,from:g.clone(),last:g.clone(),spring:new No(g,3.6,.78),keyId:null,t0:-100,dur:.08,down:!1,lastActive:-100,tuckWeight:1}};this.paws={L:f(-1),R:f(1)},this.angerSprite=new dr(new Ns({map:Ha("anger"),depthTest:!1,transparent:!0})),this.angerSprite.renderOrder=45,this.angerSprite.visible=!1,this.scene.add(this.angerSprite);for(let d=0;d<3;d++){const g=new dr(new Ns({map:Ha("dizzyStar"),depthTest:!1,transparent:!0}));g.renderOrder=46,g.visible=!1,this.scene.add(g),this.dizzyStars.push(g)}this.buildTreatProp(),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored),this.applyChromaKeyState(),this.resize()}buildGamingHeadset(){const t=ls("#242934",.28,.28,"#8da4c9"),e=ls("#384050",.12,.16,"#7f8da6"),i=ls("#a2afc4",.58,.34,"#e6f0ff"),n=ls("#202530",.2,.2,"#7889a6");this.headsetShaderMats.push(t,e,i,n);const r=[],a=[],o=[],l=[],c=[],h=(F,O,D)=>{const H=new we,W=new zi().setFromEuler(new vn(O[0],O[1],O[2]));return H.compose(new C(...F),W,new C(...D)),H},u=new ln([new C(-.675,.09,-.015),new C(-.635,.33,-.068),new C(-.36,.495,-.106),new C(0,.535,-.114),new C(.36,.495,-.106),new C(.635,.33,-.068),new C(.675,.09,-.015)],!1,"centripetal"),f=new hs(u,28,.046,10,!1),d=f.attributes.position;for(let F=0;F<d.count;F++){const O=d.getZ(F),D=d.getY(F),H=oe(.18,.52,D);d.setZ(F,O-H*.012)}f.computeVertexNormals(),r.push({geo:f}),c.push(f);const g=[];for(let F=0;F<=12;F++){const O=dt(.24,.76,F/12),D=u.getPoint(O);g.push(new C(D.x*.96,D.y-.036,D.z+.012))}const x=new hs(new ln(g,!1,"centripetal"),16,.032,8,!1);a.push({geo:x}),c.push(x);for(const F of[-1,1]){const O=[u.getPoint(F<0?.02:.98),u.getPoint(F<0?.09:.91),u.getPoint(F<0?.16:.84)],D=new hs(new ln(O),8,.052,8,!1);o.push({geo:D}),c.push(D)}const m=new pn(.145,.058,12,20);m.rotateY(Math.PI/2);const p=new fi(.185,16,12),S=new pn(.155,.022,10,20);S.rotateY(Math.PI/2);const b=new pn(.112,.015,8,22);b.rotateY(Math.PI/2);const M=new He(.068,.078,.032,14);M.rotateZ(Math.PI/2);const P=new fi(.024,10,8),E=new He(.036,.042,.09,10);c.push(m,p,S,b,M,P,E);for(const F of[-1,1]){const O=h([F*.652,.045,.012],[0,F*.08,-F*.1],[1,1,1]),D=(H,W,z,J,V)=>{H.push({geo:W,matrix:O.clone().multiply(h(z,J,V))})};D(a,m,[0,0,0],[0,0,0],[.95,1.18,.94]),D(r,p,[F*.048,0,0],[0,0,0],[.56,1.12,.9]),D(o,S,[F*.068,0,0],[0,0,0],[.85,1.12,.91]),D(o,M,[F*.132,0,0],[0,0,0],[1,1.08,.92]),D(l,b,[F*.138,0,0],[0,0,0],[1,1.1,.92]),D(l,P,[F*.15,0,0],[0,0,0],[.45,1,1]),D(o,E,[F*.032,.195,-.025],[0,0,F*.16],[1,1,1])}const v=new ln([new C(-.64,-.065,.075),new C(-.585,-.148,.31),new C(-.415,-.168,.495),new C(-.235,-.132,.562)]),y=new _t(new hs(v,16,.017,8,!1),n);this.headsetGroup.add(y);const N=new fi(.032,10,8);o.push({geo:N,matrix:h([-.645,-.062,.072],[0,0,0],[1,1,1])}),c.push(N);const L=new fi(.044,12,10);a.push({geo:L,matrix:h([-.222,-.128,.568],[0,-.35,.22],[1.32,.88,.88])}),c.push(L),this.headsetGroup.add(new _t(Ei(r),t),new _t(Ei(a),e),new _t(Ei(o),i),new _t(Ei(l),this.headsetLedMat));for(const F of c)F.dispose();const I=new _t(new fi(.014,8,6),this.headsetMicLedMat);I.position.set(-.172,-.118,.588),this.headsetGroup.add(I),this.headsetGroup.visible=!1,this.headMount.add(this.headsetGroup)}makePlushPawGeo(){const t=new fi(1,18,12),e=t.attributes.position;for(let i=0;i<e.count;i++){const n=e.getX(i),r=e.getY(i),a=e.getZ(i);e.setXYZ(i,n*(1+.1*a),r<0?r*.48:r,a)}return t.computeVertexNormals(),t}radiusAtY(t){const e=at(t,0,Dr),i=this.outlineSamplePts;for(let n=0;n<i.length-1;n++){const r=i[n],a=i[n+1];if(e>=r.y&&e<=a.y||e<=r.y&&e>=a.y){const o=a.y-r.y,l=Math.abs(o)>1e-6?at((e-r.y)/o,0,1):0;return dt(r.x,a.x,l)}}return i[i.length-1].x}buildNoseGeometry(t,e){const i=Math.max(.45,Math.min(1.9,e)),n=new yi;return t==="round"?n.absellipse(0,0,.042*i,.032*i,0,Math.PI*2,!1,0):t==="wide"?(n.moveTo(-.06*i,.014*i),n.quadraticCurveTo(0,.028*i,.06*i,.014*i),n.quadraticCurveTo(.054*i,-.022*i,0,-.03*i),n.quadraticCurveTo(-.054*i,-.022*i,-.06*i,.014*i)):t==="small"?n.absellipse(0,0,.025*i,.019*i,0,Math.PI*2,!1,0):(n.moveTo(-.04*i,.011*i),n.quadraticCurveTo(0,.023*i,.04*i,.011*i),n.quadraticCurveTo(.044*i,.003*i,.011*i,-.022*i),n.quadraticCurveTo(0,-.028*i,-.011*i,-.022*i),n.quadraticCurveTo(-.044*i,.003*i,-.04*i,.011*i)),new cn(n,10)}updateMouthTube(t,e,i,n){const r=Math.max(.5,Math.min(1.8,e)),a=i-.032-n*.048,o=.064*r,l=.005*Math.max(.8,Math.sqrt(r));if(t==="smile")this.mouthTube.update((c,h)=>{const u=dt(-o*1.05,o*1.05,c),f=a+.006-.034*r*Math.sin(c*Math.PI);h.set(u,f,this.surfaceZ(u,f)+.024)},()=>l);else if(t==="flat")this.mouthTube.update((c,h)=>{const u=dt(-o*.95,o*.95,c),f=a-.008+.004*Math.sin(c*Math.PI);h.set(u,f,this.surfaceZ(u,f)+.024)},()=>l);else if(t==="open"){const c=.03*r,h=.034*r,u=a-.018*r;this.mouthTube.update((f,d)=>{const g=f*Math.PI*2,x=Math.cos(g)*c,m=u+Math.sin(g)*h;d.set(x,m,this.surfaceZ(x,m)+.024)},()=>l*1.05)}else this.mouthTube.update((c,h)=>{const u=dt(-o,o,c),f=a-.02*r*Math.sin(Math.abs(u)/Math.max(.01,o)*Math.PI);h.set(u,f,this.surfaceZ(u,f)+.024)},()=>l)}buildEyebrowsGeometry(t){if(t.eyebrowStyle==="none")return new Ye;const e=[],i=t.eyeScale,n=t.eyeAspect,a=.105-t.eyeOffsetY*.085+.136*i*n+.056,o=.095*Math.max(.75,i);for(const c of[-1,1]){const h=c*.232*t.eyeSpacing,u=new hn(12,5,this.eyebrowMat,13);t.eyebrowStyle==="thick"?u.update((f,d)=>{const g=h+c*dt(-.04,.026,f)*i,x=a+.01*Math.sin(f*Math.PI)+c*(f-.5)*.012;d.set(g,x,this.surfaceZ(g,x)+.028)},f=>(.014+.015*Math.sin(f*Math.PI))*Math.max(.75,i)):t.eyebrowStyle==="angry"?u.update((f,d)=>{const g=h+c*dt(-o,o,f),x=a+dt(-.028,.032,f);d.set(g,x,this.surfaceZ(g,x)+.028)},f=>.011+.005*Math.sin(f*Math.PI)):t.eyebrowStyle==="worried"?u.update((f,d)=>{const g=h+c*dt(-o,o,f),x=a+dt(.028,-.028,f)+.008*Math.sin(f*Math.PI);d.set(g,x,this.surfaceZ(g,x)+.028)},f=>.009+.004*Math.sin(f*Math.PI)):u.update((f,d)=>{const g=h+c*dt(-o,o,f),x=a-.008+.028*Math.sin(f*Math.PI);d.set(g,x,this.surfaceZ(g,x)+.028)},f=>.008+.003*Math.sin(f*Math.PI)),e.push({geo:u.mesh.geometry})}const l=Ei(e);for(const c of e)c.geo.dispose();return l}buildEarGeometry(t){let e;switch(t){case"round":e=[[.16,-.04],[.21,.02],[.22,.09],[.2,.16],[.155,.215],[.09,.252],[.032,.268],[0,.272]];break;case"tall":e=[[.19,-.05],[.18,.06],[.155,.18],[.12,.3],[.072,.4],[.032,.455],[.01,.472],[0,.478]];break;case"small":e=[[.18,-.04],[.165,.03],[.14,.1],[.105,.165],[.062,.215],[.026,.242],[0,.25]];break;case"wide":e=[[.28,-.05],[.26,.04],[.22,.14],[.165,.24],[.098,.32],[.04,.365],[.012,.38],[0,.386]];break;case"folded":e=[[.21,-.04],[.2,.03],[.18,.11],[.145,.19],[.098,.25],[.045,.285],[0,.295]];break;case"floppy":e=[[.08,.08],[.145,.02],[.185,-.08],[.21,-.22],[.205,-.36],[.16,-.47],[.085,-.53],[0,-.55]];break;default:e=[[.23,-.05],[.21,.03],[.18,.12],[.135,.21],[.082,.28],[.036,.322],[.012,.336],[0,.34]];break}const i=[new ut(0,e[0][1]),...e.map(([r,a])=>new ut(r,a))],n=new Hs(new Qo(i).getSpacedPoints(20),26);if(t==="folded"){const r=n.attributes.position;for(let a=0;a<r.count;a++){const o=r.getX(a),l=r.getY(a),c=r.getZ(a),h=oe(.06,.29,l),u=l-h*h*.14,f=c+h*.22;r.setXYZ(a,o,u,f)}n.computeVertexNormals()}else if(t==="floppy"){const r=n.attributes.position;for(let a=0;a<r.count;a++){const o=r.getX(a),l=r.getY(a),c=r.getZ(a),h=oe(.06,-.54,l);r.setXYZ(a,o,l,c*.82+h*.13)}n.computeVertexNormals()}return n.setAttribute("rest",n.attributes.position.clone()),n}buildWhiskersGeometry(){const t=this.currentContour.headWidth,e=this.currentContour.whiskerLength;if(e<=.01)return new Ye;const i=.38*dt(1,t,.55),n=[];for(const a of[-1,1])for(let o=0;o<3;o++){const l=new hn(8,4,this.whiskerMat,12),c=-.085-o*.048,h=a*i,u=this.surfaceZ(h,c)+.012,f=new C(h,c,u),d=new C(a*(i+.1*e),c-(.008+o*.006)*e,u-.03*e),g=new C(a*(i+.2*e),c-(.022+o*.016)*e,u-.09*e);l.update((x,m)=>{const p=1-x;m.set(p*p*f.x+2*p*x*d.x+x*x*g.x,p*p*f.y+2*p*x*d.y+x*x*g.y,p*p*f.z+2*p*x*d.z+x*x*g.z)},x=>.0042*(1-.35*x)),n.push({geo:l.mesh.geometry})}const r=Ei(n);for(const a of n)a.geo.dispose();return r}applyContourGeometry(t){const e=rl(t);this.currentContour=e,this.tailFluffy=!!t.tailFluffy;const i=[e.faceShape,e.headWidth.toFixed(3),e.jawSquareness.toFixed(3),e.earShape,e.earScale.toFixed(3),e.earSpacing.toFixed(3),e.earTilt.toFixed(3),e.eyeScale.toFixed(3),e.eyeAspect.toFixed(3),e.eyeSpacing.toFixed(3),e.eyeOffsetY.toFixed(3),e.noseShape,e.noseScale.toFixed(3),e.noseOffsetY.toFixed(3),e.mouthShape,e.mouthScale.toFixed(3),e.mouthOffsetY.toFixed(3),e.whiskerLength.toFixed(3),e.eyebrowStyle,e.blushScale.toFixed(3),e.bodyChubbiness.toFixed(3)].join("|");if(i===this.lastContourKey)return;this.lastContourKey=i;const n=e.headWidth,r=e.jawSquareness,a=e.bodyChubbiness,o=e.faceShape==="fox",l=e.faceShape==="wide",c=e.faceShape==="oval",h=[[0,0],[.46*dt(1,a,.65),.006],[.6*a,.06],[.74*a,.19],[.8*a,.43],[.76*a,.67],[.68*a,.91],[.6*dt(a,n,.25),1.12],[.57*dt(a,n,.55)*(1+r*.06-(o?.08:0)),1.32],[.65*n*(o?.9:l?1.04:1)*(1+r*.05),1.5],[.61*n*(1+r*.08)*(c?.96:1),1.69],[.52*n*(1+r*.18)*(c?.95:1),1.87],[.34*n*(1+r*.38),1.948-r*.018+(c?.025:0)],[0,Dr-r*.022+(c?.04:0)]],u=new ln(h.map(([O,D])=>new C(O,D,0)),!1,"centripetal");this.outlineSamplePts=u.getSpacedPoints(360);const f=u.getSpacedPoints(48).map(O=>new ut(Math.max(0,O.x),O.y));f[0].x=0,f[f.length-1].x=0;const d=new Hs(f,56),g=d.attributes.position;for(let O=0;O<g.count;O++){let D=g.getX(O);const H=g.getY(O);let W=g.getZ(O);if(r>.02){const z=oe(1.24,1.46,H)*(1-oe(1.9,1.97,H)),J=r*z;if(J>.005){const V=Math.hypot(D,W);if(V>1e-5){const G=Math.abs(D/V),K=Math.abs(W/V),Mt=dt(2,4.4,J),Ut=1/Math.pow(Math.pow(G,Mt)+Math.pow(K,Mt),1/Mt);D*=dt(1,Ut,.85),W*=dt(1,Ut,.72)}}}g.setXYZ(O,D,H,W*as)}d.computeVertexNormals(),d.setAttribute("rest",d.attributes.position.clone());const x=this.bodyGeo;this.bodyGeo=d,this.bodyMesh.geometry=d,x.dispose();const m=this.buildEarGeometry(e.earShape),p=this.earGeo;this.earGeo=m,this.earMountX=(e.earShape==="floppy"?.56*n+r*.055:.295*dt(1,n,.78)+r*.075+(e.earShape==="round"?.05:e.earShape==="folded"?.06:0))*e.earSpacing,this.earMountY=(e.earShape==="floppy"?.22+r*.04:.255+r*.105+(e.earShape==="round"?.068:e.earShape==="small"?.065:e.earShape==="folded"?.025:0))+(c?.028:0),this.earBaseTilt=(e.earShape==="wide"?.24:e.earShape==="round"?.3:e.earShape==="small"?.14:e.earShape==="folded"?.44:e.earShape==="floppy"?-.24:.06)+e.earTilt,this.earBaseScale=e.earScale;for(const O of this.ears)O.mesh.geometry=m,O.tilt=this.earBaseTilt,O.group.scale.set(this.earBaseScale,this.earBaseScale*1.04,this.earBaseScale);p.dispose();const S=e.eyeScale,b=e.eyeAspect;this.eyePatchRx=Gr*Math.max(1,S*1.05),this.eyePatchRy=Hr*Math.max(1,S*b*1.05);const M=.105-e.eyeOffsetY*.085,P=e.blushScale;for(const O of this.eyes){const D=O.s*.232*e.eyeSpacing,H=M,W=O.mesh.geometry;O.mesh.geometry=this.makeCurvedFacePatchGeo(D,H,this.eyePatchRx,this.eyePatchRy,.024,20),W.dispose();const z=O.blush.geometry;O.blush.geometry=this.makeCurvedFacePatchGeo(D+O.s*(.06*n),H-.155,.1*P,.056*P,.016,8),z.dispose();const J=.132*S;O.closedArcTube.update((G,K)=>{const Mt=D+dt(-J,J,G),Ut=H-.042*S*Math.sin(G*Math.PI);K.set(Mt,Ut,this.surfaceZ(Mt,Ut)+.028)},G=>.012+.005*Math.sin(G*Math.PI)),O.squintSlitTube.update((G,K)=>{const Mt=D+dt(-J,J,G),Ut=H-.012*S*Math.sin(G*Math.PI)-O.s*(G-.5)*.016*S;K.set(Mt,Ut,this.surfaceZ(Mt,Ut)+.028)},G=>.011+.004*Math.sin(G*Math.PI));const V=.128*S;O.happyArcTube.update((G,K)=>{const Mt=D+dt(-V,V,G),Ut=H-.014+.05*S*Math.sin(G*Math.PI);K.set(Mt,Ut,this.surfaceZ(Mt,Ut)+.028)},G=>.012+.005*Math.sin(G*Math.PI))}const E=-.042-e.noseOffsetY*.055;this.noseBaseY=E;const v=this.noseMesh.geometry;this.noseMesh.geometry=this.buildNoseGeometry(e.noseShape,e.noseScale),v.dispose(),this.noseMesh.position.set(0,E,this.surfaceZ(0,E)+.024);const y=-.092-e.mouthOffsetY*.048,N=Math.max(this.surfaceZ(0,y),this.surfaceZ(0,y-.06))+.03;this.yawnGroup.position.set(0,y,N),this.yowlGroup.position.set(0,y,N+.001),this.lickTongueMesh.position.set(0,-.112,this.surfaceZ(0,-.112)+.032),this.updateMouthTube(e.mouthShape,e.mouthScale,E,e.mouthOffsetY);const L=E-.034-e.mouthOffsetY*.048;this.blepMesh.position.set(0,L,this.surfaceZ(0,L-.02)+.022),this.blepMesh.scale.setScalar(e.mouthScale);const I=this.whiskerMesh.geometry;this.whiskerMesh.geometry=this.buildWhiskersGeometry(),I.dispose(),this.whiskerMesh.visible=e.whiskerLength>.01;const F=this.eyebrowMesh.geometry;this.eyebrowMesh.geometry=this.buildEyebrowsGeometry(e),F.dispose(),this.eyebrowMesh.visible=e.eyebrowStyle!=="none"}surfaceZ(t,e){const i=os+e,n=Math.max(.05,this.radiusAtY(i)),r=at(t/n,-.985,.985),a=this.currentContour.jawSquareness;if(a>.02){const o=oe(1.24,1.46,i)*(1-oe(1.9,1.97,i)),l=a*o;if(l>.005){const c=dt(2,4.4,l),h=Math.pow(Math.max(0,1-Math.pow(Math.abs(r),c)),1/c);return n*as*h}}return n*as*Math.sqrt(Math.max(0,1-r*r))}makeCurvedFacePatchGeo(t,e,i,n,r,a=16){const o=new Ve(2,2,a,a),l=o.attributes.position;for(let c=0;c<l.count;c++){const h=l.getX(c),u=l.getY(c),f=t+h*i,d=e+u*n;l.setXYZ(c,f,d,this.surfaceZ(f,d)+r)}return o.computeVertexNormals(),o.computeBoundingSphere(),o}spineWeight(t){return oe(.14,1.75,t)**1.45}sinkWeight(t){return oe(.18,Dr,t)}attachLocal(t,e){const i=this.spineWeight(t.y),n=1+this.bend.bellySwell*oe(1.3,.65,t.y)*oe(0,.25,t.y);return e.set(t.x*n+this.bend.x*i,t.y*(1-this.bend.squash*this.sinkWeight(t.y)),t.z*n+this.bend.z*i).applyMatrix4(this.catRoot.matrixWorld)}deformCatBody(){this.furSystem.setBodyDeform(this.bend.x,this.bend.z,this.bend.squash,this.bend.bellySwell,this.headRot.pitch,this.headRot.yaw,this.headRot.roll)}placeHeadAndCollar(){const t=this.spineWeight(os),e=this.sinkWeight(os);if(this.headMount.position.set(this.bend.x*t,os*(1-this.bend.squash*e),this.bend.z*t),this.headMount.rotation.set(this.headRot.pitch,this.headRot.yaw,this.headRot.roll,"YXZ"),!this.collarGroup.visible)return;const i=this.collarY-.18*at(this.headRot.pitch+.06,0,.45),n=this.radiusAtY(i)/Math.max(.05,this.collarR);this.collarGroup.scale.set(n,1,n);const r=this.spineWeight(i),a=(this.spineWeight(i+.01)-this.spineWeight(i-.01))/.02;this.collarGroup.position.set(this.bend.x*r,i*(1-this.bend.squash*this.sinkWeight(i)),this.bend.z*r);const o=at(Math.atan(this.bend.z*a)*.45,-.16,.16),l=at(-Math.atan(this.bend.x*a)*.45,-.16,.16);this.collarGroup.rotation.set(o,0,l),this.bellGroup.rotation.set(-o,0,-l)}resize(){var r,a;const t=this.canvas.parentElement,e=Math.max(1,t?t.clientWidth:this.canvas.clientWidth||640),i=Math.max(1,t?t.clientHeight:this.canvas.clientHeight||420);this.renderer.getSize(this.viewportSize),(e!==this.viewportSize.x||i!==this.viewportSize.y)&&this.renderer.setSize(e,i,!1);const n=(r=this.desktopStage)==null?void 0:r.geometry;n?this.camera.setViewOffset(n.baseWidth,n.baseHeight,-n.offsetX,-n.offsetY,e,i):((a=this.camera.view)!=null&&a.enabled&&this.camera.clearViewOffset(),this.camera.aspect=e/i,this.camera.updateProjectionMatrix()),this.lastCamKey="",n&&!this.disposed&&this.renderer.render(this.scene,this.camera)}renderSnapshot(){!this.disposed&&!this.isContextLost()&&this.renderer.render(this.scene,this.camera)}onDesktopStageCancelled(t){var e;(e=this.desktopStage)!=null&&e.owns(t)&&this.cancelHandover()}start(){this.disposed||this.rafId!==null||this.idleTimer!==null||(this.lastFrameMs=performance.now(),this.nextActiveFrameMs=0,this.directRafMs=null,this.isIdlePacing=!1,this.rafId=requestAnimationFrame(this.renderFrame))}stop(){this.isHandoverActive()&&this.cancelHandover(),this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.idleTimer!==null&&(window.clearTimeout(this.idleTimer),this.idleTimer=null),this.isIdlePacing=!1,this.nextActiveFrameMs=0,this.directRafMs=null}setGameActive(t){this.gameActive=!!t}setFpsCap(t){this.fpsCap=t===30?30:t===60?60:0}setEyeGazeMode(t){this.eyeGazeMode=t==="window"?"window":"screen"}isContextLost(){if(this.disposed)return!0;try{return this.renderer.getContext().isContextLost()}catch{return!0}}dispose(){if(!this.disposed){this.disposed=!0,this.cancelHandover(),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.stop(),this.desk.dispose(),this.scene.traverse(t=>{var n,r;const e=t;e.geometry&&e.geometry.dispose();const i=e.material;if(Array.isArray(i))for(const a of i)(n=a.map)==null||n.dispose(),a.dispose();else i&&((r=i.map)==null||r.dispose(),i.dispose())});for(const t of this.treatPouchTexCache.values())t.dispose();this.treatPouchTexCache.clear();for(const t of this.treatPureeTexCache.values())t.dispose();this.treatPureeTexCache.clear(),this.capGeoStart.dispose(),this.capGeoEnd.dispose(),cv(),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}}}setCatSkin(t){if(this.film&&this.releaseCastHandover(),this.currentSkin=t,t.id==="dafeiyu"){this.treatActive&&this.stopTreatMode();return}this.applyContourGeometry(t);const e=Kg(t,this.renderStyle);this.currentPalette=e,this.furSystem.applyPalette(e,t.spots||[]),this.desk.setAccentColors(e.accent,e.accentRight),this.desk.setStyle(this.renderStyle),this.toeMat.color.set(e.toe),this.whiskerMat.color.set(e.whisker),this.whiskerMat.opacity=e.whiskerOpacity,this.blushMat.color.set(e.blush||"#f4889e"),this.lidArcMat.color.set(e.lid),this.squintMat.color.set(e.squintLine),this.tuckLineMat.color.set(e.isDarkFur?"#b2b8c4":"#7b6e64"),this.tuckLineMat.opacity=e.isDarkFur?.36:.24;const i=!!e.nose&&this.currentContour.noseShape!=="none";this.mouthEnabled=!!e.mouth&&this.currentContour.mouthShape!=="none",this.faceGroup.visible=i||this.mouthEnabled,this.noseMesh.visible=i,this.mouthTube.mesh.visible=this.mouthEnabled,this.blepMesh.visible=this.mouthEnabled&&this.currentContour.mouthShape==="blep",e.nose&&this.noseMat.color.set(e.nose),e.mouth&&this.mouthMat.color.set(e.mouth),this.eyebrowMat.color.set(e.eyebrow||e.lid);const n=this.currentContour.pupilShape==="round"?1:this.currentContour.pupilShape==="slit"?2:this.currentContour.pupilShape==="dot"?3:this.currentContour.pupilShape==="star"?4:0,r=e.isDarkFur?"#0b0c10":e.lid;for(const a of this.eyes){const o=a.s===1&&e.rightEyeTop?e.rightEyeTop:e.eyeTop,l=a.s===1&&e.rightEyeBottom?e.rightEyeBottom:e.eyeBottom;a.mat.uniforms.uEyeTop.value.set(o),a.mat.uniforms.uEyeBottom.value.set(l),a.mat.uniforms.uPupilCol.value.set(e.pupil),a.mat.uniforms.uLashCol.value.set(r),a.mat.uniforms.uRestSquint.value=this.currentContour.eyeSquint,a.mat.uniforms.uPupilShape.value=n,a.mat.uniforms.uIs3D.value=this.renderStyle==="3d"?1:0,a.mat.uniforms.uLimbalAmt.value=e.isDarkFur?.22:.56}this.wakeRendering()}setRenderStyle(t){if(this.renderStyle===t)return;this.film&&this.cancelHandover(),this.renderStyle=t;const e=t==="3d"?1:0;for(const i of this.headsetShaderMats)i.uniforms.uIs3D.value=e;this.currentSkin&&this.setCatSkin(this.currentSkin)}isHandoverActive(){return this.film!==null}setSeatedCatVisible(t){const e=t;this.catRoot.visible=e,this.tailLimb.fill.mesh.visible=e;for(const i of this.tailLimb.caps)i.visible=e;for(const i of this.arms){i.limb.fill.mesh.visible=e;for(const n of i.limb.caps)n.visible=e;i.paw.visible=e}if(!e){this.angerSprite.visible=!1,this.treatGroup.visible=!1;for(const i of this.dizzyStars)i.visible=!1}}cancelHandover(){this.finishCastHandover(!1)}finishCastHandover(t){if(!this.film)return;const{nextSkin:e}=this.film;this.releaseCastHandover(t),this.setCatSkin(e),this.resetSeatedRestPose(),t&&(this.lastMouse=-1/0),this.lastInput=this.elapsed}releaseCastHandover(t=!1){var i;const e=this.film;e&&(this.film=null,e.player.dispose(),(i=this.desktopStage)==null||i.end(),e.yowled&&!t&&$e.stopHandoverYowl(),this.setSeatedCatVisible(!0),typeof window<"u"&&this.onDeepSleep&&window.setTimeout(()=>{var n;!this.disposed&&!this.film&&((n=this.onDeepSleep)==null||n.call(this))},2500))}handoverInterrupted(){return this.privacyMode||this.treatActive||this.peekEdge!=="none"||this.peekPreviewEdge!=="none"||this.isDragging||this.scruffAmt>.25}matchesCastView(){return this.renderStyle==="3d"&&Math.abs(this.orbitAzimuthTarget)<2&&Math.abs(this.orbitElevTarget-24.5)<2&&Math.abs(this.sOrbitAz.x)<2&&Math.abs(this.sOrbitEl.x-24.5)<2}resetSeatedRestPose(){this.catRoot.position.copy(this.homePos),this.catRoot.rotation.set(0,0,0),this.catRoot.scale.setScalar(.9),this.bend.x=0,this.bend.z=0,this.bend.squash=0,this.bend.bellySwell=0,this.headRot.pitch=-.04,this.headRot.yaw=0,this.headRot.roll=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.deformCatBody(),this.placeHeadAndCollar(),this.yawnGroup.visible=!1,this.yowlGroup.visible=!1,this.mouthTube.mesh.visible=this.mouthEnabled;const t=this.currentContour.earShape==="floppy";for(const c of this.ears)t?(c.group.rotation.z=-c.s*c.tilt,c.group.rotation.x=-.02,c.group.position.set(c.s*this.earMountX,this.earMountY,.04)):(c.group.rotation.z=-c.s*c.tilt,c.group.rotation.x=-.06,c.group.position.set(c.s*this.earMountX,this.earMountY,-.015));const e=this.currentContour.eyeScale,i=this.currentContour.eyeAspect,n=this.currentContour.pupilScale*e,r=.156*e,a=Math.max(.02,.136*e*i),o=at(.064*n,.024,r-.018),l=at(.094*n*i,.032,a-.008);for(const c of this.eyes)c.mesh.visible=!0,c.closedArc.visible=!1,c.happyArc.visible=!1,c.squintSlit.visible=!1,c.mat.uniforms.uScale.value.set(r/this.eyePatchRx,a/this.eyePatchRy),c.mat.uniforms.uTilt.value=c.s*-(.06+this.currentContour.eyeTilt),c.mat.uniforms.uPupilCenter.value.set(0,0),c.mat.uniforms.uPupilRad.value.set(o/r,l/a),c.mat.uniforms.uCross.value=0,c.mat.uniforms.uCurious.value=0,c.mat.uniforms.uDizzy.value=0;this.catRoot.updateMatrixWorld(!0);for(const c of this.arms){const h=c.s<0?this.paws.L:this.paws.R;this.tmpPawLocal.set(c.s*.24,.16,.54),this.attachLocal(this.tmpPawLocal,h.pos),h.last.copy(h.pos),h.spring.x.copy(h.pos),h.spring.v.set(0,0,0),this.attachLocal(c.shoulderLocal,c.shoulder),c.hand.copy(h.pos),c.c1.copy(c.shoulder).lerp(c.hand,.36),c.c2.copy(c.shoulder).lerp(c.hand,.72),c.limb.update((u,f)=>{const d=1-u,g=d*d,x=u*u;f.set(g*d*c.shoulder.x+3*g*u*c.c1.x+3*d*x*c.c2.x+x*u*c.hand.x,g*d*c.shoulder.y+3*g*u*c.c1.y+3*d*x*c.c2.y+x*u*c.hand.y,g*d*c.shoulder.z+3*g*u*c.c1.z+3*d*x*c.c2.z+x*u*c.hand.z)},u=>dt(.118,.082,oe(0,.88,u))*dt(1,.76,1-u*.4)),c.paw.position.set(c.hand.x,c.hand.y-.01,c.hand.z+.014),c.paw.scale.set(.12,.078,.112),c.paw.rotation.set(0,0,0)}for(let c=0;c<this.tailRestPts.length;c++)this.attachLocal(this.tailRestPts[c],this.tailCurve.points[c]);this.tailLimb.update((c,h)=>this.tailCurve.getPoint(c,h),c=>dt(.068,.044,c)*(this.tailFluffy?1.38:1)*(1-.12*Math.sin(c*Math.PI)))}transitionToSkin(t,e){var n,r;const i=e??((n=this.film)==null?void 0:n.nextSkin)??this.currentSkin;if(this.film&&this.cancelHandover(),!this.disposed&&mc(i)&&mc(t)&&i.id!==t.id&&this.matchesCastView()&&!this.handoverInterrupted()){((r=this.currentSkin)==null?void 0:r.id)!==i.id&&this.setCatSkin(i);const a=this.desktopStage,o=()=>this.canvas.height*this.camera.projectionMatrix.elements[5]/(2*this.camera.position.distanceTo(this.camAnchor)),l=new Yg(this.camAnchor,i.id,t.id,o,a?async c=>{var f;const h=await a.begin();if(((f=this.film)==null?void 0:f.player)!==c||this.disposed)return!1;const u=a.geometry;return h&&u!==null&&u.width>u.baseWidth+80?!0:"narrow"}:void 0,()=>({collar:this.collarId,headphones:this.headsetOn}));if(l.state!=="failed"){this.film={player:l,previous:i,nextSkin:t,visible:!1,yowled:!1},this.scene.add(l.mesh),this.asleep=!1,this.idleAct=null,this.lastInput=this.elapsed,$e.prewarmHandoverYowl(),this.wakeRendering();return}l.dispose()}this.setCatSkin(t),this.wakeRendering()}setCollar(t){this.collarId=t,t==="none"?this.collarGroup.visible=!1:(this.collarGroup.visible=!0,this.collarMat.color.set(ov[t]),this.placeHeadAndCollar())}setHeadphones(t){const e=!!t;e!==this.headsetOn&&(this.headsetOn=e,e&&this.sHeadset.kick(1.8),this.wakeRendering())}setTabletActive(t){const e=!!t;e!==this.desk.isTabletActive()&&(this.desk.setTabletActive(e),this.lastCamKey="",this.wakeRendering())}setGamepadActive(t){const e=!!t;e!==this.desk.isGamepadActive()&&(this.desk.setGamepadActive(e),e?(this.sDeskHop.kick(.24),this.sSquash.kick(.32)):(this.gpInputLive=!1,this.gpLastButtons=0,this.gpLastLtActive=!1,this.gpLastRtActive=!1,this.gpStickX=0,this.gpStickY=0,this.gpTailReach=0,this.gpTailHasPos=!1),this.lastCamKey="",this.wakeRendering())}onGamepadState(t){this.desk.setGamepadState(t);const e=(Number(t.buttons)||0)&65535,i=at(Number(t.lx)||0,-1,1),n=at(Number(t.ly)||0,-1,1),r=at(Number(t.rx)||0,-1,1),a=at(Number(t.ry)||0,-1,1),o=at(Number(t.lt)||0,0,1),l=at(Number(t.rt)||0,0,1),c=e!==0||Math.abs(i)>=.04||Math.abs(n)>=.04||Math.abs(r)>=.04||Math.abs(a)>=.04||o>=.04||l>=.04;this.gpInputLive=c,this.gpStickX=Math.abs(i)>=Math.abs(r)?i:r,this.gpStickY=Math.abs(n)>=Math.abs(a)?n:a;const h=e&~this.gpLastButtons,u=o>.18,f=l>.18,d=u&&!this.gpLastLtActive||f&&!this.gpLastRtActive;this.gpLastButtons=e,this.gpLastLtActive=u,this.gpLastRtActive=f,c&&(this.wake("gentle"),this.lastGamepadInput=this.elapsed,(h!==0||d)&&(this.strokes.push(this.elapsed),this.sSquash.kick(.18)),this.wakeRendering())}setKeyboardConfig(t,e,i=!1){this.desk.rebuildBoard(t,e,i),this.syncDeskFloorShadows(),this.paws.L.keyId=null,this.paws.R.keyId=null,this.tailTap.keyId=null}setTrackpad(t){this.desk.setTrackpad(t),this.lastCamKey="",this.wakeRendering()}onTrackpad(t){this.desk.pad.enabled&&(this.desk.setContacts(t),t.length&&(this.wake("abrupt"),this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed),this.wakeRendering())}setChromaKeyBg(t){const e=typeof t=="string"&&t.trim()?t.trim():null;this.chromaKeyBg=e,this.applyChromaKeyState(),this.wakeRendering()}applyChromaKeyState(){this.disposed||(this.chromaKeyBg?(this.renderer.setClearColor(new Dt(this.chromaKeyBg),1),this.catShadow.visible=!1):(this.renderer.setClearColor(0,0),this.catShadow.visible=at(this.peekAmt,0,1)<.35),this.syncDeskFloorShadows())}syncDeskFloorShadows(){const t=this.chromaKeyBg===null;this.desk.deskGroup.traverse(e=>{if(!(e instanceof _t)||!(e.geometry instanceof Ve)||e.renderOrder!==0||Math.abs(e.rotation.x+Math.PI/2)>.01||e.position.y>.01)return;const i=e.material;i instanceof Ft&&i.transparent&&!i.depthWrite&&i.map&&(e.visible=t)})}setTailKeyConfig(t,e){this.tailKeyMode=t==="custom"||t==="edge"||t==="off"?t:"smart",this.tailKeyIdSet=new Set((Array.isArray(e)?e:[]).map(i=>String(i).trim().toLowerCase()).filter(Boolean)),this.tailKeyMode==="off"&&(this.tailTap.down=!1,this.tailTap.keyId=null)}setRenderScale(t){this.renderScale=at(t,.2,2)}onPrivacyTyping(){this.privacyMode&&(this.privacyTypingAt=this.elapsed,this.sSquash.kick(.22),this.wakeRendering())}getSleepStatus(){return{asleep:this.asleep,sleepAmt:this.sleepAmt,idleSec:Math.max(0,this.elapsed-this.lastInput),sleepAfterSec:this.embedded?18:28}}setPrivacyMode(t){if(this.privacyMode=t,t){this.isHandoverActive()&&this.cancelHandover(),this.desk.releaseAllKeys(),this.paws.L.down=!1,this.paws.R.down=!1,this.tailTap.down=!1,this.isCross=!1,this.curiousUntil=-100,this.dizzyUntil=-100,this.dizzyAmt=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.resetScruffShakeDetector();for(const e of this.popups)this.scene.remove(e.sprite),e.sprite.material.dispose();this.popups.length=0}this.wakeRendering()}addOrbitDelta(t,e){this.orbitAzimuthTarget=at(this.orbitAzimuthTarget+t,-165,165),this.orbitElevTarget=at(this.orbitElevTarget+e,6,58),this.wakeRendering()}resetOrbit(){this.orbitAzimuthTarget=0,this.orbitElevTarget=24.5,this.wakeRendering()}triggerCuriousDemo(t=3.6){this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.curiousUntil=this.elapsed+t,this.sCurious.kick(2.4),this.sEars.kick(2.2)}triggerCrossDemo(){this.wake("gentle"),this.wakeAt=-100,this.curiousUntil=-100,this.idleAct=null,this.boopUntil=-100,this.boopAmt=0,this.boopCrossEye=0,this.dizzyUntil=-100,this.dizzyAmt=0,this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.chinAmt=0,this.squintAmt=0,this.dozeLidClose=0,this.annoy=1,this.lastPoke=this.elapsed,this.isCross=!0,this.crossSince=this.elapsed,this.crossHuffDir=this.cursorNdc.x>=0?-1:1,this.thumpPhase=0,this.sCross.kick(2.6),this.sEars.kick(-1.8),this.wakeRendering()}triggerSleepDemo(){this.isCross=!1,this.annoy=0,this.curiousUntil=-100,this.idleAct=null,this.asleep=!0,this.lastInput=this.elapsed-90,this.nextZ=this.elapsed+.45}triggerTailPatDemo(){if(this.privacyMode)return;this.wake("gentle"),this.wakeAt=-100,this.isCross=!1;const t=this.desk.getKeyById("enter")?"enter":"space";this.triggerTailKey(t,t==="enter"?"Enter":"Space"),window.setTimeout(()=>{this.tailTap.keyId===t&&(this.tailTap.down=!1)},180)}triggerHappyDemo(t=2.6){this.privacyMode||(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.curiousUntil=-100,this.petting=!0,this.petUntil=Math.max(this.petUntil,this.elapsed+t),this.sSquash.kick(.32),this.wakeRendering())}triggerWakeDemo(){this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.curiousUntil=-100,this.idleAct=null,this.boopUntil=-100,this.boopAmt=0,this.boopCrossEye=0,this.dizzyUntil=-100,this.dizzyAmt=0,this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.chinAmt=0,this.squintAmt=0,this.dozeLidClose=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.wakeRendering()}startIdleVignette(t,e,i=Math.random()<.5?-1:1){this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.curiousUntil=-100,this.boopUntil=-100,this.chinUntil=-100,this.dozeJoltFired=!1,this.groomSparkleFired=!1,this.kneadPhase=0,this.idleAct={kind:t,t0:this.elapsed,dur:e,side:i},this.nextIdleAct=this.elapsed+e+3.6+Math.random()*4,this.wakeRendering()}triggerDozeDemo(){this.startIdleVignette("doze",3.5)}triggerYawnDemo(){this.startIdleVignette("yawn",2.5)}triggerStretchDemo(){this.startIdleVignette("stretch",2.7)}triggerGroomDemo(){this.startIdleVignette("groom",3.4)}triggerKneadDemo(){this.startIdleVignette("knead",4)}setPeekEdge(t){const e=t==="left"||t==="right"?t:"none",i=this.peekPreviewEdge!=="none";this.peekPreviewEdge="none",e!==this.peekEdge?(this.peekEdge=e,e!=="none"?(this.peekVisualEdge=e,this.isCross=!1,this.annoy=0,this.idleAct=null,this.asleep=!1,this.sPeek.kick(1.4)):(this.sSquash.kick(.95),$e.playSoftLand()),this.wakeRendering()):i&&this.wakeRendering()}setPeekPreview(t){const e=t==="left"||t==="right"?t:"none";e!==this.peekPreviewEdge&&(this.peekPreviewEdge=e,e!=="none"&&(this.peekVisualEdge=e,this.sEars.kick(1.6)),this.wakeRendering())}getPeekEdge(){return this.peekEdge}triggerScruffDemo(t=2.6){this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.scruffDemoUntil=this.elapsed+t,this.sScruff.kick(2.6),this.sScruffSwing.kick(4.2),this.wakeRendering()}setDragging(t,e=0){const i=this.isDragging||this.elapsed<this.scruffDemoUntil;this.isDragging=!!t,t?(this.isHandoverActive()&&this.cancelHandover(),this.scruffDemoUntil=-100,this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.scruffDragVelX=at(e,-2.8,2.8),i||(this.resetScruffShakeDetector(),this.sScruff.kick(2.4),this.sScruffSwing.kick((Math.random()<.5?-1:1)*1.9)),this.wakeRendering()):(this.scruffDemoUntil=-100,this.scruffDragVelX=0,this.resetScruffShakeDetector(),i&&this.scruffAmt>.22&&this.onScruffLand(),this.wakeRendering())}updateDragVelocity(t,e=0){if(!this.isDragging)return;const i=at(t,-2.8,2.8),n=at(e,-2.8,2.8);this.scruffDragVelX=this.scruffDragVelX*.4+i*.6,this.sScruffSwing.kick(-i*2.1),this.privacyMode||this.recordScruffShake(i,n,this.elapsed),this.wakeRendering()}resetScruffShakeDetector(){this.scruffShakeXDir=0,this.scruffShakeXOpp=0,this.scruffShakeXTimes=[],this.scruffShakeYDir=0,this.scruffShakeYOpp=0,this.scruffShakeYTimes=[],this.scruffShakeLastAt=-100}recordScruffShake(t,e,i){var o;i-this.scruffShakeLastAt>.7&&(this.scruffShakeXDir=0,this.scruffShakeXOpp=0,this.scruffShakeYDir=0,this.scruffShakeYOpp=0),this.scruffShakeLastAt=i;const n=(l,c,h,u)=>{const f=Math.abs(l);if(f<.08)return{dir:c,opp:h,times:u,triggered:!1};const d=l>0?1:-1;if(c===0){const x=h+f;return x>=.8?{dir:d,opp:0,times:u,triggered:!1}:{dir:0,opp:x,times:u,triggered:!1}}if(d===c)return{dir:c,opp:Math.max(0,h-f*.5),times:u,triggered:!1};const g=h+f;if(g>=1.15){const x=u.length>0?u[u.length-1]:-100,m=u.filter(S=>i-S<=2.4);i-x>=.09&&m.push(i);const p=m.length>=3;return{dir:d,opp:0,times:p?m.slice(-2):m,triggered:p}}return{dir:c,opp:g,times:u,triggered:!1}},r=n(t,this.scruffShakeXDir,this.scruffShakeXOpp,this.scruffShakeXTimes);this.scruffShakeXDir=r.dir,this.scruffShakeXOpp=r.opp,this.scruffShakeXTimes=r.times;const a=n(e,this.scruffShakeYDir,this.scruffShakeYOpp,this.scruffShakeYTimes);this.scruffShakeYDir=a.dir,this.scruffShakeYOpp=a.opp,this.scruffShakeYTimes=a.times,(r.triggered||a.triggered)&&(this.triggerDizzyDemo(3.8),(o=this.onInteractionSync)==null||o.call(this,{kind:"emotion",emotion:"dizzy",source:"desktop"}))}triggerDizzyDemo(t=3.8){this.privacyMode||(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.boopUntil=-100,this.boopAmt=0,this.boopCrossEye=0,this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.chinAmt=0,this.squintAmt=0,this.dozeLidClose=0,this.yawnAmt=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.stretchAmt=0,this.groomAmt=0,this.kneadAmt=0,this.resetPetRub(),this.dizzyUntil=Math.max(this.dizzyUntil,this.elapsed+t),this.sRoll.kick((Math.random()<.5?-1:1)*1.45),this.sEars.kick(-1.5),this.elapsed-this.lastDizzySfxAt>2.4&&(this.lastDizzySfxAt=this.elapsed,$e.playDizzy()),this.wakeRendering())}onScruffLand(){this.elapsed<this.dizzyUntil&&(this.dizzyUntil=Math.max(this.dizzyUntil,this.elapsed+2.8)),this.sSquash.kick(1.45),this.sDeskHop.kick(.46),$e.playSoftLand();for(const t of[-1,1])this.spawnFx("dust",new C(this.homePos.x+t*.52,.1,this.homePos.z+.22),new C(t*.48,.26,.14),.15,.42)}triggerBoopDemo(){this.privacyMode||(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.chinAmt=0,this.squintAmt=0,this.dozeLidClose=0,this.dizzyUntil=-100,this.dizzyAmt=0,this.yawnAmt=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.stretchAmt=0,this.groomAmt=0,this.kneadAmt=0,this.resetPetRub(),this.boopStartAt=this.elapsed,this.boopUntil=this.elapsed+1.65,this.boopSneezeFired=!1,this.sSquash.kick(-.55),this.sPitch.kick(-1.1),this.sRoll.kick((Math.random()<.5?-1:1)*1.2),this.sEars.kick(1.8),$e.playBoopSneeze(),this.wakeRendering())}triggerChinScratchDemo(t=2.8){this.privacyMode||(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.chinUntil=Math.max(this.chinUntil,this.elapsed+t),this.nextHeartAt=Math.min(this.nextHeartAt,this.elapsed+.08),this.wakeRendering())}triggerTailPokeDemo(){if(this.privacyMode)return;this.wake("gentle"),this.wakeAt=-100,this.idleAct=null,this.curiousUntil=-100,this.tailPokeTimes=this.tailPokeTimes.filter(e=>this.elapsed-e<6),(this.tailPokeTimes.length===0||this.tailRecoil<.25)&&(this.tailLastPokeCurve=new ln(this.tailCurve.points.map(e=>e.clone()))),this.tailLastPokeAt=this.elapsed,this.tailPokeTimes.push(this.elapsed),this.sTailRecoil.kick(5),this.tailGlanceUntil=this.elapsed+1.55,this.sSquash.kick(-.35),this.sYaw.kick(1.2);const t=this.tailCurve.points[this.tailCurve.points.length-1];this.spawnFx("sparkle",new C(t.x,t.y+.14,t.z+.05),new C(.14,.34,.04),.22,.44),this.tailPokeTimes.length>=3?(this.tailPokeTimes=[],this.tailYowlStartAt=this.elapsed,this.sPitch.kick(-.65),$e.playTailFlick(!0,()=>{this.tailYowlStartAt=this.elapsed,this.wakeRendering()}),this.triggerCrossDemo()):$e.playTailFlick(!1),this.wakeRendering()}hitTestTailCurveInClientSpace(t,e,i,n,r,a=r){if(this.peekAmt>=.5)return!1;this.camera.updateMatrixWorld(!1);const o=10;let l=0,c=0,h=1/0;for(let u=0;u<=o;u++){const f=u/o;t.getPoint(f,this.tmpV1),this.tmpV1.project(this.camera);const d=n.left+(this.tmpV1.x*.5+.5)*n.width,g=n.top+(-this.tmpV1.y*.5+.5)*n.height,x=Math.hypot(e-d,i-g);if(u===o&&x<=a)return!0;if(x<h&&(h=x),u>0){const m=d-l,p=g-c,S=m*m+p*p,b=S>1e-4?at(((e-l)*m+(i-c)*p)/S,0,1):0,M=Math.hypot(e-(l+m*b),i-(c+p*b));M<h&&(h=M)}l=d,c=g}return h<=r}hitTestKeyAtClientPoint(t,e){if(this.disposed||this.privacyMode||this.desk.isGamepadActive()||this.peekAmt>.35||this.isDragging||this.film!==null)return null;const i=this.canvas.getBoundingClientRect();if(i.width<4||i.height<4)return null;const n=(t-i.left)/i.width*2-1,r=-((e-i.top)/i.height*2-1);return this.raycaster.setFromCamera(this.tmpVec2.set(n,r),this.camera),this.desk.hitTestKey(this.raycaster)}hitTestCatZoneAtClientPoint(t,e){const i=this.canvas.getBoundingClientRect();if(i.width<4||i.height<4)return null;const n=(t-i.left)/i.width*2-1,r=-((e-i.top)/i.height*2-1);if(this.raycaster.setFromCamera(new ut(n,r),this.camera),this.hitTestTailCurveInClientSpace(this.tailCurve,t,e,i,36,42)||this.tailLastPokeCurve&&this.elapsed-this.tailLastPokeAt<3&&this.hitTestTailCurveInClientSpace(this.tailLastPokeCurve,t,e,i,42,46)||this.peekAmt<.5&&this.raycaster.intersectObjects(this.tailHitMeshes,!1).length>0)return"tail";const a=this.raycaster.intersectObjects(this.petMeshes,!1);if(a.length===0)return null;this.headMount.updateMatrixWorld(!0);const o=a[0].point.clone();return this.headMount.worldToLocal(o),Math.abs(o.x)<.36&&o.y>-.26&&o.y<.26&&o.z>.02?"nose":Math.abs(o.x)<.38&&o.y<=-.2&&o.y>-.54&&o.z>.04?"chin":o.y>=-.05?"head":"body"}onCatTapAtClientPoint(t,e){const i=this.hitTestCatZoneAtClientPoint(t,e);return!i||this.privacyMode||this.applyRemoteTap(i),i}applyRemoteTap(t){!t||this.privacyMode||(t==="tail"?this.triggerTailPokeDemo():t==="nose"||t==="head"||t==="chin"?this.triggerBoopDemo():t==="body"&&(this.wake("gentle"),this.sSquash.kick(.55),this.wakeRendering()))}applyRemotePet(t,e=0){this.privacyMode||(t==="chin"?(this.chinUntil=Math.max(this.chinUntil,this.elapsed+.62),this.nextHeartAt=Math.min(this.nextHeartAt,this.elapsed+.14)):(this.petting=!0,this.petUntil=Math.max(this.petUntil,this.elapsed+.55),this.petX=at(e,-1,1),this.hadHeartyPet=!0),this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.wakeRendering())}getHitZoneScreenMarkers(){const t=this.canvas.getBoundingClientRect();if(t.width<4||t.height<4)return[];const e=o=>{const l=o.clone().project(this.camera);return{x:(l.x*.5+.5)*t.width,y:(-l.y*.5+.5)*t.height}};this.headMount.updateMatrixWorld(!0);const i=new C(0,-.03,.5).applyMatrix4(this.headMount.matrixWorld),n=new C(0,-.34,.44).applyMatrix4(this.headMount.matrixWorld),r=new C(0,.28,.36).applyMatrix4(this.headMount.matrixWorld),a=this.tailCurve.points[Math.min(4,this.tailCurve.points.length-1)].clone();return[{zone:"head",...e(r)},{zone:"nose",...e(i)},{zone:"chin",...e(n)},{zone:"tail",...e(a)}]}onKeyDown(t,e=!1,i=!1){if(this.privacyMode){e||(this.sSquash.kick(.25),this.wakeRendering());return}const n=this.desk.resolveKey(t);if(!n||(i&&!e&&(this.lastMouse=-100,this.leftMouseDown=!1),this.wake(e?"gentle":"abrupt"),e))return;if(this.lastKey=this.elapsed,this.strokes.push(this.elapsed),this.strokes.filter(f=>this.elapsed-f<.18).length>=4&&this.pokeAnnoy(.32),this.tailKeyMode==="custom"?this.tailKeyIdSet.has(n.spec.id):!this.isCross&&this.tailKeyMode!=="off"&&(this.desk.isRightEdgeTailKey(n.spec.id)||this.tailKeyMode==="smart"&&(n.spec.id==="space"||n.spec.id==="enter"))){this.triggerTailKey(n.spec.id,n.spec.bubble||n.spec.label||n.spec.id);return}const o=this.isMousing(),l=n.x<.05,c=o?"R":l?"L":"R",h=this.paws[c];h.from.copy(h.pos),h.keyId=n.spec.id,h.t0=this.elapsed,h.lastActive=this.elapsed;const u=this.desk.keyTopWorld(n.spec.id,this.tmpV1);h.dur=at(h.pos.distanceTo(u)*.085,.048,.095),h.down=!0,this.desk.setKeyDown(n.spec.id,!0),this.sSquash.kick(.32),this.sPitch.kick(.75),this.showKeyBubbles&&this.spawnKeyPopup(n.spec.id,n.spec.bubble||n.spec.label||n.spec.id,h.side)}onKeyUp(t){const e=this.desk.resolveKey(t);if(e){this.tailTap.keyId===e.spec.id&&(this.tailTap.down=!1),this.desk.setKeyDown(e.spec.id,!1),this.paws.L.keyId===e.spec.id&&(this.paws.L.down=!1),this.paws.R.keyId===e.spec.id&&(this.paws.R.down=!1);for(const i of this.popups)i.keyId===e.spec.id&&i.upAt===null&&(i.upAt=this.elapsed);this.wakeRendering()}}onGlobalMouseMove(t,e){this.embedded||(this.hasGlobalScreenCursor=!0);const i=Math.hypot(t-this.lastMouseNX,e-this.lastMouseNY),n=this.asleep||this.sleepAmt>.35?.006:.0028;if(i<n||(this.lastMouseNX=t,this.lastMouseNY=e,this.cursorActiveAt=this.elapsed,(this.elapsed-this.lastKey<.5||this.paws.L.down||this.paws.R.down)&&i<.015))return;this.wake("abrupt");const a=this.elapsed-this.lastSampleT;if(this.lastSampleX!==null&&this.lastSampleY!==null&&a>0&&a<=.14){const o=Math.hypot(t-this.lastSampleX,e-this.lastSampleY);o>.0015&&o<.45&&this.pointerSamples.push({t:this.elapsed,dist:o})}this.lastSampleX=t,this.lastSampleY=e,this.lastSampleT=this.elapsed,this.desk.setMouseNormalized(at(t,0,1),at(e,0,1)),this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed}resetPetRub(){this.petStrokePrevX=null,this.petStrokePrevY=null,this.petStrokeDirX=0,this.petStrokeDirY=0,this.petStrokeTravel=0,this.petStrokeCount=0}advancePetRub(t,e,i,n){if(this.elapsed-this.petStrokeLastT>.45&&this.resetPetRub(),this.petStrokeLastT=this.elapsed,this.petStrokePrevX===null||this.petStrokePrevY===null)return this.petStrokePrevX=t,this.petStrokePrevY=e,!1;const r=t-this.petStrokePrevX,a=e-this.petStrokePrevY,o=Math.hypot(r,a);if(this.petStrokePrevX=t,this.petStrokePrevY=e,o<i*.08||o>n)return this.petStrokeCount>=1;const l=r/o,c=a/o;return this.petStrokeDirX===0&&this.petStrokeDirY===0?(this.petStrokeDirX=l,this.petStrokeDirY=c,this.petStrokeTravel=o):l*this.petStrokeDirX+c*this.petStrokeDirY>.25?(this.petStrokeTravel+=o,this.petStrokeTravel>=i*5.2&&(this.petStrokeCount+=1,this.petStrokeTravel=i)):this.petStrokeTravel>=i?(this.petStrokeCount+=1,this.petStrokeDirX=l,this.petStrokeDirY=c,this.petStrokeTravel=o):(this.petStrokeDirX=l,this.petStrokeDirY=c,this.petStrokeTravel=o),this.petStrokeCount>=1}onWindowCursor(t,e,i){var a,o;const n=Math.hypot(t-this.lastCursorRelX,e-this.lastCursorRelY);this.lastCursorRelX=t,this.lastCursorRelY=e,this.cursorOverCat=i;const r=this.peekEdge!=="none"&&i;r!==this.peekHoveredNow&&(this.peekHoveredNow=r,this.wakeRendering()),n>.0015&&(this.cursorNdc.set(at(t*2-1,-1.6,1.6),at(1-e*2,-1.4,1.4)),this.cursorActiveAt=this.elapsed,this.wakeRendering()),i&&!this.privacyMode&&!this.leftMouseDown&&!this.rightMouseDown&&this.elapsed>=this.boopUntil&&n>.004?this.advancePetRub(t,e,.032,.28)&&(e>=.44&&e<=.62&&t>=.36&&t<=.64?(this.chinUntil=Math.max(this.chinUntil,this.elapsed+.52),this.nextHeartAt=Math.min(this.nextHeartAt,this.elapsed+.14),(a=this.onInteractionSync)==null||a.call(this,{kind:"pet",zone:"chin"})):(this.petting=!0,this.petUntil=this.elapsed+.36,this.petX=at(this.cursorNdc.x*2,-1,1),this.hadHeartyPet=!0,(o=this.onInteractionSync)==null||o.call(this,{kind:"pet",zone:"head",petX:this.petX})),this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0):i||this.resetPetRub()}onMouseDown(t,e){this.desk.pad.enabled&&this.desk.pad.press(e),this.wake("abrupt"),this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed,t==="left"&&(this.leftMouseDown=!0),t==="right"&&(this.rightMouseDown=!0),t==="middle"&&this.desk.pulseScrollWheel(),this.sSquash.kick(.24)}onMouseUp(t){t==="left"&&(this.leftMouseDown=!1),t==="right"&&(this.rightMouseDown=!1)}onMouseWheel(t=0){this.wake("abrupt"),this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed,this.desk.pulseScrollWheel(t)}onPointerMove(t,e,i,n){var d,g;const r=this.canvas.getBoundingClientRect();if(r.width<4||r.height<4)return!1;const a=(t-r.left)/r.width,o=(e-r.top)/r.height;this.cursorNdc.set(a*2-1,-(o*2-1)),this.cursorActiveAt=this.elapsed,this.wakeRendering();const l=t/1440,c=e/1440,h=this.elapsed-this.lastSampleT;if(this.lastSampleX!==null&&this.lastSampleY!==null&&h>0&&h<=.14){const x=Math.hypot(l-this.lastSampleX,c-this.lastSampleY);x>.0015&&x<.45&&this.pointerSamples.push({t:this.elapsed,dist:x})}this.lastSampleX=l,this.lastSampleY=c,this.lastSampleT=this.elapsed,i&&(this.desk.setMouseNormalized(at(a,0,1),at(o,0,1)),this.elapsed-this.lastKey>.45&&(this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed));let u=!1,f=!1;if(this.peekHoveredNow=!1,i&&n&&!this.leftMouseDown&&!this.rightMouseDown&&!this.isDragging){this.hitTestTailCurveInClientSpace(this.tailCurve,t,e,r,28,32)&&(u=!0),this.raycaster.setFromCamera(this.cursorNdc,this.camera);const x=this.raycaster.intersectObjects(this.petMeshes,!1);if(x.length>0&&(this.peekAmt>.35||x[0].point.y>=.92)){this.headMount.updateMatrixWorld(!0);const m=x[0].point.clone();this.headMount.worldToLocal(m),this.peekAmt>.35&&(this.peekHoveredNow=!0),Math.abs(m.x)<.36&&m.y<=-.16&&m.y>-.52&&m.z>.04?(u=!0,f=!0,this.elapsed>=this.boopUntil&&this.advancePetRub(t,e,12,90)&&(this.chinUntil=Math.max(this.chinUntil,this.elapsed+.45),this.nextHeartAt=Math.min(this.nextHeartAt,this.elapsed+.14),this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,(d=this.onInteractionSync)==null||d.call(this,{kind:"pet",zone:"chin"}))):(this.peekAmt>.35||x[0].point.y>=1.15)&&(u=!0,f=!0,this.elapsed>=this.boopUntil&&this.advancePetRub(t,e,12,90)&&(this.petting=!0,this.petUntil=this.elapsed+.36,this.petX=at(this.cursorNdc.x*2.5,-1,1),this.hadHeartyPet=!0,this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,(g=this.onInteractionSync)==null||g.call(this,{kind:"pet",zone:"head",petX:this.petX})))}}return f||this.resetPetRub(),u}getStateSummary(){var n,r,a,o,l,c;const t=this.peekPreviewEdge!=="none",e=!t&&(this.isDragging||this.elapsed<this.scruffDemoUntil||this.scruffAmt>.35);return{mood:this.privacyMode?"隐私防偷窥 🙈":t?this.peekVisualEdge==="left"?"松手贴左边偷看 👀":"松手贴右边偷看 👀":this.dizzyAmt>.15?"被晃晕啦 😵‍💫":e?"被拎起后颈皮 🫳":this.peekAmt>.45?this.peekVisualEdge==="left"?"左侧贴边偷看 👀":"右侧贴边偷看 👀":this.boopAmt>.15?"戳鼻头斗鸡眼 🤧":this.isCross?"生气飞机耳 💢":this.tailGlanceAmt>.25?"被戳尾巴警惕 ⚡":this.chinAmt>.25?"挠下巴超享受 💛":this.sleepAmt>.5?"打瞌睡 Zzz":((n=this.idleAct)==null?void 0:n.kind)==="doze"?"点头钓鱼犯困 😵‍💫":((r=this.idleAct)==null?void 0:r.kind)==="yawn"?"打哈欠 🥱":((a=this.idleAct)==null?void 0:a.kind)==="stretch"?"伸大懒腰 🐱":((o=this.idleAct)==null?void 0:o.kind)==="groom"?"舔爪洗脸 🐾":((l=this.idleAct)==null?void 0:l.kind)==="knead"?"键盘踩奶 🍞":this.elapsed<this.curiousUntil?"好奇大圆瞳 ✨":this.petting?"被摸头呼噜中 💛":this.desk.isGamepadActive()&&(this.gpInputLive||this.elapsed-this.lastGamepadInput<3.5)?"手柄开黑中 🎮":"平静待机 3D 🐾",activeIdle:((c=this.idleAct)==null?void 0:c.kind)??null,peekEdge:this.peekEdge,orbitAz:Math.round(this.orbitAzimuthTarget),orbitEl:Math.round(this.orbitElevTarget),collar:this.collarId,style:this.renderStyle}}startTreatMode(t){var e;((e=this.currentSkin)==null?void 0:e.id)!=="dafeiyu"&&(this.isHandoverActive()&&this.cancelHandover(),t&&(this.treatFlavor=t,this.applyTreatFlavorMaterials()),this.wake("gentle"),this.isCross=!1,this.annoy=0,this.idleAct=null,this.treatActive=!0,this.treatAmount=1,this.treatPhase="tracking",this.treatNearTime=0,this.treatSwatUntil=-100,this.treatAfterglowUntil=-100,this.treatLastLickCycle=Math.floor(this.treatLickPhase/(Math.PI*2)),this.treatNextHeartAt=this.elapsed+.25,this.computeTreatMouthWorld(),this.treatGoalPos.set(this.treatMouthWorld.x+.72,this.treatMouthWorld.y+.14,this.treatMouthWorld.z+.28),this.treatPopScale<.05&&this.treatPos.copy(this.treatGoalPos),this.wakeRendering(),this.emitTreatStatus(!0))}stopTreatMode(){this.treatActive=!1,this.treatAutoDemo=!1,this.treatSqueezing=!1,this.treatHasPointer=!1,this.treatPhase="idle",this.treatNearTime=0,this.treatSwatUntil=-100,this.treatAfterglowUntil=-100,this.wakeRendering(),this.emitTreatStatus(!0)}setTreatFlavor(t){this.treatFlavor=t,this.applyTreatFlavorMaterials(),this.emitTreatStatus(!0)}setTreatPointer(t,e,i){this.treatPointerClientX=t,this.treatPointerClientY=e,this.treatHasPointer=!0,this.treatSqueezing=!!i,this.treatActive&&(this.lastInput=this.elapsed,this.wakeRendering())}setTreatAutoDemo(t){const e=!!t;this.treatAutoDemo=e,this.treatAutoStartMs=performance.now(),e&&(!this.treatActive||this.treatPhase==="idle"||this.treatPhase==="afterglow")&&this.startTreatMode(this.treatFlavor),this.wakeRendering(),this.emitTreatStatus(!0)}getTreatStatus(){return{active:this.treatActive,phase:this.treatPhase,amount:at(this.treatAmount,0,1),flavor:this.treatFlavor,fedCount:this.treatFedCount,autoDemo:this.treatAutoDemo}}emitTreatStatus(t=!1){if(!this.onTreatUpdate)return;const e=performance.now();!t&&e-this.treatLastEmitMs<65||(this.treatLastEmitMs=e,this.onTreatUpdate(this.getTreatStatus()))}getTreatPouchTexture(t){let e=this.treatPouchTexCache.get(t);return e||(e=pv(t),this.treatPouchTexCache.set(t,e)),e}getTreatPureeTexture(t){let e=this.treatPureeTexCache.get(t);return e||(e=mv(t),this.treatPureeTexCache.set(t,e)),e}buildTreatProp(){const t=Vr[this.treatFlavor],e=this.getTreatPouchTexture(this.treatFlavor),i=this.getTreatPureeTexture(this.treatFlavor),n=gv();this.treatBodyMat=Va(e,.22,.16,t.pouchBase,34),this.treatPureeMat=Va(i,.3,.18,t.pureeHighlight,22);const r=ls("#d5dce5",.44,.22,"#f5f8fc"),a=ls("#695446",.08,.05,"#8a705d"),o=Va(n,.48,.24,"#eef3f9",26);this.headsetShaderMats.push(this.treatBodyMat,this.treatPureeMat,r,a,o);const l=new fi(.048,18,14);l.scale(1.26,.88,.88);const c=new fi(.036,16,12);c.scale(1.12,.96,.92),c.translate(.024,.01,.008);const h=Ei([{geo:l},{geo:c}]);l.dispose(),c.dispose(),this.treatPureeMesh=new _t(h,this.treatPureeMat),this.treatPureeMesh.position.set(-.014,0,0),this.treatPureeMesh.renderOrder=32;const u=new He(.068,.042,.072,20);u.rotateZ(-Math.PI/2),u.scale(1,1,.46),this.treatNozzleMesh=new _t(u,r),this.treatNozzleMesh.position.set(.042,0,0),this.treatNozzleMesh.renderOrder=31;const f=new ps(.036,14);f.rotateY(-Math.PI/2),f.scale(1,1,.48);const d=new _t(f,a);d.position.set(.005,0,0),d.renderOrder=31;const g=new He(.088,.07,1,24);g.rotateY(Math.PI),g.rotateZ(-Math.PI/2),g.translate(.5,0,0),g.scale(1,1,.44),this.treatBodyMesh=new _t(g,this.treatBodyMat),this.treatBodyMesh.position.set(.076,0,0),this.treatBodyMesh.renderOrder=30;const x=new He(.028,.028,.195,16);this.treatRolledMesh=new _t(x,o),this.treatRolledMesh.position.set(.68,0,0),this.treatRolledMesh.renderOrder=31,this.treatGroup.add(this.treatPureeMesh,d,this.treatNozzleMesh,this.treatBodyMesh,this.treatRolledMesh),this.treatGroup.visible=!1,this.scene.add(this.treatGroup)}applyTreatFlavorMaterials(){const t=Vr[this.treatFlavor];this.treatBodyMat&&(this.treatBodyMat.uniforms.uMap.value=this.getTreatPouchTexture(this.treatFlavor),this.treatBodyMat.uniforms.uRim.value.set(t.pouchBase),this.treatPureeMat.uniforms.uMap.value=this.getTreatPureeTexture(this.treatFlavor),this.treatPureeMat.uniforms.uRim.value.set(t.pureeHighlight))}computeTreatMouthWorld(){this.headMount.updateMatrixWorld(!1);const t=this.surfaceZ(0,-.105)+.06;this.treatMouthWorld.set(0,-.105,t).applyMatrix4(this.headMount.matrixWorld)}updateTreatState3D(t,e){if(!this.treatActive){this.treatPopScale+=(0-this.treatPopScale)*Jt(14,t),this.treatPopScale<.005&&(this.treatPopScale=0),this.treatLickAmt+=(0-this.treatLickAmt)*Jt(14,t),this.treatHugAmt+=(0-this.treatHugAmt)*Jt(12,t),this.treatBlissAmt+=(0-this.treatBlissAmt)*Jt(9,t),this.treatImpatientAmt+=(0-this.treatImpatientAmt)*Jt(12,t),this.treatPopScale<=.005&&(this.treatGroup.visible=!1);return}if(this.privacyMode||this.peekEdge!=="none"){this.stopTreatMode();return}this.lastInput=e,this.computeTreatMouthWorld();const i=this.treatMouthWorld.z+.16,n=this.treatMouthWorld.y+.052;let r=this.treatSqueezing;if(this.treatAutoDemo){const b=(performance.now()-this.treatAutoStartMs)/1e3;if(this.treatPhase==="afterglow")r=!1;else if(b<.85){const M=b/.85;this.treatGoalPos.set(this.treatMouthWorld.x+(.68+Math.sin(M*Math.PI*2)*.16),n+.08+Math.cos(M*Math.PI*2)*.12,i+.05),r=!1}else if(b<1.25){const M=oe(.85,1.25,b);this.treatGoalPos.set(dt(this.treatMouthWorld.x+.68,this.treatMouthWorld.x+.01,M),dt(n+.2,n,M),dt(i+.05,i,M)),r=!1}else{const M=Math.sin(this.treatLickPhase*.25)*.016;this.treatGoalPos.set(this.treatMouthWorld.x+.01+M,n,i),r=!0}}else if(this.treatHasPointer){const b=this.canvas.getBoundingClientRect();if(b.width>4&&b.height>4){const M=at((this.treatPointerClientX-b.left)/b.width*2-1,-1.05,1.05),P=at(1-(this.treatPointerClientY-b.top)/b.height*2,-1.05,1.05);this.treatNdc.set(M,P),this.camera.updateMatrixWorld(!1),this.raycaster.setFromCamera(this.treatNdc,this.camera),this.treatPlane.constant=-i,this.raycaster.ray.intersectPlane(this.treatPlane,this.treatHit)&&this.treatGoalPos.set(at(this.treatHit.x,this.treatMouthWorld.x-1.55,this.treatMouthWorld.x+1.55),at(this.treatHit.y,.32,this.treatMouthWorld.y+.72),i)}}const a=this.treatPhase,l=Math.hypot(this.treatGoalPos.x-this.treatMouthWorld.x,this.treatGoalPos.y-n)<.62;if(this.treatPhase==="afterglow"){if(e>=this.treatAfterglowUntil)if(this.treatAutoDemo)this.treatAmount=1,this.treatPhase="tracking",this.treatAutoStartMs=performance.now(),this.treatNearTime=0;else{this.stopTreatMode();return}}else if(l&&r&&this.treatAmount>.001){this.treatPhase="licking",this.treatNearTime=0,this.treatSwatUntil=-100,this.treatGoalPos.x=dt(this.treatGoalPos.x,this.treatMouthWorld.x+.01,.72),this.treatGoalPos.y=dt(this.treatGoalPos.y,n,.76),this.treatGoalPos.z=i,this.treatAmount=Math.max(0,this.treatAmount-t*.235),this.treatLickPhase=(this.treatLickPhase+t*15.8)%(Math.PI*200);const b=Math.floor(this.treatLickPhase/(Math.PI*2));if(b!==this.treatLastLickCycle&&(this.treatLastLickCycle=b,$e.playTreatLick(),this.sSquash.kick(.14)),e>=this.treatNextHeartAt){this.treatNextHeartAt=e+.36+Math.random()*.2;const M=Math.random()<.5?-1:1,P=new C(this.treatMouthWorld.x+M*(.34+Math.random()*.16),this.treatMouthWorld.y+.18+Math.random()*.12,this.treatMouthWorld.z+.14);this.spawnFx("heart",P,new C(M*.1,.46,.02),.22,1.35)}if(this.treatAmount<=.001){this.treatAmount=0,this.treatPhase="afterglow",this.treatAfterglowUntil=e+2.55,this.treatFedCount+=1,$e.playTreatFinish(),this.sSquash.kick(-.36);for(const M of[-1,0,1])this.spawnFx(M===0?"sparkle":"heart",new C(this.treatMouthWorld.x+M*.34,this.treatMouthWorld.y+.24+(M===0?.14:0),this.treatMouthWorld.z+.16),new C(M*.24,.54,.05),M===0?.26:.24,1.45);this.emitTreatStatus(!0)}}else l?(this.treatNearTime+=t,this.treatNearTime>3&&e>this.treatSwatUntil+1.4&&(this.treatSwatUntil=e+.95,this.treatSwatSide=this.treatGoalPos.x<this.treatMouthWorld.x?-1:1,this.treatNearTime=1.2,$e.playTreatSwat(),this.sSquash.kick(.28),this.spawnFx("sparkle",new C(this.treatPos.x,this.treatPos.y+.12,this.treatPos.z+.06),new C(this.treatSwatSide*.2,.28,.04),.19,.55)),this.treatPhase=e<this.treatSwatUntil?"impatient":"approach"):(this.treatNearTime=Math.max(0,this.treatNearTime-t*1.4),this.treatPhase=e<this.treatSwatUntil?"impatient":"tracking");this.treatPhase==="afterglow"?this.treatLickPhase=(this.treatLickPhase+t*7.8)%(Math.PI*200):this.treatPhase!=="licking"&&(this.treatPawBouncePhase=(this.treatPawBouncePhase+t*(this.treatPhase==="approach"?9.5:6.4))%(Math.PI*2),this.treatSniffPhase=(this.treatSniffPhase+t*13)%(Math.PI*2));const c=this.treatPhase==="licking",h=this.treatPhase==="afterglow",u=this.treatPhase==="impatient";this.treatLickAmt+=((c?1:0)-this.treatLickAmt)*Jt(c?18:12,t),this.treatHugAmt+=((c?1:0)-this.treatHugAmt)*Jt(c?14:10,t),this.treatBlissAmt+=((c||h?1:0)-this.treatBlissAmt)*Jt(12,t),this.treatImpatientAmt+=((u?1:0)-this.treatImpatientAmt)*Jt(16,t);const f=h?0:1;if(this.treatPopScale+=(f-this.treatPopScale)*Jt(f?18:14,t),this.treatPos.lerp(this.treatGoalPos,Jt(c?24:20,t)),u){const b=Math.sin(at((this.treatSwatUntil-e)/.95,0,1)*Math.PI);this.treatPos.x+=this.treatSwatSide*b*.04}const d=this.treatPos.x<this.treatMouthWorld.x-.14?-1:1;this.treatDirVec.set(d*.8,-.5,.32).normalize();const g=-this.treatDirVec.y*d,x=this.treatDirVec.x*d,m=Math.sin(this.treatLickPhase)*.014,p=.24,S=.36;d>0?(this.treatGripL.set(this.treatPos.x+this.treatDirVec.x*p-g*.105-.015,this.treatPos.y+this.treatDirVec.y*p-x*.105+.02+m,this.treatPos.z+this.treatDirVec.z*p+.075),this.treatGripR.set(this.treatPos.x+this.treatDirVec.x*S+g*.135+.02,this.treatPos.y+this.treatDirVec.y*S+x*.135-m,this.treatPos.z+this.treatDirVec.z*S+.075)):(this.treatGripL.set(this.treatPos.x+this.treatDirVec.x*S-g*.135-.02,this.treatPos.y+this.treatDirVec.y*S-x*.135+m,this.treatPos.z+this.treatDirVec.z*S+.075),this.treatGripR.set(this.treatPos.x+this.treatDirVec.x*p+g*.105+.015,this.treatPos.y+this.treatDirVec.y*p+x*.105+.02-m,this.treatPos.z+this.treatDirVec.z*p+.075)),(a!==this.treatPhase||c)&&this.emitTreatStatus(a!==this.treatPhase)}syncTreatPropTransform(){if(this.treatPopScale<=.008){this.treatGroup.visible=!1;return}this.treatGroup.visible=!0,this.treatGroup.position.copy(this.treatPos),this.treatQuat.setFromUnitVectors(this.treatXAxis,this.treatDirVec),this.treatGroup.quaternion.copy(this.treatQuat),this.treatGroup.scale.setScalar(this.treatPopScale);const t=at(this.treatAmount,.12,1),e=.24+t*.52;this.treatBodyMesh.scale.set(e,1,1),this.treatRolledMesh.position.x=.076+e+.014;const i=1+(1-t)*.62;this.treatRolledMesh.scale.set(i,1,i);const n=this.treatPhase==="licking",r=n?.5+.5*Math.sin(this.treatLickPhase):0,a=this.treatAmount>.01?n?1.08+.24*(1-r):this.treatSqueezing?1.18:.82:.01;this.treatPureeMesh.scale.setScalar(a),this.treatPureeMesh.visible=this.treatAmount>.01}wakeRendering(){this.idleTimer===null||!this.isIdlePacing||(window.clearTimeout(this.idleTimer),this.idleTimer=null,this.isIdlePacing=!1,this.rafId=requestAnimationFrame(this.renderFrame))}wake(t="gentle"){const e=this.elapsed,i=this.asleep,n=i||this.sleepAmt>=.45||e-this.wakeAt<1.2;this.lastInput=e,this.scruffDemoUntil=-100,this.yawnDoneThisIdle=!1,this.dozeDoneThisIdle=!1,this.wakeRendering(),i&&(this.asleep=!1,this.wakeAt=e,this.sSquash.kick(-1.1)),t==="abrupt"&&n&&!this.privacyMode&&!this.petting&&!this.isCross&&(this.isCross=!0,this.crossSince=e,this.crossHuffDir=this.cursorNdc.x>=0?-1:1,this.thumpPhase=0,this.curiousUntil=-100,this.idleAct=null,this.annoy=Math.max(this.annoy,.44),this.lastPoke=e-1.2,this.wakeAt=-100)}isMousing(){return!this.privacyMode&&!this.asleep&&(this.leftMouseDown||this.rightMouseDown||this.desk.pad.enabled&&this.desk.pad.points.length>0||this.elapsed-this.lastMouse<1.35)}pokeAnnoy(t){this.annoy=Math.min(1,this.annoy+t),this.lastPoke=this.elapsed}triggerTailKey(t,e){this.tailTap.keyId=t,this.tailTap.from=this.tailTap.reach,this.tailTap.t0=this.elapsed,this.tailTap.dur=.135,this.tailTap.down=!0,this.tailTap.landAt=this.elapsed,this.desk.setKeyDown(t,!0),this.sSquash.kick(.24),this.showKeyBubbles&&this.spawnKeyPopup(t,e,1),window.setTimeout(()=>{this.tailTap.down||this.desk.setKeyDown(t,!1)},170)}spawnKeyPopup(t,e,i){if(this.peekAmt>.35||this.desk.isGamepadActive())return;const n=e.length>6?e.slice(0,6):e,{tex:r,aspect:a}=hv(n),o=new Ns({map:r,transparent:!0,depthTest:!1}),l=new dr(o),c=.25,h=c*a;l.scale.set(h,c,1),l.renderOrder=40;const u=this.desk.keyTopWorld(t,this.tmpV2);if(l.position.set(u.x,u.y+.14,u.z),this.scene.add(l),this.popups.push({keyId:t,sprite:l,baseW:h,baseH:c,t0:this.elapsed,upAt:null,side:i}),this.popups.length>5){const f=this.popups.shift();this.scene.remove(f.sprite),f.sprite.material.dispose()}}spawnFx(t,e,i,n,r){const a=new Ns({map:Ha(t),transparent:!0,depthTest:!1}),o=new dr(a);o.position.copy(e),o.scale.set(n,n,1),o.renderOrder=44,this.scene.add(o),this.fxList.push({sprite:o,kind:t,vel:i,t0:this.elapsed,dur:r,size:n,baseX:e.x})}spawnSlamFx(){this.lastSlam=this.elapsed,this.sDeskHop.kick(.7),this.sSquash.kick(.32);const t=this.tailCurve.points[this.tailCurve.points.length-1];this.spawnFx("bang",new C(t.x,t.y+.08,t.z+.04),new C(0,.08,0),.34,.22);for(const e of[-1,1])this.spawnFx("dust",new C(t.x+e*.07,t.y+.05,t.z+.06),new C(e*.45,.36,.16),.13,.38)}frustumEdgeX(t,e,i){this.tmpMat4.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);const n=this.tmpMat4.elements,r=n[0]-t*n[3];return Math.abs(r)<1e-6?this.camAnchor.x:((t*n[7]-n[4])*e+(t*n[11]-n[8])*i+(t*n[15]-n[12]))/r}update(t){var De,Je;this.elapsed+=t;const e=this.elapsed,i=this.sOrbitAz.step(this.orbitAzimuthTarget,t)*Math.PI/180,n=this.sOrbitEl.step(this.orbitElevTarget,t)*Math.PI/180,r=i*(1-at(this.peekAmt,0,1)),a=this.desk.getLayoutId(),o=this.desk.isTabletActive()?1:0,l=this.desk.pad.enabled&&!this.desk.isTabletActive()&&!this.desk.isGamepadActive(),c=`${l?1:0}|${r.toFixed(4)}|${n.toFixed(4)}|${a}|${o}|${this.camera.aspect.toFixed(4)}|${this.renderScale.toFixed(3)}`;if(c!==this.lastCamKey){this.lastCamKey=c;const A=a==="108"?9.7:a==="98"?8.95:8.1,ct=(a==="108"?1.98:a==="98"?1.79:1.56)+o*.12,rt=Math.tan(this.camera.fov*Math.PI/360),Zt=ct/(rt*Math.max(.55,this.camera.aspect)),Kt=Math.max(A,Zt)/Math.max(.25,this.renderScale);if(this.camera.position.set(this.camAnchor.x+Math.sin(r)*Math.cos(n)*Kt,this.camAnchor.y+Math.sin(n)*Kt,this.camAnchor.z+Math.cos(r)*Math.cos(n)*Kt),this.camera.lookAt(this.camAnchor),!((De=this.desktopStage)!=null&&De.geometry))if(l){const ge=this.camera.aspect,he=.2/ct;this.camera.setViewOffset(ge,1,-ge*he,-he/2,ge*(1+he),1+he)}else(Je=this.camera.view)!=null&&Je.enabled&&this.camera.clearViewOffset()}if(this.film){const A=this.film,ct=A.player.currentTime,rt=A.player.poll(this.gameActive||this.fpsCap===30?30:50),Zt=A.player.currentTime;if(this.handoverInterrupted())this.cancelHandover();else if(rt==="failed"||!this.matchesCastView())this.finishCastHandover(!1);else if(rt==="ended")this.finishCastHandover(!0);else if(rt==="playing"){A.visible||(this.resetSeatedRestPose(),A.visible=!0,this.setSeatedCatVisible(!1),A.player.mesh.visible=!0),this.desk.update(t,this.leftMouseDown,this.rightMouseDown,this.sDeskHop.step(0,t),0,!1),this.catShadow.visible=!1,this.updateTransientFx(t,e),$e.setPurrIntensity(0),!A.yowled&&ct>=Gg&&Zt>=Dh.cueSeconds&&(A.yowled=!0,$e.playHandoverSquabble("cat","cat","short"));return}}this.strokes=this.strokes.filter(A=>e-A<1);const h=this.strokes.length;this.excite+=(Math.min(1,h/7.5)-this.excite)*Jt(7.5,t);const u=!this.privacyMode&&this.peekPreviewEdge!=="none",f=!this.privacyMode&&!u&&(this.isDragging||e<this.scruffDemoUntil),d=!this.privacyMode&&(u||this.peekEdge!=="none"&&!f),g=u?.9:d?1:0;this.peekAmt=at(this.sPeek.step(g,t),0,1.06);const x=at(this.peekAmt,0,1),m=d&&(this.peekHoveredNow||this.petting||e<this.chinUntil)||u?1:0;this.peekHover=at(this.sPeekHover.step(m,t),0,1),!this.isDragging&&this.scruffDemoUntil>0&&e>=this.scruffDemoUntil&&(this.scruffDemoUntil=-100,this.scruffAmt>.25&&this.onScruffLand()),this.scruffAmt=at(this.sScruff.step(f?1:0,t),0,1.12);const p=at(this.scruffAmt,0,1),S=f?at(-this.scruffDragVelX*1.05+Math.sin(e*3.9)*(e<this.scruffDemoUntil?1.05:.44),-2,2):0;this.scruffSwing=at(this.sScruffSwing.step(S,t),-2.2,2.2),this.scruffDragVelX*=Math.exp(-5.5*t);const b=!this.privacyMode&&e<this.dizzyUntil;this.dizzyAmt+=((b?1:0)-this.dizzyAmt)*Jt(b?14:5.5,t),this.dizzyAmt<.004&&!b&&(this.dizzyAmt=0);const M=at(this.dizzyAmt,0,1);M>.004&&(this.dizzyPhase=(this.dizzyPhase+t*(7.2+M*3.6+Math.abs(this.scruffSwing)*2.1))%(Math.PI*2),this.dizzyWobblePhase=(this.dizzyWobblePhase+t*4.4)%(Math.PI*2),this.dizzyStarPhase=(this.dizzyStarPhase+t*3.4)%(Math.PI*2));const P=!this.privacyMode&&!f&&e<this.boopUntil,E=P?e-this.boopStartAt:-1;if(this.boopAmt+=((P?1:0)-this.boopAmt)*Jt(P?18:8,t),this.boopAmt<.004&&!P&&(this.boopAmt=0),this.boopCrossEye=P&&E>=0&&E<1.62?Math.sin(Math.min(1,E/.08)*(Math.PI*.5))*(1-Math.max(0,(E-1.18)/.44)):0,P&&E>=.42&&!this.boopSneezeFired){this.boopSneezeFired=!0,this.sSquash.kick(.85),this.sPitch.kick(1.2),this.headMount.updateMatrixWorld(!1);for(const A of[-1,0,1]){const ct=this.tmpFxPos.set(A*.08,-.05,.56).applyMatrix4(this.headMount.matrixWorld).clone();this.spawnFx("sneeze",ct,new C(A*.45,-.1+Math.random()*.12,.42),.16-Math.abs(A)*.03,.38)}}this.boopShake=P&&E>=.42&&E<.84?Math.sin((E-.42)*44)*.2*(1-(E-.42)/.42):0;const v=!this.privacyMode&&!this.isCross&&!f&&!P&&e<this.chinUntil;if(this.chinAmt+=((v?1:0)-this.chinAmt)*Jt(10,t),this.chinAmt<.004&&!v&&(this.chinAmt=0),v&&this.chinAmt>.42&&e>=this.nextHeartAt){this.nextHeartAt=e+.44+Math.random()*.24,this.headMount.updateMatrixWorld(!1);const A=Math.random()<.5?-1:1,ct=this.tmpFxPos.set(A*(.42+Math.random()*.14),.06+Math.random()*.12,.26).applyMatrix4(this.headMount.matrixWorld).clone();this.spawnFx("heart",ct,new C(A*.08,.44,.02),.22,1.45)}this.tailRecoil=at(this.sTailRecoil.step(0,t),0,1.2);const y=!this.privacyMode&&!this.isCross&&!f&&e<this.tailGlanceUntil;this.tailGlanceAmt+=((y?1:0)-this.tailGlanceAmt)*Jt(12,t),this.tailGlanceAmt<.004&&!y&&(this.tailGlanceAmt=0);const N=!this.privacyMode&&!f&&!P&&!b?Ih(e-this.tailYowlStartAt):{open:0,width:1};this.tailYowlAmt+=(N.open-this.tailYowlAmt)*Jt(38,t),this.tailYowlAmt<.004&&N.open<=0&&(this.tailYowlAmt=0),this.tailYowlWidth+=(N.width-this.tailYowlWidth)*Jt(28,t),this.updateTreatState3D(t,e);const L=this.embedded?20:28,I=e-this.lastInput,F=f||b||d||P||v||this.treatActive||this.petting||this.desk.pad.enabled&&this.desk.pad.points.length>0||this.idleAct!==null&&["doze","yawn","stretch","groom","knead"].includes(this.idleAct.kind);!this.asleep&&!this.privacyMode&&!F&&I>L&&(this.asleep=!0,this.isCross=!1,this.idleAct=null,this.nextZ=e+.9);const O=this.asleep&&!this.privacyMode&&!f&&!b?1:0;this.sleepAmt+=(O-this.sleepAmt)*Jt(O?1.5:6.5,t),this.sleepAmt<.002&&!O&&(this.sleepAmt=0),this.privacyClose+=((this.privacyMode?1:0)-this.privacyClose)*Jt(14,t),this.petting&&e>this.petUntil&&(this.petting=!1,this.hadHeartyPet&&(this.petEndedAt=e));const D=this.petting&&!this.privacyMode&&!this.isCross&&!f&&!P&&!b;this.pointerSamples=this.pointerSamples.filter(A=>e-A.t<=.22);const H=this.pointerSamples.reduce((A,ct)=>A+ct.dist,0)/.22;!this.asleep&&!this.privacyMode&&!this.isCross&&!f&&!P&&!b&&!v&&e-this.lastKey>.9&&this.pointerSamples.length>=4&&H>.92&&(this.curiousUntil=Math.max(this.curiousUntil,e+2.2));const z=!this.asleep&&!this.privacyMode&&!this.isCross&&!f&&!P&&!b&&(e<this.curiousUntil||this.treatActive&&(this.treatPhase==="tracking"||this.treatPhase==="approach")),J=at(this.sCurious.step(z?1:0,t),0,1);!this.privacyMode&&!this.asleep&&!f?(h>8.5?this.pokeAnnoy((h-8.5)*.055*t):this.isCross&&e-this.lastKey<.9&&h>=4&&(this.lastPoke=e),e-this.lastPoke>2.2&&(this.annoy=Math.max(0,this.annoy-.15*t)),!this.isCross&&this.annoy>=.62?(this.isCross=!0,this.crossSince=e,this.crossHuffDir=this.cursorNdc.x>=0?-1:1,this.thumpPhase=0,this.curiousUntil=-100,this.idleAct=null):this.isCross&&this.annoy<.26&&e-this.crossSince>3.2&&(this.isCross=!1)):(this.isCross=!1,this.annoy=Math.max(0,this.annoy-.35*t));const V=at(this.sCross.step(this.isCross?1:0,t),0,1);if(this.idleAct&&e>this.idleAct.t0+this.idleAct.dur&&(this.idleAct=null),!this.idleAct&&!this.asleep&&!this.privacyMode&&!f&&!d&&!P&&!b&&!v&&!D&&!this.treatActive&&!this.isCross&&!z){const A=new Date().getHours(),ct=A>=23||A<5,rt=this.embedded?13.5:ct?16:20.5,Zt=this.embedded?10:ct?11.5:14.5;if(this.hadHeartyPet&&e-this.petEndedAt>1.2&&e-this.petEndedAt<6)this.hadHeartyPet=!1,this.kneadPhase=0,this.idleAct={kind:"knead",t0:e,dur:3.8,side:1},this.nextIdleAct=e+5.6;else if(!this.dozeDoneThisIdle&&I>rt&&I<L-1.5)this.dozeDoneThisIdle=!0,this.dozeJoltFired=!1,this.idleAct={kind:"doze",t0:e,dur:3.5,side:Math.random()<.5?-1:1},this.nextIdleAct=e+4.8;else if(!this.yawnDoneThisIdle&&I>Zt&&I<rt)this.yawnDoneThisIdle=!0,this.idleAct={kind:"yawn",t0:e,dur:2.5,side:Math.random()<.5?-1:1},this.nextIdleAct=e+4.2;else if(e>=this.nextIdleAct&&I>2.6){const Kt=I>7.5?["tilt","ear","slowBlink","look","tail","groom","groom","stretch","knead","yawn"]:["tilt","tilt","ear","slowBlink","look","tail"],ge=Kt[Math.floor(Math.random()*Kt.length)],he={tilt:1.9,ear:.46,slowBlink:1.45,look:2.1,tail:1.1,doze:3.5,yawn:2.5,stretch:2.7,groom:3.4,knead:3.8};this.dozeJoltFired=!1,this.groomSparkleFired=!1,this.kneadPhase=0,this.idleAct={kind:ge,t0:e,dur:he[ge],side:Math.random()<.5?-1:1},this.nextIdleAct=e+he[ge]+3.2+Math.random()*4.2}}const G=this.idleAct,K=G?at((e-G.t0)/G.dur,0,1):0,Mt=G?oe(0,.25,K)*(1-oe(.7,1,K)):0;let Ut=0,et=0,wt=0,Rt=0,zt=0,Et=0,Wt=0,Ae=0,Gt=0,re=0,ue=0,st=0;if(G&&G.kind==="doze")if(K<.54){const A=K/.54,ct=A<.42?Math.sin(A/.42*Math.PI)*.45:oe(.38,1,A);Ut=Math.min(.86,.25+ct*.65),et=ct,st=G.side*.14*ct}else{this.dozeJoltFired||(this.dozeJoltFired=!0,this.sSquash.kick(-.62),this.sPitch.kick(-1.55),this.sEars.kick(2.4));const A=(K-.54)/.46;Ut=A>.72?Math.sin((A-.72)/.28*Math.PI)*.75:0,et=-.18*(1-oe(0,.35,A)),st=-G.side*.12*Math.sin(Math.min(1,A/.55)*Math.PI)}else if(G&&G.kind==="yawn")wt=oe(.06,.34,K)*(1-oe(.68,.94,K)),K>.82&&K<.96&&(st=Math.sin((K-.82)*58)*.09*(1-(K-.82)/.14));else if(G&&G.kind==="stretch")Rt=oe(.06,.28,K)*(1-oe(.74,.96,K));else if(G&&G.kind==="groom"){if(zt=oe(0,.14,K)*(1-oe(.86,1,K)),K>=.12&&K<.44){const A=(K-.12)/.32*2,ct=Math.sin(A%1*Math.PI);Et=ct,re=.16*ct,ue=G.side*.14}else if(K>=.44&&K<.84){const ct=(K-.44)/.4*2%1,rt=Math.sin(oe(.18,.78,ct)*Math.PI);G.side<0?Wt=rt:Ae=rt,ue=G.side*(-.12+Math.sin(ct*Math.PI)*.18)}else if(K>=.84&&!this.groomSparkleFired){this.groomSparkleFired=!0,this.headMount.updateMatrixWorld(!1);for(const A of[0,1]){const ct=this.tmpFxPos.set(G.side*(.44+A*.14),.16-A*.16,.32).applyMatrix4(this.headMount.matrixWorld).clone();this.spawnFx("sparkle",ct,new C(G.side*.12,.26,.04),.22-A*.04,.65)}}}else G&&G.kind==="knead"&&(Gt=oe(0,.14,K)*(1-oe(.84,1,K)),this.kneadPhase+=t*4.4);this.dozeLidClose+=(Ut-this.dozeLidClose)*Jt(12,t),this.dozeNod+=(et-this.dozeNod)*Jt(9,t),this.yawnAmt+=(wt-this.yawnAmt)*Jt(12,t),this.stretchAmt+=(Rt-this.stretchAmt)*Jt(8,t),this.groomAmt+=(zt-this.groomAmt)*Jt(12,t),this.groomLickAmt+=(Et-this.groomLickAmt)*Jt(18,t),this.groomEarPressL+=(Wt-this.groomEarPressL)*Jt(16,t),this.groomEarPressR+=(Ae-this.groomEarPressR)*Jt(16,t),this.kneadAmt+=(Gt-this.kneadAmt)*Jt(9,t);const St=(D||this.chinAmt>.25||this.kneadAmt>.3)&&!this.privacyMode&&!this.isCross&&!f&&!P;this.squintAmt+=((St?1:0)-this.squintAmt)*Jt(P?32:12,t);const gt=this.isMousing(),Nt=this.sDeskHop.step(0,t);this.desk.update(t,this.leftMouseDown,this.rightMouseDown,Nt,this.privacyClose,gt),this.desk.deskGroup.position.y=-x*1.65,this.desk.deskGroup.visible=x<.85,this.catShadow.visible=this.chromaKeyBg===null&&x<.35;const Tt=e-this.lastKey<.65||this.paws.L.down||this.paws.R.down,Qt=this.paws.L.down&&(!this.paws.R.down||this.paws.L.t0>=this.paws.R.t0)?this.paws.L:this.paws.R.down?this.paws.R:null,Ct=1-x,ee=this.desk.isGamepadActive()&&!this.asleep&&!this.privacyMode&&p<.12&&x<.25;let ie=0;if(p>.08)ie=-this.scruffSwing*.19*p;else if(d)ie=0;else if(ee)ie=at(this.gpStickX*.15,-.18,.18);else if(gt)ie=-.24;else if(Qt&&Qt.keyId){const A=this.desk.keyTopWorld(Qt.keyId,this.tmpV1);ie=at((A.x-.14)*.15,-.22,.22)}else this.tailTap.reach>.1?ie=.08*this.tailTap.reach:this.kneadAmt>.05&&(ie=Math.sin(this.kneadPhase)*.06*this.kneadAmt);const ve=p>.1?-.04*p:d?0:ee?.08+.07*this.excite:Tt?.09+.08*this.excite:J*.07+this.stretchAmt*.16+this.kneadAmt*.06+(D?-.05:0),B=(this.sleepAmt*.2+(D?.06:0)+this.dozeNod*.07-J*.04-this.yawnAmt*.06-this.stretchAmt*.12-p*.07)*Ct+(D?.025*x:0)+Math.sin(e*2)*.014;this.bend.x=this.sShift.step(ie*Ct,t)*Ct,this.bend.z=this.sHunch.step(ve*Ct,t)*Ct,this.bend.squash=this.sSquash.step(B,t),this.bend.bellySwell=(this.sleepAmt*.095+(Tt?.035:0)-p*.16-this.stretchAmt*.05)*Ct;const Le=at(p*this.scruffSwing*.21,-.38,.38),Ht=this.homePos.x+Math.sin(Le)*1.32,ye=this.homePos.y+p*.08+(1-Math.cos(Le))*.55,yt=this.homePos.z,xe=this.peekVisualEdge==="left"?-1:1,Xt=-xe,$t=this.camAnchor.y+.08,R=this.homePos.z+.35;if(x>.004){this.camera.updateMatrixWorld(!1);const A=os*this.catRoot.scale.y,ct=this.peekHover*.12,rt=this.frustumEdgeX(xe,$t,R),Zt=xe*1.28,ge=rt+Xt*(.34+ct)+Math.sin(Zt)*A,he=$t-Math.cos(Zt)*A;this.catRoot.position.set(dt(Ht,ge,x),dt(ye,he,x),dt(yt,R,x)),this.catRoot.rotation.z=dt(Le,Zt,x),this.catRoot.updateMatrixWorld(!0)}else this.catRoot.position.set(Ht,ye,yt),this.catRoot.rotation.z=Le;const w=at(this.scruffSwing,-1.6,1.6);for(const A of this.hindPaws)A.mesh.visible=x<.3,A.mesh.position.set(A.baseX*(1-p*.28)+p*w*.04,A.baseY-p*.1+Math.abs(w)*p*.015,A.baseZ+p*.05),A.mesh.rotation.x=p*.45,A.mesh.rotation.z=p*w*.14;const X=Math.tanh(this.cursorNdc.x*1.45),ht=Math.tanh(this.cursorNdc.y*1.35);let nt=X,xt=ht;if(this.eyeGazeMode==="screen"&&this.hasGlobalScreenCursor&&!this.embedded){const A=at((this.lastMouseNX-.5)*2,-1,1),ct=at((.5-this.lastMouseNY)*2,-1,1),rt=Math.tanh(A*1.15),Zt=Math.tanh(ct*(ct>0?.82:1.05)),Kt=Math.hypot(this.lastCursorRelX-.5,this.lastCursorRelY-.42),ge=this.cursorOverCat?1:1-oe(.38,.82,Kt);nt=dt(rt,X,ge),xt=dt(Zt,ht,ge)}const At=e-this.cursorActiveAt<2.5;let j=0,Q=-.03,lt=0,U=0,it=0;if(this.privacyMode)Q=.09,lt=.05;else if(this.treatActive&&this.treatPhase!=="idle"){const A=this.treatPos.x-this.treatMouthWorld.x,ct=this.treatPos.y-this.treatMouthWorld.y,rt=Math.tanh(A*1.35),Zt=Math.tanh(ct*1.45);if(this.treatPhase==="licking"){const Kt=Math.sin(this.treatLickPhase)*.068;j=at(rt*.16,-.22,.22),Q=.06+Kt,lt=Math.sin(this.treatLickPhase*.5)*.09,U=at(rt*.6,-.6,.6),it=-.35}else this.treatPhase==="afterglow"?(j=Math.sin(this.treatLickPhase*.5)*.11,Q=-.05,lt=Math.sin(this.treatLickPhase*.45)*.12,U=0,it=0):(j=at(rt*.34,-.38,.38),Q=at(-.04-Zt*.22,-.28,.2),lt=at(rt*.16,-.2,.2),U=at(rt*1.02,-1,1),it=at(Zt*.95,-1,1))}else if(this.asleep)Q=.16,lt=.08;else if(p>.15)Q=-.08,lt=-this.scruffSwing*.1*p,U=at(this.scruffSwing*.45,-.75,.75),it=.15;else if(this.chinAmt>.2)this.rub+=t*3.6,Q=-.22*this.chinAmt,lt=Math.sin(this.rub)*.11*this.chinAmt;else if(D)this.rub+=t*4.5,j=this.petX*.16,Q=-.1,lt=Math.sin(this.rub)*.14;else if(ee&&(this.gpInputLive||e-this.lastGamepadInput<2.2))j=at(this.gpStickX*.16,-.2,.2),Q=.05-this.gpStickY*.06,lt=at(this.gpStickX*.11,-.14,.14),U=at(this.gpStickX*.62,-.72,.72),it=at(-.34+this.gpStickY*.22,-.68,.25);else if(At&&(z||e-this.lastKey>.65))j=nt*(.2+J*.14),Q=-.04-xt*.14,lt=nt*(.05+J*.13),U=nt,it=xt;else if(Qt&&Qt.keyId){const A=this.desk.keyTopWorld(Qt.keyId,this.tmpV1),ct=at((A.x-.12)*.42,-1,1);j=ct*.18,Q=.04,lt=ct*.07,U=ct*.68,it=-.52}if(G){if(G.kind==="tilt"&&(lt+=G.side*.19*Mt),G.kind==="look"&&(j+=G.side*.22*Mt,U=dt(U,G.side*.85,Mt)),G.kind==="doze"&&(Q+=this.dozeNod*.3,lt+=st,K>=.54)){const A=(K-.54)/.46;U=Math.sin(Math.min(1,A/.65)*Math.PI*2)*.78,it=.12}G.kind==="yawn"&&(Q-=this.yawnAmt*.22,lt+=st),G.kind==="stretch"&&(Q-=this.stretchAmt*.16),G.kind==="groom"&&(Q+=re,lt+=ue),G.kind==="knead"&&(Q+=.06*this.kneadAmt,lt+=Math.sin(this.kneadPhase)*.08*this.kneadAmt)}this.tailGlanceAmt>.05&&(j=dt(j,.3,this.tailGlanceAmt*.82),U=dt(U,.9,this.tailGlanceAmt*.85),it=dt(it,-.32,this.tailGlanceAmt*.6)),V>.05&&(j=dt(j,this.crossHuffDir*.2,V*.65),U=dt(U,this.crossHuffDir*.72,V*.65)),this.tailYowlAmt>.02&&(Q-=this.tailYowlAmt*.1);const tt=e-this.wakeAt,bt=tt>=0&&tt<.55?Math.sin(tt*36)*.2*(1-tt/.55):0,ft=M*(1-p*.55);ft>.01&&(lt+=Math.sin(this.dizzyWobblePhase)*.2*ft,j+=Math.cos(this.dizzyWobblePhase*.5)*.14*ft,Q+=(-.04+Math.sin(this.dizzyWobblePhase*2)*.05)*ft);const pt=this.dizzyUntil-e,Yt=!f&&M>.12&&pt>0&&pt<.42?Math.sin((1-pt/.42)*Math.PI*6)*.24*(pt/.42):0;this.headRot.pitch=this.sPitch.step(Q,t),this.headRot.yaw=this.sYaw.step(j,t),this.headRot.roll=this.sRoll.step(lt,t)+bt+this.boopShake+Yt,this.deformCatBody(),this.placeHeadAndCollar();const ne=Math.max(this.yawnAmt,this.tailYowlAmt);if(ne>.04){const A=Math.min(1,ne);if(this.tailYowlAmt>this.yawnAmt){this.yawnGroup.visible=!1,this.yowlGroup.visible=!0;const Zt=(.48+.54*A)*this.tailYowlWidth,Kt=.16+.86*A;this.yowlGroup.scale.set(Zt,Kt,1)}else this.yowlGroup.visible=!1,this.yawnGroup.visible=!0,this.yawnGroup.scale.set(.45+.55*A,.14+.86*A,1);const rt=this.mouthEnabled&&ne<.09;this.mouthTube.mesh.visible=rt,this.blepMesh.visible=rt&&this.currentContour.mouthShape==="blep"}else this.yawnGroup.visible=!1,this.yowlGroup.visible=!1,this.mouthTube.mesh.visible=this.mouthEnabled,this.blepMesh.visible=this.mouthEnabled&&this.currentContour.mouthShape==="blep";const Z=this.treatPhase==="licking"?.52+.48*Math.sin(this.treatLickPhase):0,vt=this.treatPhase==="afterglow"?Math.max(0,Math.sin(this.treatLickPhase))*.72:0,kt=Math.max(Z*this.treatLickAmt,vt);if(this.groomLickAmt>.08||kt>.08){this.lickTongueMesh.visible=!0;const A=this.surfaceZ(0,-.112)+.032;if(kt>=this.groomLickAmt){const ct=.58+.62*Math.min(1,kt),rt=this.treatPhase==="afterglow"?Math.sin(this.treatLickPhase*.5)*.036:0,Zt=this.treatPhase==="licking"?-.106-Z*.034:-.106,Kt=this.treatPhase==="licking"?A+.014+Z*.022:A+.012;this.lickTongueMesh.position.set(rt,Zt,Kt),this.lickTongueMesh.scale.set(.95*ct,1.24*ct,1)}else{const ct=.4+.65*Math.min(1,this.groomLickAmt);this.lickTongueMesh.position.set(0,-.112,A),this.lickTongueMesh.scale.set(.88*ct,1.08*ct,1)}}else this.lickTongueMesh.visible=!1;if(this.noseMesh){const A=this.treatPhase==="approach"?Math.sin(this.treatSniffPhase)*.011:this.treatPhase==="licking"?Math.sin(this.treatLickPhase)*.008:0;this.noseMesh.position.y=this.noseBaseY+this.boopCrossEye*.018+Math.max(this.yawnAmt,this.tailYowlAmt*.85)*.014+A}const ot=at(this.sHeadset.step(this.headsetOn?1:0,t),0,1.18);if(ot>.015){this.headsetGroup.visible=!0;const A=Math.min(1,ot),ct=(1-A)*.42,rt=dt(.84,1,A)+Math.max(0,ot-1)*.14;this.headsetGroup.position.set(0,ct,0),this.headsetGroup.scale.setScalar(rt);const Zt=.5+.5*Math.sin(e*2.3+this.excite*2),Kt=.88+.12*Math.sin(e*5.2)+this.excite*.16,ge=at(dt(.83,.24,Zt*.58)*Kt,0,1),he=at(dt(.96,.95,Zt*.58)*Kt,0,1),ke=at(dt(.24,.92,Zt*.58)*Kt,0,1);this.headsetLedMat.color.setRGB(ge,he,ke);const ae=.78+.22*Math.sin(e*3.8);this.headsetMicLedMat.color.setRGB(.22*ae,.97*ae,.82*ae)}else this.headsetGroup.visible=!1;const jt=this.sGazeX.step(U,t),Pe=this.sGazeY.step(it,t),Ue=.12*this.excite*(1-V)+.16*J+.14*x*(.4+.6*this.peekHover)+(this.treatActive&&(this.treatPhase==="tracking"||this.treatPhase==="approach")?.16:0)-.2*this.treatBlissAmt-.34*this.treatImpatientAmt-(D?.15:0)-.56*V-.22*p-.28*M-.24*this.yawnAmt-.2*this.stretchAmt-.1*this.sleepAmt,ii=this.sEars.step(Ue,t),vi=G&&G.kind==="ear"?Math.sin(K*Math.PI*2)*.22:0,Qi=this.currentContour.earShape==="floppy";for(const A of this.ears){const ct=G&&G.kind==="ear"&&G.side===A.s?vi:0,rt=A.s<0?this.groomEarPressL:this.groomEarPressR,Zt=V*.56+p*.16+rt*.52;Qi?(A.group.rotation.z=-A.s*(A.tilt-Zt*.25-ii*.24+ct*.75),A.group.rotation.x=-.02+V*.08+J*.06,A.group.position.set(A.s*(this.earMountX+V*.03),this.earMountY-V*.02-rt*.02,.04)):(A.group.rotation.z=-A.s*(A.tilt+Zt-ii*.28+ct),A.group.rotation.x=-.06-V*.14-this.yawnAmt*.16+J*.1,A.group.position.set(A.s*(this.earMountX+V*.06+p*.02),this.earMountY-V*.045-rt*.035,-.015))}(z||f||P||b)&&e>this.nextBlink-.25&&(this.nextBlink=e+.65);let ni=0;if(e>=this.nextBlink){const A=e-this.nextBlink;A<.14?ni=Math.sin(A/.14*Math.PI):this.nextBlink=e+2.8+Math.random()*3.8}G&&G.kind==="slowBlink"&&(ni=Math.max(ni,Math.sin(K*Math.PI)));const Ln=this.dozeLidClose,wi=Math.min(1,this.yawnAmt*1.45),_n=Math.min(1,this.stretchAmt*1.25),xi=Math.min(.85,this.groomAmt*.95),ji=P||M>.05,_i=this.sleepAmt>.45||this.privacyClose>.45,Gi=!_i&&!ji&&(wi>.48||_n>.52||this.treatBlissAmt>.36||this.chinAmt>.36&&ni<.3),tn=!_i&&!ji&&!Gi&&(this.squintAmt>.38||xi>.48)&&ni<.3,Ai=!_i&&!ji&&!Gi&&!tn&&ni>.58,Dn=!_i&&!Gi&&!tn&&!Ai,en=this.currentContour.blushAlways?.38:0,Ss=Math.max(en,this.treatBlissAmt*.66,this.privacyClose>.25?.46*this.privacyClose:this.chinAmt>.22?.58:D?.46:M>.15?.42*M:this.kneadAmt>.25?.36:0);this.blushMat.opacity+=(Ss-this.blushMat.opacity)*Jt(8,t),this.blushMat.opacity<.004&&Ss===0&&(this.blushMat.opacity=0);const oa=this.blushMat.opacity>.004;!this.privacyMode&&!f&&!b?this.treatPhase==="licking"?$e.setPurrIntensity(.76,"normal"):this.chinAmt>.25?$e.setPurrIntensity(this.chinAmt,"chin"):D?$e.setPurrIntensity(.85,"normal"):this.kneadAmt>.25?$e.setPurrIntensity(this.kneadAmt*.72,"knead"):$e.setPurrIntensity(0):$e.setPurrIntensity(0);const ys=this.currentPalette,tr=Math.max(J,p*.75,this.boopCrossEye*.65),er=ys!=null&&ys.eyeCatchlight?1+tr*.2:Math.min(1.16,tr*1.25);for(const A of this.eyes)if(A.blush.visible=oa,A.mesh.visible=Dn,A.closedArc.visible=_i||Ai,A.happyArc.visible=Gi,A.squintSlit.visible=tn,Dn){const ct=M>.05?0:Math.max(ni*.8,Ln*.86),rt=this.currentContour.eyeScale,Zt=this.currentContour.eyeAspect,Kt=.156*rt*(1+J*.06+p*.09+M*.05),ge=Math.max(.018,.136*rt*Zt*(1+J*.09+p*.13+M*.08)*(1-ct)),he=1-this.boopCrossEye*.26,ke=this.currentContour.pupilScale*rt,ae=this.currentContour.pupilShape;let Ce,Ge;if(ae==="round"){const Re=(.076+J*.036+p*.03+this.excite*.006)*ke*(1-V*.24)*he;Ce=at(Re,.028,Kt-.016),Ge=at(Re,.028,ge-.008)}else if(ae==="slit")Ce=at((.03+J*.048+p*.04+this.excite*.004)*ke*(1-V*.35)*he,.016,Kt-.018),Ge=at((.104+J*.016+p*.018)*ke*Zt*he,.036,ge-.006);else if(ae==="dot"){const Re=(.04+J*.018+p*.016)*ke*he;Ce=at(Re,.018,Kt-.018),Ge=at(Re,.018,ge-.008)}else Ce=at((.064+J*.048+p*.036+this.excite*.008)*ke*(1-V*.32)*he,.026,Kt-.018),Ge=at((.094+J*.02+p*.022)*ke*Zt*(1-V*.08)*he,.034,ge-.008);const Te=Math.max(.02,Kt-Ce-.012),Fe=Math.max(.014,ge-Ge-.008),ai=dt(jt,-A.s*1,this.boopCrossEye),te=dt(Pe,-.5,this.boopCrossEye),qe=at(ai*Te,-Te,Te),Oe=at(te*Fe,-Fe,Fe);A.mat.uniforms.uScale.value.set(Kt/this.eyePatchRx,ge/this.eyePatchRy),A.mat.uniforms.uTilt.value=A.s*-((.06+.06*(Tt?1:0))*(1-p*.8)+this.currentContour.eyeTilt),A.mat.uniforms.uPupilCenter.value.set(qe/Kt,Oe/ge),A.mat.uniforms.uPupilRad.value.set(Ce/Kt,Ge/ge),A.mat.uniforms.uCross.value=M>.2?0:Math.max(V,this.tailGlanceAmt*.42,this.treatImpatientAmt*.62),A.mat.uniforms.uCurious.value=Math.max(J,p*.55),A.mat.uniforms.uDizzy.value=M,A.mat.uniforms.uDizzyPhase.value=this.dizzyPhase,A.mat.uniforms.uShineAmt.value=er}let T=0,k=0;if(V>.08&&this.tailTap.reach<.25){const A=this.thumpPhase;this.thumpPhase+=t*2.55;const ct=Math.floor(this.thumpPhase),rt=this.thumpPhase-ct,Zt=ct%4===3;Zt||(T=rt<.58?oe(0,.58,rt):rt<.72?1-((rt-.58)/.14)**2:0),k=Math.sin(this.thumpPhase*Math.PI*.5);const Kt=ct+.72;!Zt&&this.isCross&&A<Kt&&this.thumpPhase>=Kt&&this.spawnSlamFx()}this.thumpLift+=(T-this.thumpLift)*Jt(38,t),this.thumpLash+=(k-this.thumpLash)*Jt(18,t);const $=this.treatActive?this.treatPhase==="licking"?2.1:1.75:0,Y=(dt(1,2.5,this.excite)+$)*(1-.75*this.sleepAmt);this.tailPhase=(this.tailPhase+t*Y)%(Math.PI*200);const q=(1-.7*this.sleepAmt)*(1+.42*J+(this.treatActive?.55:0))+(G&&G.kind==="tail"?1.35*Mt:0),Pt=this.tmpTailAttached,Ot=this.tmpTailLoose,mt=this.tmpTailScratch;this.catRoot.updateMatrixWorld(!1);for(let A=0;A<this.tailRestPts.length;A++){const ct=A/(this.tailRestPts.length-1),rt=this.tailCurve.points[A].lerpVectors(this.tailRestPts[A],this.tailSleepPts[A],this.sleepAmt);this.stretchAmt>.01&&(mt.copy(this.tailStretchPts[A]),mt.x+=Math.sin(e*18)*.05*ct*this.stretchAmt,rt.lerp(mt,this.stretchAmt)),p>.01&&(mt.copy(this.tailScruffPts[A]),mt.x+=this.scruffSwing*.48*ct*p,rt.lerp(mt,p)),this.tailRecoil>.01&&rt.lerp(this.tailRecoilPts[A],Math.min(1,this.tailRecoil)),V>.01&&(mt.copy(this.tailThumpPts[A]),mt.y+=this.thumpLift*1.02*ct**1.4,mt.x-=this.thumpLift*.18*ct**2,mt.z+=this.thumpLash*.34*ct**1.5,rt.lerp(mt,V)),rt.x+=Math.sin(this.tailPhase*1.5+A*.68)*.045*ct*q,rt.y+=Math.sin(this.tailPhase*1.25+A*.85)*.05*ct*ct*q,this.attachLocal(rt,Pt),Ot.copy(rt).add(this.catRoot.position),rt.lerpVectors(Pt,Ot,oe(.1,.7,ct))}let Lt=!1;if(ee?(Lt=this.desk.gamepadLimbTargets(this.tmpGpL,this.tmpGpR,this.tmpGpTail).tailActive,Lt&&(this.gpTailHasPos?this.gpTailTipSmooth.lerp(this.tmpGpTail,Jt(26,t)):(this.gpTailTipSmooth.copy(this.tmpGpTail),this.gpTailHasPos=!0))):this.gpTailHasPos=!1,this.gpTailReach+=((Lt?1:0)-this.gpTailReach)*Jt(Lt?22:9,t),this.gpTailReach<.004&&!Lt&&(this.gpTailReach=0,this.gpTailHasPos=!1),this.gpTailReach>.01&&this.gpTailHasPos){const A=this.gpTailTipSmooth,ct=this.tailCurve.points[0],rt=A.z>this.homePos.z+1.24,Zt=Math.max(ct.x+.44,A.x+.44,.84),Kt=rt?Math.max(A.z-.14,1.05):Math.max(A.z-.06,.78),ge=rt?Math.max(.3,A.y+.16):Math.max(.48,A.y+.28);this.tmpTailPath[0].set(ct.x+.42,.26,dt(ct.z,Kt,.42)),this.tmpTailPath[1].set(Zt,rt?.28:.38,dt(ct.z,Kt,.85)),this.tmpTailPath[2].set(dt(Zt,A.x,.42),ge,rt?A.z+.14:A.z+.06),this.tmpTailPath[3].set(dt(Zt,A.x,.78),rt?A.y+.1:A.y+.18,A.z+.04);for(let he=1;he<this.tailCurve.points.length;he++){const ke=he-1<4?this.tmpTailPath[he-1]:A;this.tailCurve.points[he].lerp(ke,this.gpTailReach)}}else if(this.tailTap.reach>.01&&this.tailTap.keyId){const A=this.desk.keyTopWorld(this.tailTap.keyId,this.tailTap.tip);A.y+=this.tailTap.hover+.045;const ct=this.tailCurve.points[0];this.tmpTailPath[0].set(ct.x+.36,.28,ct.z+.22),this.tmpTailPath[1].set(A.x+.36,.3,dt(ct.z,A.z,.52)),this.tmpTailPath[2].set(A.x+.26,.32,A.z-.06),this.tmpTailPath[3].set(A.x+.12,dt(.32,A.y+.02,.5),A.z+.02);for(let rt=1;rt<this.tailCurve.points.length;rt++){const Zt=rt-1<4?this.tmpTailPath[rt-1]:A;this.tailCurve.points[rt].lerp(Zt,this.tailTap.reach)}}const Vt=this.tailTap.down||e-this.tailTap.landAt<.28;this.tailTap.reach+=((Vt?1:0)-this.tailTap.reach)*Jt(Vt?24:9,t);const le=this.tailTap.down?0:.095;this.tailTap.hover+=(le-this.tailTap.hover)*Jt(34,t);const me=this.tailFluffy?1.38:1,Bt=x<.5;this.tailLimb.fill.mesh.visible=Bt;for(const A of this.tailLimb.caps)A.visible=Bt;Bt&&this.tailLimb.update((A,ct)=>this.tailCurve.getPoint(A,ct),A=>dt(.068,.044,A)*me*(1-.12*Math.sin(A*Math.PI))),this.headMount.updateMatrixWorld(!1);const qt=oe(.05,.92,this.privacyClose)*Ct,We=(A,ct)=>{const rt=this.privacyClose>.05&&x<.25,Zt=!rt&&p<.12&&x<.25&&this.treatActive&&(this.treatPhase==="licking"||this.treatPhase==="impatient"||this.treatPhase==="approach"||this.treatPhase==="tracking"),Kt=!rt&&!Zt&&!ee&&ct&&gt&&p<.12&&x<.25,ge=!rt&&!Zt&&!ee&&!!(A.keyId&&(A.down||e-A.t0<.52))&&!this.asleep&&!this.privacyMode&&p<.12&&x<.25,he=!rt&&p>.14&&!this.privacyMode,ke=!rt&&!he&&x>.22,ae=!rt&&!Zt&&!he&&!ke&&!ge&&G!==null&&G.kind==="groom"&&(G.side<0&&ct||G.side>0&&!ct)&&this.groomAmt>.08,Ce=!rt&&!Zt&&!he&&!ke&&!ae&&ee,Ge=!rt&&!Zt&&!he&&!ke&&!ge&&!Kt&&!Ce&&this.stretchAmt>.1,Te=!rt&&!Zt&&!he&&!ke&&!ge&&!Kt&&!Ce&&this.kneadAmt>.1,Fe=!rt&&!Zt&&!Kt&&!ge&&!he&&!ke&&!ae&&!Ce&&!Ge&&!Te?1:0;A.tuckWeight+=(Fe-A.tuckWeight)*Jt(Fe?6.5:20,t),this.tmpPawLocal.set(A.side*.24,.16-this.sleepAmt*.06,.54);const ai=this.attachLocal(this.tmpPawLocal,this.tmpV3);if(rt){const te=this.currentContour.eyeSpacing,qe=this.currentContour.eyeOffsetY,Oe=A.side*.236*te,Re=.098-qe*.085,pi=this.surfaceZ(Oe,Re)+.096,sl=at(1-(e-this.privacyTypingAt)/.28,0,1),la=Math.sin(sl*Math.PI)*.02;this.tmpV1.set(Oe-A.side*la*.35,Re+la,pi+la*.25),this.tmpV1.applyMatrix4(this.headMount.matrixWorld),A.pos.lerp(this.tmpV1,Jt(20,t)),A.spring.x.copy(A.pos),A.spring.v.set(0,0,0),A.last.copy(A.pos);return}if(Zt){if(this.treatPhase==="licking"){const Re=ct?this.treatGripL:this.treatGripR;A.pos.lerp(Re,Jt(18,t)),A.spring.x.copy(A.pos),A.spring.v.set(0,0,0),A.last.copy(A.pos);return}if(this.treatPhase==="impatient"&&(this.treatSwatSide<0&&ct||this.treatSwatSide>0&&!ct)){const Re=at(1-(this.treatSwatUntil-e)/.95,0,1),pi=Math.sin(Re*Math.PI*2)*(1-Re*.35);this.tmpV1.set(dt(this.homePos.x+A.side*.34,this.treatPos.x-A.side*.04,Math.max(0,pi)),dt(.42,this.treatPos.y-.04,Math.abs(pi)),dt(this.homePos.z+.62,this.treatPos.z+.05,Math.abs(pi))),A.pos.lerp(this.tmpV1,Jt(28,t)),A.spring.x.copy(A.pos),A.spring.v.set(0,0,0),A.last.copy(A.pos);return}const te=this.treatPawBouncePhase+(ct?0:Math.PI),qe=Math.max(0,Math.sin(te)),Oe=this.treatPhase==="approach"?.14:.07;this.tmpV1.set(this.homePos.x+A.side*.3,.24+qe*Oe,this.homePos.z+.68+(this.treatPhase==="approach"?.08:0)),A.pos.copy(A.spring.step(this.tmpV1,t)),A.last.copy(A.pos);return}if(Ce){const te=ct?this.tmpGpL:this.tmpGpR;A.pos.lerp(te,Jt(32,t)),A.spring.x.copy(A.pos),A.spring.v.set(0,0,0),A.last.copy(A.pos);return}if(he){const te=w*.045+Math.sin(e*5.2+A.side*.7)*.02,qe=Math.abs(w)*.016+Math.cos(e*4.6+A.side)*.012;this.tmpPawLocal.set(A.side*.31+te,.46-p*.06+qe,.6);const Oe=this.attachLocal(this.tmpPawLocal,this.tmpV1);A.pos.copy(A.spring.step(Oe,t)),A.last.copy(A.pos);return}if(ke){const te=this.peekVisualEdge==="left"?A.side<0:A.side>0,qe=Math.sin(e*2.4+(te?0:Math.PI))*.008,Oe=$t+(te?.64:-.55)+qe,Re=R+.34,pi=this.frustumEdgeX(xe,Oe,Re);this.tmpV1.set(pi+Xt*.055,Oe,Re),A.pos.copy(A.spring.step(this.tmpV1,t)),A.last.copy(A.pos);return}if(ae&&G){const te=A.side;if(K<.44){const qe=K>.12?Math.sin((K-.12)/.32*2%1*Math.PI):0;this.tmpV1.set(te*.16,-.11+qe*.06,.56)}else{const Oe=Math.min(1.999,(K-.44)/.4*2)%1;if(Oe<.35){const Re=Oe/.35;this.tmpV1.set(te*dt(.16,.44,Re),dt(-.1,.36,Re),dt(.56,.38,Re))}else{const Re=(Oe-.35)/.65;this.tmpV1.set(te*dt(.44,.24,Re),dt(.36,-.06,Re),dt(.38,.56,Re))}}this.tmpV1.applyMatrix4(this.headMount.matrixWorld),A.pos.copy(A.spring.step(this.tmpV1,t)),A.last.copy(A.pos);return}if(Ge){const te=this.stretchAmt;this.tmpV1.set(this.homePos.x+A.side*(.28+te*.26),.18+(1-te)*.06,this.homePos.z+.54+te*.62),A.pos.copy(A.spring.step(this.tmpV1,t)),A.last.copy(A.pos);return}if(Te){const te=this.kneadPhase+(ct?0:Math.PI),qe=Math.max(0,Math.sin(te)),Oe=Math.max(0,-Math.sin(te));this.tmpV1.set(this.homePos.x+A.side*.3,.19+qe*.14-Oe*.03,this.homePos.z+.86),A.pos.copy(A.spring.step(this.tmpV1,t)),A.last.copy(A.pos);return}if(Kt){const te=this.desk.mouseTopWorld(this.tmpV1);A.pos.copy(A.spring.step(te,t)),A.last.copy(A.pos);return}if(ge&&A.keyId){const te=this.desk.keyTopWorld(A.keyId,this.tmpV1);if(A.down){const qe=at((e-A.t0)/A.dur,0,1);A.pos.lerpVectors(A.from,te,oe(0,1,qe)),A.pos.y+=Math.sin(qe*Math.PI)*.22,A.spring.x.copy(A.pos),A.spring.v.set(0,0,0)}else{const qe=this.tmpV2.set(te.x,te.y+.14,te.z-.05);A.pos.copy(A.spring.step(qe,t))}A.last.copy(A.pos);return}A.pos.copy(A.spring.step(ai,t)),A.last.copy(A.pos)};We(this.paws.L,!0),We(this.paws.R,!1);const de=p*Ct;for(const A of this.arms){const ct=A.s<0?this.paws.L:this.paws.R;this.attachLocal(A.shoulderLocal,A.shoulder),A.hand.copy(ct.pos);const rt=ct.tuckWeight,Zt=A.s<0&&gt,Kt=A.shoulder.distanceTo(A.hand),ge=(1-rt*.85)*(1-de*.86),he=dt(.24,.06,at((Kt-.85)/.85,0,1))*(1-rt*.65)*(1-de*.85)*Ct;if(this.tmpArmOff.set(A.s*(Zt?.09:dt(.14*ge,.2,qt))*Ct,((-.06-.05*de)*(1-qt)-.04*qt)*Ct+he*.32*(1-qt),dt(dt(.18,.02,rt)*(1-de*.65)+.05*de,.14,qt)*Ct),A.c1.copy(A.shoulder).lerp(A.hand,.36).add(this.tmpArmOff),this.tmpArmOff.set(A.s*(Zt?.05:dt(.05*(1-rt)*(1-de*.85),.1,qt))*Ct,(he*.85-.02*de)*(1-qt)*Ct-.07*qt*Ct,dt(dt(.12,.02,rt)*(1-de*.65)+.03*de,.06,qt)*Ct),A.c2.copy(A.shoulder).lerp(A.hand,.72).add(this.tmpArmOff),x>.004){const te=this.frustumEdgeX(xe,A.hand.y,A.hand.z);this.tmpPeekC1.set(te+xe*.34,A.hand.y,A.hand.z-.02),this.tmpPeekC2.set(te+xe*.12,A.hand.y,A.hand.z),A.c1.lerp(this.tmpPeekC1,x),A.c2.lerp(this.tmpPeekC2,x)}const ke=A.hand.x+A.s*.015*qt,ae=A.hand.y-.055*qt,Ce=A.hand.z-.025*qt;A.limb.update((te,qe)=>{const Oe=1-te,Re=Oe*Oe,pi=te*te;qe.set(Re*Oe*A.shoulder.x+3*Re*te*A.c1.x+3*Oe*pi*A.c2.x+pi*te*ke,Re*Oe*A.shoulder.y+3*Re*te*A.c1.y+3*Oe*pi*A.c2.y+pi*te*ae,Re*Oe*A.shoulder.z+3*Re*te*A.c1.z+3*Oe*pi*A.c2.z+pi*te*Ce)},te=>dt(.118,dt(.082,.094,x),oe(0,.88,te))*dt(1,.76,rt*(1-te*.4))*dt(1,.88,de*(1-te*.35))*dt(1,.96,x));const Ge=dt(1,.94,rt);A.paw.position.set(A.hand.x,A.hand.y-.01*Ct*(1-qt)+.028*qt,A.hand.z+.014*Ct*(1-qt)+.024*qt),A.paw.scale.set(dt(dt(dt(.126,.114,de),.102,x),.168,qt)*Ge,dt(dt(dt(.08,.094,de),.142,x),.084,qt)*Ge,dt(dt(.118,.112,de),.158,qt)*Ge);const Te=de*.64,Fe=Math.atan2(A.hand.x-A.c2.x,Math.max(.1,A.hand.z-A.c2.z))*.42*Ct*(1-de*.65),ai=x>.01?xe*Math.PI*.5*x:Le*.72*de;qt>.005?(this.tmpPawQuatBase.setFromEuler(this.tmpPawEuler.set(Te,Fe,ai)),this.tmpPawQuatPriv.setFromEuler(this.tmpPawEuler.set(Math.PI*.48,-A.s*.14,Math.PI+A.s*.22)),A.paw.quaternion.copy(this.tmpPawQuatBase).slerp(this.tmpPawQuatPriv,qt)):A.paw.rotation.set(Te,Fe,ai)}this.syncTreatPropTransform(),this.updateScreenEffects(t,e,V,M)}updateScreenEffects(t,e,i,n){if(i>.25){this.angerSprite.visible=!0;const r=1+.1*Math.sin(e*14)+(e-this.lastSlam<.22?.16:0);this.headMount.updateMatrixWorld(!1),this.tmpFxPos.set(-.52,.44,.18).applyMatrix4(this.headMount.matrixWorld),this.angerSprite.position.copy(this.tmpFxPos),this.angerSprite.scale.setScalar(.3*r*oe(.25,.65,i))}else this.angerSprite.visible=!1;if(n>.08&&!this.privacyMode){this.headMount.updateMatrixWorld(!1);const r=oe(.08,.35,n);for(let a=0;a<this.dizzyStars.length;a++){const o=this.dizzyStars[a],l=this.dizzyStarPhase+a*Math.PI*2/this.dizzyStars.length,c=.5+.5*Math.sin(l);this.tmpFxPos.set(Math.cos(l)*.42,.5+Math.sin(l)*.055,Math.sin(l)*.22).applyMatrix4(this.headMount.matrixWorld),o.visible=!0,o.position.copy(this.tmpFxPos);const h=(.175+c*.065)*(.65+.35*r);o.scale.setScalar(h),o.material.opacity=r*(.56+.44*c),o.material.rotation=this.dizzyStarPhase*1.4+a}}else for(const r of this.dizzyStars)r.visible=!1;if(this.sleepAmt>.65&&e>=this.nextZ){this.nextZ=e+1.35,this.headMount.updateMatrixWorld(!1);const r=this.tmpFxPos.set(.46,.42,.16).applyMatrix4(this.headMount.matrixWorld);this.spawnFx("z",r,new C(.08,.36,0),.22,2.3)}this.updateTransientFx(t,e)}updateTransientFx(t,e){for(let i=this.popups.length-1;i>=0;i--){const n=this.popups[i],r=e-n.t0,a=n.upAt!==null?e-n.upAt:0;if(r>1.2||a>.55){this.scene.remove(n.sprite),n.sprite.material.dispose(),this.popups.splice(i,1);continue}const o=oe(0,.12,r),l=n.upAt!==null?1-oe(.18,.55,a):1;n.sprite.position.y+=t*.2;const c=.72+.28*o;n.sprite.scale.set(n.baseW*c,n.baseH*c,1),n.sprite.material.opacity=l}for(let i=this.fxList.length-1;i>=0;i--){const n=this.fxList[i],r=(e-n.t0)/n.dur;if(r>=1){this.scene.remove(n.sprite),n.sprite.material.dispose(),this.fxList.splice(i,1);continue}if(n.sprite.position.addScaledVector(n.vel,t),n.kind==="z"){n.sprite.position.x=n.baseX+Math.sin(r*Math.PI*2.2)*.08+r*.14;const a=n.size*(.65+.65*r);n.sprite.scale.set(a,a,1),n.sprite.material.opacity=oe(0,.18,r)*(1-oe(.62,1,r))}else if(n.kind==="heart"){n.sprite.position.x=n.baseX+Math.sin(r*Math.PI*2.8)*.09;const a=oe(0,.18,r),o=n.size*(.65+.45*a)*(1-r*.15);n.sprite.scale.set(o,o,1),n.sprite.material.opacity=a*(1-oe(.66,1,r))}else if(n.kind==="sparkle"){const a=Math.sin(r*Math.PI),o=n.size*(.45+.75*a);n.sprite.scale.set(o,o,1),n.sprite.material.opacity=a}else if(n.kind==="sneeze"){n.vel.multiplyScalar(1-Jt(3.5,t));const a=n.size*(.6+.8*r);n.sprite.scale.set(a,a,1),n.sprite.material.opacity=(1-r)*.9}else if(n.kind==="bang"){const a=n.size*(.55+.65*oe(0,.4,r));n.sprite.scale.set(a,a,1),n.sprite.material.opacity=1-oe(.35,1,r)}else if(n.kind==="clash"){const a=Math.sin(r*Math.PI),o=n.size*(.65+.55*a);n.sprite.scale.set(o,o,1),n.sprite.material.opacity=at(a*1.4,0,1)}else if(n.kind==="sweat"){n.vel.y-=1.6*t;const a=n.size*(.7+.35*(1-r));n.sprite.scale.set(a,a,1),n.sprite.material.opacity=1-oe(.55,1,r)}else{n.vel.multiplyScalar(1-Jt(3.2,t));const a=n.size*(.8+.9*r);n.sprite.scale.set(a,a,1),n.sprite.material.opacity=(1-r)*.85}}}}const Mv=Object.freeze(Object.defineProperty({__proto__:null,KuroCatEngine3D:vv},Symbol.toStringTag,{value:"Module"}));export{Gg as a,Mv as b,zg as c};
