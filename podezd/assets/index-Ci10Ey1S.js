var q0=Object.defineProperty;var Y0=(i,t,e)=>t in i?q0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var K=(i,t,e)=>Y0(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sc="179",Z0=0,hh=1,J0=2,Nu=1,K0=2,ei=3,Di=0,Xe=1,ke=2,Ci=0,Hs=1,vl=2,uh=3,fh=4,$0=5,Zi=100,j0=101,Q0=102,tf=103,ef=104,nf=200,sf=201,rf=202,of=203,xl=204,Ml=205,af=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,yl=0,Sl=1,bl=2,Zs=3,El=4,wl=5,Tl=6,Al=7,Fu=0,gf=1,_f=2,Pi=0,vf=1,xf=2,Mf=3,Ou=4,yf=5,Sf=6,bf=7,zu=300,Js=301,Ks=302,Rl=303,Cl=304,pa=306,$s=1e3,Ki=1001,Pl=1002,Ue=1003,Ef=1004,ao=1005,En=1006,La=1007,si=1008,Vn=1009,Bu=1010,ku=1011,Vr=1012,bc=1013,ns=1014,Fn=1015,no=1016,Ec=1017,wc=1018,Gr=1020,Hu=35902,Vu=1021,Gu=1022,wn=1023,Wr=1026,Xr=1027,Tc=1028,Ac=1029,Wu=1030,Rc=1031,Cc=1033,Yo=33776,Zo=33777,Jo=33778,Ko=33779,Ll=35840,Il=35841,Dl=35842,Ul=35843,Nl=36196,Fl=37492,Ol=37496,zl=37808,Bl=37809,kl=37810,Hl=37811,Vl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,Kl=37820,$l=37821,$o=36492,jl=36494,Ql=36495,Xu=36283,tc=36284,ec=36285,nc=36286,wf=3200,Tf=3201,qu=0,Af=1,xi="",Ce="srgb",js="srgb-linear",na="linear",he="srgb",ps=7680,dh=519,Rf=512,Cf=513,Pf=514,Yu=515,Lf=516,If=517,Df=518,Uf=519,ic=35044,Pc=35048,ph="300 es",On=2e3,ia=2001;class hr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mh=1234567;const Nr=Math.PI/180,Qs=180/Math.PI;function kn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Lc(i,t){return(i%t+t)%t}function Nf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ff(i,t,e){return i!==t?(e-i)/(t-i):0}function Fr(i,t,e){return(1-e)*i+e*t}function Of(i,t,e,n){return Fr(i,t,1-Math.exp(-e*n))}function zf(i,t=1){return t-Math.abs(Lc(i,t*2)-t)}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vf(i,t){return i+Math.random()*(t-i)}function Gf(i){return i*(.5-Math.random())}function Wf(i){i!==void 0&&(mh=i);let t=mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xf(i){return i*Nr}function qf(i){return i*Qs}function Yf(i){return(i&i-1)===0&&i!==0}function Zf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),c=r((t+n)/2),l=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*l,h*u,h*d,a*c);break;case"YZY":i.set(h*d,a*l,h*u,a*c);break;case"ZXZ":i.set(h*u,h*d,a*l,a*c);break;case"XZX":i.set(a*l,h*g,h*f,a*c);break;case"YXY":i.set(h*f,a*l,h*g,a*c);break;case"ZYZ":i.set(h*g,h*f,a*l,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Qt={DEG2RAD:Nr,RAD2DEG:Qs,generateUUID:kn,clamp:jt,euclideanModulo:Lc,mapLinear:Nf,inverseLerp:Ff,lerp:Fr,damp:Of,pingpong:zf,smoothstep:Bf,smootherstep:kf,randInt:Hf,randFloat:Vf,randFloatSpread:Gf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:Yf,ceilPowerOfTwo:Zf,floorPowerOfTwo:Jf,setQuaternionFromProperEuler:Kf,normalize:ae,denormalize:Sn};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class as{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],c=n[s+1],l=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=h,t[e+1]=c,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||h!==d||c!==f||l!==g){let m=1-a;const p=h*d+c*f+l*g+u*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),w=Math.atan2(E,p*M);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const v=a*M;if(h=h*m+d*v,c=c*m+f*v,l=l*m+g*v,u=u*m+_*v,m===1-a){const E=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=E,c*=E,l*=E,u*=E}}t[e]=h,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],h=n[s+1],c=n[s+2],l=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+l*u+h*f-c*d,t[e+1]=h*g+l*d+c*u-a*f,t[e+2]=c*g+l*f+a*d-h*u,t[e+3]=l*g-a*u-h*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(n/2),l=a(s/2),u=a(r/2),d=h(n/2),f=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=d*l*u+c*f*g,this._y=c*f*u-d*l*g,this._z=c*l*g+d*f*u,this._w=c*l*u-d*f*g;break;case"YXZ":this._x=d*l*u+c*f*g,this._y=c*f*u-d*l*g,this._z=c*l*g-d*f*u,this._w=c*l*u+d*f*g;break;case"ZXY":this._x=d*l*u-c*f*g,this._y=c*f*u+d*l*g,this._z=c*l*g+d*f*u,this._w=c*l*u-d*f*g;break;case"ZYX":this._x=d*l*u-c*f*g,this._y=c*f*u+d*l*g,this._z=c*l*g-d*f*u,this._w=c*l*u+d*f*g;break;case"YZX":this._x=d*l*u+c*f*g,this._y=c*f*u+d*l*g,this._z=c*l*g-d*f*u,this._w=c*l*u-d*f*g;break;case"XZY":this._x=d*l*u-c*f*g,this._y=c*f*u-d*l*g,this._z=c*l*g+d*f*u,this._w=c*l*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],c=e[2],l=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-h)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(l-h)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(h+l)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,c=e._z,l=e._w;return this._x=n*l+o*a+s*c-r*h,this._y=s*l+o*h+r*a-n*c,this._z=r*l+o*c+n*h-s*a,this._w=o*l-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(h),l=Math.atan2(c,a),u=Math.sin((1-e)*l)/c,d=Math.sin(e*l)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*s-a*n),l=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+h*c+o*u-a*l,this.y=n+h*l+a*c-r*u,this.z=s+h*u+r*l-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new I,gh=new as;class Jt{constructor(t,e,n,s,r,o,a,h,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,c)}set(t,e,n,s,r,o,a,h,c){const l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],x=s[4],v=s[7],E=s[2],w=s[5],A=s[8];return r[0]=o*_+a*M+h*E,r[3]=o*m+a*x+h*w,r[6]=o*p+a*v+h*A,r[1]=c*_+l*M+u*E,r[4]=c*m+l*x+u*w,r[7]=c*p+l*v+u*A,r[2]=d*_+f*M+g*E,r[5]=d*m+f*x+g*w,r[8]=d*p+f*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],l=t[8];return e*o*l-e*a*c-n*r*l+n*a*h+s*r*c-s*o*h}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],l=t[8],u=l*o-a*c,d=a*h-l*r,f=c*r-o*h,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-l*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(l*e-s*h)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*h-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+t,-s*c,s*h,-s*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new Jt;function Zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){const i=qr("canvas");return i.style.display="block",i}const _h={};function Vs(i){i in _h||(_h[i]=!0,console.warn(i))}function jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const vh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qf(){const i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?na:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:t,whitePoint:n,transfer:na,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:he,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}const ne=Qf();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ms;class td{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=qr("canvas")),ms.width=t.width,ms.height=t.height;const s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ed=0;class Ic{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ua(s[o].image)):r.push(Ua(s[o]))}else r=Ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?td.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nd=0;const Na=new I;class Fe extends hr{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=Ki,s=Ki,r=En,o=si,a=wn,h=Vn,c=Fe.DEFAULT_ANISOTROPY,l=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=kn(),this.name="",this.source=new Ic(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Na).x}get height(){return this.source.getSize(Na).y}get depth(){return this.source.getSize(Na).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=zu;Fe.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const h=t.elements,c=h[0],l=h[4],u=h[8],d=h[1],f=h[5],g=h[9],_=h[2],m=h[6],p=h[10];if(Math.abs(l-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,E=(p+1)/2,w=(l+d)/4,A=(u+_)/4,R=(g+m)/4;return x>v&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=A/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=R/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-l)*(d-l));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-l)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class id extends hr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Fe(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ic(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class is extends id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ju extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),co.subVectors(this.max,_r),gs.subVectors(t.a,_r),_s.subVectors(t.b,_r),vs.subVectors(t.c,_r),ui.subVectors(_s,gs),fi.subVectors(vs,_s),Oi.subVectors(gs,vs);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Oi.z,Oi.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Oi.z,0,-Oi.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Oi.y,Oi.x,0];return!Fa(e,gs,_s,vs,co)||(e=[1,0,0,0,1,0,0,0,1],!Fa(e,gs,_s,vs,co))?!1:(ho.crossVectors(ui,fi),e=[ho.x,ho.y,ho.z],Fa(e,gs,_s,vs,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new I,new I,new I,new I,new I,new I,new I,new I],gn=new I,lo=new ls,gs=new I,_s=new I,vs=new I,ui=new I,fi=new I,Oi=new I,_r=new I,co=new I,ho=new I,zi=new I;function Fa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zi.fromArray(i,r);const a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),h=t.dot(zi),c=e.dot(zi),l=n.dot(zi);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>a)return!1}return!0}const rd=new ls,vr=new I,Oa=new I;class ur{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);const e=vr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(Oa)),this.expandByPoint(vr.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Jn=new I,za=new I,uo=new I,di=new I,Ba=new I,fo=new I,ka=new I;class od{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){za.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),di.copy(this.origin).sub(za);const r=t.distanceTo(e)*.5,o=-this.direction.dot(uo),a=di.dot(this.direction),h=-di.dot(uo),c=di.lengthSq(),l=Math.abs(1-o*o);let u,d,f,g;if(l>0)if(u=o*h-a,d=o*a-h,g=r*l,u>=0)if(d>=-g)if(d<=g){const _=1/l;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*h)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*h)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*h)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-h),r),f=-u*u+d*(d+2*h)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-h),r),f=-u*u+d*(d+2*h)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(za).addScaledVector(uo,d),f}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h;const c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){Ba.subVectors(e,t),fo.subVectors(n,t),ka.crossVectors(Ba,fo);let o=this.direction.dot(ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);const h=a*this.direction.dot(fo.crossVectors(di,fo));if(h<0)return null;const c=a*this.direction.dot(Ba.cross(di));if(c<0||h+c>o)return null;const l=-a*di.dot(ka);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,r,o,a,h,c,l,u,d,f,g,_,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,c,l,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,h,c,l,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=h,p[2]=c,p[6]=l,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*l,f=o*u,g=a*l,_=a*u;e[0]=h*l,e[4]=-h*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*h,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*h}else if(t.order==="YXZ"){const d=h*l,f=h*u,g=c*l,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*h}else if(t.order==="ZXY"){const d=h*l,f=h*u,g=c*l,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*l,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){const d=o*l,f=o*u,g=a*l,_=a*u;e[0]=h*l,e[4]=g*c-f,e[8]=d*c+_,e[1]=h*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){const d=o*h,f=o*c,g=a*h,_=a*c;e[0]=h*l,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-c*l,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*h,f=o*c,g=a*h,_=a*c;e[0]=h*l,e[4]=-u,e[8]=c*l,e[1]=d*u+_,e[5]=o*l,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*l,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,ld)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),pi.crossVectors(n,tn),pi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),pi.crossVectors(n,tn)),pi.normalize(),po.crossVectors(tn,pi),s[0]=pi.x,s[4]=po.x,s[8]=tn.x,s[1]=pi.y,s[5]=po.y,s[9]=tn.y,s[2]=pi.z,s[6]=po.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],x=n[7],v=n[11],E=n[15],w=s[0],A=s[4],R=s[8],y=s[12],S=s[1],C=s[5],N=s[9],z=s[13],H=s[2],W=s[6],L=s[10],U=s[14],F=s[3],$=s[7],Y=s[11],et=s[15];return r[0]=o*w+a*S+h*H+c*F,r[4]=o*A+a*C+h*W+c*$,r[8]=o*R+a*N+h*L+c*Y,r[12]=o*y+a*z+h*U+c*et,r[1]=l*w+u*S+d*H+f*F,r[5]=l*A+u*C+d*W+f*$,r[9]=l*R+u*N+d*L+f*Y,r[13]=l*y+u*z+d*U+f*et,r[2]=g*w+_*S+m*H+p*F,r[6]=g*A+_*C+m*W+p*$,r[10]=g*R+_*N+m*L+p*Y,r[14]=g*y+_*z+m*U+p*et,r[3]=M*w+x*S+v*H+E*F,r[7]=M*A+x*C+v*W+E*$,r[11]=M*R+x*N+v*L+E*Y,r[15]=M*y+x*z+v*U+E*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],c=t[13],l=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*h*u-s*c*u-r*a*d+n*c*d+s*a*f-n*h*f)+_*(+e*h*f-e*c*d+r*o*d-s*o*f+s*c*l-r*h*l)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*l-n*c*l)+p*(-s*a*l-e*h*u+e*a*d+s*o*u-n*o*d+n*h*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*c-_*d*c+_*h*f-a*m*f-u*h*p+a*d*p,x=g*d*c-l*m*c-g*h*f+o*m*f+l*h*p-o*d*p,v=l*_*c-g*u*c+g*a*f-o*_*f-l*a*p+o*u*p,E=g*u*h-l*_*h-g*a*d+o*_*d+l*a*m-o*u*m,w=e*M+n*x+s*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=M*A,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*A,t[2]=(a*m*r-_*h*r+_*s*c-n*m*c-a*s*p+n*h*p)*A,t[3]=(u*h*r-a*d*r-u*s*c+n*d*c+a*s*f-n*h*f)*A,t[4]=x*A,t[5]=(l*m*r-g*d*r+g*s*f-e*m*f-l*s*p+e*d*p)*A,t[6]=(g*h*r-o*m*r-g*s*c+e*m*c+o*s*p-e*h*p)*A,t[7]=(o*d*r-l*h*r+l*s*c-e*d*c-o*s*f+e*h*f)*A,t[8]=v*A,t[9]=(g*u*r-l*_*r-g*n*f+e*_*f+l*n*p-e*u*p)*A,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(l*a*r-o*u*r-l*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=E*A,t[13]=(l*_*s-g*u*s+g*n*d-e*_*d-l*n*m+e*u*m)*A,t[14]=(g*a*s-o*_*s-g*n*h+e*_*h+o*n*m-e*a*m)*A,t[15]=(o*u*s-l*a*s+l*n*h-e*u*h-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,l*a+n,l*h-s*o,0,c*h-s*a,l*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,c=r+r,l=o+o,u=a+a,d=r*c,f=r*l,g=r*u,_=o*l,m=o*u,p=a*u,M=h*c,x=h*l,v=h*u,E=n.x,w=n.y,A=n.z;return s[0]=(1-(_+p))*E,s[1]=(f+v)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+x)*A,s[9]=(m-M)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=xs.set(s[0],s[1],s[2]).length();const o=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const c=1/r,l=1/o,u=1/a;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=l,_n.elements[5]*=l,_n.elements[6]*=l,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=On,h=!1){const c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(h)g=r/(o-r),_=o*r/(o-r);else if(a===On)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ia)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On,h=!1){const c=this.elements,l=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(h)g=1/(o-r),_=o/(o-r);else if(a===On)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ia)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xs=new I,_n=new fe,ad=new I(0,0,0),ld=new I(1,1,1),pi=new I,po=new I,tn=new I,Mh=new fe,yh=new as;class An{constructor(t=0,e=0,n=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],l=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yh.setFromEuler(this),this.setFromQuaternion(yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Ku{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cd=0;const Sh=new I,Ms=new as,Kn=new fe,mo=new I,xr=new I,hd=new I,ud=new as,bh=new I(1,0,0),Eh=new I(0,1,0),wh=new I(0,0,1),Th={type:"added"},fd={type:"removed"},ys={type:"childadded",child:null},Ha={type:"childremoved",child:null};class ve extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new I,e=new An,n=new as,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(xr,mo,this.up):Kn.lookAt(mo,xr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(Kn),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fd),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){const u=h[c];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){const a=o(t.geometries),h=o(t.materials),c=o(t.textures),l=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const h=[];for(const c in a){const l=a[c];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ve.DEFAULT_UP=new I(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new I,$n=new I,Va=new I,jn=new I,Ss=new I,bs=new I,Ah=new I,Ga=new I,Wa=new I,Xa=new I,qa=new ue,Ya=new ue,Za=new ue;class un{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),$n.subVectors(n,e),Va.subVectors(t,e);const o=vn.dot(vn),a=vn.dot($n),h=vn.dot(Va),c=$n.dot($n),l=$n.dot(Va),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*h-a*l)*d,g=(o*l-a*h)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,jn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,jn.x),h.addScaledVector(o,jn.y),h.addScaledVector(a,jn.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return qa.setScalar(0),Ya.setScalar(0),Za.setScalar(0),qa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qa,r.x),o.addScaledVector(Ya,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),$n.subVectors(t,e),vn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),vn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ss.subVectors(s,n),bs.subVectors(r,n),Ga.subVectors(t,n);const h=Ss.dot(Ga),c=bs.dot(Ga);if(h<=0&&c<=0)return e.copy(n);Wa.subVectors(t,s);const l=Ss.dot(Wa),u=bs.dot(Wa);if(l>=0&&u<=l)return e.copy(s);const d=h*u-l*c;if(d<=0&&h>=0&&l<=0)return o=h/(h-l),e.copy(n).addScaledVector(Ss,o);Xa.subVectors(t,r);const f=Ss.dot(Xa),g=bs.dot(Xa);if(g>=0&&f<=g)return e.copy(r);const _=f*c-h*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(bs,a);const m=l*g-f*u;if(m<=0&&u-l>=0&&f-g>=0)return Ah.subVectors(r,s),a=(u-l)/(u-l+(f-g)),e.copy(s).addScaledVector(Ah,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ss,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},go={h:0,s:0,l:0};function Ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Lc(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ja(o,r,t+1/3),this.g=Ja(o,r,t),this.b=Ja(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ne.workingToColorSpace(ze.copy(this),t),Math.round(jt(ze.r*255,0,255))*65536+Math.round(jt(ze.g*255,0,255))*256+Math.round(jt(ze.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,c;const l=(a+o)/2;if(a===o)h=0,c=0;else{const u=o-a;switch(c=l<=.5?u/(o+a):u/(2-o-a),o){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return t.h=h,t.s=c,t.l=l,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ce){ne.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(go);const n=Fr(mi.h,go.h,e),s=Fr(mi.s,go.s,e),r=Fr(mi.l,go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Yt;Yt.NAMES=$u;let dd=0;class fr extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Hs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=Ml,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ml&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Rn extends fr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new I,_o=new rt;let pd=0;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ic&&(t.usage=this.usage),t}}class ju extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qu extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let md=0;const an=new fe,Ka=new ve,Es=new I,en=new ls,Mr=new ls,De=new I;class Te extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?Qu:ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(en.min,Mr.min),en.expandByPoint(De),De.addVectors(en.max,Mr.max),en.expandByPoint(De)):(en.expandByPoint(Mr.min),en.expandByPoint(Mr.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],h=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)De.fromBufferAttribute(a,c),h&&(Es.fromBufferAttribute(t,c),De.add(Es)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let R=0;R<n.count;R++)a[R]=new I,h[R]=new I;const c=new I,l=new I,u=new I,d=new rt,f=new rt,g=new rt,_=new I,m=new I;function p(R,y,S){c.fromBufferAttribute(n,R),l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),l.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(l).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(l,-g.x).multiplyScalar(C),a[R].add(_),a[y].add(_),a[S].add(_),h[R].add(m),h[y].add(m),h[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,y=M.length;R<y;++R){const S=M[R],C=S.start,N=S.count;for(let z=C,H=C+N;z<H;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new I,v=new I,E=new I,w=new I;function A(R){E.fromBufferAttribute(s,R),w.copy(E);const y=a[R];x.copy(y),x.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(w,y);const C=v.dot(h[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,y=M.length;R<y;++R){const S=M[R],C=S.start,N=S.count;for(let z=C,H=C+N;z<H;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,h=new I,c=new I,l=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,g),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(l),h.add(l),c.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,h){const c=a.array,l=a.itemSize,u=a.normalized,d=new c.constructor(h.length*l);let f=0,g=0;for(let _=0,m=h.length;_<m;_++){a.isInterleavedBufferAttribute?f=h[_]*a.data.stride+a.offset:f=h[_]*l;for(let p=0;p<l;p++)d[g++]=c[f++]}return new qe(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],c=t(h,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const h=[],c=r[a];for(let l=0,u=c.length;l<u;l++){const d=c[l],f=t(d,n);h.push(f)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const h in n){const c=n[h];t.data.attributes[h]=c.toJSON(t.data)}const s={};let r=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],l=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];l.push(f.toJSON(t.data))}l.length>0&&(s[h]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const l=s[c];this.setAttribute(c,l.clone(e))}const r=t.morphAttributes;for(const c in r){const l=[],u=r[c];for(let d=0,f=u.length;d<f;d++)l.push(u[d].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,l=o.length;c<l;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rh=new fe,Bi=new od,vo=new ur,Ch=new I,xo=new I,Mo=new I,yo=new I,$a=new I,So=new I,Ph=new I,bo=new I;class Vt extends ve{constructor(t=new Te,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let h=0,c=r.length;h<c;h++){const l=a[h],u=r[h];l!==0&&($a.fromBufferAttribute(u,t),o?So.addScaledVector($a,l):So.addScaledVector($a.sub(e),l))}e.add(So)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(vo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(vo,Ch)===null||Bi.origin.distanceToSquared(Ch)>(t.far-t.near)**2))&&(Rh.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=x;v<E;v+=3){const w=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=Eo(this,p,t,n,c,l,u,w,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=Eo(this,o,t,n,c,l,u,M,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(h.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=x;v<E;v+=3){const w=v,A=v+1,R=v+2;s=Eo(this,p,t,n,c,l,u,w,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(h.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,x=m+1,v=m+2;s=Eo(this,o,t,n,c,l,u,M,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function gd(i,t,e,n,s,r,o,a){let h;if(t.side===Xe?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===Di,a),h===null)return null;bo.copy(a),bo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function Eo(i,t,e,n,s,r,o,a,h,c){i.getVertexPosition(a,xo),i.getVertexPosition(h,Mo),i.getVertexPosition(c,yo);const l=gd(i,t,e,n,xo,Mo,yo,Ph);if(l){const u=new I;un.getBarycoord(Ph,xo,Mo,yo,u),s&&(l.uv=un.getInterpolatedAttribute(s,a,h,c,u,new rt)),r&&(l.uv1=un.getInterpolatedAttribute(r,a,h,c,u,new rt)),o&&(l.normal=un.getInterpolatedAttribute(o,a,h,c,u,new I),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:h,c,normal:new I,materialIndex:0};un.getNormal(xo,Mo,yo,d.normal),l.face=d,l.barycoord=u}return l}class ci extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],c=[],l=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(u,2));function g(_,m,p,M,x,v,E,w,A,R,y){const S=v/A,C=E/R,N=v/2,z=E/2,H=w/2,W=A+1,L=R+1;let U=0,F=0;const $=new I;for(let Y=0;Y<L;Y++){const et=Y*C-z;for(let ot=0;ot<W;ot++){const It=ot*S-N;$[_]=It*M,$[m]=et*x,$[p]=H,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=w>0?1:-1,l.push($.x,$.y,$.z),u.push(ot/A),u.push(1-Y/R),U+=1}}for(let Y=0;Y<R;Y++)for(let et=0;et<A;et++){const ot=d+et+W*Y,It=d+et+W*(Y+1),Tt=d+(et+1)+W*(Y+1),J=d+(et+1)+W*Y;h.push(ot,It,J),h.push(It,Tt,J),F+=6}a.addGroup(f,F,y),f+=F,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function tr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=tr(i[e]);for(const s in n)t[s]=n[s]}return t}function _d(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function t0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const vd={clone:tr,merge:We};var xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends fr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class e0 extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new I,Lh=new rt,Ih=new rt;class Ke extends e0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Lh,Ih),e.subVectors(Ih,Lh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ws=-90,Ts=1;class yd extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ke(ws,Ts,t,e);s.layers=this.layers,this.add(s);const r=new Ke(ws,Ts,t,e);r.layers=this.layers,this.add(r);const o=new Ke(ws,Ts,t,e);o.layers=this.layers,this.add(o);const a=new Ke(ws,Ts,t,e);a.layers=this.layers,this.add(a);const h=new Ke(ws,Ts,t,e);h.layers=this.layers,this.add(h);const c=new Ke(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,c,l]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class n0 extends Fe{constructor(t=[],e=Js,n,s,r,o,a,h,c,l){super(t,e,n,s,r,o,a,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Sd extends is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new n0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ci});r.uniforms.tEquirect.value=e;const o=new Vt(s,r),a=e.minFilter;return e.minFilter===si&&(e.minFilter=En),new yd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class _e extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bd={type:"move"};class ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=l.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Dc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new Dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ed extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new I;class sa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new sa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class i0 extends fr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let As;const yr=new I,Rs=new I,Cs=new I,Ps=new rt,Sr=new rt,s0=new fe,wo=new I,br=new I,To=new I,Dh=new rt,Qa=new rt,Uh=new rt;class r0 extends ve{constructor(t=new i0){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wd(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new sa(n,3,0,!1)),As.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=As,this.material=t,this.center=new rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),s0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ao(wo.set(-.5,-.5,0),Cs,o,Rs,s,r),Ao(br.set(.5,-.5,0),Cs,o,Rs,s,r),Ao(To.set(.5,.5,0),Cs,o,Rs,s,r),Dh.set(0,0),Qa.set(1,0),Uh.set(1,1);let a=t.ray.intersectTriangle(wo,br,To,!1,yr);if(a===null&&(Ao(br.set(-.5,.5,0),Cs,o,Rs,s,r),Qa.set(0,1),a=t.ray.intersectTriangle(wo,To,br,!1,yr),a===null))return;const h=t.ray.origin.distanceTo(yr);h<t.near||h>t.far||e.push({distance:h,point:yr.clone(),uv:un.getInterpolation(yr,wo,br,To,Dh,Qa,Uh,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ao(i,t,e,n,s,r){Ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Ps.x-s*Ps.y,Sr.y=s*Ps.x+r*Ps.y):Sr.copy(Ps),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(s0)}class Uc extends Fe{constructor(t=null,e=1,n=1,s,r,o,a,h,c=Ue,l=Ue,u,d){super(null,o,a,h,c,l,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nh extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ls=new fe,Fh=new fe,Ro=[],Oh=new ls,Td=new fe,Er=new Vt,wr=new ur;class li extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Td)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Oh.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Oh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),wr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Fh.multiplyMatrices(n,Ls),Er.matrixWorld=Fh,Er.raycast(t,Ro);for(let o=0,a=Ro.length;o<a;o++){const h=Ro[o];h.instanceId=r,h.object=this,e.push(h)}Ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uc(new Float32Array(s*this.count),s,this.count,Tc,Fn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*t;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const tl=new I,Ad=new I,Rd=new Jt;class Wi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=tl.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ki=new ur,Cd=new rt(.5,.5),Co=new I;class Nc{constructor(t=new Wi,e=new Wi,n=new Wi,s=new Wi,r=new Wi,o=new Wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],c=r[3],l=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],x=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,f-l,p-g,E-M).normalize(),s[1].setComponents(c+o,f+l,p+g,E+M).normalize(),s[2].setComponents(c+a,f+u,p+_,E+x).normalize(),s[3].setComponents(c-a,f-u,p-_,E-x).normalize(),n)s[4].setComponents(h,d,m,v).normalize(),s[5].setComponents(c-h,f-d,p-m,E-v).normalize();else if(s[4].setComponents(c-h,f-d,p-m,E-v).normalize(),e===On)s[5].setComponents(c+h,f+d,p+m,E+v).normalize();else if(e===ia)s[5].setComponents(h,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);const e=Cd.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cs extends Fe{constructor(t,e,n,s,r,o,a,h,c){super(t,e,n,s,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class o0 extends Fe{constructor(t,e,n=ns,s,r,o,a=Ue,h=Ue,c,l=Wr,u=1){if(l!==Wr&&l!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ic(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ma extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],h=[],c=new I,l=new rt;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(o[d]/t+1)/2,l.y=(o[d+1]/t+1)/2,h.push(l.x,l.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Hn extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const c=this;s=Math.floor(s),r=Math.floor(r);const l=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(l),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function M(){const v=new I,E=new I;let w=0;const A=(e-t)/n;for(let R=0;R<=r;R++){const y=[],S=R/r,C=S*(e-t)+t;for(let N=0;N<=s;N++){const z=N/s,H=z*h+a,W=Math.sin(H),L=Math.cos(H);E.x=C*W,E.y=-S*n+m,E.z=C*L,u.push(E.x,E.y,E.z),v.set(W,A,L).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-S),y.push(g++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const S=_[y][R],C=_[y+1][R],N=_[y+1][R+1],z=_[y][R+1];(t>0||y!==0)&&(l.push(S,C,z),w+=3),(e>0||y!==r-1)&&(l.push(C,N,z),w+=3)}c.addGroup(p,w,0),p+=w}function x(v){const E=g,w=new rt,A=new I;let R=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const H=N/s*h+a,W=Math.cos(H),L=Math.sin(H);A.x=y*L,A.y=m*S,A.z=y*W,u.push(A.x,A.y,A.z),d.push(0,S,0),w.x=W*.5+.5,w.y=L*.5*S+.5,f.push(w.x,w.y),g++}for(let N=0;N<s;N++){const z=E+N,H=C+N;v===!0?l.push(H,H+1,z):l.push(H+1,H,z),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ga extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),l(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new I,v=new I,E=new I;for(let w=0;w<e.length;w+=3)f(e[w+0],x),f(e[w+1],v),f(e[w+2],E),h(x,v,E,M)}function h(M,x,v,E){const w=E+1,A=[];for(let R=0;R<=w;R++){A[R]=[];const y=M.clone().lerp(v,R/w),S=x.clone().lerp(v,R/w),C=w-R;for(let N=0;N<=C;N++)N===0&&R===w?A[R][N]=y:A[R][N]=y.clone().lerp(S,N/C)}for(let R=0;R<w;R++)for(let y=0;y<2*(w-R)-1;y++){const S=Math.floor(y/2);y%2===0?(d(A[R][S+1]),d(A[R+1][S]),d(A[R][S])):(d(A[R][S+1]),d(A[R+1][S+1]),d(A[R+1][S]))}}function c(M){const x=new I;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function l(){const M=new I;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=m(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const x=o[M+0],v=o[M+2],E=o[M+4],w=Math.max(x,v,E),A=Math.min(x,v,E);w>.9&&A<.1&&(x<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const M=new I,x=new I,v=new I,E=new I,w=new rt,A=new rt,R=new rt;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),w.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),E.copy(M).add(x).add(v).divideScalar(3);const C=m(E);_(w,S+0,M,C),_(A,S+2,x,C),_(R,S+4,v,C)}}function _(M,x,v,E){E<0&&M.x===1&&(o[x]=M.x-1),v.x===0&&v.z===0&&(o[x]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.vertices,t.indices,t.radius,t.details)}}class Fc extends ga{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fc(t.radius,t.detail)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const l=n[s],d=n[s+1]-l,f=(o-l)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=e||(o.isVector2?new rt:new I);return h.copy(a).sub(o).normalize(),h}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,h=new fe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const l=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oc extends qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(t,e=new rt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=h-this.aX,f=c-this.aY;h=d*l-f*u+this.aX,c=d*u+f*l+this.aY}return n.set(h,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pd extends Oc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function zc(){let i=0,t=0,e=0,n=0;function s(r,o,a,h){i=r,t=a,e=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,l,u){let d=(o-r)/c-(a-r)/(c+l)+(a-o)/l,f=(a-o)/l-(h-o)/(l+u)+(h-a)/u;d*=l,f*=l,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Po=new I,el=new zc,nl=new zc,il=new zc;class Bc extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,l;this.closed||a>0?c=s[(a-1)%r]:(Po.subVectors(s[0],s[1]).add(s[0]),c=Po);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Po.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Po),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),el.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,g,_,m),nl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,g,_,m),il.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,g,_,m)}else this.curveType==="catmullrom"&&(el.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),nl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),il.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(el.calc(h),nl.calc(h),il.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,h=i*a;return(2*e-2*n+r+o)*h+(-3*e+3*n-2*r-o)*a+r*i+e}function Ld(i,t){const e=1-i;return e*e*t}function Id(i,t){return 2*(1-i)*i*t}function Dd(i,t){return i*i*t}function Or(i,t,e,n){return Ld(i,t)+Id(i,e)+Dd(i,n)}function Ud(i,t){const e=1-i;return e*e*e*t}function Nd(i,t){const e=1-i;return 3*e*e*i*t}function Fd(i,t){return 3*(1-i)*i*i*t}function Od(i,t){return i*i*i*t}function zr(i,t,e,n,s){return Ud(i,t)+Nd(i,e)+Fd(i,n)+Od(i,s)}class a0 extends qn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zd extends qn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y),zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class l0 extends qn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bd extends qn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c0 extends qn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class h0 extends qn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class u0 extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],c=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(zh(a,h.x,c.x,l.x,u.x),zh(a,h.y,c.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var ra=Object.freeze({__proto__:null,ArcCurve:Pd,CatmullRomCurve3:Bc,CubicBezierCurve:a0,CubicBezierCurve3:zd,EllipseCurve:Oc,LineCurve:l0,LineCurve3:Bd,QuadraticBezierCurve:c0,QuadraticBezierCurve3:h0,SplineCurve:u0});class kd extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ra[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),c=h===0?0:1-o/h;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,h=o.getPoints(a);for(let c=0;c<h.length;c++){const l=h[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ra[s.type]().fromJSON(s))}return this}}class Bh extends kd{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new l0(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new c0(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new a0(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new u0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+a,e+h,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,h){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,n,s,r,o,a,h),this}absellipse(t,e,n,s,r,o,a,h){const c=new Oc(t,e,n,s,r,o,a,h);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class io extends Bh{constructor(t){super(t),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Bh().fromJSON(s))}return this}}function Hd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=f0(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,c;if(n&&(r=qd(i,t,r,e)),i.length>80*e){a=1/0,h=1/0;let l=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=i[d],g=i[d+1];f<a&&(a=f),g<h&&(h=g),f>l&&(l=f),g>u&&(u=g)}c=Math.max(l-a,u-h),c=c!==0?32767/c:0}return Yr(r,o,e,a,h,c,0),o}function f0(i,t,e,n,s){let r;if(s===ip(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=kh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=kh(o/n|0,i[o],i[o+1],r);return r&&er(r,r.next)&&(Jr(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(er(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&$d(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,c=i.next;if(r?Gd(i,n,s,r):Vd(i)){t.push(h.i,i.i,c.i),Jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Wd(ss(i),t),Yr(i,t,e,n,s,r,2)):o===2&&Xd(i,t,e,n,s,r):Yr(ss(i),t,e,n,s,r,1);break}}}function Vd(i){const t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,h=e.y,c=n.y,l=Math.min(s,r,o),u=Math.min(a,h,c),d=Math.max(s,r,o),f=Math.max(a,h,c);let g=n.next;for(;g!==t;){if(g.x>=l&&g.x<=d&&g.y>=u&&g.y<=f&&Ir(s,a,r,h,o,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;const a=s.x,h=r.x,c=o.x,l=s.y,u=r.y,d=o.y,f=Math.min(a,h,c),g=Math.min(l,u,d),_=Math.max(a,h,c),m=Math.max(l,u,d),p=sc(f,g,t,e,n),M=sc(_,m,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ir(a,l,h,u,c,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ir(a,l,h,u,c,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ir(a,l,h,u,c,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ir(a,l,h,u,c,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Wd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!er(n,s)&&p0(n,e,e.next,s)&&Zr(n,s)&&Zr(s,n)&&(t.push(n.i,e.i,s.i),Jr(e),Jr(e.next),e=i=s),e=e.next}while(e!==i);return ss(e)}function Xd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tp(o,a)){let h=m0(o,a);o=ss(o,o.next),h=ss(h,h.next),Yr(o,t,e,n,s,r,0),Yr(h,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,h=r<o-1?t[r+1]*n:i.length,c=f0(i,a,h,n,!1);c===c.next&&(c.steiner=!0),s.push(Qd(c))}s.sort(Yd);for(let r=0;r<s.length;r++)e=Zd(s[r],e);return e}function Yd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zd(i,t){const e=Jd(i,t);if(!e)return t;const n=m0(e,i);return ss(n,n.next),ss(e,e.next)}function Jd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(er(i,e))return e;do{if(er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,h=o.x,c=o.y;let l=1/0;e=o;do{if(n>=e.x&&e.x>=h&&n!==e.x&&d0(s<c?n:r,s,h,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Zr(e,i)&&(u<l||u===l&&(e.x>o.x||e.x===o.x&&Kd(o,e)))&&(o=e,l=u)}e=e.next}while(e!==a);return o}function Kd(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function $d(i,t,e,n){let s=i;do s.z===0&&(s.z=sc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jd(s)}function jd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let h=e;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function sc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function d0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ir(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&d0(i,t,e,n,s,r,o,a)}function tp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ep(i,t)&&(Zr(i,t)&&Zr(t,i)&&np(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||er(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function er(i,t){return i.x===t.x&&i.y===t.y}function p0(i,t,e,n){const s=Io(Ee(i,t,e)),r=Io(Ee(i,t,n)),o=Io(Ee(e,n,i)),a=Io(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&Lo(i,e,t)||r===0&&Lo(i,n,t)||o===0&&Lo(e,i,n)||a===0&&Lo(e,t,n))}function Lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function ep(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&p0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function np(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function m0(i,t){const e=rc(i.i,i.x,i.y),n=rc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kh(i,t,e,n){const s=rc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ip(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class sp{static triangulate(t,e,n=2){return Hd(t,e,n)}}class zn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return zn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Hh(t),Vh(n,t);let o=t.length;e.forEach(Hh);for(let h=0;h<e.length;h++)s.push(o),o+=e[h].length,Vh(n,e[h]);const a=sp.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function Hh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class kc extends Te{constructor(t=new io([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,h=t.length;a<h;a++){const c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){const h=[],c=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:rp;let x,v=!1,E,w,A,R;p&&(x=p.getSpacedPoints(l),v=!0,d=!1,E=p.computeFrenetFrames(l,!1),w=new I,A=new I,R=new I),d||(m=0,f=0,g=0,_=0);const y=a.extractPoints(c);let S=y.shape;const C=y.holes;if(!zn.isClockWise(S)){S=S.reverse();for(let nt=0,j=C.length;nt<j;nt++){const st=C[nt];zn.isClockWise(st)&&(C[nt]=st.reverse())}}function z(nt){const st=10000000000000001e-36;let Q=nt[0];for(let pt=1;pt<=nt.length;pt++){const at=pt%nt.length,gt=nt[at],Wt=gt.x-Q.x,Ht=gt.y-Q.y,P=Wt*Wt+Ht*Ht,b=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(Q.x),Math.abs(Q.y)),V=st*b*b;if(P<=V){nt.splice(at,1),pt--;continue}Q=gt}}z(S),C.forEach(z);const H=C.length,W=S;for(let nt=0;nt<H;nt++){const j=C[nt];S=S.concat(j)}function L(nt,j,st){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(j,st)}const U=S.length;function F(nt,j,st){let Q,pt,at;const gt=nt.x-j.x,Wt=nt.y-j.y,Ht=st.x-nt.x,P=st.y-nt.y,b=gt*gt+Wt*Wt,V=gt*P-Wt*Ht;if(Math.abs(V)>Number.EPSILON){const q=Math.sqrt(b),it=Math.sqrt(Ht*Ht+P*P),Z=j.x-Wt/q,Pt=j.y+gt/q,dt=st.x-P/it,At=st.y+Ht/it,Rt=((dt-Z)*P-(At-Pt)*Ht)/(gt*P-Wt*Ht);Q=Z+gt*Rt-nt.x,pt=Pt+Wt*Rt-nt.y;const lt=Q*Q+pt*pt;if(lt<=2)return new rt(Q,pt);at=Math.sqrt(lt/2)}else{let q=!1;gt>Number.EPSILON?Ht>Number.EPSILON&&(q=!0):gt<-Number.EPSILON?Ht<-Number.EPSILON&&(q=!0):Math.sign(Wt)===Math.sign(P)&&(q=!0),q?(Q=-Wt,pt=gt,at=Math.sqrt(b)):(Q=gt,pt=Wt,at=Math.sqrt(b/2))}return new rt(Q/at,pt/at)}const $=[];for(let nt=0,j=W.length,st=j-1,Q=nt+1;nt<j;nt++,st++,Q++)st===j&&(st=0),Q===j&&(Q=0),$[nt]=F(W[nt],W[st],W[Q]);const Y=[];let et,ot=$.concat();for(let nt=0,j=H;nt<j;nt++){const st=C[nt];et=[];for(let Q=0,pt=st.length,at=pt-1,gt=Q+1;Q<pt;Q++,at++,gt++)at===pt&&(at=0),gt===pt&&(gt=0),et[Q]=F(st[Q],st[at],st[gt]);Y.push(et),ot=ot.concat(et)}let It;if(m===0)It=zn.triangulateShape(W,C);else{const nt=[],j=[];for(let st=0;st<m;st++){const Q=st/m,pt=f*Math.cos(Q*Math.PI/2),at=g*Math.sin(Q*Math.PI/2)+_;for(let gt=0,Wt=W.length;gt<Wt;gt++){const Ht=L(W[gt],$[gt],at);bt(Ht.x,Ht.y,-pt),Q===0&&nt.push(Ht)}for(let gt=0,Wt=H;gt<Wt;gt++){const Ht=C[gt];et=Y[gt];const P=[];for(let b=0,V=Ht.length;b<V;b++){const q=L(Ht[b],et[b],at);bt(q.x,q.y,-pt),Q===0&&P.push(q)}Q===0&&j.push(P)}}It=zn.triangulateShape(nt,j)}const Tt=It.length,J=g+_;for(let nt=0;nt<U;nt++){const j=d?L(S[nt],ot[nt],J):S[nt];v?(A.copy(E.normals[0]).multiplyScalar(j.x),w.copy(E.binormals[0]).multiplyScalar(j.y),R.copy(x[0]).add(A).add(w),bt(R.x,R.y,R.z)):bt(j.x,j.y,0)}for(let nt=1;nt<=l;nt++)for(let j=0;j<U;j++){const st=d?L(S[j],ot[j],J):S[j];v?(A.copy(E.normals[nt]).multiplyScalar(st.x),w.copy(E.binormals[nt]).multiplyScalar(st.y),R.copy(x[nt]).add(A).add(w),bt(R.x,R.y,R.z)):bt(st.x,st.y,u/l*nt)}for(let nt=m-1;nt>=0;nt--){const j=nt/m,st=f*Math.cos(j*Math.PI/2),Q=g*Math.sin(j*Math.PI/2)+_;for(let pt=0,at=W.length;pt<at;pt++){const gt=L(W[pt],$[pt],Q);bt(gt.x,gt.y,u+st)}for(let pt=0,at=C.length;pt<at;pt++){const gt=C[pt];et=Y[pt];for(let Wt=0,Ht=gt.length;Wt<Ht;Wt++){const P=L(gt[Wt],et[Wt],Q);v?bt(P.x,P.y+x[l-1].y,x[l-1].x+st):bt(P.x,P.y,u+st)}}}mt(),ft();function mt(){const nt=s.length/3;if(d){let j=0,st=U*j;for(let Q=0;Q<Tt;Q++){const pt=It[Q];Ot(pt[2]+st,pt[1]+st,pt[0]+st)}j=l+m*2,st=U*j;for(let Q=0;Q<Tt;Q++){const pt=It[Q];Ot(pt[0]+st,pt[1]+st,pt[2]+st)}}else{for(let j=0;j<Tt;j++){const st=It[j];Ot(st[2],st[1],st[0])}for(let j=0;j<Tt;j++){const st=It[j];Ot(st[0]+U*l,st[1]+U*l,st[2]+U*l)}}n.addGroup(nt,s.length/3-nt,0)}function ft(){const nt=s.length/3;let j=0;Dt(W,j),j+=W.length;for(let st=0,Q=C.length;st<Q;st++){const pt=C[st];Dt(pt,j),j+=pt.length}n.addGroup(nt,s.length/3-nt,1)}function Dt(nt,j){let st=nt.length;for(;--st>=0;){const Q=st;let pt=st-1;pt<0&&(pt=nt.length-1);for(let at=0,gt=l+m*2;at<gt;at++){const Wt=U*at,Ht=U*(at+1),P=j+Q+Wt,b=j+pt+Wt,V=j+pt+Ht,q=j+Q+Ht;ye(P,b,V,q)}}}function bt(nt,j,st){h.push(nt),h.push(j),h.push(st)}function Ot(nt,j,st){Gt(nt),Gt(j),Gt(st);const Q=s.length/3,pt=M.generateTopUV(n,s,Q-3,Q-2,Q-1);D(pt[0]),D(pt[1]),D(pt[2])}function ye(nt,j,st,Q){Gt(nt),Gt(j),Gt(Q),Gt(j),Gt(st),Gt(Q);const pt=s.length/3,at=M.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);D(at[0]),D(at[1]),D(at[3]),D(at[1]),D(at[2]),D(at[3])}function Gt(nt){s.push(h[nt*3+0]),s.push(h[nt*3+1]),s.push(h[nt*3+2])}function D(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return op(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ra[s.type]().fromJSON(s)),new kc(n,t.options)}}const rp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],h=t[n*3+1],c=t[s*3],l=t[s*3+1];return[new rt(r,o),new rt(a,h),new rt(c,l)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],h=t[e*3+2],c=t[n*3],l=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new rt(o,1-h),new rt(c,1-u),new rt(d,1-g),new rt(_,1-p)]:[new rt(a,1-h),new rt(l,1-u),new rt(f,1-g),new rt(m,1-p)]}};function op(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class _a extends ga{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _a(t.radius,t.detail)}}class Hc extends Te{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);const r=[],o=[],a=[],h=[],c=[],l=1/e,u=new I,d=new rt,f=new I,g=new I,_=new I;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),h.push(f.x,f.y,f.z);break;case t.length-1:h.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),h.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){const x=n+M*l*s,v=Math.sin(x),E=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),d.x=M/e,d.y=w/(t.length-1),a.push(d.x,d.y);const A=h[3*w+0]*v,R=h[3*w+1],y=h[3*w+0]*E;c.push(A,R,y)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const v=x+M*t.length,E=v,w=v+t.length,A=v+t.length+1,R=v+1;r.push(E,w,R),r.push(A,R,w)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.points,t.segments,t.phiStart,t.phiLength)}}class Wn extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),c=a+1,l=h+1,u=t/a,d=e/h,f=[],g=[],_=[],m=[];for(let p=0;p<l;p++){const M=p*d-o;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(x/a),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let M=0;M<a;M++){const x=M+c*p,v=M+c*(p+1),E=M+1+c*(p+1),w=M+1+c*p;f.push(x,v,w),f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.widthSegments,t.heightSegments)}}class va extends Te{constructor(t=new io([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(t)===!1)c(t);else for(let l=0;l<t.length;l++)c(t[l]),this.addGroup(a,h,l),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function c(l){const u=s.length/3,d=l.extractPoints(e);let f=d.shape;const g=d.holes;zn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];zn.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=zn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],x=M[0]+u,v=M[1]+u,E=M[2]+u;n.push(x,v,E),h+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return ap(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new va(n,t.curveSegments)}}function ap(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class hs extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let c=0;const l=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&h===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const w=E/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-x),M.push(c++)}l.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=l[p][M+1],v=l[p][M],E=l[p+1][M],w=l[p+1][M+1];(p!==0||o>0)&&f.push(x,v,w),(p!==n-1||h<Math.PI)&&f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dr extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],c=[],l=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),l.x=t*Math.cos(_),l.y=t*Math.sin(_),d.subVectors(u,l).normalize(),h.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xa extends Te{constructor(t=new h0(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,h=new I,c=new rt;let l=new I;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),M(),p()}function m(x){l=t.getPointAt(x/e,l);const v=o.normals[x],E=o.binormals[x];for(let w=0;w<=s;w++){const A=w/s*Math.PI*2,R=Math.sin(A),y=-Math.cos(A);h.x=y*v.x+R*E.x,h.y=y*v.y+R*E.y,h.z=y*v.z+R*E.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const E=(s+1)*(x-1)+(v-1),w=(s+1)*x+(v-1),A=(s+1)*x+v,R=(s+1)*(x-1)+v;g.push(E,w,R),g.push(w,A,R)}}function M(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)c.x=x/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new xa(new ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class pe extends fr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lp extends fr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cp extends fr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const sl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class hp{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,h;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){const u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const up=new hp;class Vc{constructor(t){this.manager=t!==void 0?t:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Is=new WeakMap;class fp extends Vc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=sl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Is.get(o);u===void 0&&(u=[],Is.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=qr("img");function h(){l(),e&&e(this);const u=Is.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Is.delete(this),r.manager.itemEnd(t)}function c(u){l(),s&&s(u),sl.remove(`image:${t}`);const d=Is.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Is.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){a.removeEventListener("load",h,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",h,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),sl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class dp extends Vc{constructor(t){super(t)}load(t,e,n,s){const r=new Fe,o=new fp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Gc extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class pp extends Gc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const rl=new fe,Gh=new I,Wh=new I;class g0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wh),e.updateMatrixWorld(),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class mp extends g0{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Qs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Wc extends Gc{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Xh=new fe,Tr=new I,ol=new I;class gp extends g0{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Tr),ol.copy(n.position),ol.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ol),n.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh,n.coordinateSystem,n.reversedDepth)}}class Li extends Gc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _p extends e0{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class vp extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function qh(i,t,e,n){const s=xp(n);switch(e){case Vu:return i*t;case Tc:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case Wu:return i*t*2/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Cc:return i*t*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Dl:return Math.max(i,8)*Math.max(t,8)/2;case Nl:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $o:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xu:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xp(i){switch(i){case Vn:case Bu:return{byteLength:1,components:1};case Vr:case ku:case no:return{byteLength:2,components:1};case Ec:case wc:return{byteLength:2,components:4};case ns:case bc:case Fn:return{byteLength:4,components:1};case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mp(i){const t=new WeakMap;function e(a,h){const c=a.array,l=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,c,l),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,h,c){const l=h.array,u=h.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,l);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var yp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,xm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Mm=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,s1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,h1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,R1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,z1=`#define MATCAP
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
}`,B1=`#define MATCAP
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
}`,k1=`#define NORMAL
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
}`,H1=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,V1=`#define PHONG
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
}`,G1=`#define PHONG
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
}`,W1=`#define STANDARD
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
}`,X1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,q1=`#define TOON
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
}`,Y1=`#define TOON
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
}`,Z1=`uniform float size;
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
}`,J1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,$1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:yp,alphahash_pars_fragment:Sp,alphamap_fragment:bp,alphamap_pars_fragment:Ep,alphatest_fragment:wp,alphatest_pars_fragment:Tp,aomap_fragment:Ap,aomap_pars_fragment:Rp,batching_pars_vertex:Cp,batching_vertex:Pp,begin_vertex:Lp,beginnormal_vertex:Ip,bsdfs:Dp,iridescence_fragment:Up,bumpmap_pars_fragment:Np,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Bp,color_fragment:kp,color_pars_fragment:Hp,color_pars_vertex:Vp,color_vertex:Gp,common:Wp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:Zp,emissivemap_fragment:Jp,emissivemap_pars_fragment:Kp,colorspace_fragment:$p,colorspace_pars_fragment:jp,envmap_fragment:Qp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:om,fog_pars_fragment:am,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:_m,lights_physical_fragment:vm,lights_physical_pars_fragment:xm,lights_fragment_begin:Mm,lights_fragment_maps:ym,lights_fragment_end:Sm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Dm,morphcolor_vertex:Um,morphnormal_vertex:Nm,morphtarget_pars_vertex:Fm,morphtarget_vertex:Om,normal_fragment_begin:zm,normal_fragment_maps:Bm,normal_pars_fragment:km,normal_pars_vertex:Hm,normal_vertex:Vm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Ym,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:$m,dithering_fragment:jm,dithering_pars_fragment:Qm,roughnessmap_fragment:t1,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:n1,shadowmap_pars_vertex:i1,shadowmap_vertex:s1,shadowmask_pars_fragment:r1,skinbase_vertex:o1,skinning_pars_vertex:a1,skinning_vertex:l1,skinnormal_vertex:c1,specularmap_fragment:h1,specularmap_pars_fragment:u1,tonemapping_fragment:f1,tonemapping_pars_fragment:d1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:g1,uv_pars_vertex:_1,uv_vertex:v1,worldpos_vertex:x1,background_vert:M1,background_frag:y1,backgroundCube_vert:S1,backgroundCube_frag:b1,cube_vert:E1,cube_frag:w1,depth_vert:T1,depth_frag:A1,distanceRGBA_vert:R1,distanceRGBA_frag:C1,equirect_vert:P1,equirect_frag:L1,linedashed_vert:I1,linedashed_frag:D1,meshbasic_vert:U1,meshbasic_frag:N1,meshlambert_vert:F1,meshlambert_frag:O1,meshmatcap_vert:z1,meshmatcap_frag:B1,meshnormal_vert:k1,meshnormal_frag:H1,meshphong_vert:V1,meshphong_frag:G1,meshphysical_vert:W1,meshphysical_frag:X1,meshtoon_vert:q1,meshtoon_frag:Y1,points_vert:Z1,points_frag:J1,shadow_vert:K1,shadow_frag:$1,sprite_vert:j1,sprite_frag:Q1},vt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Un={basic:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:We([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:We([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:We([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:We([vt.points,vt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:We([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:We([vt.common,vt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:We([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:We([vt.sprite,vt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:We([vt.common,vt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:We([vt.lights,vt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Un.physical={uniforms:We([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Do={r:0,b:0,g:0},Hi=new An,tg=new fe;function eg(i,t,e,n,s,r,o){const a=new Yt(0);let h=r===!0?0:1,c,l,u=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const E=g(x);E===null?p(a,h):E&&E.isColor&&(p(E,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const E=g(v);E&&(E.isCubeTexture||E.mapping===pa)?(l===void 0&&(l=new Vt(new ci(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:tr(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Hi.copy(v.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),l.material.uniforms.envMap.value=E,l.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Hi)),l.material.toneMapped=ne.getTransfer(E.colorSpace)!==he,(u!==E||d!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Vt(new Wn(2,2),new Gn({name:"BackgroundMaterial",uniforms:tr(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ne.getTransfer(E.colorSpace)!==he,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(Do,t0(i)),n.buffers.color.setClear(Do.r,Do.g,Do.b,v,o)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),h=v,p(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(x){h=x,p(a,h)},render:_,addToRenderList:m,dispose:M}}function ng(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(S,C,N,z,H){let W=!1;const L=u(z,N,C);r!==L&&(r=L,c(r.object)),W=f(S,z,N,H),W&&g(S,z,N,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(S,C,N,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function h(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function l(S){return i.deleteVertexArray(S)}function u(S,C,N){const z=N.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let W=H[C.id];W===void 0&&(W={},H[C.id]=W);let L=W[z];return L===void 0&&(L=d(h()),W[z]=L),L}function d(S){const C=[],N=[],z=[];for(let H=0;H<e;H++)C[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,C,N,z){const H=r.attributes,W=C.attributes;let L=0;const U=N.getAttributes();for(const F in U)if(U[F].location>=0){const Y=H[F];let et=W[F];if(et===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),Y===void 0||Y.attribute!==et||et&&Y.data!==et.data)return!0;L++}return r.attributesNum!==L||r.index!==z}function g(S,C,N,z){const H={},W=C.attributes;let L=0;const U=N.getAttributes();for(const F in U)if(U[F].location>=0){let Y=W[F];Y===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));const et={};et.attribute=Y,Y&&Y.data&&(et.data=Y.data),H[F]=et,L++}r.attributes=H,r.attributesNum=L,r.index=z}function _(){const S=r.newAttributes;for(let C=0,N=S.length;C<N;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const N=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;N[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),H[S]!==C&&(i.vertexAttribDivisor(S,C),H[S]=C)}function M(){const S=r.newAttributes,C=r.enabledAttributes;for(let N=0,z=C.length;N<z;N++)C[N]!==S[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function x(S,C,N,z,H,W,L){L===!0?i.vertexAttribIPointer(S,C,N,H,W):i.vertexAttribPointer(S,C,N,z,H,W)}function v(S,C,N,z){_();const H=z.attributes,W=N.getAttributes(),L=C.defaultAttributeValues;for(const U in W){const F=W[U];if(F.location>=0){let $=H[U];if($===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const Y=$.normalized,et=$.itemSize,ot=t.get($);if(ot===void 0)continue;const It=ot.buffer,Tt=ot.type,J=ot.bytesPerElement,mt=Tt===i.INT||Tt===i.UNSIGNED_INT||$.gpuType===bc;if($.isInterleavedBufferAttribute){const ft=$.data,Dt=ft.stride,bt=$.offset;if(ft.isInstancedInterleavedBuffer){for(let Ot=0;Ot<F.locationSize;Ot++)p(F.location+Ot,ft.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ot=0;Ot<F.locationSize;Ot++)m(F.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Ot=0;Ot<F.locationSize;Ot++)x(F.location+Ot,et/F.locationSize,Tt,Y,Dt*J,(bt+et/F.locationSize*Ot)*J,mt)}else{if($.isInstancedBufferAttribute){for(let ft=0;ft<F.locationSize;ft++)p(F.location+ft,$.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ft=0;ft<F.locationSize;ft++)m(F.location+ft);i.bindBuffer(i.ARRAY_BUFFER,It);for(let ft=0;ft<F.locationSize;ft++)x(F.location+ft,et/F.locationSize,Tt,Y,et*J,et/F.locationSize*ft*J,mt)}}else if(L!==void 0){const Y=L[U];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(F.location,Y);break;case 3:i.vertexAttrib3fv(F.location,Y);break;case 4:i.vertexAttrib4fv(F.location,Y);break;default:i.vertexAttrib1fv(F.location,Y)}}}}M()}function E(){R();for(const S in n){const C=n[S];for(const N in C){const z=C[N];for(const H in z)l(z[H].object),delete z[H];delete C[N]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const N in C){const z=C[N];for(const H in z)l(z[H].object),delete z[H];delete C[N]}delete n[S.id]}function A(S){for(const C in n){const N=n[C];if(N[S.id]===void 0)continue;const z=N[S.id];for(const H in z)l(z[H].object),delete z[H];delete N[S.id]}}function R(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function ig(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let g=0;g<u;g++)f+=l[g];e.update(f,n,1)}function h(c,l,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],l[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,l,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=l[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function sg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===no&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!R)}function h(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function rg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Wi,a=new Jt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=l(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?l(null):c();else{const M=r?0:n,x=M*4;let v=p.clippingState||null;h.value=v,v=l(g,d,x,f);for(let E=0;E!==x;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=h.value,g!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function og(i){let t=new WeakMap;function e(o,a){return a===Rl?o.mapping=Js:a===Cl&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Rl||a===Cl)if(t.has(o)){const h=t.get(o).texture;return e(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const c=new Sd(h.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ks=4,Yh=[.125,.215,.35,.446,.526,.582],Ji=20,al=new _p,Zh=new Yt;let ll=null,cl=0,hl=0,ul=!1;const Xi=(1+Math.sqrt(5))/2,Ds=1/Xi,Jh=[new I(-Xi,Ds,0),new I(Xi,Ds,0),new I(-Ds,0,Xi),new I(Ds,0,Xi),new I(0,Xi,-Ds),new I(0,Xi,Ds),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ag=new I;class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=ag}=r;ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,n,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,cl,hl),this._renderer.xr.enabled=ul,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:no,format:wn,colorSpace:js,depthBuffer:!1},s=$h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lg(r)),this._blurMaterial=cg(r,t,e)}return s}_compileMaterial(t){const e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,al)}_sceneToCubeUV(t,e,n,s,r){const h=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Zh),u.toneMapping=Pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Rn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new Vt(new ci,_);let p=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(Zh),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(h.up.set(0,c[x],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[x],r.y,r.z)):v===1?(h.up.set(0,0,c[x]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[x],r.z)):(h.up.set(0,c[x],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[x]));const E=this._cubeSize;Uo(s,v*E,x>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,h),u.render(t,h)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Js||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const h=this._cubeSize;Uo(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,al)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(s-r-1)%Jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new Vt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ji-1),_=r/g,m=isFinite(r)?1+Math.floor(l*_):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);const p=[];let M=0;for(let A=0;A<Ji;++A){const R=A/_,y=Math.exp(-R*R/2);p.push(y),A===0?M+=y:A<m&&(M+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[s],E=3*v*(s>x-ks?s-x+ks:0),w=4*(this._cubeSize-v);Uo(e,E,w,3*v,2*v),h.setRenderTarget(e),h.render(u,al)}}function lg(i){const t=[],e=[],n=[];let s=i;const r=i-ks+1+Yh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let h=1/a;o>i-ks?h=Yh[o-i+ks-1]:o===0&&(h=0),n.push(h);const c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,R=w>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(y,_*g*w),x.set(d,m*g*w);const S=[w,w,w,w,w,w];v.set(S,p*g*w)}const E=new Te;E.setAttribute("position",new qe(M,_)),E.setAttribute("uv",new qe(x,m)),E.setAttribute("faceIndex",new qe(v,p)),t.push(E),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $h(i,t,e){const n=new is(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cg(i,t,e){const n=new Float32Array(Ji),s=new I(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function jh(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Qh(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function hg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const h=a.mapping,c=h===Rl||h===Cl,l=h===Js||h===Ks;if(c||l){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Kh(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||l&&f&&s(f)?(e===null&&(e=new Kh(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let h=0;const c=6;for(let l=0;l<c;l++)a[l]!==void 0&&h++;return h===c}function r(a){const h=a.target;h.removeEventListener("dispose",r);const c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ug(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function h(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){const E=M[x+0],w=M[x+1],A=M[x+2];d.push(E,w,w,A,A,E)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const E=x+0,w=x+1,A=x+2;d.push(E,w,w,A,A,E)}}else return;const m=new(Zu(d)?Qu:ju)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function l(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:h,getWireframeAttribute:l}}function dg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function h(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function l(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function pg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,t,e){const n=new WeakMap,s=new ue;function r(o,a,h){const c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let E=a.attributes.position.count*v,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*w*4*u),R=new Ju(A,E,w,u);R.type=Fn,R.needsUpdate=!0;const y=v*4;for(let C=0;C<u;C++){const N=p[C],z=M[C],H=x[C],W=E*w*4*C;for(let L=0;L<N.count;L++){const U=L*y;g===!0&&(s.fromBufferAttribute(N,L),A[W+U+0]=s.x,A[W+U+1]=s.y,A[W+U+2]=s.z,A[W+U+3]=0),_===!0&&(s.fromBufferAttribute(z,L),A[W+U+4]=s.x,A[W+U+5]=s.y,A[W+U+6]=s.z,A[W+U+7]=0),m===!0&&(s.fromBufferAttribute(H,L),A[W+U+8]=s.x,A[W+U+9]=s.y,A[W+U+10]=s.z,A[W+U+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new rt(E,w)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gg(i,t,e,n){let s=new WeakMap;function r(h){const c=n.render.frame,l=h.geometry,u=t.get(h,l);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){const d=h.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(h){const c=h.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const v0=new Fe,tu=new o0(1,1),x0=new Ju,M0=new sd,y0=new n0,eu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function pr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=eu[s];if(r===void 0&&(r=new Float32Array(s),eu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ma(i,t){let e=nu[t];e===void 0&&(e=new Int32Array(t),nu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;ru.set(n),i.uniformMatrix2fv(this.addr,!1,ru),Ie(e,n)}}function Sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;su.set(n),i.uniformMatrix3fv(this.addr,!1,su),Ie(e,n)}}function bg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;iu.set(n),i.uniformMatrix4fv(this.addr,!1,iu),Ie(e,n)}}function Eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tu.compareFunction=Yu,r=tu):r=v0,e.setTexture2D(t||r,s)}function Dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||M0,s)}function Ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||y0,s)}function Ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||x0,s)}function Fg(i){switch(i){case 5126:return _g;case 35664:return vg;case 35665:return xg;case 35666:return Mg;case 35674:return yg;case 35675:return Sg;case 35676:return bg;case 5124:case 35670:return Eg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}function Og(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){const e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function Bg(i,t){const e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function kg(i,t){const e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function Hg(i,t){const e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vg(i,t){const e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){const e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wg(i,t){i.uniform1iv(this.addr,t)}function Xg(i,t){i.uniform2iv(this.addr,t)}function qg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function Zg(i,t){i.uniform1uiv(this.addr,t)}function Jg(i,t){i.uniform2uiv(this.addr,t)}function Kg(i,t){i.uniform3uiv(this.addr,t)}function $g(i,t){i.uniform4uiv(this.addr,t)}function jg(i,t,e){const n=this.cache,s=t.length,r=Ma(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||v0,r[o])}function Qg(i,t,e){const n=this.cache,s=t.length,r=Ma(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||M0,r[o])}function t2(i,t,e){const n=this.cache,s=t.length,r=Ma(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||y0,r[o])}function e2(i,t,e){const n=this.cache,s=t.length,r=Ma(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||x0,r[o])}function n2(i){switch(i){case 5126:return Og;case 35664:return zg;case 35665:return Bg;case 35666:return kg;case 35674:return Hg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return Kg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return e2}}class i2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}}class s2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n2(e.type)}}class r2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function ou(i,t){i.seq.push(t),i.map[t.id]=t}function o2(i,t,e){const n=i.name,s=n.length;for(fl.lastIndex=0;;){const r=fl.exec(n),o=fl.lastIndex;let a=r[1];const h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){ou(e,c===void 0?new i2(a,i,t):new s2(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new r2(a),ou(e,u)),e=u}}}class jo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);o2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function au(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const a2=37297;let l2=0;function c2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const lu=new Jt;function h2(i){ne._getMatrix(lu,ne.workingColorSpace,i);const t=`mat3( ${lu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+c2(i.getShaderSource(t),a)}else return r}function u2(i,t){const e=h2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function f2(i,t){let e;switch(t){case vf:e="Linear";break;case xf:e="Reinhard";break;case Mf:e="Cineon";break;case Ou:e="ACESFilmic";break;case Sf:e="AgX";break;case bf:e="Neutral";break;case yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const No=new I;function d2(){ne.getLuminanceCoefficients(No);const i=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function m2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Dr(i){return i!==""}function hu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _2=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(_2,x2)}const v2=new Map;function x2(i,t){let e=$t[t];if(e===void 0){const n=v2.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}const M2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(i){return i.replace(M2,y2)}function y2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function du(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function S2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===K0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function b2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Ks:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function w2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fu:t="ENVMAP_BLENDING_MULTIPLY";break;case gf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function T2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function A2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const h=S2(e),c=b2(e),l=E2(e),u=w2(e),d=T2(e),f=p2(e),g=m2(r),_=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(m=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?$t.tonemapping_pars_fragment:"",e.toneMapping!==Pi?f2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,u2("linearToOutputTexel",e.outputColorSpace),d2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=oc(o),o=hu(o,e),o=uu(o,e),a=oc(a),a=hu(a,e),a=uu(a,e),o=fu(o),a=fu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,v=M+p+a,E=au(s,s.VERTEX_SHADER,x),w=au(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(E)||"",H=s.getShaderInfoLog(w)||"",W=N.trim(),L=z.trim(),U=H.trim();let F=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{const Y=cu(s,E,"vertex"),et=cu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+Y+`
`+et)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(L===""||U==="")&&($=!1);$&&(C.diagnostics={runnable:F,programLog:W,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(E),s.deleteShader(w),R=new jo(s,_),y=g2(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,a2)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let R2=0;class C2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new P2(t),e.set(t,n)),n}}class P2{constructor(t){this.id=R2++,this.code=t,this.usedTimes=0}}function L2(i,t,e,n,s,r,o){const a=new Ku,h=new C2,c=new Set,l=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,C,N,z){const H=N.fog,W=z.geometry,L=y.isMeshStandardMaterial?N.environment:null,U=(y.isMeshStandardMaterial?e:t).get(y.envMap||L),F=U&&U.mapping===pa?U.image.height:null,$=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,et=Y!==void 0?Y.length:0;let ot=0;W.morphAttributes.position!==void 0&&(ot=1),W.morphAttributes.normal!==void 0&&(ot=2),W.morphAttributes.color!==void 0&&(ot=3);let It,Tt,J,mt;if($){const re=Un[$];It=re.vertexShader,Tt=re.fragmentShader}else It=y.vertexShader,Tt=y.fragmentShader,h.update(y),J=h.getVertexShaderID(y),mt=h.getFragmentShaderID(y);const ft=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),bt=z.isInstancedMesh===!0,Ot=z.isBatchedMesh===!0,ye=!!y.map,Gt=!!y.matcap,D=!!U,nt=!!y.aoMap,j=!!y.lightMap,st=!!y.bumpMap,Q=!!y.normalMap,pt=!!y.displacementMap,at=!!y.emissiveMap,gt=!!y.metalnessMap,Wt=!!y.roughnessMap,Ht=y.anisotropy>0,P=y.clearcoat>0,b=y.dispersion>0,V=y.iridescence>0,q=y.sheen>0,it=y.transmission>0,Z=Ht&&!!y.anisotropyMap,Pt=P&&!!y.clearcoatMap,dt=P&&!!y.clearcoatNormalMap,At=P&&!!y.clearcoatRoughnessMap,Rt=V&&!!y.iridescenceMap,lt=V&&!!y.iridescenceThicknessMap,yt=q&&!!y.sheenColorMap,zt=q&&!!y.sheenRoughnessMap,Lt=!!y.specularMap,xt=!!y.specularColorMap,Zt=!!y.specularIntensityMap,O=it&&!!y.transmissionMap,ut=it&&!!y.thicknessMap,_t=!!y.gradientMap,Et=!!y.alphaMap,ct=y.alphaTest>0,tt=!!y.alphaHash,Ct=!!y.extensions;let Xt=Pi;y.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const me={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:Tt,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&z._colorsTexture!==null,instancing:bt,instancingColor:bt&&z.instanceColor!==null,instancingMorph:bt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:js,alphaToCoverage:!!y.alphaToCoverage,map:ye,matcap:Gt,envMap:D,envMapMode:D&&U.mapping,envMapCubeUVHeight:F,aoMap:nt,lightMap:j,bumpMap:st,normalMap:Q,displacementMap:d&&pt,emissiveMap:at,normalMapObjectSpace:Q&&y.normalMapType===Af,normalMapTangentSpace:Q&&y.normalMapType===qu,metalnessMap:gt,roughnessMap:Wt,anisotropy:Ht,anisotropyMap:Z,clearcoat:P,clearcoatMap:Pt,clearcoatNormalMap:dt,clearcoatRoughnessMap:At,dispersion:b,iridescence:V,iridescenceMap:Rt,iridescenceThicknessMap:lt,sheen:q,sheenColorMap:yt,sheenRoughnessMap:zt,specularMap:Lt,specularColorMap:xt,specularIntensityMap:Zt,transmission:it,transmissionMap:O,thicknessMap:ut,gradientMap:_t,opaque:y.transparent===!1&&y.blending===Hs&&y.alphaToCoverage===!1,alphaMap:Et,alphaTest:ct,alphaHash:tt,combine:y.combine,mapUv:ye&&_(y.map.channel),aoMapUv:nt&&_(y.aoMap.channel),lightMapUv:j&&_(y.lightMap.channel),bumpMapUv:st&&_(y.bumpMap.channel),normalMapUv:Q&&_(y.normalMap.channel),displacementMapUv:pt&&_(y.displacementMap.channel),emissiveMapUv:at&&_(y.emissiveMap.channel),metalnessMapUv:gt&&_(y.metalnessMap.channel),roughnessMapUv:Wt&&_(y.roughnessMap.channel),anisotropyMapUv:Z&&_(y.anisotropyMap.channel),clearcoatMapUv:Pt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(y.sheenRoughnessMap.channel),specularMapUv:Lt&&_(y.specularMap.channel),specularColorMapUv:xt&&_(y.specularColorMap.channel),specularIntensityMapUv:Zt&&_(y.specularIntensityMap.channel),transmissionMapUv:O&&_(y.transmissionMap.channel),thicknessMapUv:ut&&_(y.thicknessMap.channel),alphaMapUv:Et&&_(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Q||Ht),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(ye||Et),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Dt,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:ye&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:at&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===Xe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(M(S,y),x(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=g[y.type];let C;if(S){const N=Un[S];C=vd.clone(N.uniforms)}else C=y.uniforms;return C}function E(y,S){let C;for(let N=0,z=l.length;N<z;N++){const H=l[N];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new A2(i,S,y,r),l.push(C)),C}function w(y){if(--y.usedTimes===0){const S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),y.destroy()}}function A(y){h.remove(y)}function R(){h.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:R}}function I2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function D2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function h(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||D2),n.length>1&&n.sort(d||pu),s.length>1&&s.sort(d||pu)}function l(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:l,sort:c}}function U2(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new mu,i.set(n,[o])):s>=r.length?(o=new mu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function N2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Yt};break;case"SpotLight":e={position:new I,direction:new I,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function F2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let O2=0;function z2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B2(i){const t=new N2,e=F2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new fe,o=new fe;function a(c){let l=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,x=0,v=0,E=0,w=0,A=0;c.sort(z2);for(let y=0,S=c.length;y<S;y++){const C=c[y],N=C.color,z=C.intensity,H=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)l+=N.r*z,u+=N.g*z,d+=N.b*z;else if(C.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(C.sh.coefficients[L],z);A++}else if(C.isDirectionalLight){const L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const U=C.shadow,F=e.get(C);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=L,f++}else if(C.isSpotLight){const L=t.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(N).multiplyScalar(z),L.distance=H,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,n.spot[_]=L;const U=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,U.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[_]=U.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=W,v++}_++}else if(C.isRectAreaLight){const L=t.get(C);L.color.copy(N).multiplyScalar(z),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=L,m++}else if(C.isPointLight){const L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){const U=C.shadow,F=e.get(C);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=L,g++}else if(C.isHemisphereLight){const L=t.get(C);L.skyColor.copy(C.color).multiplyScalar(z),L.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=E,R.numLightProbes=A,n.version=O2++)}function h(c,l){let u=0,d=0,f=0,g=0,_=0;const m=l.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:h,state:n}}function gu(i){const t=new B2(i),e=[],n=[];function s(l){c.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function h(l){t.setupView(e,l)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function k2(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new gu(i),t.set(s,[a])):r>=o.length?(a=new gu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const H2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V2=`uniform sampler2D shadow_pass;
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
}`;function G2(i,t,e){let n=new Nc;const s=new rt,r=new rt,o=new ue,a=new lp({depthPacking:Tf}),h=new cp,c={},l=e.maxTextureSize,u={[Di]:Xe,[Xe]:Di,[ke]:ke},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:H2,fragmentShader:V2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Vt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(w,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ci),N.buffers.depth.getReversed()?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=p!==ei&&this.type===ei,H=p===ei&&this.type!==ei;for(let W=0,L=w.length;W<L;W++){const U=w[W],F=U.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const $=F.getFrameExtents();if(s.multiply($),r.copy(F.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/$.x),s.x=r.x*$.x,F.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/$.y),s.y=r.y*$.y,F.mapSize.y=r.y)),F.map===null||z===!0||H===!0){const et=this.type!==ei?{minFilter:Ue,magFilter:Ue}:{};F.map!==null&&F.map.dispose(),F.map=new is(s.x,s.y,et),F.map.texture.name=U.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const Y=F.getViewportCount();for(let et=0;et<Y;et++){const ot=F.getViewport(et);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),N.viewport(o),F.updateMatrices(U,et),n=F.getFrustum(),v(A,R,F.camera,U,this.type)}F.isPointLightShadow!==!0&&this.type===ei&&M(F,R),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,C)};function M(w,A){const R=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new is(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,R,f,_,null)}function x(w,A,R,y){let S=null;const C=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?h:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=S.uuid,z=A.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let W=H[z];W===void 0&&(W=S.clone(),H[z]=W,A.addEventListener("dispose",E)),S=W}if(S.visible=A.visible,S.wireframe=A.wireframe,y===ei?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=i.properties.get(S);N.light=R}return S}function v(w,A,R,y,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ei)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const z=t.update(w),H=w.material;if(Array.isArray(H)){const W=z.groups;for(let L=0,U=W.length;L<U;L++){const F=W[L],$=H[F.materialIndex];if($&&$.visible){const Y=x(w,$,y,S);w.onBeforeShadow(i,w,A,R,z,Y,F),i.renderBufferDirect(R,null,z,Y,w,F),w.onAfterShadow(i,w,A,R,z,Y,F)}}}else if(H.visible){const W=x(w,H,y,S);w.onBeforeShadow(i,w,A,R,z,W,null),i.renderBufferDirect(R,null,z,W,w,null),w.onAfterShadow(i,w,A,R,z,W,null)}}const N=w.children;for(let z=0,H=N.length;z<H;z++)v(N[z],A,R,y,S)}function E(w){w.target.removeEventListener("dispose",E);for(const R in c){const y=c[R],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const W2={[yl]:Sl,[bl]:Tl,[El]:Al,[Zs]:wl,[Sl]:yl,[Tl]:bl,[Al]:El,[wl]:Zs};function X2(i,t){function e(){let O=!1;const ut=new ue;let _t=null;const Et=new ue(0,0,0,0);return{setMask:function(ct){_t!==ct&&!O&&(i.colorMask(ct,ct,ct,ct),_t=ct)},setLocked:function(ct){O=ct},setClear:function(ct,tt,Ct,Xt,me){me===!0&&(ct*=Xt,tt*=Xt,Ct*=Xt),ut.set(ct,tt,Ct,Xt),Et.equals(ut)===!1&&(i.clearColor(ct,tt,Ct,Xt),Et.copy(ut))},reset:function(){O=!1,_t=null,Et.set(-1,0,0,0)}}}function n(){let O=!1,ut=!1,_t=null,Et=null,ct=null;return{setReversed:function(tt){if(ut!==tt){const Ct=t.get("EXT_clip_control");tt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ut=tt;const Xt=ct;ct=null,this.setClear(Xt)}},getReversed:function(){return ut},setTest:function(tt){tt?ft(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(tt){_t!==tt&&!O&&(i.depthMask(tt),_t=tt)},setFunc:function(tt){if(ut&&(tt=W2[tt]),Et!==tt){switch(tt){case yl:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=tt}},setLocked:function(tt){O=tt},setClear:function(tt){ct!==tt&&(ut&&(tt=1-tt),i.clearDepth(tt),ct=tt)},reset:function(){O=!1,_t=null,Et=null,ct=null,ut=!1}}}function s(){let O=!1,ut=null,_t=null,Et=null,ct=null,tt=null,Ct=null,Xt=null,me=null;return{setTest:function(re){O||(re?ft(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(re){ut!==re&&!O&&(i.stencilMask(re),ut=re)},setFunc:function(re,Yn,Cn){(_t!==re||Et!==Yn||ct!==Cn)&&(i.stencilFunc(re,Yn,Cn),_t=re,Et=Yn,ct=Cn)},setOp:function(re,Yn,Cn){(tt!==re||Ct!==Yn||Xt!==Cn)&&(i.stencilOp(re,Yn,Cn),tt=re,Ct=Yn,Xt=Cn)},setLocked:function(re){O=re},setClear:function(re){me!==re&&(i.clearStencil(re),me=re)},reset:function(){O=!1,ut=null,_t=null,Et=null,ct=null,tt=null,Ct=null,Xt=null,me=null}}}const r=new e,o=new n,a=new s,h=new WeakMap,c=new WeakMap;let l={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,E=null,w=null,A=new Yt(0,0,0),R=0,y=!1,S=null,C=null,N=null,z=null,H=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,U=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=U>=2);let $=null,Y={};const et=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),It=new ue().fromArray(et),Tt=new ue().fromArray(ot);function J(O,ut,_t,Et){const ct=new Uint8Array(4),tt=i.createTexture();i.bindTexture(O,tt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<_t;Ct++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(ut+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return tt}const mt={};mt[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(Zs),st(!1),Q(hh),ft(i.CULL_FACE),nt(Ci);function ft(O){l[O]!==!0&&(i.enable(O),l[O]=!0)}function Dt(O){l[O]!==!1&&(i.disable(O),l[O]=!1)}function bt(O,ut){return u[O]!==ut?(i.bindFramebuffer(O,ut),u[O]=ut,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ot(O,ut){let _t=f,Et=!1;if(O){_t=d.get(ut),_t===void 0&&(_t=[],d.set(ut,_t));const ct=O.textures;if(_t.length!==ct.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Ct=ct.length;tt<Ct;tt++)_t[tt]=i.COLOR_ATTACHMENT0+tt;_t.length=ct.length,Et=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Et=!0);Et&&i.drawBuffers(_t)}function ye(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const Gt={[Zi]:i.FUNC_ADD,[j0]:i.FUNC_SUBTRACT,[Q0]:i.FUNC_REVERSE_SUBTRACT};Gt[tf]=i.MIN,Gt[ef]=i.MAX;const D={[nf]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[af]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[Ml]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(O,ut,_t,Et,ct,tt,Ct,Xt,me,re){if(O===Ci){_===!0&&(Dt(i.BLEND),_=!1);return}if(_===!1&&(ft(i.BLEND),_=!0),O!==$0){if(O!==m||re!==y){if((p!==Zi||v!==Zi)&&(i.blendEquation(i.FUNC_ADD),p=Zi,v=Zi),re)switch(O){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,x=null,E=null,w=null,A.set(0,0,0),R=0,m=O,y=re}return}ct=ct||ut,tt=tt||_t,Ct=Ct||Et,(ut!==p||ct!==v)&&(i.blendEquationSeparate(Gt[ut],Gt[ct]),p=ut,v=ct),(_t!==M||Et!==x||tt!==E||Ct!==w)&&(i.blendFuncSeparate(D[_t],D[Et],D[tt],D[Ct]),M=_t,x=Et,E=tt,w=Ct),(Xt.equals(A)===!1||me!==R)&&(i.blendColor(Xt.r,Xt.g,Xt.b,me),A.copy(Xt),R=me),m=O,y=!1}function j(O,ut){O.side===ke?Dt(i.CULL_FACE):ft(i.CULL_FACE);let _t=O.side===Xe;ut&&(_t=!_t),st(_t),O.blending===Hs&&O.transparent===!1?nt(Ci):nt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Et=O.stencilWrite;a.setTest(Et),Et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),at(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function Q(O){O!==Z0?(ft(i.CULL_FACE),O!==C&&(O===hh?i.cullFace(i.BACK):O===J0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),C=O}function pt(O){O!==N&&(L&&i.lineWidth(O),N=O)}function at(O,ut,_t){O?(ft(i.POLYGON_OFFSET_FILL),(z!==ut||H!==_t)&&(i.polygonOffset(ut,_t),z=ut,H=_t)):Dt(i.POLYGON_OFFSET_FILL)}function gt(O){O?ft(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function Wt(O){O===void 0&&(O=i.TEXTURE0+W-1),$!==O&&(i.activeTexture(O),$=O)}function Ht(O,ut,_t){_t===void 0&&($===null?_t=i.TEXTURE0+W-1:_t=$);let Et=Y[_t];Et===void 0&&(Et={type:void 0,texture:void 0},Y[_t]=Et),(Et.type!==O||Et.texture!==ut)&&($!==_t&&(i.activeTexture(_t),$=_t),i.bindTexture(O,ut||mt[O]),Et.type=O,Et.texture=ut)}function P(){const O=Y[$];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(O){It.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),It.copy(O))}function zt(O){Tt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Tt.copy(O))}function Lt(O,ut){let _t=c.get(ut);_t===void 0&&(_t=new WeakMap,c.set(ut,_t));let Et=_t.get(O);Et===void 0&&(Et=i.getUniformBlockIndex(ut,O.name),_t.set(O,Et))}function xt(O,ut){const Et=c.get(ut).get(O);h.get(ut)!==Et&&(i.uniformBlockBinding(ut,Et,O.__bindingPointIndex),h.set(ut,Et))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},$=null,Y={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,E=null,w=null,A=new Yt(0,0,0),R=0,y=!1,S=null,C=null,N=null,z=null,H=null,It.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Dt,bindFramebuffer:bt,drawBuffers:Ot,useProgram:ye,setBlending:nt,setMaterial:j,setFlipSided:st,setCullFace:Q,setLineWidth:pt,setPolygonOffset:at,setScissorTest:gt,activeTexture:Wt,bindTexture:Ht,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Rt,texImage3D:lt,updateUBOMapping:Lt,uniformBlockBinding:xt,texStorage2D:dt,texStorage3D:At,texSubImage2D:q,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pt,scissor:yt,viewport:zt,reset:Zt}}function q2(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,l=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):qr("canvas")}function _(P,b,V){let q=1;const it=Ht(P);if((it.width>V||it.height>V)&&(q=V/Math.max(it.width,it.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor(q*it.width),Pt=Math.floor(q*it.height);u===void 0&&(u=g(Z,Pt));const dt=b?g(Z,Pt):u;return dt.width=Z,dt.height=Pt,dt.getContext("2d").drawImage(P,0,0,Z,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Pt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,b,V,q,it=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=b;if(b===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),b===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){const Pt=it?na:ne.getTransfer(q);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Pt===he?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(P,b){let V;return P?b===null||b===ns||b===Gr?V=i.DEPTH24_STENCIL8:b===Fn?V=i.DEPTH32F_STENCIL8:b===Vr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ns||b===Gr?V=i.DEPTH_COMPONENT24:b===Fn?V=i.DEPTH_COMPONENT32F:b===Vr&&(V=i.DEPTH_COMPONENT16),V}function E(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ue&&P.minFilter!==En?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function w(P){const b=P.target;b.removeEventListener("dispose",w),R(b),b.isVideoTexture&&l.delete(b)}function A(P){const b=P.target;b.removeEventListener("dispose",A),S(b)}function R(P){const b=n.get(P);if(b.__webglInit===void 0)return;const V=P.source,q=d.get(V);if(q){const it=q[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(P),Object.keys(q).length===0&&d.delete(V)}n.remove(P)}function y(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const V=P.source,q=d.get(V);delete q[b.__cacheKey],o.memory.textures--}function S(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let it=0;it<b.__webglFramebuffer[q].length;it++)i.deleteFramebuffer(b.__webglFramebuffer[q][it]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=P.textures;for(let q=0,it=V.length;q<it;q++){const Z=n.get(V[q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[q])}n.remove(P)}let C=0;function N(){C=0}function z(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function H(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function W(P,b){const V=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(V,P,b);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function L(P,b){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){mt(V,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function U(P,b){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){mt(V,P,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function F(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){ft(V,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const $={[$s]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},Y={[Ue]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},et={[Rf]:i.NEVER,[Uf]:i.ALWAYS,[Cf]:i.LESS,[Yu]:i.LEQUAL,[Pf]:i.EQUAL,[Df]:i.GEQUAL,[Lf]:i.GREATER,[If]:i.NOTEQUAL};function ot(P,b){if(b.type===Fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===En||b.magFilter===La||b.magFilter===ao||b.magFilter===si||b.minFilter===En||b.minFilter===La||b.minFilter===ao||b.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,$[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,$[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,$[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Y[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Y[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ue||b.minFilter!==ao&&b.minFilter!==si||b.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function It(P,b){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",w));const q=b.source;let it=d.get(q);it===void 0&&(it={},d.set(q,it));const Z=H(b);if(Z!==P.__cacheKey){it[Z]===void 0&&(it[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[Z].usedTimes++;const Pt=it[P.__cacheKey];Pt!==void 0&&(it[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(b)),P.__cacheKey=Z,P.__webglTexture=it[Z].texture}return V}function Tt(P,b,V){return Math.floor(Math.floor(P/V)/b)}function J(P,b,V,q){const Z=P.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,q,b.data);else{Z.sort((lt,yt)=>lt.start-yt.start);let Pt=0;for(let lt=1;lt<Z.length;lt++){const yt=Z[Pt],zt=Z[lt],Lt=yt.start+yt.count,xt=Tt(zt.start,b.width,4),Zt=Tt(yt.start,b.width,4);zt.start<=Lt+1&&xt===Zt&&Tt(zt.start+zt.count-1,b.width,4)===xt?yt.count=Math.max(yt.count,zt.start+zt.count-yt.start):(++Pt,Z[Pt]=zt)}Z.length=Pt+1;const dt=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),Rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let lt=0,yt=Z.length;lt<yt;lt++){const zt=Z[lt],Lt=Math.floor(zt.start/4),xt=Math.ceil(zt.count/4),Zt=Lt%b.width,O=Math.floor(Lt/b.width),ut=xt,_t=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Zt,O,ut,_t,V,q,b.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function mt(P,b,V){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);const it=It(P,b),Z=b.source;e.bindTexture(q,P.__webglTexture,i.TEXTURE0+V);const Pt=n.get(Z);if(Z.version!==Pt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);const dt=ne.getPrimaries(ne.workingColorSpace),At=b.colorSpace===xi?null:ne.getPrimaries(b.colorSpace),Rt=b.colorSpace===xi||dt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let lt=_(b.image,!1,s.maxTextureSize);lt=Wt(b,lt);const yt=r.convert(b.format,b.colorSpace),zt=r.convert(b.type);let Lt=x(b.internalFormat,yt,zt,b.colorSpace,b.isVideoTexture);ot(q,b);let xt;const Zt=b.mipmaps,O=b.isVideoTexture!==!0,ut=Pt.__version===void 0||it===!0,_t=Z.dataReady,Et=E(b,lt);if(b.isDepthTexture)Lt=v(b.format===Xr,b.type),ut&&(O?e.texStorage2D(i.TEXTURE_2D,1,Lt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Lt,lt.width,lt.height,0,yt,zt,null));else if(b.isDataTexture)if(Zt.length>0){O&&ut&&e.texStorage2D(i.TEXTURE_2D,Et,Lt,Zt[0].width,Zt[0].height);for(let ct=0,tt=Zt.length;ct<tt;ct++)xt=Zt[ct],O?_t&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt.width,xt.height,yt,zt,xt.data):e.texImage2D(i.TEXTURE_2D,ct,Lt,xt.width,xt.height,0,yt,zt,xt.data);b.generateMipmaps=!1}else O?(ut&&e.texStorage2D(i.TEXTURE_2D,Et,Lt,lt.width,lt.height),_t&&J(b,lt,yt,zt)):e.texImage2D(i.TEXTURE_2D,0,Lt,lt.width,lt.height,0,yt,zt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Lt,Zt[0].width,Zt[0].height,lt.depth);for(let ct=0,tt=Zt.length;ct<tt;ct++)if(xt=Zt[ct],b.format!==wn)if(yt!==null)if(O){if(_t)if(b.layerUpdates.size>0){const Ct=qh(xt.width,xt.height,b.format,b.type);for(const Xt of b.layerUpdates){const me=xt.data.subarray(Xt*Ct/xt.data.BYTES_PER_ELEMENT,(Xt+1)*Ct/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Xt,xt.width,xt.height,1,yt,me)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,lt.depth,yt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Lt,xt.width,xt.height,lt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,lt.depth,yt,zt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Lt,xt.width,xt.height,lt.depth,0,yt,zt,xt.data)}else{O&&ut&&e.texStorage2D(i.TEXTURE_2D,Et,Lt,Zt[0].width,Zt[0].height);for(let ct=0,tt=Zt.length;ct<tt;ct++)xt=Zt[ct],b.format!==wn?yt!==null?O?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Lt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?_t&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt.width,xt.height,yt,zt,xt.data):e.texImage2D(i.TEXTURE_2D,ct,Lt,xt.width,xt.height,0,yt,zt,xt.data)}else if(b.isDataArrayTexture)if(O){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Lt,lt.width,lt.height,lt.depth),_t)if(b.layerUpdates.size>0){const ct=qh(lt.width,lt.height,b.format,b.type);for(const tt of b.layerUpdates){const Ct=lt.data.subarray(tt*ct/lt.data.BYTES_PER_ELEMENT,(tt+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,yt,zt,Ct)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,zt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,lt.width,lt.height,lt.depth,0,yt,zt,lt.data);else if(b.isData3DTexture)O?(ut&&e.texStorage3D(i.TEXTURE_3D,Et,Lt,lt.width,lt.height,lt.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,zt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,lt.width,lt.height,lt.depth,0,yt,zt,lt.data);else if(b.isFramebufferTexture){if(ut)if(O)e.texStorage2D(i.TEXTURE_2D,Et,Lt,lt.width,lt.height);else{let ct=lt.width,tt=lt.height;for(let Ct=0;Ct<Et;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Lt,ct,tt,0,yt,zt,null),ct>>=1,tt>>=1}}else if(Zt.length>0){if(O&&ut){const ct=Ht(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Et,Lt,ct.width,ct.height)}for(let ct=0,tt=Zt.length;ct<tt;ct++)xt=Zt[ct],O?_t&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,yt,zt,xt):e.texImage2D(i.TEXTURE_2D,ct,Lt,yt,zt,xt);b.generateMipmaps=!1}else if(O){if(ut){const ct=Ht(lt);e.texStorage2D(i.TEXTURE_2D,Et,Lt,ct.width,ct.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,zt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Lt,yt,zt,lt);m(b)&&p(q),Pt.__version=Z.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ft(P,b,V){if(b.image.length!==6)return;const q=It(P,b),it=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const Z=n.get(it);if(it.version!==Z.__version||q===!0){e.activeTexture(i.TEXTURE0+V);const Pt=ne.getPrimaries(ne.workingColorSpace),dt=b.colorSpace===xi?null:ne.getPrimaries(b.colorSpace),At=b.colorSpace===xi||Pt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,yt=[];for(let tt=0;tt<6;tt++)!Rt&&!lt?yt[tt]=_(b.image[tt],!0,s.maxCubemapSize):yt[tt]=lt?b.image[tt].image:b.image[tt],yt[tt]=Wt(b,yt[tt]);const zt=yt[0],Lt=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Zt=x(b.internalFormat,Lt,xt,b.colorSpace),O=b.isVideoTexture!==!0,ut=Z.__version===void 0||q===!0,_t=it.dataReady;let Et=E(b,zt);ot(i.TEXTURE_CUBE_MAP,b);let ct;if(Rt){O&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Zt,zt.width,zt.height);for(let tt=0;tt<6;tt++){ct=yt[tt].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Xt=ct[Ct];b.format!==wn?Lt!==null?O?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,Xt.width,Xt.height,Lt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,Zt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,Xt.width,Xt.height,Lt,xt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,Zt,Xt.width,Xt.height,0,Lt,xt,Xt.data)}}}else{if(ct=b.mipmaps,O&&ut){ct.length>0&&Et++;const tt=Ht(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Zt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt[tt].width,yt[tt].height,Lt,xt,yt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Zt,yt[tt].width,yt[tt].height,0,Lt,xt,yt[tt].data);for(let Ct=0;Ct<ct.length;Ct++){const me=ct[Ct].image[tt].image;O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,me.width,me.height,Lt,xt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,Zt,me.width,me.height,0,Lt,xt,me.data)}}else{O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Lt,xt,yt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Zt,Lt,xt,yt[tt]);for(let Ct=0;Ct<ct.length;Ct++){const Xt=ct[Ct];O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,Lt,xt,Xt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,Zt,Lt,xt,Xt.image[tt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Z.__version=it.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Dt(P,b,V,q,it,Z){const Pt=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),At=x(V.internalFormat,Pt,dt,V.colorSpace),Rt=n.get(b),lt=n.get(V);if(lt.__renderTarget=b,!Rt.__hasExternalTextures){const yt=Math.max(1,b.width>>Z),zt=Math.max(1,b.height>>Z);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,At,yt,zt,b.depth,0,Pt,dt,null):e.texImage2D(it,Z,At,yt,zt,0,Pt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),at(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,it,lt.__webglTexture,0,pt(b)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,it,lt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(P,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const q=b.depthTexture,it=q&&q.isDepthTexture?q.type:null,Z=v(b.stencilBuffer,it),Pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=pt(b);at(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Z,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,P)}else{const q=b.textures;for(let it=0;it<q.length;it++){const Z=q[it],Pt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),At=x(Z.internalFormat,Pt,dt,Z.colorSpace),Rt=pt(b);V&&at(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,At,b.width,b.height):at(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const it=q.__webglTexture,Z=pt(b);if(b.depthTexture.format===Wr)at(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(b.depthTexture.format===Xr)at(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ye(P){const b=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",it)};q.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=q}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const q=P.texture.mipmaps;q&&q.length>0?Ot(b.__webglFramebuffer[0],P):Ot(b.__webglFramebuffer,P)}else if(V){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),bt(b.__webglDepthbuffer[q],P,!1);else{const it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Z)}}else{const q=P.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),bt(b.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(P,b,V){const q=n.get(P);b!==void 0&&Dt(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ye(P)}function D(P){const b=P.texture,V=n.get(P),q=n.get(b);P.addEventListener("dispose",A);const it=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let At=0;At<b.mipmaps.length;At++)V.__webglFramebuffer[dt][At]=i.createFramebuffer()}else V.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)V.__webglFramebuffer[dt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let dt=0,At=it.length;dt<At;dt++){const Rt=n.get(it[dt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&at(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<it.length;dt++){const At=it[dt];V.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);const Rt=r.convert(At.format,At.colorSpace),lt=r.convert(At.type),yt=x(At.internalFormat,Rt,lt,At.colorSpace,P.isXRRenderTarget===!0),zt=pt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,yt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ot(i.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Dt(V.__webglFramebuffer[dt][At],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,At);else Dt(V.__webglFramebuffer[dt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let dt=0,At=it.length;dt<At;dt++){const Rt=it[dt],lt=n.get(Rt);let yt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),ot(yt,Rt),Dt(V.__webglFramebuffer,P,Rt,i.COLOR_ATTACHMENT0+dt,yt,0),m(Rt)&&p(yt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),ot(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Dt(V.__webglFramebuffer[At],P,b,i.COLOR_ATTACHMENT0,dt,At);else Dt(V.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,dt,0);m(b)&&p(dt),e.unbindTexture()}P.depthBuffer&&ye(P)}function nt(P){const b=P.textures;for(let V=0,q=b.length;V<q;V++){const it=b[V];if(m(it)){const Z=M(P),Pt=n.get(it).__webglTexture;e.bindTexture(Z,Pt),p(Z),e.unbindTexture()}}}const j=[],st=[];function Q(P){if(P.samples>0){if(at(P)===!1){const b=P.textures,V=P.width,q=P.height;let it=i.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(P),dt=b.length>1;if(dt)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const At=P.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const lt=n.get(b[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,V,q,0,0,V,q,it,i.NEAREST),h===!0&&(j.length=0,st.length=0,j.push(i.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(j.push(Z),st.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const lt=n.get(b[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pt(P){return Math.min(s.maxSamples,P.samples)}function at(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(P){const b=o.render.frame;l.get(P)!==b&&(l.set(P,b),P.update())}function Wt(P,b){const V=P.colorSpace,q=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==js&&V!==xi&&(ne.getTransfer(V)===he?(q!==wn||it!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Ht(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=L,this.setTexture3D=U,this.setTextureCube=F,this.rebindTextures=Gt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=at}function Y2(i,t){function e(n,s=xi){let r;const o=ne.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return i.BYTE;if(n===ku)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===bc)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===no)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===wn)return i.RGBA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===Xr)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Wu)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===Yo||n===Zo||n===Jo||n===Ko)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Il||n===Dl||n===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Fl)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===Bl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===jl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xu||n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class S0 extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const Z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J2=`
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

}`;class K2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new S0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gn({vertexShader:Z2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $2 extends hr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,c=null,l=null,u=null,d=null,f=null,g=null;const _=new K2,m={},p=e.getContextAttributes();let M=null,x=null;const v=[],E=[],w=new rt;let A=null;const R=new Ke;R.viewport=new ue;const y=new Ke;y.viewport=new ue;const S=[R,y],C=new vp;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=v[J];return mt===void 0&&(mt=new ja,v[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=v[J];return mt===void 0&&(mt=new ja,v[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=v[J];return mt===void 0&&(mt=new ja,v[J]=mt),mt.getHandSpace()};function H(J){const mt=E.indexOf(J.inputSource);if(mt===-1)return;const ft=v[mt];ft!==void 0&&(ft.update(J.inputSource,J.frame,c||o),ft.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",L);for(let J=0;J<v.length;J++){const mt=E[J];mt!==null&&(E[J]=null,v[J].disconnect(mt))}N=null,z=null,_.reset();for(const J in m)delete m[J];t.setRenderTarget(M),f=null,d=null,u=null,s=null,x=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",L),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,e)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Dt=null,bt=null;p.depth&&(bt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=p.stencil?Xr:Wr,Dt=p.stencil?Gr:ns);const Ot={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=u.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new is(d.textureWidth,d.textureHeight,{format:wn,type:Vn,depthTexture:new o0(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ft={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new is(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(J){for(let mt=0;mt<J.removed.length;mt++){const ft=J.removed[mt],Dt=E.indexOf(ft);Dt>=0&&(E[Dt]=null,v[Dt].disconnect(ft))}for(let mt=0;mt<J.added.length;mt++){const ft=J.added[mt];let Dt=E.indexOf(ft);if(Dt===-1){for(let Ot=0;Ot<v.length;Ot++)if(Ot>=E.length){E.push(ft),Dt=Ot;break}else if(E[Ot]===null){E[Ot]=ft,Dt=Ot;break}if(Dt===-1)break}const bt=v[Dt];bt&&bt.connect(ft)}}const U=new I,F=new I;function $(J,mt,ft){U.setFromMatrixPosition(mt.matrixWorld),F.setFromMatrixPosition(ft.matrixWorld);const Dt=U.distanceTo(F),bt=mt.projectionMatrix.elements,Ot=ft.projectionMatrix.elements,ye=bt[14]/(bt[10]-1),Gt=bt[14]/(bt[10]+1),D=(bt[9]+1)/bt[5],nt=(bt[9]-1)/bt[5],j=(bt[8]-1)/bt[0],st=(Ot[8]+1)/Ot[0],Q=ye*j,pt=ye*st,at=Dt/(-j+st),gt=at*-j;if(mt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(gt),J.translateZ(at),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),bt[10]===-1)J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const Wt=ye+at,Ht=Gt+at,P=Q-gt,b=pt+(Dt-gt),V=D*Gt/Ht*Wt,q=nt*Gt/Ht*Wt;J.projectionMatrix.makePerspective(P,b,V,q,Wt,Ht),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Y(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let mt=J.near,ft=J.far;_.texture!==null&&(_.depthNear>0&&(mt=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),C.near=y.near=R.near=mt,C.far=y.far=R.far=ft,(N!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,z=C.far),C.layers.mask=J.layers.mask|6,R.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;const Dt=J.parent,bt=C.cameras;Y(C,Dt);for(let Ot=0;Ot<bt.length;Ot++)Y(bt[Ot],Dt);bt.length===2?$(C,R,y):C.projectionMatrix.copy(R.projectionMatrix),et(J,C,Dt)};function et(J,mt,ft){ft===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(ft.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(J){h=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(J){return m[J]};let ot=null;function It(J,mt){if(l=mt.getViewerPose(c||o),g=mt,l!==null){const ft=l.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Dt=!1;ft.length!==C.cameras.length&&(C.cameras.length=0,Dt=!0);for(let Gt=0;Gt<ft.length;Gt++){const D=ft[Gt];let nt=null;if(f!==null)nt=f.getViewport(D);else{const st=u.getViewSubImage(d,D);nt=st.viewport,Gt===0&&(t.setRenderTargetTextures(x,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(x))}let j=S[Gt];j===void 0&&(j=new Ke,j.layers.enable(Gt),j.viewport=new ue,S[Gt]=j),j.matrix.fromArray(D.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(D.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(nt.x,nt.y,nt.width,nt.height),Gt===0&&(C.matrix.copy(j.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Dt===!0&&C.cameras.push(j)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Gt=u.getDepthInformation(ft[0]);Gt&&Gt.isValid&&Gt.texture&&_.init(Gt,s.renderState)}if(bt&&bt.includes("camera-access")&&(t.state.unbindTexture(),u))for(let Gt=0;Gt<ft.length;Gt++){const D=ft[Gt].camera;if(D){let nt=m[D];nt||(nt=new S0,m[D]=nt);const j=u.getCameraImage(D);nt.sourceTexture=j}}}for(let ft=0;ft<v.length;ft++){const Dt=E[ft],bt=v[ft];Dt!==null&&bt!==void 0&&bt.update(Dt,mt,c||o)}ot&&ot(J,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}const Tt=new _0;Tt.setAnimationLoop(It),this.setAnimationLoop=function(J){ot=J},this.dispose=function(){}}}const Vi=new An,j2=new fe;function Q2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,t0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?h(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,Vi.copy(v),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(j2.makeRotationFromEuler(Vi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function c(M,x){let v=s[M.id];v===void 0&&(g(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",m));const E=x.program;n.updateUBOMapping(M,E);const w=t.render.frame;r[M.id]!==w&&(d(M),r[M.id]=w)}function l(M){const x=u();M.__bindingPointIndex=x;const v=i.createBuffer(),E=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,A=v.length;w<A;w++){const R=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,S=R.length;y<S;y++){const C=R[y];if(f(C,w,y,E)===!0){const N=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let W=0;W<z.length;W++){const L=z[W],U=_(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,N+H,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,H),H+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,v,E){const w=M.value,A=x+"_"+v;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{const R=E[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return E[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(M){const x=M.uniforms;let v=0;const E=16;for(let A=0,R=x.length;A<R;A++){const y=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,C=y.length;S<C;S++){const N=y[S],z=Array.isArray(N.value)?N.value:[N.value];for(let H=0,W=z.length;H<W;H++){const L=z[H],U=_(L),F=v%E,$=F%U.boundary,Y=F+$;v+=$,Y!==0&&E-Y<U.storage&&(v+=E-Y),N.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=U.storage}}}const w=v%E;return w>0&&(v+=E-w),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:h,update:c,dispose:p}}class e_{constructor(t={}){const{canvas:e=$f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=Ce;let w=0,A=0,R=null,y=-1,S=null;const C=new ue,N=new ue;let z=null;const H=new Yt(0);let W=0,L=e.width,U=e.height,F=1,$=null,Y=null;const et=new ue(0,0,L,U),ot=new ue(0,0,L,U);let It=!1;const Tt=new Nc;let J=!1,mt=!1;const ft=new fe,Dt=new I,bt=new ue,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function Gt(){return R===null?F:1}let D=n;function nt(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sc}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ct,!1),D===null){const B="webgl2";if(D=nt(B,T),D===null)throw nt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let j,st,Q,pt,at,gt,Wt,Ht,P,b,V,q,it,Z,Pt,dt,At,Rt,lt,yt,zt,Lt,xt,Zt;function O(){j=new ug(D),j.init(),Lt=new Y2(D,j),st=new sg(D,j,t,Lt),Q=new X2(D,j),st.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),pt=new pg(D),at=new I2,gt=new q2(D,j,Q,at,st,Lt,pt),Wt=new og(v),Ht=new hg(v),P=new Mp(D),xt=new ng(D,P),b=new fg(D,P,pt,xt),V=new gg(D,b,P,pt),lt=new mg(D,st,gt),dt=new rg(at),q=new L2(v,Wt,Ht,j,st,xt,dt),it=new Q2(v,at),Z=new U2,Pt=new k2(j),Rt=new eg(v,Wt,Ht,Q,V,f,h),At=new G2(v,V,st),Zt=new t_(D,pt,st,Q),yt=new ig(D,j,pt),zt=new dg(D,j,pt),pt.programs=q.programs,v.capabilities=st,v.extensions=j,v.properties=at,v.renderLists=Z,v.shadowMap=At,v.state=Q,v.info=pt}O();const ut=new $2(v,D);this.xr=ut,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=j.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=j.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(L,U,!1))},this.getSize=function(T){return T.set(L,U)},this.setSize=function(T,B,G=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=T,U=B,e.width=Math.floor(T*F),e.height=Math.floor(B*F),G===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(L*F,U*F).floor()},this.setDrawingBufferSize=function(T,B,G){L=T,U=B,F=G,e.width=Math.floor(T*G),e.height=Math.floor(B*G),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(et)},this.setViewport=function(T,B,G,X){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,B,G,X),Q.viewport(C.copy(et).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(ot)},this.setScissor=function(T,B,G,X){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,B,G,X),Q.scissor(N.copy(ot).multiplyScalar(F).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(T){Q.setScissorTest(It=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){Y=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,G=!0){let X=0;if(T){let k=!1;if(R!==null){const ht=R.texture.format;k=ht===Cc||ht===Rc||ht===Ac}if(k){const ht=R.texture.type,Mt=ht===Vn||ht===ns||ht===Vr||ht===Gr||ht===Ec||ht===wc,wt=Rt.getClearColor(),St=Rt.getClearAlpha(),Ft=wt.r,Bt=wt.g,Ut=wt.b;Mt?(g[0]=Ft,g[1]=Bt,g[2]=Ut,g[3]=St,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ft,_[1]=Bt,_[2]=Ut,_[3]=St,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}B&&(X|=D.DEPTH_BUFFER_BIT),G&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Rt.dispose(),Z.dispose(),Pt.dispose(),at.dispose(),Wt.dispose(),Ht.dispose(),V.dispose(),xt.dispose(),Zt.dispose(),q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Cn),ut.removeEventListener("sessionend",sh),Ni.stop()};function _t(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=pt.autoReset,B=At.enabled,G=At.autoUpdate,X=At.needsUpdate,k=At.type;O(),pt.autoReset=T,At.enabled=B,At.autoUpdate=G,At.needsUpdate=X,At.type=k}function ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function tt(T){const B=T.target;B.removeEventListener("dispose",tt),Ct(B)}function Ct(T){Xt(T),at.remove(T)}function Xt(T){const B=at.get(T).programs;B!==void 0&&(B.forEach(function(G){q.releaseProgram(G)}),T.isShaderMaterial&&q.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,G,X,k,ht){B===null&&(B=Ot);const Mt=k.isMesh&&k.matrixWorld.determinant()<0,wt=k0(T,B,G,X,k);Q.setMaterial(X,Mt);let St=G.index,Ft=1;if(X.wireframe===!0){if(St=b.getWireframeAttribute(G),St===void 0)return;Ft=2}const Bt=G.drawRange,Ut=G.attributes.position;let te=Bt.start*Ft,ce=(Bt.start+Bt.count)*Ft;ht!==null&&(te=Math.max(te,ht.start*Ft),ce=Math.min(ce,(ht.start+ht.count)*Ft)),St!==null?(te=Math.max(te,0),ce=Math.min(ce,St.count)):Ut!=null&&(te=Math.max(te,0),ce=Math.min(ce,Ut.count));const we=ce-te;if(we<0||we===1/0)return;xt.setup(k,X,wt,G,St);let ge,de=yt;if(St!==null&&(ge=P.get(St),de=zt,de.setIndex(ge)),k.isMesh)X.wireframe===!0?(Q.setLineWidth(X.wireframeLinewidth*Gt()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(k.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),Q.setLineWidth(Nt*Gt()),k.isLineSegments?de.setMode(D.LINES):k.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else k.isPoints?de.setMode(D.POINTS):k.isSprite&&de.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Nt=k._multiDrawStarts,Se=k._multiDrawCounts,ee=k._multiDrawCount,je=St?P.get(St).bytesPerElement:1,ds=at.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<ee;Qe++)ds.setValue(D,"_gl_DrawID",Qe),de.render(Nt[Qe]/je,Se[Qe])}else if(k.isInstancedMesh)de.renderInstances(te,we,k.count);else if(G.isInstancedBufferGeometry){const Nt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Se=Math.min(G.instanceCount,Nt);de.renderInstances(te,we,Se)}else de.render(te,we)};function me(T,B,G){T.transparent===!0&&T.side===ke&&T.forceSinglePass===!1?(T.side=Xe,T.needsUpdate=!0,oo(T,B,G),T.side=Di,T.needsUpdate=!0,oo(T,B,G),T.side=ke):oo(T,B,G)}this.compile=function(T,B,G=null){G===null&&(G=T),p=Pt.get(G),p.init(B),x.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==G&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ht=k.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){const wt=ht[Mt];me(wt,G,k),X.add(wt)}else me(ht,G,k),X.add(ht)}),p=x.pop(),X},this.compileAsync=function(T,B,G=null){const X=this.compile(T,B,G);return new Promise(k=>{function ht(){if(X.forEach(function(Mt){at.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){k(T);return}setTimeout(ht,10)}j.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let re=null;function Yn(T){re&&re(T)}function Cn(){Ni.stop()}function sh(){Ni.start()}const Ni=new _0;Ni.setAnimationLoop(Yn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(T){re=T,ut.setAnimationLoop(T),T===null?Ni.stop():Ni.start()},ut.addEventListener("sessionstart",Cn),ut.addEventListener("sessionend",sh),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,R),p=Pt.get(T,x.length),p.init(B),x.push(p),ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Tt.setFromProjectionMatrix(ft,On,B.reversedDepth),mt=this.localClippingEnabled,J=dt.init(this.clippingPlanes,mt),m=Z.get(T,M.length),m.init(),M.push(m),ut.enabled===!0&&ut.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&Ca(ht,B,-1/0,v.sortObjects)}Ca(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,Y),ye=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ye&&Rt.addToRenderList(m,T),this.info.render.frame++,J===!0&&dt.beginShadows();const G=p.state.shadowsArray;At.render(G,T,B),J===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ht=B.cameras;if(k.length>0)for(let Mt=0,wt=ht.length;Mt<wt;Mt++){const St=ht[Mt];oh(X,k,T,St)}ye&&Rt.render(T);for(let Mt=0,wt=ht.length;Mt<wt;Mt++){const St=ht[Mt];rh(m,T,St,St.viewport)}}else k.length>0&&oh(X,k,T,B),ye&&Rt.render(T),rh(m,T,B);R!==null&&A===0&&(gt.updateMultisampleRenderTarget(R),gt.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(v,T,B),xt.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],J===!0&&dt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ca(T,B,G,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Tt.intersectsSprite(T)){X&&bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ft);const Mt=V.update(T),wt=T.material;wt.visible&&m.push(T,Mt,wt,G,bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Tt.intersectsObject(T))){const Mt=V.update(T),wt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),bt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),bt.copy(Mt.boundingSphere.center)),bt.applyMatrix4(T.matrixWorld).applyMatrix4(ft)),Array.isArray(wt)){const St=Mt.groups;for(let Ft=0,Bt=St.length;Ft<Bt;Ft++){const Ut=St[Ft],te=wt[Ut.materialIndex];te&&te.visible&&m.push(T,Mt,te,G,bt.z,Ut)}}else wt.visible&&m.push(T,Mt,wt,G,bt.z,null)}}const ht=T.children;for(let Mt=0,wt=ht.length;Mt<wt;Mt++)Ca(ht[Mt],B,G,X)}function rh(T,B,G,X){const k=T.opaque,ht=T.transmissive,Mt=T.transparent;p.setupLightsView(G),J===!0&&dt.setGlobalState(v.clippingPlanes,G),X&&Q.viewport(C.copy(X)),k.length>0&&ro(k,B,G),ht.length>0&&ro(ht,B,G),Mt.length>0&&ro(Mt,B,G),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function oh(T,B,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new is(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?no:Vn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ht=p.state.transmissionRenderTarget[X.id],Mt=X.viewport||C;ht.setSize(Mt.z*v.transmissionResolutionScale,Mt.w*v.transmissionResolutionScale);const wt=v.getRenderTarget(),St=v.getActiveCubeFace(),Ft=v.getActiveMipmapLevel();v.setRenderTarget(ht),v.getClearColor(H),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),ye&&Rt.render(G);const Bt=v.toneMapping;v.toneMapping=Pi;const Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),J===!0&&dt.setGlobalState(v.clippingPlanes,X),ro(T,G,X),gt.updateMultisampleRenderTarget(ht),gt.updateRenderTargetMipmap(ht),j.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ce=0,we=B.length;ce<we;ce++){const ge=B[ce],de=ge.object,Nt=ge.geometry,Se=ge.material,ee=ge.group;if(Se.side===ke&&de.layers.test(X.layers)){const je=Se.side;Se.side=Xe,Se.needsUpdate=!0,ah(de,G,X,Nt,Se,ee),Se.side=je,Se.needsUpdate=!0,te=!0}}te===!0&&(gt.updateMultisampleRenderTarget(ht),gt.updateRenderTargetMipmap(ht))}v.setRenderTarget(wt,St,Ft),v.setClearColor(H,W),Ut!==void 0&&(X.viewport=Ut),v.toneMapping=Bt}function ro(T,B,G){const X=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ht=T.length;k<ht;k++){const Mt=T[k],wt=Mt.object,St=Mt.geometry,Ft=Mt.group;let Bt=Mt.material;Bt.allowOverride===!0&&X!==null&&(Bt=X),wt.layers.test(G.layers)&&ah(wt,B,G,St,Bt,Ft)}}function ah(T,B,G,X,k,ht){T.onBeforeRender(v,B,G,X,k,ht),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,B,G,X,T,ht),k.transparent===!0&&k.side===ke&&k.forceSinglePass===!1?(k.side=Xe,k.needsUpdate=!0,v.renderBufferDirect(G,B,X,k,T,ht),k.side=Di,k.needsUpdate=!0,v.renderBufferDirect(G,B,X,k,T,ht),k.side=ke):v.renderBufferDirect(G,B,X,k,T,ht),T.onAfterRender(v,B,G,X,k,ht)}function oo(T,B,G){B.isScene!==!0&&(B=Ot);const X=at.get(T),k=p.state.lights,ht=p.state.shadowsArray,Mt=k.state.version,wt=q.getParameters(T,k.state,ht,B,G),St=q.getProgramCacheKey(wt);let Ft=X.programs;X.environment=T.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(T.isMeshStandardMaterial?Ht:Wt).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",tt),Ft=new Map,X.programs=Ft);let Bt=Ft.get(St);if(Bt!==void 0){if(X.currentProgram===Bt&&X.lightsStateVersion===Mt)return ch(T,wt),Bt}else wt.uniforms=q.getUniforms(T),T.onBeforeCompile(wt,v),Bt=q.acquireProgram(wt,St),Ft.set(St,Bt),X.uniforms=wt.uniforms;const Ut=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=dt.uniform),ch(T,wt),X.needsLights=V0(T),X.lightsStateVersion=Mt,X.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Bt,X.uniformsList=null,Bt}function lh(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=jo.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function ch(T,B){const G=at.get(T);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function k0(T,B,G,X,k){B.isScene!==!0&&(B=Ot),gt.resetTextureUnits();const ht=B.fog,Mt=X.isMeshStandardMaterial?B.environment:null,wt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:js,St=(X.isMeshStandardMaterial?Ht:Wt).get(X.envMap||Mt),Ft=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!G.morphAttributes.position,te=!!G.morphAttributes.normal,ce=!!G.morphAttributes.color;let we=Pi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(we=v.toneMapping);const ge=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=ge!==void 0?ge.length:0,Nt=at.get(X),Se=p.state.lights;if(J===!0&&(mt===!0||T!==S)){const Ve=T===S&&X.id===y;dt.setState(X,T,Ve)}let ee=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Se.state.version||Nt.outputColorSpace!==wt||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==St||X.fog===!0&&Nt.fog!==ht||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==dt.numPlanes||Nt.numIntersection!==dt.numIntersection)||Nt.vertexAlphas!==Ft||Nt.vertexTangents!==Bt||Nt.morphTargets!==Ut||Nt.morphNormals!==te||Nt.morphColors!==ce||Nt.toneMapping!==we||Nt.morphTargetsCount!==de)&&(ee=!0):(ee=!0,Nt.__version=X.version);let je=Nt.currentProgram;ee===!0&&(je=oo(X,B,k));let ds=!1,Qe=!1,gr=!1;const be=je.getUniforms(),rn=Nt.uniforms;if(Q.useProgram(je.program)&&(ds=!0,Qe=!0,gr=!0),X.id!==y&&(y=X.id,Qe=!0),ds||S!==T){Q.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),be.setValue(D,"projectionMatrix",T.projectionMatrix),be.setValue(D,"viewMatrix",T.matrixWorldInverse);const Ze=be.map.cameraPosition;Ze!==void 0&&Ze.setValue(D,Dt.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&be.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Qe=!0,gr=!0)}if(k.isSkinnedMesh){be.setOptional(D,k,"bindMatrix"),be.setOptional(D,k,"bindMatrixInverse");const Ve=k.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),be.setValue(D,"boneTexture",Ve.boneTexture,gt))}k.isBatchedMesh&&(be.setOptional(D,k,"batchingTexture"),be.setValue(D,"batchingTexture",k._matricesTexture,gt),be.setOptional(D,k,"batchingIdTexture"),be.setValue(D,"batchingIdTexture",k._indirectTexture,gt),be.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&be.setValue(D,"batchingColorTexture",k._colorsTexture,gt));const on=G.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&lt.update(k,G,je),(Qe||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,be.setValue(D,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(rn.envMap.value=St,rn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),Qe&&(be.setValue(D,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&H0(rn,gr),ht&&X.fog===!0&&it.refreshFogUniforms(rn,ht),it.refreshMaterialUniforms(rn,X,F,U,p.state.transmissionRenderTarget[T.id]),jo.upload(D,lh(Nt),rn,gt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(jo.upload(D,lh(Nt),rn,gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(D,"center",k.center),be.setValue(D,"modelViewMatrix",k.modelViewMatrix),be.setValue(D,"normalMatrix",k.normalMatrix),be.setValue(D,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ve=X.uniformsGroups;for(let Ze=0,Pa=Ve.length;Ze<Pa;Ze++){const Fi=Ve[Ze];Zt.update(Fi,je),Zt.bind(Fi,je)}}return je}function H0(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function V0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,B,G){const X=at.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),at.get(T.texture).__webglTexture=B,at.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const G=at.get(T);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};const G0=D.createFramebuffer();this.setRenderTarget=function(T,B=0,G=0){R=T,w=B,A=G;let X=!0,k=null,ht=!1,Mt=!1;if(T){const St=at.get(T);if(St.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)gt.setupRenderTarget(T);else if(St.__hasExternalTextures)gt.rebindTextures(T,at.get(T.texture).__webglTexture,at.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ut=T.depthTexture;if(St.__boundDepthTexture!==Ut){if(Ut!==null&&at.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(T)}}const Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Mt=!0);const Bt=at.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?k=Bt[B][G]:k=Bt[B],ht=!0):T.samples>0&&gt.useMultisampledRTT(T)===!1?k=at.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?k=Bt[G]:k=Bt,C.copy(T.viewport),N.copy(T.scissor),z=T.scissorTest}else C.copy(et).multiplyScalar(F).floor(),N.copy(ot).multiplyScalar(F).floor(),z=It;if(G!==0&&(k=G0),Q.bindFramebuffer(D.FRAMEBUFFER,k)&&X&&Q.drawBuffers(T,k),Q.viewport(C),Q.scissor(N),Q.setScissorTest(z),ht){const St=at.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,G)}else if(Mt){const St=B;for(let Ft=0;Ft<T.textures.length;Ft++){const Bt=at.get(T.textures[Ft]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ft,Bt.__webglTexture,G,St)}}else if(T!==null&&G!==0){const St=at.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,St.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(T,B,G,X,k,ht,Mt,wt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=at.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(St=St[Mt]),St){Q.bindFramebuffer(D.FRAMEBUFFER,St);try{const Ft=T.textures[wt],Bt=Ft.format,Ut=Ft.type;if(!st.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&G>=0&&G<=T.height-k&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(B,G,X,k,Lt.convert(Bt),Lt.convert(Ut),ht))}finally{const Ft=R!==null?at.get(R).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,B,G,X,k,ht,Mt,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=at.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(St=St[Mt]),St)if(B>=0&&B<=T.width-X&&G>=0&&G<=T.height-k){Q.bindFramebuffer(D.FRAMEBUFFER,St);const Ft=T.textures[wt],Bt=Ft.format,Ut=Ft.type;if(!st.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(B,G,X,k,Lt.convert(Bt),Lt.convert(Ut),0);const ce=R!==null?at.get(R).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,ce);const we=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await jf(D,we,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(te),D.deleteSync(we),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,G=0){const X=Math.pow(2,-G),k=Math.floor(T.image.width*X),ht=Math.floor(T.image.height*X),Mt=B!==null?B.x:0,wt=B!==null?B.y:0;gt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,Mt,wt,k,ht),Q.unbindTexture()};const W0=D.createFramebuffer(),X0=D.createFramebuffer();this.copyTextureToTexture=function(T,B,G=null,X=null,k=0,ht=null){ht===null&&(k!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=k,k=0):ht=0);let Mt,wt,St,Ft,Bt,Ut,te,ce,we;const ge=T.isCompressedTexture?T.mipmaps[ht]:T.image;if(G!==null)Mt=G.max.x-G.min.x,wt=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,Ft=G.min.x,Bt=G.min.y,Ut=G.isBox3?G.min.z:0;else{const on=Math.pow(2,-k);Mt=Math.floor(ge.width*on),wt=Math.floor(ge.height*on),T.isDataArrayTexture?St=ge.depth:T.isData3DTexture?St=Math.floor(ge.depth*on):St=1,Ft=0,Bt=0,Ut=0}X!==null?(te=X.x,ce=X.y,we=X.z):(te=0,ce=0,we=0);const de=Lt.convert(B.format),Nt=Lt.convert(B.type);let Se;B.isData3DTexture?(gt.setTexture3D(B,0),Se=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(gt.setTexture2DArray(B,0),Se=D.TEXTURE_2D_ARRAY):(gt.setTexture2D(B,0),Se=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const ee=D.getParameter(D.UNPACK_ROW_LENGTH),je=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ds=D.getParameter(D.UNPACK_SKIP_PIXELS),Qe=D.getParameter(D.UNPACK_SKIP_ROWS),gr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),D.pixelStorei(D.UNPACK_SKIP_ROWS,Bt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);const be=T.isDataArrayTexture||T.isData3DTexture,rn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const on=at.get(T),Ve=at.get(B),Ze=at.get(on.__renderTarget),Pa=at.get(Ve.__renderTarget);Q.bindFramebuffer(D.READ_FRAMEBUFFER,Ze.__webglFramebuffer),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pa.__webglFramebuffer);for(let Fi=0;Fi<St;Fi++)be&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(T).__webglTexture,k,Ut+Fi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(B).__webglTexture,ht,we+Fi)),D.blitFramebuffer(Ft,Bt,Mt,wt,te,ce,Mt,wt,D.DEPTH_BUFFER_BIT,D.NEAREST);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||at.has(T)){const on=at.get(T),Ve=at.get(B);Q.bindFramebuffer(D.READ_FRAMEBUFFER,W0),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,X0);for(let Ze=0;Ze<St;Ze++)be?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,k,Ut+Ze):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,k),rn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.__webglTexture,ht,we+Ze):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ve.__webglTexture,ht),k!==0?D.blitFramebuffer(Ft,Bt,Mt,wt,te,ce,Mt,wt,D.COLOR_BUFFER_BIT,D.NEAREST):rn?D.copyTexSubImage3D(Se,ht,te,ce,we+Ze,Ft,Bt,Mt,wt):D.copyTexSubImage2D(Se,ht,te,ce,Ft,Bt,Mt,wt);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Se,ht,te,ce,we,Mt,wt,St,de,Nt,ge.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Se,ht,te,ce,we,Mt,wt,St,de,ge.data):D.texSubImage3D(Se,ht,te,ce,we,Mt,wt,St,de,Nt,ge):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,te,ce,Mt,wt,de,Nt,ge.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,te,ce,ge.width,ge.height,de,ge.data):D.texSubImage2D(D.TEXTURE_2D,ht,te,ce,Mt,wt,de,Nt,ge);D.pixelStorei(D.UNPACK_ROW_LENGTH,ee),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,je),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ds),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,gr),ht===0&&B.generateMipmaps&&D.generateMipmap(Se),Q.unbindTexture()},this.copyTextureToTexture3D=function(T,B,G=null,X=null,k=0){return Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,G,X,k)},this.initRenderTarget=function(T){at.get(T).__webglFramebuffer===void 0&&gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?gt.setTextureCube(T,0):T.isData3DTexture?gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?gt.setTexture2DArray(T,0):gt.setTexture2D(T,0),Q.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,Q.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}function n_(i,t){const e=document.documentElement,n=document,s=document.getElementById("screen-mode"),r=document.getElementById("rotate-screen-mode"),o=document.getElementById("screen-guide"),a=document.getElementById("screen-guide-text"),h=document.getElementById("screen-guide-close"),c=matchMedia("(display-mode: standalone)"),l=matchMedia("(display-mode: fullscreen)"),u=navigator.standalone,d=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let f=!1,g=!1,_=null;const m=()=>n.fullscreenElement??n.webkitFullscreenElement,p=()=>typeof e.requestFullscreen=="function"&&n.fullscreenEnabled!==!1||typeof e.webkitRequestFullscreen=="function"&&n.webkitFullscreenEnabled!==!1;function M(){const E=!!m(),w=!!(u||c.matches||l.matches),A=E?"Выйти из полноэкранного режима":"На весь экран";s.hidden=r.hidden=!E&&(w||!i&&!p()),s.title=r.textContent=A,s.setAttribute("aria-label",A),s.setAttribute("aria-pressed",String(E)),t()}function x(E){_=E,a.textContent=d?"Откройте игру в Safari, нажмите «Поделиться» → «На экран „Домой“». Если есть переключатель «Открывать как веб‑приложение», включите его. Затем запустите «Подъезд» с домашнего экрана.":i?"Откройте игру в обычной вкладке браузера. Для запуска без адресной строки выберите в меню браузера «Установить приложение» или «Добавить на главный экран», затем откройте «Подъезд» со значка.":"Откройте игру в отдельной вкладке. Если полноэкранный режим недоступен, используйте команду полноэкранного просмотра в меню браузера.",typeof o.showModal=="function"?o.showModal():o.setAttribute("open",""),h.focus()}h.addEventListener("click",()=>{typeof o.close=="function"?o.close():(o.removeAttribute("open"),_==null||_.focus())}),o.addEventListener("close",()=>_==null?void 0:_.focus());async function v(E){var w,A;if(!g){g=!0;try{m()?typeof n.exitFullscreen=="function"?await n.exitFullscreen():await((w=n.webkitExitFullscreen)==null?void 0:w.call(n)):p()?typeof e.requestFullscreen=="function"&&n.fullscreenEnabled!==!1?await e.requestFullscreen({navigationUI:"hide"}):await((A=e.webkitRequestFullscreen)==null?void 0:A.call(e)):E&&x(E)}catch{E&&x(E)}finally{g=!1,M()}}}for(const E of[s,r])E.addEventListener("click",()=>{f=!0,v(E)});return document.addEventListener("fullscreenchange",M),document.addEventListener("webkitfullscreenchange",M),c.addEventListener("change",M),l.addEventListener("change",M),M(),()=>{f||!i||(f=!0,!m()&&!u&&!c.matches&&!l.matches&&p()&&v())}}const Pe=5.6,b0=[9,10,10,11,11],oa=b0.length,Ti=[[0,-1],[1,0],[0,1],[-1,0]],Ws=i=>(i+2)%4;function xe(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function dl(i,t){for(let e=i.length-1;e>0;e--){const n=Math.floor(t()*(e+1)),s=i[e];i[e]=i[n],i[n]=s}return i}function ac(i,t,e=n=>!0){const n=[t],s=Array(i.length).fill(-1),r=Array(i.length).fill(-1);r[t]=0;for(let o=0;o<n.length;o++){const a=n[o];for(const h of i[a].links)h<0||r[h]>=0||!e(h)||(s[h]=a,r[h]=r[a]+1,n.push(h))}return{queue:n,parent:s,distance:r}}function lc(i,t,e,n){const{parent:s,distance:r}=ac(i,t,n);if(r[e]<0)return[];const o=[];for(let a=e;a!==t;a=s[a])o.unshift(a);return o}function i_(i,t,e=!1){const n=b0[t-1],s=xe(i^Math.imul(t,95127411));for(;;){const r=Array.from({length:n*n},(N,z)=>({id:z,x:z%n,z:Math.floor(z/n),links:[-1,-1,-1,-1],kind:"hall"})),o=(N,z)=>{const[H,W]=Ti[z],L=N.x+H,U=N.z+W;return L>=0&&L<n&&U>=0&&U<n?U*n+L:-1},a=(N,z,H)=>{r[N].links[H]=z,r[z].links[Ws(H)]=N},h=Math.floor(s()*n)+(s()<.5?0:n*(n-1)),c=[h],l=new Set(c);for(;c.length;){const N=c[c.length-1],z=c[c.length-2],H=z===void 0?-1:Ws(r[N].links.indexOf(z)),W=dl([0,1,2,3],s);H>=0&&s()<.66&&W.unshift(H);const L=W.find(U=>{const F=o(r[N],U);return F>=0&&!l.has(F)});if(L===void 0)c.pop();else{const U=o(r[N],L);a(N,U,L),l.add(U),c.push(U)}}const u=t>1&&!e,d=r[h].links.filter(N=>N>=0);if(u&&d.length!==1)continue;const f=u?d[0]:h,g=r.filter(N=>N.id!==h&&N.id!==f&&N.links.filter(z=>z>=0).length===1);if(g.length<7)continue;const _=new Set([...g.map(N=>N.id),h,f]),m=dl(r.flatMap(N=>[1,2].flatMap(z=>{const H=o(N,z);return H>=0&&N.links[z]<0&&!_.has(N.id)&&!_.has(H)?[[N.id,H,z]]:[]})),s),p=17+(t>2?4:0);for(const[N,z,H]of m.slice(0,p))a(N,z,H);const{distance:M}=ac(r,f);g.sort((N,z)=>M[z.id]-M[N.id]);const x=g[0];if(M[x.id]<14)continue;const v=[f,...lc(r,f,x.id,()=>!0)];let E=0;for(let N=1;N<v.length;N++){const z=v[N-1],H=v[N],W=r[z].links.indexOf(H);r[z].links[W]=r[H].links[Ws(W)]=-1,ac(r,z).distance[H]>=0&&E++,a(z,H,W)}if(E<v.length*.63)continue;x.kind="stairs";const w=g.slice(1).reverse();let A=-1;if(t>1){const N=u?r[h]:w.find(z=>M[z.id]>=3&&M[z.id]<=9)??w[0];N.kind="safe",A=N.id}const y=dl(w.filter(N=>N.id!==A),s).slice(0,5+Math.floor(s()*3)),S=xe(i^Math.imul(t,180113));for(const N of y)N.kind="apartment",N.rooms=1+Math.floor(s()*3),N.bathroom=S()<.62;y.some(N=>N.bathroom)||(y[0].bathroom=!0);const C=r.filter(N=>N.kind==="hall"&&M[N.id]>=9&&M[N.id]<=17);return{cells:r,side:n,start:f,stairs:x.id,safe:A,stalker:C[Math.floor(s()*C.length)].id}}}function _u(i,t,e){const n=Math.floor(t/Pe+.5),s=Math.floor(e/Pe+.5);return n>=0&&n<i&&s>=0&&s<i?s*i+n:-1}const vu=new pe({color:4602674,roughness:.95}),s_=new pe({color:7627352,roughness:.95}),Fo=new pe({color:7951179,roughness:.91}),r_=new pe({color:1445647,roughness:.58}),o_=new hs(1,12,8),a_=new Hn(.011,.015,.058,7);function l_(i){return i<.25}class c_{constructor(t){K(this,"model",new _e);K(this,"feet",[]);K(this,"tail",[]);K(this,"runs",[]);K(this,"current");const e=(n,s,r,o,a,h,c)=>{const l=new Vt(o_,n);return l.position.set(s,r,o),l.scale.set(a,h,c),this.model.add(l),l};e(vu,0,.095,-.039,.103,.076,.152),e(s_,0,.071,.036,.086,.054,.123),e(vu,0,.114,.109,.07,.061,.083),e(Fo,0,.1,.178,.029,.021,.033);for(const n of[-1,1]){e(Fo,n*.057,.155,.084,.033,.042,.017),e(r_,n*.058,.127,.14,.014,.014,.012);for(const s of[-.1,.08])this.feet.push(e(Fo,n*.076,.033,s,.026,.02,.04))}for(let n=0;n<7;n++){const s=new Vt(a_,Fo);s.rotation.x=Math.PI/2,s.position.set(0,.037,-.16-n*.045),s.scale.x=s.scale.z=1-n*.1,this.model.add(s),this.tail.push(s)}t.add(this.model),this.clear()}clear(){this.model.visible=!1,this.runs=[],this.current=void 0}add(t,e,n,s){this.runs.push({from:t,to:e,drift:n,ready:l_(s),triggered:!1,started:0})}update(t,e,n){let s=!1;if(!this.current){const l=this.runs.find(u=>!u.triggered&&Math.hypot(e.x-u.from.x,e.z-u.from.z)<4.3&&n(e,u.from));l&&(l.triggered=!0,l.ready&&(l.started=t,this.current=l,s=!0))}const r=this.current;if(!r)return s;const o=Math.hypot(r.to.x-r.from.x,r.to.z-r.from.z),a=(t-r.started)*4.25/o;if(a>1)return this.current=void 0,this.model.visible=!1,s;const h=Math.sin(Math.PI*a)**.67;this.model.visible=!0,this.model.position.set(Qt.lerp(r.from.x,r.to.x,a)+r.drift.x*h,Math.abs(Math.sin(t*43))*.025,Qt.lerp(r.from.z,r.to.z,a)+r.drift.z*h);const c=Math.sin(Math.PI*Math.min(1,a+.018))**.67;this.model.rotation.y=Math.atan2(r.to.x-r.from.x+(c-h)*r.drift.x*55,r.to.z-r.from.z+(c-h)*r.drift.z*55);for(let l=0;l<this.feet.length;l++){const u=Math.sin(t*46+(l===0||l===3?0:Math.PI));this.feet[l].rotation.x=.57*u,this.feet[l].position.y=.024+.024*Math.max(0,u)}for(let l=0;l<this.tail.length;l++)this.tail[l].position.x=Math.sin(t*19-l*.4)*l*.007,this.tail[l].rotation.y=Math.sin(t*19-l*.4)*.4;return s}}function h_(i){const t=xe(1982);function e(c,l=.91){const u=i(256,256,d=>{c(d);for(let f=0;f<16600;f++)d.fillStyle=f%2?"#f3eacc":"#1e120a",d.globalAlpha=t()*.14,d.fillRect(t()*256,t()*256,1+t()*2,1);d.globalAlpha=1});return new pe({map:u,roughness:l})}const n=e(c=>{c.fillStyle="#565b52",c.fillRect(0,0,256,256);for(let l=0;l<256;l+=32)for(let u=0;u<256;u+=32)c.fillStyle=l===32?"#437171":["#7eaaa6","#81a8a0","#8baea0"][Math.floor(t()*3)],c.fillRect(u+1,l+1,31,31),c.fillStyle="#c9dcc4",c.fillRect(u+2,l+2,28,1),l===32?(c.beginPath(),c.moveTo(u,l+16),c.lineTo(u+16,l+6),c.lineTo(u+32,l+16),c.lineTo(u+16,l+26),c.closePath(),c.fill(),c.fillStyle="#588181",c.fillRect(u+13,l+13,6,6)):t()<.1&&(c.strokeStyle="#496463",c.beginPath(),c.moveTo(u,l+16),c.lineTo(u+8,l+10),c.lineTo(u+12,l+12),c.lineTo(u+18,l),c.stroke())},.49),s=e(c=>{c.fillStyle="#ac9978",c.fillRect(0,0,256,256);for(let l=0;l<256;l+=16){c.fillStyle="#84694e",c.fillRect(l,0,1,256),c.fillStyle="#c4ae88",c.fillRect(l+1,0,1,256);for(let u=l%32-16;u<256;u+=32){c.fillStyle="#896e55",c.fillRect(l+8,u+9,1,15);for(const d of[-1,1])for(const f of[10,17])c.beginPath(),c.ellipse(l+8.5+d*2.8,u+f,3.9,1.65,d*-.9,0,2*Math.PI),c.fill()}}}),r=e(c=>{c.fillStyle="#342720",c.fillRect(0,0,256,256);for(let l=0;l<256;l+=32)for(let u=0;u<256;u+=32){c.save(),c.translate(u+16,l+16),(u+l)%64&&c.rotate(Math.PI/2);for(let d=-16;d<16;d+=8){c.fillStyle=["#785340","#76523c","#76553c","#825e44","#6c4938"][Math.floor(t()*5)],c.fillRect(-15.4,d+.5,31.4,7.5);for(let f=0;f<5;f++)c.fillStyle=t()>.5?"#38271e53":"#d1b48048",c.fillRect(-15+t()*14,d+t()*6+1,t()*16,.6)}c.restore()}},.74),o=e(c=>{c.fillStyle="#868a81",c.fillRect(0,0,256,256),c.fillStyle="#d7bc91",c.beginPath(),c.arc(62,81,31,0,2*Math.PI),c.fill();for(let l=0;l<95;l++){const u=t()*256;c.fillStyle="#4c5349",c.fillRect(u,98+18*Math.sin(u/50)-t()*28,16,110)}c.fillStyle="#798781",c.fillRect(0,135,256,130);for(let l=0;l<250;l++)c.fillStyle=l%2?"#505e58":"#a9ac9c",c.fillRect(t()*256,135+t()*121,t()*30,2);for(const[l,u]of[[32,99],[208,171],[234,117],[169,102]]){c.fillStyle="#403728",c.fillRect(l-4,231-u,8,u);for(let d=0;d<15;d++){const f=218-u+d*u/20;c.fillStyle=d%2?"#293a2b":"#334032",c.beginPath(),c.moveTo(l,f),c.lineTo(l+d*2.5,f+31),c.lineTo(l-d*2.5,f+31),c.fill()}}c.fillStyle="#48493a",c.fillRect(0,224,256,32)}),a=e(c=>{c.fillStyle="#c9c4a8",c.fillRect(0,0,256,256),c.strokeStyle="#777261",c.lineWidth=3,c.strokeRect(8,8,240,240),c.fillStyle="#9b3024",c.fillRect(63,81,130,44),c.fillRect(106,38,44,130),c.font="bold 32px Arial",c.textAlign="center",c.fillText("АПТЕЧКА",128,214);for(let l=0;l<380;l++){const u=t()*256,d=t()*256;Math.min(u,d,256-u,256-d)>10||(c.fillStyle="#734f32",c.fillRect(u,d,1+t()*7,t()*5))}},.57),h=new Rn({map:i(256,256,c=>{c.fillStyle="#263445",c.fillRect(0,0,256,256);for(let l=-17;l<256;l+=73){const u=69+t()*109;c.fillStyle="#151c25",c.fillRect(l,u,68,256);for(let d=u+7;d<256;d+=15)for(let f=0;f<5;f++)c.fillStyle=t()<.12?"#977a51":"#202a34",c.fillRect(l+6+f*12,d,7,9)}c.fillStyle="#96a6a722";for(let l=0;l<730;l++)c.fillRect(t()*256,t()*256,1,t()**3*28+1)})});return{wallPaper:s,parquet:r,ceramic:n,landscape:o,medicine:a,windowPane:h}}const Ar=new I;function ln(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),h=Math.PI/4;Ar.copy(t),Ar[n]=0,Ar.normalize();const c=.5*o/(o+a),l=1-Ar.angleTo(i)/h;return Math.sign(Ar[e])===1?l*c:a/(o+a)+c+c*(1-l)}class Xs extends ci{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const h=new I,c=new I,l=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new I,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(h.fromArray(u,p),c.copy(h),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=l.x*Math.sign(h.x)+c.x*r,u[p+1]=l.y*Math.sign(h.y)+c.y*r,u[p+2]=l.z*Math.sign(h.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=ln(_,c,"z","y",r,n),f[M+1]=1-ln(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-ln(_,c,"z","y",r,n),f[M+1]=1-ln(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-ln(_,c,"x","z",r,t),f[M+1]=ln(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-ln(_,c,"x","z",r,t),f[M+1]=1-ln(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-ln(_,c,"x","y",r,t),f[M+1]=1-ln(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=ln(_,c,"x","y",r,t),f[M+1]=1-ln(_,c,"y","x",r,e);break}}static fromJSON(t){return new Xs(t.width,t.height,t.depth,t.segments,t.radius)}}function u_(i){const t=xe(1984),e=new dp;function n(l,u=0){const d=e.load("./pack/"+l);return d.colorSpace=Ce,d.anisotropy=4,new pe({map:d,roughness:1,emissiveMap:u?d:null,emissive:16777215,emissiveIntensity:u})}function s(l,u,d,f=1){const g=i(l,u,d);return g.magFilter=En,g.anisotropy=4,new pe({map:g,roughness:f})}function r(l,u,d){return s(l,u,f=>{f.fillStyle=d?"#a4866a":"#28463c",f.fillRect(0,0,l,u);for(let _=0;_<2;_++){f.setTransform(1-_,_,_,1-_,0,0);for(let m=0;m<=(_?u:l);m+=96)for(const[p,M,x]of[[-25,50,d?"#e5cfa66c":"#a9a68158"],[-13,26,"#1a14162f"],[-16,3,"#15141c99"],[13,3,"#15141c99"],[-9,3,"#ecdaba99"],[6,3,"#ecdaba99"],[-2,4,d?"#6a362d":"#727b64"],[44,2,"#efe0c44a"]])f.fillStyle=x,f.fillRect(m+p,0,M,_?l:u);for(let m=0;m<(_?u:l);m+=3)f.fillStyle=t()>.5?"#e3d69522":"#2016112f",f.fillRect(m,0,1,_?l:u)}f.resetTransform();const g=f.createLinearGradient(0,0,0,u);g.addColorStop(0,"#00000049"),g.addColorStop(.08,"#fff6bb1a"),g.addColorStop(.7,"#00000000"),g.addColorStop(1,"#0e061490"),f.fillStyle=g,f.fillRect(0,0,l,u)})}const o=s(384,512,l=>{l.fillStyle="#563a28",l.fillRect(0,0,384,512);for(let d=0;d<1800;d++){const f=t()*384,g=t()*912-400;l.strokeStyle=t()<.4?"#b084531f":"#170c061d",l.lineWidth=.4+t()*2.9,l.beginPath(),l.moveTo(f,g),l.quadraticCurveTo(f+Math.sin(f*.15)*9,g+149,f+2,g+144+t()*300),l.stroke()}const u=l.createLinearGradient(0,0,384,0);for(const[d,f]of[[0,"#230f0788"],[.015,"#db924533"],[.27,"#14080728"],[.94,"#cc814016"],[1,"#19080588"]])u.addColorStop(d,f);l.fillStyle=u,l.fillRect(0,0,384,512)},.48),a=s(768,896,l=>{l.fillStyle="#291e18",l.fillRect(0,0,768,896);for(let u=0;u<768;u+=32){l.fillStyle=["#7b583d","#806044","#634837","#886746","#77573b"][Math.floor(t()*5)],l.fillRect(u,0,31,896),l.fillStyle="#fed49c55",l.fillRect(u+1,0,1,896);for(let d=0;d<390;d++)l.fillStyle=t()<.5?"#23160f22":"#ffd69914",l.fillRect(u+t()*30,t()*1e3-110,1+t(),t()*118);l.fillStyle="#120e0bbb",l.fillRect(u,t()*600+120,32,1.3)}for(const[u,d,f,g]of[[0,2.1,2.87,.94],[1.91,-.43,.68,3.54],[-1.63,-.44,1,1.14],[-1.79,1.94,.67,.67]])for(let _=0;_<19;_++){const m=_*2.35;l.fillStyle="#0907091a",l.fillRect(384-(u+f/2)*169-m,448+(d-g/2)*164-m,f*169+2*m,g*164+2*m)}for(let u=0;u<80;u++)l.strokeStyle="#10080608",l.strokeRect(u,u,768-2*u,896-2*u)},.73),h=s(512,384,l=>{l.fillStyle="#cbb6a5",l.fillRect(0,0,512,384);for(let u=4;u<512;u+=13){l.fillStyle="#6d463215",l.fillRect(u,0,1,384);for(let d=u%2*13;d<384;d+=26)for(const f of[-1,1])l.beginPath(),l.ellipse(u+f*2.4,d,1.6,3.8,.67*f,0,Math.PI*2),l.fill()}for(let u=0;u<26e3;u++)l.fillStyle=t()<.5?"#66412318":"#fff4d633",l.fillRect(t()*512,t()*384,1+t()*2,1+t()*3);for(let u=0;u<28;u++)l.strokeStyle="#200e090d",l.strokeRect(u,u,512-2*u,384-2*u)}),c=s(768,160,l=>{l.fillStyle="#231d1c",l.fillRect(0,0,768,160);for(let u of[5,13,28,132,147,155])l.fillStyle="#d3b88a",l.fillRect(0,u,768,2);for(let u=0;u<=768;u+=64){for(let d=0;d<8;d++)l.fillStyle=d%2?"#36211e":"#c3ab82",l.beginPath(),l.ellipse(u,80,40-d*4,51-d*6,0,0,Math.PI*2),l.fill();l.fillStyle="#d1b892";for(let d of[21,140])for(let f=0;f<4;f++)l.fillRect(u+f*16,d-3,6,6)}});return{rug:n("tabriz.webp"),vladimir:n("vladimir.jpg",.18),sinai:n("sinai.jpg",.15),plaid:r(864,288,!1),wool:r(288,288,!0),runner:c,walnut:o,walls:h,floor:a,brass:new pe({color:11963470,roughness:.43,metalness:.22}),velvet:new pe({color:2703158,roughness:1}),shade:new pe({color:15118443,emissive:16751938,emissiveIntensity:.81,side:ke})}}function f_(i,t,e,n){const s=t.refuge,r=e.box.bind(e),o=-2.23,a=2.61,h=.7,c=new io;c.moveTo(0,0),c.lineTo(h,0),c.lineTo(0,h),c.closePath();const l=new Vt(new kc(c,{depth:.042,bevelEnabled:!1}),s.walnut);l.rotation.x=-Math.PI/2,l.position.set(o,n-.042,a),i.add(l);const u=h/2,d=h*Math.SQRT2;r(t.darkWood,o+u,n-.025,a-u,d,.05,.025,-Math.PI/4),r(s.brass,o+u+.01,n-.022,a-u-.01,d,.007,.005,-Math.PI/4);for(let m=0;m<3;m++){const p=.155-m*.054,M=n-.071-m*.058;r(s.walnut,o+.444,M,a-p/2,.055,.058,p),r(s.walnut,o+p/2,M,a-.444,p,.058,.055)}function f(m,p,M,x,v,E){const w=n+v/2,A=Math.sin(E),R=Math.cos(E);function y(C,N,z,H,W,L,U){r(C,p+R*N+A*H,w+z,M-A*N+R*H,W,L,U,E)}y(s.walnut,0,0,-.018,x,v,.036);for(const C of[-1,1])y(t.darkWood,C*(x/2-.006),0,.004,.012,v,.008),y(t.darkWood,0,C*(v/2-.006),.004,x-.024,.012,.008),y(s.brass,C*(x/2-.016),0,.003,.008,v-.024,.006),y(s.brass,0,C*(v/2-.016),.003,x-.04,.008,.006);const S=new Vt(new Wn(x-.038,v-.038),m);S.position.set(p+.001*A,w,M+.001*R),S.rotation.y=E,i.add(S)}f(s.vladimir,-1.81,2.45,.29,.405,Math.PI-.49),f(s.sinai,-2.062,2.225,.196,.327,Math.PI-.95);const g=o+.154,_=n+.615;r(t.darkWood,g,_,a-.014,.037,.258,.028),r(t.darkWood,g,_+.045,a-.014,.169,.035,.028),r(s.brass,g,_,a-.03,.009,.232,.005),r(s.brass,g,_+.045,a-.03,.145,.009,.005)}function d_({room:i,materials:t,boxes:e,block:n,stock:s}){const r=t.refuge,o=e.box.bind(e),a=xe(854),h=Math.PI;function c(m,p,M,x,v,E,w,A){const R=new Vt(new Xs(v,E,w,2,A),m);return R.position.set(p,M,x),i.add(R),R}function l(m,p,M,x,v,E,w){const A=new Vt(new Hn(v,E,w,24),m);return A.position.set(p,M,x),i.add(A),A}o(r.floor,0,.002,0,4.55,.02,5.46),o(t.plaster,0,3.29,0,4.61,.12,5.46),o(r.walls,0,1.61,2.66,4.55,3.23,.1),n(0,2.66,4.55,.1);for(const m of[-1,1])o(r.walls,m*2.31,1.61,0,.16,3.23,5.48),n(m*2.31,0,.16,5.48),o(r.walls,m*1.52,1.61,-2.682,1.36,3.23,.06),o(t.darkWood,m*2.21,.076,0,.06,.148,5.44),o(t.pale,m*2.21,3.194,0,.07,.092,5.44),o(t.darkWood,m*.804,1.16,-2.64,.1,2.32,.11);o(r.walls,0,2.77,-2.682,1.7,.92,.06),o(t.darkWood,0,2.3,-2.64,1.72,.1,.11),o(t.darkWood,0,.075,2.59,4.44,.15,.06),o(t.pale,0,3.194,2.58,4.44,.092,.068);const u=new Wn(2.94,1.57,62,12),d=u.attributes.position;for(let m=0;m<d.count;m++){const p=d.getX(m),M=d.getY(m);d.setXYZ(m,p,M-.015*Math.cos(p*7),.009*Math.sin(p*27)+.014*Math.cos(p*12)*(1-M))}u.computeVertexNormals();const f=new Vt(u,r.rug);f.position.set(0,2.086,2.544),f.rotation.y=h,i.add(f),o(t.darkWood,0,2.88,2.55,3.06,.035,.038);for(let m=0;m<178;m++){const p=m*.0165-1.46,M=.043+a()*.044;o(m%3?r.brass:t.pale,p,1.307-M*.5-.015*Math.cos(p*7),2.544-.009*Math.sin(p*27)-.025*Math.cos(p*12),.009,M,.012)}f_(i,t,e,f.position.y),n(0,2.075,2.79,1.03),o(t.shadow,0,.101,2.07,2.55,.17,.81),c(r.plaid,0,.26,2.07,2.68,.28,.92,.046),c(r.plaid,0,.467,2.01,2.31,.214,.8,.069),c(r.plaid,0,.841,2.375,2.42,.755,.31,.103).rotation.x=.12,c(r.runner,0,.578,1.92,2.18,.023,.55,.009),o(r.runner,0,.517,1.65,2.18,.119,.024);for(let m=-3;m<=3;m++)for(const p of[.735,1.021])o(r.velvet,m*.314,p,2.201+(p-.82)*.12,.032,.031,.024);for(const m of[-1,1])c(r.velvet,m*1.257,.693,2.343,.273,1.039,.379,.115),c(r.velvet,m*1.263,.491,1.991,.275,.489,.875,.104),c(r.walnut,m*1.263,.45,1.563,.139,.41,.035,.017),o(r.brass,m*1.263,.578,1.536,.043,.043,.021),o(r.walnut,m*1.27,.094,1.716,.125,.18,.116);n(1.922,-.43,.633,3.55),o(t.shadow,2.175,1.28,-.43,.079,2.54,3.52);for(const m of[.086,2.546])o(r.walnut,1.92,m,-.43,.645,.112,3.59);for(const m of[-2.18,-1.146,.286,1.31])o(r.walnut,1.928,1.32,m,.6,2.47,.05);for(const m of[-1.665,.802])for(const p of[-1,1]){const M=m+.242*p;o(r.walnut,1.624,1.575,M,.065,1.849,.473),o(r.walnut,1.616,.388,M,.064,.466,.473);for(const x of[.397,1.267]){const v=m+.071*p;o(r.brass,1.531,x,v,.024,.153,.022);for(const E of[-1,1])o(r.brass,1.556,x+E*.067,v,.071,.02,.025)}}for(const m of[.535,1.158,1.763,2.217])o(r.walnut,1.895,m,-.43,.595,.05,1.409);for(const m of[.316,.69,.998])o(r.walnut,1.604,m,-.43,.07,.263,1.337),o(r.brass,1.538,m,-.43,.032,.028,.314);o(r.walnut,2.109,1.456,-.43,.038,.57,1.383);for(let m=0;m<10;m++){const p=-1.05+m*.068,M=.22+a()*.15;o([t.paper,t.steel[2],t.blue,t.darkWood,t.steel[1]][m%5],1.864,1.79+M/2,p,.33,M,.062);for(const x of[.04,.08])o(r.brass,1.694,1.79+x,p,.012,.008,.057)}for(let m=0;m<3;m++){const p=-.13+.147*m;l(t.porcelain,1.85,1.844,p,.061,.041,.108),l(r.brass,1.85,1.893,p,.062,.062,.012)}s("water",1.68,1.184,-.758),s("food",1.68,1.184,-.121),n(-1.655,-.48,1.079,1.14);for(const m of[-1,1]){for(const p of[-1.366,-1.97])o(r.walnut,p,.155,-.48+m*.415,.086,.284,.09);c(t.cloth,-1.62,.532,-.48+m*.474,.936,.43,.173,.07),c(r.walnut,-1.584,.761,-.48+m*.474,.901,.068,.168,.03)}c(r.wool,-1.665,.361,-.48,1,.308,.926,.107),c(r.wool,-2,.812,-.48,.271,1.004,1.04,.115).rotation.z=.17,c(r.wool,-1.824,1.102,-.48,.153,.534,.994,.065).rotation.z=.21,c(r.wool,-1.95,1.307,-.48,.368,.112,1.001,.055),o(r.walnut,-2.176,1.817,-.495,.07,.864,1.218),o(t.landscape,-2.131,1.817,-.495,.025,.78,1.116),n(-1.798,1.923,.668,.672),o(r.walnut,-1.798,.334,1.923,.642,.627,.645),o(t.wood,-1.798,.66,1.923,.695,.05,.694);for(const m of[.212,.477])o(r.walnut,-1.798,m,1.589,.593,.243,.04),o(r.brass,-1.798,m,1.557,.109,.032,.047);l(r.brass,-1.798,.713,1.923,.126,.159,.059),l(r.brass,-1.798,.923,1.923,.026,.036,.386),l(r.shade,-1.798,1.227,1.923,.165,.277,.323);for(const[m,p]of[[.28,1.068],[.17,1.391]])l(r.brass,-1.798,p,1.923,m,m,.021);const g=new Li(16756577,3.8,3.85,1.7);g.position.set(-1.709,1.176,1.885);const _=new Li(16770758,16.5,5.81,1.55);_.position.set(.13,2.461,.064),i.add(g,_),l(t.porcelain,0,3.16,0,.277,.304,.094),l(t.amber,0,3.08,0,.295,.178,.098),e.apply(i)}function p_({room:i,cell:t,materials:e,boxes:n,draw:s,random:r,block:o,container:a,loose:h,hide:c}){const l=n.box.bind(n),u=t.rooms??1,d=t.bathroom,f=.64,g=-.96,_=Math.PI,m=t.id%2?e.cloth:e.cushion,p=t.id%2?e.cushion:e.cloth,M=3.47;function x(L,U,F,$,Y,et){l(L,U,Y*.5,F,$,Y,et),o(U,F,$,et)}function v(L,U,F,$,Y,et,ot,It=1){const Tt=new Vt(new Hn(.5,It*.5,1,12),L);return Tt.position.set(U,F,$),Tt.scale.set(Y,et,ot),i.add(Tt),Tt}function E(L,U,F,$,Y){const et=(It,Tt,J=0)=>{if(Tt<=It)return;const mt=L?(It+Tt)/2:U,ft=L?U:(It+Tt)/2,Dt=L?Tt-It:.12,bt=L?.12:Tt-It;l(e.wallPaper,mt,(M+J)/2,ft,Dt,M-J,bt),J||(l(e.darkWood,mt,.065,ft,Dt+.028,.13,bt+.028),o(mt,ft,Dt,bt))};if(Y===void 0)return et(F,$);const ot=.56;et(F,Y-ot),et(Y+ot,$),et(Y-ot,Y+ot,2.22);for(const It of[-1,1]){const Tt=Y+It*ot;l(e.wood,L?Tt:U,1.12,L?U:Tt,L?.085:.185,2.24,L?.185:.085)}l(e.wood,L?Y:U,2.22,L?U:Y,L?1.22:.19,.1,L?.19:1.22),l(e.darkWood,L?Y:U,.02,L?U:Y,L?1.15:.15,.034,L?.15:1.15)}l(e.parquet,0,-.003,0,5.44,.022,5.44);for(const L of[-1,1])l(e.wallPaper,L*2.703,1.72,0,.029,3.44,5.42),l(e.darkWood,L*2.68,.067,0,.041,.134,5.36),l(e.wallPaper,L*1.767,1.72,-2.703,1.868,3.44,.029),l(e.darkWood,L*1.767,.067,-2.68,1.869,.134,.041),l(e.pale,L*2.656,3.38,0,.085,.14,5.36),l(e.pale,0,3.38,L*2.656,5.36,.14,.085);l(e.wallPaper,0,1.72,2.703,5.4,3.44,.029),l(e.darkWood,0,.067,2.68,5.36,.134,.041),(u>1||d)&&(d&&(E(!1,g,-2.7,0,-1.31),E(!0,0,-2.7,g)),u===2&&E(!0,0,d?g:-2.7,2.7,0),u===3&&(E(!0,0,d?g:-2.7,f,0),E(!0,0,f,2.7,1.36),E(!1,f,.06,2.7)));function w(L,U){l(e.trim,L,3.42,U,.19,.09,.19),l(e.shadow,L,3.18,U,.022,.51,.022),v(e.porcelain,L,2.88,U,.21,.22,.21,2.08),v(e.pale,L,2.76,U,.45,.029,.45),v(e.porcelain,L,2.73,U,.1,.086,.1,.61)}function A(L,U,F,$){l(m,L,.016,U,F,.015,$);for(const Y of[-1,1]){for(const et of[.065,.135])l(e.pale,L,.025,U+Y*($/2-et),F,.002,.025),l(e.pale,L+Y*(F/2-et),.025,U,.025,.002,$);for(let et=0;et<17;et++)l(e.pale,L-F/2+F*(et+.5)/17,.013,U+Y*($/2+.025),.023,.009,.072)}}function R(L,U){const F=Math.sign(L);l(e.darkWood,L,1.83,U,.074,.79,1.03),l(e.can,L-.04*F,1.83,U,.02,.71,.95),l(e.landscape,L-.052*F,1.83,U,.015,.66,.9)}function y(L){l(e.trim,L,1.96,2.64,1.83,1.62,.096),l(e.windowPane,L,1.96,2.575,1.68,1.49,.038),l(e.pale,L-.18,1.96,2.54,.062,1.52,.072),l(e.pale,L,2.35,2.54,1.72,.063,.061),l(e.pale,L,1.14,2.55,1.97,.078,.22),l(e.darkWood,L,2.9,2.44,2.17,.045,.048);for(const U of[-1,1])for(let F=0;F<7;F++){const $=L+U*(.63+F*.06);l(m,$,1.92,2.427+F%2*.044,.079,1.93-F%3*.013,.055,U*(F%2?.54:-.54)),l(e.metal,$,2.89,2.44,.015,.079,.02)}}function S(L,U,F){const $=[e.cloth,e.paper,e.darkWood,e.blue,e.wood];for(let Y=0;Y<$.length;Y++){const et=.21+Y%3*.027,ot=L+Y*.052;l($[Y],ot,U+et/2,F,.049,et,.16),l(e.can,ot,U+et*.72,F-.081,.046,.014,.005)}}function C(L,U,F,$=!1){const Y=$?_/2:_;x(e.darkWood,U,F,$?.6:.48,.72,$?.48:.6),l(e.wood,U,.739,F,.524,.056,.64,Y);const et=new _e;et.position.set(U,0,F),et.rotation.y=Y,i.add(et),s(et,e.wood,.25,.495,0,.036,.37,.555),s(et,e.can,.29,.55,0,.065,.034,.185);const ot=Math.cos(Y),It=-Math.sin(Y);for(const Tt of[-1,1])s(et,e.darkWood,.13,.45,Tt*.255,.24,.26,.029);l(e.wood,U+ot*.245,.177,F+It*.245,.035,.2,.545,Y),l(e.pale,U+ot*.28,.193,F+It*.28,.058,.026,.126,Y),a(L,U+ot*.33,.54,F+It*.33,et,"тумбу")}function N(){const L=e.steel[t.id%e.steel.length];x(L,2.34,-1.33,.63,.85,.96),l(e.ceramic,2.66,1.44,-1.71,.037,1.29,1.86),l(e.foil,2.34,.87,-1.33,.67,.06,.99),l(e.shadow,2.34,.906,-1.38,.39,.012,.54),l(e.metal,2.34,.914,-1.38,.34,.009,.49),l(e.foil,2.57,1.055,-1.38,.038,.33,.037),l(e.foil,2.45,1.2,-1.38,.27,.036,.041),l(e.foil,2.33,1.17,-1.38,.032,.077,.035);for(const U of[-1,1])l(L,2.016,.446,-1.33+.23*U,.042,.71,.445),l(e.can,1.974,.617,-1.33+.085*U,.055,.19,.03),l(e.wood,2.47,1.99,-1.33+.25*U,.4,.62,.49),l(e.can,2.243,1.855,-1.33+.071*U,.057,.128,.028);x(e.porcelain,2.34,-2.174,.623,.88,.68),l(e.metal,2.014,.386,-2.174,.033,.472,.55),l(e.shadow,1.99,.386,-2.174,.024,.376,.441),l(e.foil,1.962,.642,-2.174,.084,.046,.559);for(let U=0;U<4;U++)v(e.trim,2.34+(U%2?.134:-.134),.893,-2.174+(U>1?.16:-.16),.218,.022,.218),l(e.metal,2,.755,-2.377+U*.135,.068,.06,.059);if(v(e.blue,2.47,.984,-2.01,.219,.161,.219,.93),v(e.foil,2.47,1.073,-2.01,.233,.021,.233),l(e.trim,2.47,1.105,-2.01,.058,.047,.058),l(e.metal,2.47,1.03,-2.215,.035,.033,.211),!d){x(e.pale,-2.22,-2.25,.77,1.87,.78);for(const[U,F]of[[.674,1.196],[1.587,.53]])l(e.porcelain,-2.22,U,-1.837,.753,F,.07),l(e.foil,-1.939,U+F*.25,-1.788,.05,.194,.064);l(e.paper,-2.23,.96,-1.795,.21,.265,.01,-.007),l(e.blue,-2.22,1.082,-1.78,.061,.041,.027),l(e.wood,-2.2,.777,-.71,.84,.072,.81),o(-2.2,-.71,.84,.81);for(const U of[-.32,.32])for(const F of[-.31,.31])l(e.darkWood,-2.2+U,.39,-.71+F,.062,.78,.062);v(e.porcelain,-2.36,.833,-.59,.25,.036,.25,.71),v(e.blue,-2.37,.876,-.94,.104,.13,.104,.91)}if(u>1)C(0,2.4,-.48),l(e.paper,2.41,.794,-.54,.234,.038,.167,.15),r()<.4?h(0,d?2.18:-1.95,d?.91:.82,d?-.945:-.71):r()<.25&&h(0,.36,.027,-.67),w(.53,-1.32);else{l(e.wood,2.357,.861,-.537,.659,.079,.637),o(2.357,-.537,.659,.637);for(const U of[2.089,2.596])for(const F of[-.754,-.302])l(e.darkWood,U,.41,F,.055,.821,.055);v(e.porcelain,2.285,.924,-.492,.239,.042,.239,.762),v(e.porcelain,2.464,.97,-.702,.111,.14,.111,.88),l(e.pale,2.443,1.786,-.493,.331,.058,.497);for(let U=0;U<3;U++)v([e.can,e.paper,e.porcelain][U],2.388,1.898,-.663+.146*U,.107,.167,.107),v(e.trim,2.388,1.994,-.663+.146*U,.113,.026,.113)}}function z(L){x(e.darkWood,-2.214,1.32,.8,.343,1.98),l(m,-2.504,.714,1.32,.245,.83,1.98);for(const U of[-1,1])l(m,-2.118,.454,1.32+U*.393,.657,.219,.772),l(m,-2.21,.61,1.32+U*.904,.89,.554,.201),l(p,-2.27,.765,1.32+U*.444,.202,.415,.48,U*.15);R(-2.636,1.36),y(-.7),A(-.767,1.05,1.69,1.36),x(e.wood,-.68,2.357,1.16,.619,.53),l(e.darkWood,-.68,.902,2.34,.858,.56,.486),l(e.trim,-.745,.909,2.08,.641,.477,.062),l(e.metal,-.745,.909,2.04,.573,.416,.037);for(const U of[.975,1.084])v(e.pale,-.33,U,2.07,.079,.065,.079).rotation.x=_/2;for(let U=0;U<6;U++)l(e.shadow,-.332,.724+U*.027,2.085,.103,.013,.026);S(-.89,.098,2.066),C(L,.237,2.36,!0),r()<.4?h(L,-1.182,.625,2.21):r()<.25&&h(L,-.721,.031,1.26),w(-.97,1.37)}function H(L){const U=u===3;x(e.darkWood,1.698,2.268,1.45,2.26,.72);for(const F of[-1,1]){const $=1.698+.353*F;l(e.wood,$,1.114,1.887,.684,2.072,.061),l(e.darkWood,$,1.299,1.85,.549,1.343,.021),l(e.wood,$,1.299,1.834,.473,1.272,.015),l(e.can,1.698+F*.094,1.156,1.802,.038,.202,.083)}l(e.wood,1.698,2.26,2.252,1.53,.113,.804),l(e.darkWood,1.611,2.461,2.255,.876,.288,.54);for(const F of[-1,1])l(e.metal,1.611+F*.272,2.467,2.255,.048,.3,.551);if(l(e.pale,1.611,2.467,1.965,.15,.044,.07),c(1.698,1.75),C(L,2.404,.862),l(e.darkWood,2.416,.8,.7,.29,.052,.179,.06),l(e.paper,2.416,.851,.7,.244,.047,.16,-.09),v(e.porcelain,2.425,.864,1,.104,.194,.104,1.22),U){R(2.626,.897),l(e.wood,.845,1.733,1.168,.301,.048,1.32);for(let F=0;F<12;F++){const $=.202+F%4*.028;l([e.wood,e.blue,e.can,e.cloth][F%4],.84,1.757+$/2,.774+F*.063,.224,$,.061)}A(1.48,.925,1.03,1.44),w(1.565,1.35)}else{y(-.407),R(-2.628,1.37),x(e.darkWood,-2.035,1.486,1.084,.372,2.082),l(e.wood,-2.035,.569,2.538,1.126,1.104,.078),l(e.porcelain,-2.035,.476,1.47,1.047,.228,2.013),l(m,-2.033,.601,1.133,1.081,.131,1.43),l(m,-1.496,.487,1.133,.05,.334,1.431);for(const F of[1.546,1.619,1.73])l(p,-2.033,.674,F,1.084,.017,.037);l(e.porcelain,-2.06,.697,2.204,.748,.209,.433,.094),x(e.wood,-1.095,2.307,.618,.626,.532),l(e.pale,-1.095,.736,2.307,.041,.261,.041),v(p,-1.095,.94,2.307,.212,.25,.212,1.6),A(-.232,1.131,2.097,1.526),w(-.27,1.164)}r()<.4?h(L,U?2.241:-1.28,U?.774:.637,U?.948:2.159):r()<.25&&h(L,U?1.28:.13,.031,.72)}function W(){l(e.ceramic,-1.86,.016,-1.38,1.65,.015,2.64);for(const ot of[-2.663,-.084])l(e.ceramic,-1.86,1.29,ot,1.646,2.544,.037);l(e.ceramic,-2.656,1.29,-1.373,.036,2.544,2.603);for(const[ot,It]of[[-2.27,.786],[-.409,.674]])l(e.ceramic,-1.035,1.29,ot,.028,2.544,It);l(e.pale,-2.103,2.94,-.126,.674,.36,.12);for(let ot=0;ot<7;ot++)l(e.trim,-2.103,2.818+ot*.041,-.196,.6,.019,.026);l(e.foil,-1.455,2.223,-2.573,.58,.137,.109),l(e.dimLamp,-1.455,2.222,-2.5,.492,.077,.05);for(const ot of[-2.534,-2.423]){v(e.foil,ot,1.752,-.231,.052,3.4,.052);for(const It of[.365,1.716,2.638])v(e.trim,ot,It,-.231,.072,.077,.072)}const L=-2.281,U=-1.788;x(e.pale,L,U,.723,.19,1.604),l(e.porcelain,L,.193,U,.62,.025,1.471);for(const ot of[-1,1])l(e.porcelain,L+ot*.325,.359,U,.073,.431,1.608),l(e.porcelain,L,.359,U+ot*.766,.637,.429,.078),l(e.porcelain,L+ot*.325,.59,U,.103,.052,1.63),l(e.porcelain,L,.59,U+ot*.786,.56,.052,.099);v(e.metal,L,.211,-2.359,.075,.013,.075),l(e.foil,L,.92,-2.553,.363,.057,.082),l(e.foil,L,.909,-2.436,.047,.041,.225),l(e.foil,L,.885,-2.327,.051,.067,.055);for(const ot of[-1,1])v(e.foil,L+ot*.145,.976,-2.552,.078,.077,.078),v(ot===1?e.blue:e.paper,L+ot*.145,1.019,-2.552,.042,.01,.042);v(e.foil,L,1.556,-2.584,.034,1.263,.034),l(e.foil,L,2.172,-2.432,.033,.035,.335),v(e.foil,L,2.124,-2.27,.072,.084,.072,2.27),v(e.trim,L,2.079,-2.27,.151,.014,.151),l(e.foil,-2.55,1.492,-1.637,.132,.038,.575),l(m,-2.493,1.284,-1.635,.042,.473,.407),l(p,-2.463,1.122,-1.635,.02,.036,.405);const F=-1.918;o(F,-.498,.49,.797),v(e.porcelain,F,.167,-.476,.258,.277,.293,1.27),v(e.porcelain,F,.358,-.551,.426,.24,.541,.5),v(e.trim,F,.482,-.551,.35,.013,.451),v(e.blue,F,.49,-.551,.237,.007,.315);const $=new Vt(new dr(.178,.035,6,16),e.pale);$.rotation.x=_/2,$.position.set(F,.495,-.551),$.scale.y=1.235,i.add($),l(e.porcelain,F,.667,-.228,.465,.519,.212),l(e.porcelain,F,.945,-.228,.506,.055,.246),v(e.foil,F,.982,-.228,.076,.021,.076),l(e.foil,-1.396,.881,-.171,.241,.029,.104),v(e.porcelain,-1.385,.843,-.241,.121,.098,.121).rotation.z=_/2;const Y=-1.431;o(Y,-2.434,.644,.445),v(e.porcelain,Y,.423,-2.461,.194,.808,.152,1.36),v(e.porcelain,Y,.805,-2.428,.673,.226,.426,.51),v(e.foil,Y,.922,-2.398,.496,.011,.276),v(e.metal,Y,.93,-2.398,.051,.009,.048),v(e.foil,Y,.977,-2.573,.032,.185,.031),l(e.foil,Y,1.055,-2.511,.034,.032,.144),l(e.pale,Y,1.575,-2.595,.606,.642,.062);for(const ot of[-1,1])l(e.porcelain,Y+ot*.288,1.575,-2.548,.038,.632,.149);for(const ot of[1.275,1.575,1.874])l(e.porcelain,Y,ot,-2.548,.58,.036,.149);for(const[ot,It,Tt]of[[-.17,1.362,e.paper],[-.06,1.362,e.blue],[.164,1.662,e.cloth]])v(Tt,Y+ot,It,-2.517,.074,.132,.071),v(e.porcelain,Y+ot,It+.076,-2.517,.06,.026,.06);const et=new _e;et.position.set(Y+.302,1.575,-2.451),i.add(et),s(et,e.medicine,-.302,0,0,.604,.643,.043),s(et,e.foil,-.547,0,.039,.035,.094,.061),a(0,Y,1.575,-2.14,et,"аптечку")}l(e.pale,1.009,1.318,-2.66,.102,.149,.074),l(e.porcelain,1.008,1.316,-2.612,.066,.094,.028),l(e.wood,1.557,1.787,-2.628,.749,.15,.076);for(const L of[1.32,1.56,1.8])l(e.foil,L,1.792,-2.555,.031,.031,.098),l(e.foil,L,1.818,-2.507,.03,.061,.031);l(m,1.538,1.389,-2.555,.14,.804,.046),l(m,1.589,1.476,-2.494,.123,.67,.044),l(p,1.538,1.046,-2.522,.14,.027,.026),l(e.dirt,0,.017,-2.217,1.233,.017,.645);for(let L=0;L<8;L++)l(e.trim,0,.03,-2.481+.076*L,1.19,.013,.028);N(),u===3&&z(1),H(u-1),d&&W(),n.apply(i)}const m_=[[-.61,1],[.61,1],[1,.52],[1,-.55],[.62,-1],[-.62,-1],[-1,-.55],[-1,.52]];function g_(){const t=new Uint8Array(65536),e=xe(7921),n=Array.from({length:256},()=>e());for(let r=0;r<128;r++)for(let o=0;o<128;o++){const a=n[(o>>3)+(r>>3)*16],h=e()<.02?46:0,c=(o+r*2)%4===0?13:0,l=Math.floor(207+e()*27+a*19-c-h);t.set([l,l,l+2,255],(o+128*r)*4)}const s=new Uc(t,128,128);return s.wrapS=s.wrapT=$s,s.magFilter=Ue,s.minFilter=si,s.generateMipmaps=s.needsUpdate=!0,new pe({map:s,vertexColors:!0,flatShading:!0,side:ke,roughness:.88})}class Ye{constructor(){K(this,"positions",[]);K(this,"colors",[]);K(this,"uv",[]);K(this,"paint",new Yt)}face(t,e,n,s,r){this.paint.setHex(t);const o=new I(n[0]-e[0],n[1]-e[1],n[2]-e[2]),a=new I(s[0]-e[0],s[1]-e[1],s[2]-e[2]),h=o.cross(a),c=Math.abs(h.y)>Math.max(Math.abs(h.x),Math.abs(h.z)),l=!c&&Math.abs(h.x)>Math.abs(h.z);for(const[u,d,f,g=1]of r?[e,n,s,e,s,r]:[e,n,s])this.positions.push(u,d,f),this.colors.push(this.paint.r*g,this.paint.g*g,this.paint.b*g),this.uv.push((l?f:u)*2.6,(c?f:d)*2.6)}join(t,e,n,s=!0){for(let r=0;r<e.length-(s?0:1);r++){const o=(r+1)%e.length;this.face(t,e[r],n[r],n[o],e[o])}}cap(t,e){for(let n=2;n<e.length;n++)this.face(t,e[0],e[n-1],e[n])}cut(t,e,n=m_){let s;for(const[r,o,a,h=0,c=0,l=1,u=0]of e){const d=n.map(([f,g])=>[h+o*f,r+u*(f+g*.34),c+a*g,l]);s?this.join(t,s,d):this.cap(t,d),s=d}this.cap(t,s.reverse())}strap(t,e,n){const s=r=>n.map(([o,a,h,c])=>[o+r*e/2,a,h,c]);this.join(t,s(-1),s(1),!1)}attach(t,e,n){const s=new Te;s.setAttribute("position",new Kt(this.positions,3)),s.setAttribute("color",new Kt(this.colors,3)),s.setAttribute("uv",new Kt(this.uv,2)),s.computeVertexNormals();const r=new Vt(s,e);return r.name=n,t.add(r),r}}const Mi=Math.PI*2,qc=[[-55.8,-2.25],[2.28,4.12],[8.4,55.8]],aa=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]];function __(){const i=xe(6944);return[[-.42,6.93,.77,.57,-.67,.043],[5.36,7.68,.99,.58,-.86,.034],[6.27,8.03,.26,.17,-.44,.016],[4.67,8.59,.23,.13,-1.14,-.081],[1.01,4.3,.46,.33,.38,-.123],[-.91,4.32,.39,.69,.14,.022],[.32,5.94,.17,.14,.83,-.061],[-1.6,7.5,.26,.16,1,-.076],[.69,8.68,.69,.42,-.14,-.098],[-1.57,9.34,.68,.4,-.63,.042],[-3.61,5.01,.37,.82,-.87,.044],[3.36,3.74,.6,.31,.9,.046],[-6.31,10.1,1.12,.43,-.17,-.14],[6.8,12.77,.95,.53,.42,.048],[-4.02,12.67,.76,.52,.9,.028],[2.91,11.55,.48,.57,1,-.123],[-9.7,3.1,.61,.48,.41,-.107],[11.11,5.98,1.28,.53,-.13,.052]].map(([t,e,n,s,r,o])=>{const a=Math.round(14+(n+s)*13),h=Array.from({length:a},(c,l)=>{const u=(l+i()*.57)*Mi/a,d=.82+i()*.28+.102*Math.sin(3*u)+.073*Math.cos(7*u),f=n*d*Math.cos(u),g=s*d*Math.sin(u);return[t+f*Math.cos(r)-g*Math.sin(r),e+f*Math.sin(r)+g*Math.cos(r)]});return{center:[t,e],rim:h,wet:o>0,depth:Math.abs(o)}})}function v_(i){const t=document.createElement("canvas"),e=48;t.width=32*e,t.height=16*e;const n=t.getContext("2d"),s=xe(51710),{width:r,height:o}=t,a=n.createImageData(r,o),h=a.data,c=Float32Array.from({length:256*128},()=>s()-.5);for(let _=0,m=0;_<o;_++){const p=_>8.85*e,M=_<1.18*e;for(let x=0;x<r;x++,m+=4){const v=s(),E=c[(x>>1&255)+(_>>1&127)*256],w=c[(x>>3&255)+(_>>3)*256],A=(p?84:M?107:99)+E*27+w*10+(v>.936?43:v<.1?-39:(v-.5)*43);h[m]=A,h[m+1]=A+2,h[m+2]=A+(p?3:-1),h[m+3]=255}}n.putImageData(a,0,0),n.setTransform(e,0,0,e,r/2,0);const l=(_,m=!0)=>{n.beginPath();for(const[p,M]of _)n.lineTo(p,M);m&&n.closePath()},u=(_,m)=>{n.strokeStyle=_,n.lineWidth=m,n.stroke()},d=_=>{n.fillStyle=_,n.fill()};n.lineJoin="round";for(const _ of[10.02,11.55,12.85,14.37])for(let m=0;m<22;m++){const p=s()*38-23;n.fillStyle="#0c111516",n.fillRect(p,_+s()*.25,s()*10,.02+s()*.13)}for(let _=0;_<166;_++){const m=s()*30-15,p=s()*15.6,M=.1+s()*1.25,x=.07+s()*.64;l(Array.from({length:22},(v,E)=>{const w=E*Mi/22,A=.4+s()*.76;return[m+Math.sin(w)*M*A,p+Math.cos(w)*x*A]})),d(_%5?"#09121923":"#9a856721")}for(const[_,m,p,M,x]of[[-.05,8.98,2.45,1.24,.061],[-1.21,4.8,1.31,2.3,-.075],[3.51,11.67,2.98,1.21,.041],[-6.46,11.22,3.8,2.44,-.074],[4.9,7.52,1.34,1.9,.18],[9.18,3.66,2.33,1.7,.07]]){n.save(),n.translate(_,m),n.rotate(x);const v=aa(-p/2,-M/2,p/2,M/2),E=[];v.forEach(([w,A],R)=>{const[y,S]=v[(R+1)%4];for(let C=0;C<17;C++)E.push([w+(y-w)*C/17+s()*.07,A+(S-A)*C/17+s()*.07])}),l(E),d("#22232964"),u("#16191c66",.082),u("#14161682",.028),n.restore()}function f(_,m,p,M,x){const v=[[_,m]];for(let E=0;E<M;E+=.109){const w=p+(s()-.5)*1.81;_+=Math.cos(w)*.14,m+=Math.sin(w)*.14,v.push([_,m]),x>.018&&s()<.18&&f(_,m,w+(s()<.5?1:-1)*.8,.26+s()*.68,x*.54)}l(v,!1),u("#23221e50",x*3),u("#111317c9",x)}for(let _=0;_<42;_++)f(s()*28-14,s()*15.6,s()*Mi,.57+s()*2.2,.016+s()*.026);for(const{rim:_,center:[m,p],wet:M}of i){l(_),u(M?"#10151dc2":"#211f1a9a",.163),u("#121412ba",.086),u("#b7997245",.04);for(let x=1;x<_.length;x+=5+Math.floor(s()*5)){const[v,E]=_[x];f(v,E,Math.atan2(E-p,v-m),.17+s()*1.14,.017+s()*.037)}}n.fillStyle="#171a1990";for(let _=-16;_<16;_+=2)n.fillRect(_,.3,.025,.885);n.fillRect(-16,1.15,32,.032);for(let _=1;_<=5;_++){n.fillStyle="#0e121434",n.fillRect(-16,0,32,.27+_*.12),n.fillRect(-2.16,2.77,4.32,.055*_),n.fillRect(-16,15.48-.12*_,32,.12*_);for(const[m,p]of qc)l(aa(m,6.65,p,8.78)),u("#090b0a32",.14+_*.11)}for(const[_,m]of[[-2.91,9.21],[3.6,9.2],[8.93,9.21],[-5.5,15]]){n.fillStyle="#211f1d",n.fillRect(_-.36,m-.23,.72,.46);for(let p=0;p<13;p++)n.fillStyle=p%3?"#605443":"#50493d",n.fillRect(_-.344+p*.055,m-.198,.029,.396);n.fillStyle="#9b8261",n.fillRect(_-.355,m-.222,.71,.023)}n.save(),n.translate(1.48,7.53),n.rotate(.23),n.beginPath(),n.arc(0,0,.395,0,Mi),d("#252525");for(const _ of[.389,.331,.285,.128])n.beginPath(),n.arc(0,0,_,0,Mi),u("#695742",.032);for(let _=0;_<22;_++)n.fillStyle=_%2?"#645545":"#504738",n.fillRect(-.023,.133,.046,.16),n.rotate(Mi/22);n.fillStyle="#978977",n.font="bold .11px sans-serif",n.textAlign="center",n.fillText("ГТС",0,.035),n.restore();const g=new cs(t);return g.wrapS=$s,g.colorSpace=Ce,g.magFilter=Ue,g.anisotropy=2,g}function x_(i){return new Gn({uniforms:{grain:{value:i}},side:ke,vertexShader:`
      varying vec3 p;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        p = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      varying vec3 p;
      uniform sampler2D grain;
      float lamp(vec3 bulb, vec3 eye) {
        vec3 delta = bulb - p;
        vec2 axis = normalize(delta.xz);
        vec2 ray = normalize(delta).xz + eye.xz;
        vec2 spread = vec2(dot(ray, vec2(axis.y, -axis.x)), .42 * dot(ray, axis));
        return .92 / (1. + 520. * dot(spread, spread)) / (1. + .04 * dot(delta, delta));
      }
      void main() {
        vec3 view = normalize(cameraPosition - p);
        float ripple = texture2D(grain, p.xz * vec2(.09, .43)).r - .79;
        float chop = texture2D(grain, p.zx * vec2(.28, .73)).r - .79;
        vec3 eye = view + vec3(chop * .23, 0., ripple * .36);
        vec3 col = mix(vec3(.055,.078,.11), vec3(.012,.018,.024), view.y);
        if (eye.z > .1) {
          vec2 wall = p.xy + vec2(-eye.x, eye.y) * (p.z - .3) / eye.z;
          vec2 panel = (wall + vec2(4.95, -.45)) / vec2(3.3, 3.02);
          vec2 pane = abs(fract(panel) - vec2(.5, .54));
          float warm = step(.93, texture2D(grain, (floor(panel) + .5) / 128.).r);
          col *= .45;
          if (pane.x < .245 && pane.y < .245) col += mix(vec3(.01,.015,.022), vec3(.074,.05,.024), warm);
        }
        col += vec3(1.,.55,.18) * lamp(vec3(-1.03,2.56,1.55),eye);
        col += vec3(1.,.65,.33) * lamp(vec3(6.85,3.38,4.75),eye);
        gl_FragColor = vec4(col * (1. + .77 * ripple), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function M_(i){const t=o=>o.map(([a,h])=>new rt(a,h)),e=t(aa(-56,0,56,15.51)),n=[...i.map(o=>t(o.rim)),...qc.map(([o,a])=>t(aa(o,6.65,a,8.78)))],s=[...e,...n.flat()],r=new Te().setFromPoints(s.map(o=>new I(o.x,0,o.y)));return r.setAttribute("uv",new Kt(s.flatMap(o=>[o.x/32+.5,1-o.y/16]),2)),r.setIndex(zn.triangulateShape(e,n).flat().reverse()),r.computeVertexNormals(),r}function y_(i,t,e){const n=xe(12653);function s(h,c,l,u=0){const d=[h,u+l*.74,c],f=[h-l,u,c+l*.49],g=[h+l*.85,u,c+l*.59],_=[h+l*.17,u,c-l];i.face(6906192,f,g,d),i.face(4537906,g,_,d),i.face(10063482,_,f,d)}for(const{center:[h,c],rim:l,depth:u,wet:d}of e){const f=(p,M,x)=>l.map(([v,E])=>{const w=p+n()*M;return[h+(v-h)*w,x,c+(E-c)*w,.52+n()*.59]}),g=f(1,0,0),_=f(.93,.064,-Math.min(.016,u*.44)),m=f(d?.79:.61,.14,-u);i.join(9798510,g,_),i.join(4339241,_,m);for(let p=0;p<m.length;p++){const M=m[p],x=m[(p+1)%m.length];if(d?t.face(16777215,[h,-u,c],M,x):i.face(3353635,[h,-u*1.14,c],M,x),n()>.47){const[v,E]=l[p],w=1.03+n()*.37;s(h+(v-h)*w,c+(E-c)*w,.007+n()*.041)}}}function r(h,c,l,u=0){const d=4+Math.floor(n()*5);for(let f=0;f<d;f++){const g=n()*Mi,_=Math.sin(g),m=Math.cos(g),p=h+_*l*.3,M=c+m*l*.3,x=l*(.35+n()*.93),v=.007+x*.047,E=n()>.73?10324562:n()<.5?5462323:7502149,w=[p-m*v,u,M+_*v,.31];i.face(E,w,[p+m*v,u,M-_*v,.53],[p+_*l*.42,u+x,M+m*l*.43,1.3])}}function o(h,c,l,u=!1){const d=Math.ceil(l/1.03),f=l/d,g=(_,m,p)=>u?[h+p,m,c+_]:[h+_,m,c+p];for(let _=0;_<d;_++){const m=_*f+.008,p=m+f-.019,M=n()<.06?.034:.083+n()*.036,x=A=>[g(A,0,-.071),g(A,M-.021,-.071),g(A,M,-.051),g(A,M,.051),g(A,M-.016,.071),g(A,0,.071)],v=x(m),E=x(p),w=n()<.56?9472888:10722955;i.join(w,v,E,!1),i.cap(5525566,v),i.cap(5525566,E),n()<.8&&r(u?h-.1:h+m,u?c+m:c+.1,.06+.16*n())}}const a=(h,c,l,u)=>i.face(3619879,[h,0,c],[h,0,u],[l,0,u],[l,0,c]);for(const[h,c]of qc){a(h,6.65,c,8.78);const l=Math.max(h,-23),u=Math.min(c,23);for(const d of[6.65,8.78])o(l,d,u-l);for(const d of[h,c])Math.abs(d)<20&&o(d,6.722,1.984,!0);for(let d=0;d<(u-l)*7;d++)r(l+.14+n()*(u-l-.28),6.79+n()*1.85,.064+n()*.28)}a(-56,15.51,56,56),o(-23,15.51,46);for(let h=0;h<126;h++)r(n()*36-18,15.65+n()*4,.08+n()*.31);for(let h=0;h<51;h++)r((n()>.5?-1:1)*(2.24+n()*12),.41+n()*.26,.08+n()*.17);for(let h=0;h<235;h++){const c=n()*26-13,l=(h%2?9.02:6.43)+(n()-.5)*.8;if(Math.abs(c)<2||c>4.18&&c<8.39)continue;const u=.024+n()*.055,d=n()*Mi,f=Math.sin(d)*u,g=Math.cos(d)*u,_=[c-f,.005,l-g],m=[c+f,.015,l+g];i.face(9466170,_,[c-.53*g,.022,l+.53*f],m),i.face(5653800,_,[c+.57*g,.016,l-.57*f],m),n()<.44&&s(c+.09,l-.05,.008+n()*.02)}for(const[h,c]of[[-2.66,6.31],[3.22,8.98],[-1.95,3.47],[8.93,5.4],[-8.75,9.3]])i.face(11182475,[h,.005,c],[h+.154,.009,c+.066],[h+.108,.021,c+.19],[h-.025,.003,c+.154]),i.face(7694160,[h-.025,.003,c+.154],[h+.108,.021,c+.19],[h+.094,.04,c+.217])}class S_{constructor(t){K(this,"root",new _e);K(this,"map");K(this,"noise");const e=__();this.map=v_(e);const n=new Vt(M_(e),new pe({map:this.map,roughness:.64}));n.name="Асфальт",this.root.add(n);const s=xe(1479),r=new Uint8Array(16384*4);for(let c=0;c<r.length;c+=4){const l=148+s()*107;r[c]=r[c+1]=r[c+2]=l,r[c+3]=255}const o=this.noise=new Uc(r,128,128);o.wrapS=o.wrapT=$s,o.minFilter=si,o.magFilter=Ue,o.generateMipmaps=o.needsUpdate=!0;const a=new Ye,h=new Ye;y_(a,h,e),a.attach(this.root,new pe({map:o,vertexColors:!0,roughness:.93,side:ke}),"Обочина"),h.attach(this.root,x_(o),"Лужи"),t.add(this.root)}dispose(){this.root.removeFromParent();for(const t of this.root.children)t instanceof Vt&&(t.geometry.dispose(),t.material.dispose());this.map.dispose(),this.noise.dispose()}}const Pn=192,yi=6;function b_(){const i=xe(407),t=document.createElement("canvas");t.width=t.height=Pn*yi;const e=t.getContext("2d");function n(o,a,h,c,l){e.fillStyle=l,e.fillRect(o,a,h,c)}for(let o=0;o<36;o++){e.save(),e.translate(o%yi*Pn,Math.floor(o/yi)*Pn),e.beginPath(),e.rect(0,0,Pn,Pn),e.clip();const a=o>=24,h=o>=16&&o<24,c=["#495259","#3b4448","#475055","#505651","#39464b"][o%5];n(0,0,Pn,Pn,c);const l=e.createLinearGradient(0,0,0,192);l.addColorStop(0,"#00060b99"),l.addColorStop(.18,"#030e1512"),l.addColorStop(.92,"#10131823"),l.addColorStop(1,"#1114145c"),n(0,0,Pn,Pn,l);for(let u=0;u<150;u++)n(i()*192,i()*192,1+i()*12,2+i()*43,i()<.4?"#04081017":"#d7e2db08");for(let u=0;u<72;u++)n(i()*192,0,1+i()*8,i()**3*105,"#03080919");for(const u of[0,190])n(u,0,2,192,"#101419");for(const u of[0,190])n(0,u,192,2,"#141a20");if(n(3,3,186,1,"#939b985e"),n(2,2,1,187,"#737d7a80"),o<4)o===1&&n(3,3,186,186,"#16171c73");else if(h){const u=["#303a3e","#576365","#293337","#494a42","#343a3d","#294145","#333636","#40464a"][o-16];n(2,2,188,188,u);for(let d=3;d<190;d+=7)n(d,2,1,188,"#b3c0bc54"),n(d+1,2,3,188,"#03090957");for(let d=0;d<60;d++)n(i()*192,1,i()*4,i()*110,"#35271db0");n(0,2,192,11,"#172024"),n(0,4,192,2,"#849191"),n(0,169,192,6,"#1a1f22")}else{const u=o%3===0?123:98,d=(Pn-u)/2,f=41,g=93;for(let M=0;M<36;M++)n(d+i()*u,f+g,i()*3,i()*54,"#040c1066");const _=["#edba7e","#ffd490","#ed9558","#e0aa63","#b7c8b3","#e89d5e","#ecd394","#ffbe65","#eb9554","#c3b994","#eabe86","#c9a989"][o-24];if(a){const M=e.createRadialGradient(96,90,29,96,90,110);M.addColorStop(0,_+"bc"),M.addColorStop(.55,_+"3f"),M.addColorStop(1,_+"00"),n(0,0,192,192,M)}n(d-5,f-5,u+10,g+10,"#161c20"),n(d-3,f-3,u+6,g+6,o%3===1?"#737977":"#43494b"),n(d,f,u,g,"#101416");const m=e.createLinearGradient(0,f,0,f+g);m.addColorStop(0,a?_:"#202d35"),m.addColorStop(.4,a?_:"#142028"),m.addColorStop(1,a?"#875337":"#060c12"),n(d+3,f+3,u-6,g-6,m);for(let M=0;M<2;M++){const x=i()*u*.42,v=M?d+u-3-x:d+3;n(v,f+3,x,g-6,a?"#311a1088":"#02060882");for(let E=0;E<x;E+=5)n(v+E,f+3,1+i()*2,g-6,"#03030347")}if(o%4===0){const M=i()*55+8;n(d+3,f+3,u-6,M,"#192229ba");for(let x=5;x<M;x+=4)n(d+3,f+x,u-6,2,"#88857862")}for(let M=0;M<6;M++){const x=i()**3*23;n(d+6+i()*(u-20),f+g-2-x,2+i()*11,x,a?"#301907bb":"#04090a9e")}const p=a?"#322821":"#394349";for(let M=1;M<(u>100?3:2);M++)n(d+u*M/(u>100?3:2)-2,f,4.6,g,p);o%3!==2&&n(d,f+24,u,4,p),n(d-6,f+g+3,u+12,3,a?"#927455":"#7b8380"),n(d-6,f+g+6,u+12,6,"#0e1114bd")}e.restore()}const s=e.getImageData(0,0,t.width,t.height);for(let o=0;o<s.data.length;o+=4){const a=(i()-.5)*18;for(let h=0;h<3;h++)s.data[o+h]+=a}e.putImageData(s,0,0);const r=new cs(t);return r.colorSpace=Ce,r.anisotropy=4,r}const xu=`
    float hash(vec2 p) { return fract(sin(dot(p,vec2(43.71,85.37)))*4375.13); }
    float clouds(vec2 p) {
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
    }
    vec3 mistColor(vec3 d) {
      vec2 p=d.xz/(max(d.y,.0)+.33)*4.;
      float n=.46*clouds(p)+.28*clouds(2.5*p)+.17*clouds(5.5*p)+.09*clouds(p*16.);
      vec3 sky=mix(vec3(.18,.235,.25),vec3(.39,.48,.52),smoothstep(.0,.94,d.y));
      sky+=(n-.47)*.20+.14*pow(max(0.,dot(d,normalize(vec3(-.25,.84,-.45)))),10.);
      return sky;
    }
`;class E_{constructor(t,e,n){K(this,"atlas",b_());K(this,"wall",new Rn({map:this.atlas,vertexColors:!0,side:ke,toneMapped:!1}));K(this,"sky",new Gn({side:Xe,depthWrite:!1,vertexShader:`
    varying vec3 ray;
    void main() {
      ray = position;
      gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position,1.);
    }`,fragmentShader:`
    varying vec3 ray;
    ${xu}
    void main() {
      gl_FragColor=vec4(mistColor(normalize(ray)),1.);
    }`}));const s=xe(4807),r=[],o=[],a=[],h=[],c=-4.95,l=.3,u=3.3,d=3.02;function f(p,M,x,v,E,w){const A=r.length/3,R=E%yi/yi,y=1-(Math.floor(E/yi)+1)/yi,S=.001,C=1/yi-S;r.push(...p,...M,...x,...v);for(let N=0;N<4;N++)o.push(w,w,w);a.push(R+S,y+S,R+C,y+S,R+C,y+C,R+S,y+C),h.push(A,A+1,A+2,A+2,A+3,A)}function g(p,M,x,v,E,w,A){function R(y,S,C=0){return E?[p-C,S,M-y]:[p+y,S,M+C]}for(let y=0;y<x;y++){const S=A&&(y%6===0||y%6===3||y%6===4),C=E&&(y<1||y%4===2),N=w*(.77+s()*.32);for(let z=0;z<v;z++){const H=y*u,W=H+u,L=3.45+z*d,U=C?y%3:s()<.157?24+Math.floor(s()*12):4+Math.floor(s()*12),F=U>=24?1.65:N*(.81+s()*.24);if(f(R(H,L),R(W,L),R(W,L+d),R(H,L+d),U,F),!(C||!A||z>18)){if(S){const Y=L+1.06,et=H+.075,ot=W-.075,It=16+Math.floor(s()*8);f(R(et,L,1.09),R(ot,L,1.09),R(ot,Y,1.09),R(et,Y,1.09),It,N);for(const Tt of[et,ot])f(R(Tt,L),R(Tt,L,1.09),R(Tt,Y,1.09),R(Tt,Y),It,N*.55);if(f(R(et,L-.015),R(ot,L-.015),R(ot,L-.015,1.09),R(et,L-.015,1.09),1,.25),s()<.38){f(R(et,Y,1.09),R(ot,Y,1.09),R(ot,L+d,1.09),R(et,L+d,1.09),U,F*.77);for(const Tt of[et,ot])f(R(Tt,Y),R(Tt,Y,1.09),R(Tt,L+d,1.09),R(Tt,L+d),4,N*.48)}}else if(z<10){const $=H+.53,Y=W-.53;f(R($,L+.805),R(Y,L+.805),R(Y,L+.805,.18),R($,L+.805,.18),1,.38),s()<.25&&!E&&(e.box(n.pale,p+W-.43,L+.53,M+.17,.66,.42,.35),e.box(n.trim,p+W-.51,L+.52,M+.36,.37,.31,.05))}}}}}g(c,l,22,36,!1,.72,!0),g(c,l,9,36,!0,.36,!0),g(c-16*u,-20,16,27,!1,.42,!1),g(-32,36,15,20,!0,.56,!1),g(-32,36,22,18,!1,.53,!1),g(37,36,11,22,!0,.53,!1);const _=new Te;_.setAttribute("position",new Kt(r,3)),_.setAttribute("color",new Kt(o,3)),_.setAttribute("uv",new Kt(a,2)),_.setIndex(h),this.wall.onBeforeCompile=p=>{p.vertexShader=`varying vec3 skyRay;
`+p.vertexShader.replace("#include <fog_vertex>",`
        #include <fog_vertex>
        skyRay = position - cameraPosition;
        vFogDepth += max(position.y-8.,0.)*.83;
      `),p.fragmentShader=`varying vec3 skyRay;
`+xu+p.fragmentShader.replace("#include <fog_fragment>",`
        float amount = 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
        vec3 haze = fogColor;
        if (amount > .42) haze = mix(haze, mistColor(normalize(skyRay)), smoothstep(.42,.99,amount));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, amount);
      `)};const m=new Vt(new hs(139,24,16),this.sky);m.frustumCulled=!1,m.renderOrder=1,t.add(m,new Vt(_,this.wall));for(const p of[-1,1]){for(let M=0;M<17;M++){const x=p*(2+(M+.5)*u);e.box(n.panel,x,1.695,.04,u,3.51,.52)}e.box(n.trim,p*29,.29,.32,54,.59,.08),e.box(n.concrete,p*29,.62,.34,54,.09,.16);for(let M=0;M<15;M++){const x=p*(3.46+M*u);e.box(n.trim,p*(2.03+M*u),2,.307,.022,2.77,.018),e.box(n.metal,x,1.925,.38,1.78,1.82,.18),e.box(n.shadow,x,1.93,.48,1.63,1.68,.041),e.box(s()<.11?n.litWindow:n.night,x,1.93,.505,1.53,1.54,.02),e.box(n.trim,x,1.93,.526,.082,1.58,.045),e.box(n.trim,x,2.303,.528,1.57,.074,.04),e.box(n.concrete,x,1.015,.46,1.93,.085,.42);for(let v=-4;v<=4;v++)e.box(n.metal,x+v*.166,1.96,.586,.022,1.68,.027);for(const v of[1.37,2.5])e.box(n.metal,x,v,.58,1.57,.032,.037)}}e.box(n.concrete,0,3.4,.285,110,.127,.31),e.box(n.trim,c-25,3.36,-10,50,.18,21);for(const p of[-32,37])e.box(n.trim,p,1.6,15,.34,3.8,43);e.box(n.trim,2,1.6,36,70,3.8,.34);for(const p of[c+.035,4.92,14.82]){e.box(n.metal,p,22,.58,.114,44,.12);for(let M=0;M<10;M++)e.box(n.trimSteel,p,1.13+3.02*M,.58,.175,.1,.18)}for(const[p,M,x,v]of[[4.8,13.4,28,2.1],[4.8,13.58,28,2.22],[-4.8,22,17,3.7],[-4.8,22.17,17,3.9],[14.5,8,27,3.1]]){const E=[];for(let w=0;w<=12;w++){const A=w/12;E.push(new I(p-32*A,M-v*4*A*(1-A),.5+x*A))}t.add(new Vt(new xa(new Bc(E),24,.018,4),n.shadow))}}dispose(){this.atlas.dispose(),this.wall.dispose(),this.sky.dispose()}}function w_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,h=new Te;let c=0;for(let l=0;l<i.length;++l){const u=i[l];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,f,l),c+=f}}if(e){let l=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+l);l+=i[d].attributes.position.count}h.setIndex(u)}for(const l in r){const u=Mu(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;h.setAttribute(l,u)}for(const l in o){const u=o[l][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[l]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[l].length;++_)f.push(o[l][_][d]);const g=Mu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;h.morphAttributes[l].push(g)}}return h}function Mu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const l=i[c];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}const o=new t(r),a=new qe(o,e,n);let h=0;for(let c=0;c<i.length;++c){const l=i[c];if(l.isInterleavedBufferAttribute){const u=h/e;for(let d=0,f=l.count;d<f;d++)for(let g=0;g<e;g++){const _=l.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(l.array,h);h+=l.count*e}return s!==void 0&&(a.gpuType=s),a}const T_=new I(0,1,0);class Yc{constructor(){K(this,"pieces",[])}add(t,e,n,s){s&&t.applyMatrix4(new fe().makeRotationFromEuler(new An(...s))),t.translate(...n);const r=new Yt(e);if(!t.hasAttribute("color")){const o=new Float32Array(t.attributes.position.count*3);for(let a=0;a<o.length;a+=3)r.toArray(o,a);t.setAttribute("color",new qe(o,3))}this.pieces.push(t.index?t.toNonIndexed():t)}oval(t,e,n,s=0,r=10){const o=new hs(1,r,Math.max(3,r*.5));this.add(o.scale(...n),t,e,[0,0,s])}rod(t,e,n,s,r=s,o=7){const a=new I(...n).sub(new I(...e)),h=new Hn(r,s,a.length(),o);h.applyQuaternion(new as().setFromUnitVectors(T_,a.normalize())),this.add(h,t,[(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2])}mesh(t,e,n){const s=new Vt(w_(this.pieces),e);return s.name=n,t.add(s),this.pieces.length=0,s}}const A_=8885935,R_=3622231,yu=1778994;function C_(i){i.oval(9477553,[-.014,0,0],[.145,.091,.088],-.22,14),i.oval(11845065,[-.036,-.018,0],[.111,.086,.084],-.18,12);for(let t=-2;t<=2;t++){const e=.19-.008*Math.abs(t);i.oval(R_,[e,-.049,t*.021],[.115,.014,.026],-.27,8),i.oval(6648970,[e+.077,-.064,t*.021],[.023,.009,.023],-.28,8),i.oval(yu,[e+.094,-.074,t*.021],[.021,.009,.018],-.26,8)}for(const t of[-1,1]){const e=(n,s,r)=>[n,s,r*t];i.oval(6912401,e(.055,.007,.063),[.145,.077,.039],-.26,14);for(let n=0;n<5;n++){const s=.147-n*.012,r=.017-n*.016,o=.065+n*.004;i.oval(n%2?3753561:4740714,e(s,r,o),[.112,.014,.016],-.34,8),i.oval(yu,e(s+.061,r-.025,o),[.053,.009,.016],-.34,8)}i.oval(A_,e(.014,.019,.082),[.104,.064,.03],-.24,14);for(let n=0;n<5;n++){const s=.068-n*.022;i.oval(n%2?10267326:9675448,e(s,.043-n*.006,.096),[.043,.022,.015],-.48,8)}for(const n of[.051,.095]){const s=n>.08?.103:.111;i.oval(2437960,e(n,.013,s-.009),[.013,.057,.013],-.37,9)}}}function P_(i){for(const t of[-1,1]){const e=.021*t,n=.036*t;i.oval(8226716,[e,.098,n],[.033,.052,.028],-.24),i.rod(9977673,[e+.01,.092,n],[e+.014,.049,n],.011,.008,6),i.rod(13328994,[e+.014,.049,n],[e-.009,.014,n],.008,.006,6);for(const[s,r]of[[-.065,.002],[-.045,.031],[-.043,-.021],[.031,0]])i.rod(13461345,[e-.009,.015,n],[e+s,.009,n+t*r],.006,.004,5),i.rod(3417386,[e+s,.009,n+t*r],[e+s*1.14,.005,n+t*r],.0037,.001,4)}}function L_(i){i.oval(4741230,[0,.005,0],[.065,.059,.054],-.09,16),i.oval(4215397,[-.006,-.013,0],[.055,.046,.054],0,12),i.rod(3158334,[-.039,-.012,0],[-.109,-.026,0],.021,.004,8),i.rod(1515307,[-.047,-.021,0],[-.108,-.029,0],.014,.003,8);for(const t of[-1,1])i.oval(14998989,[-.064,-.007,.008*t],[.019,.011,.01],.48),i.oval(3290181,[-.073,-.006,.015*t],[.006,.0025,.0025],.53,8)}function I_(i){const t=[[.147,.034,4215397],[.118,.052,4215397],[.097,.056,3693673],[.084,.061,3444358],[.069,.065,2583914],[.056,.068,4473447],[.041,.071,6442357],[.017,.069,4280168],[-.046,.044,5662073]],e=new Hn(1,1,1,14,t.length-1,!0),n=e.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){const[o,a,h]=t[Math.floor(r/15)],c=n.getX(r),l=n.getZ(r);n.setXYZ(r,c*a,o+.011*c,a*l),new Yt(h).multiplyScalar(1-.13*c).toArray(s,r*3)}e.setAttribute("color",new qe(s,3)),e.computeVertexNormals(),i.add(e,16777215,[0,0,0])}function D_(i){for(const t of[-1,1]){const e=(n,s,r)=>i.add(new ma(s,12),n,[-.021,.012,(r+.004)*t],[0,t>0?-.21:Math.PI+.21,0]);e(1647409,.015,.048),e(14590563,.013,.051),e(15037227,.01,.052),e(724502,.0078,.054),i.oval(16776170,[-.024,.016,.059*t],[.0029,.003,.0019],0,8)}}const Rr=[[0,0,.53,.2],[.76,0,.53,.2],[.92,0,-.25,.04],[1.3,0,-.25,.04],[1.52,.46,0,.02],[1.68,1,0,0],[1.76,1,0,0],[1.98,.49,.07,0],[2.26,.49,.07,0],[2.43,1,0,0],[2.5,1,0,0],[2.74,.06,.12,.19],[3.43,0,.09,.16],[3.57,0,.91,.29],[4.14,0,.91,.29],[4.31,0,.17,.1],[4.72,.1,.17,.04],[4.93,.62,-.09,0],[5.16,.62,-.09,0],[5.29,1,0,0],[5.36,1,0,0],[5.63,.32,-.18,.08],[6.02,.32,-.18,.08],[6.16,1,0,0],[6.23,1,0,0],[6.4,.51,.04,0],[6.61,1,0,0],[6.69,1,0,0],[6.94,0,-.03,.22],[7.24,0,-.03,.22],[7.44,0,-.69,.13],[7.91,0,-.69,.13],[8.14,0,.53,.2],[8.49,0,.53,.2]];class U_{constructor(t){K(this,"body",new _e);K(this,"neck",new _e);K(this,"skull",new _e);K(this,"eyes");K(this,"morsel");K(this,"elapsed",0);const e=new _e;e.name="Голубь",e.position.set(5.95,0,5.65),e.rotation.y=-.09,e.scale.setScalar(1.16),t.add(e),e.add(this.body),this.body.add(this.neck),this.neck.position.set(-.084,.038,0),this.neck.add(this.skull),this.skull.position.y=.138;const n=new pe({vertexColors:!0,roughness:.74});n.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.32,.268,.216);
      `)};const s=new Yc;P_(s),s.mesh(e,n,"Лапки"),C_(s),s.mesh(this.body,n,"Крылья и хвост"),I_(s),s.mesh(this.neck,n,"Сизая шея"),L_(s),s.mesh(this.skull,n,"Голова"),D_(s),this.eyes=s.mesh(this.skull,n,"Глаза"),this.eyes.geometry.translate(0,-.012,0),this.eyes.position.y=.012;const r=xe(719);for(let o=0;o<27;o++){const a=o===0?0:.05+r()**2*.34,h=r()*Math.PI*2,c=-.3+Math.cos(h)*a,l=Math.sin(h)*a,u=o<4?.019+r()*.007:.005+r()*.009;s.add(new _a(u).scale(1.23,.7,.95),o%3?15187840:11958332,[c,u*.64+.006,l],[r()*.4,o*.38,r()*.5]),s.add(new ma(1,7).scale(u*1.6,u*1.1,1),4339241,[c+.005,.005,l-.005],[-Math.PI/2,0,0])}s.mesh(e,n,"Хлебные крошки"),s.add(new Fc(.012),15780238,[-.109,-.029,0]),this.morsel=s.mesh(this.skull,n,"Крошка"),this.animate(0)}animate(t){const e=this.elapsed=(this.elapsed+t)%Rr[Rr.length-1][0];let n=1;for(;Rr[n][0]<e;)n++;const s=Rr[n-1],r=Rr[n],o=Qt.smoothstep(e,s[0],r[0]),a=Qt.lerp(s[1],r[1],o),h=Qt.lerp(s[2],r[2],o),c=Qt.lerp(s[3],r[3],o),l=Math.sin(e*5.18)*(1-a);this.body.position.y=.157+.003*l,this.body.rotation.z=-.045+.676*a+.013*l,this.neck.rotation.z=.51+.903*a-c*.41,this.skull.rotation.order="YZX",this.skull.rotation.set(-.11*h,h,.315*a-this.body.rotation.z-this.neck.rotation.z-.29*c),this.eyes.scale.y=1-.92*Math.pow(Math.max(0,Math.cos(2.22*e+2.35)),330),this.morsel.visible=e>=2.46&&e<2.87||e>=6.65&&e<7.08}}const xn=6.4,se=4.6,qi=7.76,Yi=4.33,qs=new I(6.85,3.38,4.75),Be=3556165,Si=6647915,Br=7754042;function Zc(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new cs(n);return s.colorSpace=Ce,s}function N_(){const i=xe(278);return Zc(768,448,t=>{for(let e=0;e<7;e++){t.save(),t.translate(0,e*64);const n=t.createLinearGradient(0,0,0,64);n.addColorStop(0,"#9d9771"),n.addColorStop(.075,"#598078"),n.addColorStop(.34,e%2?"#3d7873":"#44716a"),n.addColorStop(.88,"#355650"),n.addColorStop(1,"#282b26"),t.fillStyle=n,t.fillRect(0,0,768,64);for(let s=0;s<165;s++){const r=i()*768,o=s<70?11+42*i():i()<.5?2:61,a=2+i()**3*44,h=1+i()**3*6;for(const[c,l]of["#272622","#aa8660","#715339"].entries()){t.fillStyle=l,t.globalAlpha=.72;for(let u=0;u<9;u++)t.fillRect(r+a*i(),Qt.clamp(o+h*(i()-.5)+c,1,62),a*i()*.45,1.3)}}for(let s=0;s<1200;s++)t.fillStyle=i()<.57?"#262521":"#ccbe87",t.globalAlpha=i()*.28,t.fillRect(i()*768,i()*63,1+i()**4*93,.4+i()**3*1.6);for(const s of[88,680]){const r=t.createRadialGradient(s,32,1,s,32,18);r.addColorStop(0,"#1f1512"),r.addColorStop(.42,"#513023cc"),r.addColorStop(1,"#67432500"),t.globalAlpha=.9,t.fillStyle=r,t.fillRect(s-18,14,36,36)}t.restore()}})}function Ys(i,t,e,n,s=14){const r=new Bc(e.map(o=>new I(...o)));i.add(new xa(r,s,n,6,!1),t,[0,0,0])}function F_(i,t){const e=new Yc,n=N_(),s=new pe({map:n,roughnessMap:n,roughness:.92,vertexColors:!0}),r=o=>o<4?se-.187+o*.136:se-.23-(o-4)*.029;for(let o=0;o<7;o++){const a=o>=4,h=a?.688+(o-4)*.149:.488+o*.003,c=r(o),l=new Xs(2.2,a?.13:.062,a?.056:.12,1,.009),u=l.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,(6-o+.016+.968*u.getY(d))/7);e.add(l,16777215,[xn,h,c],[a?-.19:-.022,0,o===6?-.005:.001]);for(const d of[xn-.846,xn+.846])t.rod(Br,[d,h,c],a?[d,h+.006,c+.035]:[d,h+.038,c],.017),t.rod(Si,[d,h,c],a?[d,h+.007,c+.04]:[d,h+.042,c],.012,.011,6)}e.mesh(i,s,"Доски с облупившейся краской");for(const o of[xn-.846,xn+.846]){Ys(t,Be,[[o,.046,se-.235],[o,.25,se-.154],[o,.437,se-.18],[o,.593,se-.256],[o,1.045,se-.345]],.034),Ys(t,Be,[[o,.046,se+.26],[o,.25,se+.157],[o,.418,se+.188],[o,.452,se+.213]],.035),t.add(new Xs(.078,.055,.59,1,.007),Be,[o,.431,se]),t.add(new dr(.137,.017,6,24),Be,[o,.254,se],[0,Math.PI/2,0]);for(const h of[se-.235,se+.26]){t.add(new Xs(.14,.038,.151,1,.01),Be,[o,.021,h]),t.rod(Br,[o,.025,h],[o,.09,h],.05,.037);for(const c of[-.052,.052])t.rod(Si,[o+c,.04,h],[o+c,.053,h],.01,.01,6)}const a=o+Math.sign(o-xn)*.086;Ys(t,Be,[[o,.577,se-.247],[a,.71,se-.16],[a,.743,se-.025],[a,.727,se+.174],[a,.651,se+.231],[a,.557,se+.199],[a,.524,se+.114]],.022),t.rod(Be,[a,.706,se],[a,.518,se-.09],.015),t.rod(Si,[o,.431,se-.153],[o,.432,se+.155],.031)}t.rod(Be,[xn-.85,.351,se-.169],[xn+.85,.351,se-.169],.027)}function O_(i,t){const e=(u,d,f,g,_=g)=>t.rod(u,[qi,d,Yi],[qi,f,Yi],g,_,14);e(Be,0,.098,.146),e(Br,.074,.113,.148,.142),e(Be,.108,.54,.129,.114),e(Be,.54,.62,.114,.071),e(5332572,.614,3.257,.072,.054);for(const u of[.137,.48,.539])e(Si,u,u+.019,.131);for(const u of[.626,1.92,3.14,3.22])e(Be,u,u+.032,u<2?.081:.069);const n=xe(324);for(let u=0;u<38;u++){const d=.19+n()*.305,f=n()*Math.PI*2,g=qi+Math.cos(f)*(.133-.035*d),_=Yi+Math.sin(f)*(.133-.035*d);t.rod(Br,[g,d,_],[g,d+n()*.041,_],.004,.0025,4)}const{x:s,y:r,z:o}=qs;Ys(t,Be,[[qi,3.16,Yi],[qi,3.41,Yi],[7.62,3.675,4.41],[7.31,3.788,4.55],[6.991,3.764,4.69],[s,3.657,o],[s,3.547,o]],.039,21),Ys(t,Be,[[qi,3.097,Yi],[7.556,3.446,4.43],[7.103,3.795,4.635]],.017);for(const[u,d,f,g,_]of[[.135,.236,.105,.069,Be],[.082,.139,.166,.096,Si],[.023,.093,.299,.154,Be],[0,.03,.309,.302,Si],[-.008,.003,.302,.309,Br]])t.rod(_,[s,r+u,o],[s,r+d,o],f,g,22);const a=new Vt(new hs(1,22,10),new Rn({color:16770734,toneMapped:!1}));a.scale.set(.246,.149,.246),a.position.set(s,r+.008,o),i.add(a);for(let u=0;u<8;u++){const d=Math.PI*u/4,f=Math.cos(d),g=Math.sin(d);Ys(t,Si,[[s+.261*f,r,o+.261*g],[s+.223*f,r-.096,o+.223*g],[s+.132*f,r-.135,o+.132*g],[s,r-.152,o]],.0048,6)}t.add(new dr(.196,.005,5,24),Si,[s,r-.117,o],[Math.PI/2,0,0]);const h=Zc(128,128,u=>{const d=u.createRadialGradient(64,64,0,64,64,64);for(const[f,g]of[[0,"#fff6b8eb"],[.11,"#ffca69a8"],[.28,"#ffb34e68"],[.54,"#ffac4921"],[1,"#ff984000"]])d.addColorStop(f,g);u.fillStyle=d,u.fillRect(0,0,128,128)}),c=new r0(new i0({map:h,transparent:!0,opacity:.73,depthWrite:!1,blending:vl,toneMapped:!1}));c.position.copy(qs),c.position.y-=.107,c.scale.setScalar(1.77);const l=new Wc(16764040,64,7.1,.704,.67,1.64);return l.position.copy(qs),l.position.y-=.159,l.target.position.set(6.26,0,5.1),i.add(c,l,l.target),l}function z_(i){const t=Zc(512,384,n=>{n.scale(128,128),n.translate(-4.3,-3.18);function s(r,o,a,h,c){n.save(),n.translate(r,o),n.scale(a,h);const l=n.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,"rgba(9,8,7,"+c+")"),l.addColorStop(.58,"rgba(9,8,7,"+c*.5+")"),l.addColorStop(1,"rgba(9,8,7,0)"),n.fillStyle=l,n.fillRect(-1,-1,2,2),n.restore()}s(xn,se,1.62,.67,.67);for(const r of[xn-.846,xn+.846])for(const o of[se-.235,se+.26])s(r,o,.205,.168,.96);s(qi,Yi,.28,.28,.95),s(5.915,5.697,.365,.168,.72),s(5.958,5.647,.163,.098,.68),n.fillStyle="rgba(12,11,13,.44)",n.shadowColor="rgba(10,9,13,.55)",n.shadowBlur=6;for(let r=0;r<4;r++)n.fillRect(5.04,4.265+r*.16,2.597,.142);n.fillRect(4.66,4.025,3.07,.168),n.fillRect(4.876,4.203,2.82,.11)}),e=new Vt(new Wn(4,3),new Rn({map:t,transparent:!0,depthWrite:!1}));e.position.set(6.3,.004,4.68),e.rotation.x=-Math.PI*.5,i.add(e)}function B_(i){const t=new Te;t.setAttribute("position",new Kt([0,0,0,.031,0,-.017,.043,0,.005,0,0,0,.043,0,.005,.021,0,.017],3));const e=new li(t,new Rn({color:16769453,side:ke,toneMapped:!1}),26);for(let n=0;n<e.count;n++)e.setColorAt(n,new Yt(Math.floor(n/2)%4?15851438:10321745));return e.frustumCulled=!1,e.instanceMatrix.setUsage(Pc),i.add(e),e}class k_{constructor(t){K(this,"root",new _e);K(this,"light");K(this,"pigeon");K(this,"cloud");K(this,"wing",new ve);K(this,"time",0);const e=new Yc;this.root.name="Дворовая скамейка",t.add(this.root),F_(this.root,e),this.light=O_(this.root,e),e.mesh(this.root,new pe({vertexColors:!0,metalness:.37,roughness:.35}),"Чугун"),z_(this.root),this.pigeon=new U_(this.root),this.cloud=B_(this.root),this.animate(0)}animate(t){this.pigeon.animate(t);const e=this.time+=t;this.light.intensity=63+Math.sin(e*7.28)*.88+Math.sin(e*21.13)*.38;for(let n=0;n<this.cloud.count/2;n++){const s=n*2.39+e*(1.71+n*.134),r=.243+n*.027+.052*Math.sin(s*1.92);this.wing.position.set(qs.x+r*Math.cos(s),qs.y-.228+.184*Math.sin(s*1.3)+.076*Math.cos(n*13+e*6),qs.z+r*Math.sin(s));const o=.92*Math.cos(e*(44+n*.512)+n*4.74),a=.51+n*.034;for(let h=0;h<2;h++)this.wing.rotation.set(.26*Math.cos(s),-s+(h?Math.PI:0),o,"YXZ"),this.wing.scale.setScalar(a),this.wing.updateMatrix(),this.cloud.setMatrixAt(n*2+h,this.wing.matrix)}this.cloud.instanceMatrix.needsUpdate=!0}dispose(){var e;this.root.removeFromParent();const t=new Set;this.root.traverse(n=>{n instanceof Vt&&(n.geometry.dispose(),n instanceof li&&n.dispose()),(n instanceof Vt||n instanceof r0)&&t.add(n.material)});for(const n of t)(e=n.map)==null||e.dispose(),n.dispose()}}class cc{constructor(){K(this,"parts",new Map);K(this,"part",new ve);K(this,"box",(t,e,n,s,r,o,a,h=0,c=0,l=0)=>{this.part.position.set(e,n,s),this.part.rotation.set(h,c,l),this.part.scale.set(r,o,a),this.part.updateMatrix(),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(this.part.matrix.clone())})}mount(t){for(const[e,n]of this.parts){const s=new li(new ci,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.computeBoundingSphere(),t.add(s)}this.parts.clear()}}function H_(){const i=xe(19870814);function t(e,n){const s=document.createElement("canvas");s.width=s.height=256;const r=s.getContext("2d");if(r.fillStyle=e,r.fillRect(0,0,256,256),n==="floor"){r.fillStyle="#3e4137",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=16)for(let h=0;h<256;h+=16)r.fillStyle=(a+h)%32?"#837967":"#65635a",r.fillRect(a,h,15,15),r.fillStyle="#bdb8a167",r.fillRect(a+1,h+1,13,1),!(i()>.13)&&(r.fillStyle="#333a31aa",r.fillRect(a+15-i()*5,h+12,4,3))}for(let a=0;a<18e3;a++)r.fillStyle=i()>.55?"#fff1c8":"#131710",r.globalAlpha=i()*.165,r.fillRect(i()*256,i()*256,1+i()*2,1+i()*1.6);for(let a=0;a<180;a++){r.fillStyle="#140e05",r.globalAlpha=i()*.08;const h=i()*256,c=i()*256;r.fillRect(h,c,i()*22,i()*19),r.fillRect(h,c,i()*2,i()*78)}r.globalAlpha=1;for(let a=0;a<44;a++){const h=i()*256,c=i()*256,l=i()*(n==="canopy"?22:14);if(!(n==="steel"&&Math.min(h,256-h,c,256-c)>25))for(let u=0;u<48;u++){const d=h+(i()-.5)*l,f=c+(i()-.5)*l,g=1+i()*3,_=.65+i()*3;r.fillStyle="#27261e77",r.fillRect(d,f-.75,g,_+1),r.fillStyle=n==="steel"?"#9a6246aa":n==="paint"?"#ad9f79bd":"#605e5499",r.fillRect(d,f,g,_)}}if(n==="steel"){r.strokeStyle="#191b17ac",r.lineWidth=2,r.strokeRect(4,4,248,248);for(let a=0;a<170;a++){const h=i()*256,c=i()*363;r.strokeStyle=a%2?"#a4866644":"#1b170d55",r.lineWidth=.55+i()*.71,r.beginPath(),r.moveTo(h,c),r.lineTo(h+i()*28,c-i()*9),r.stroke()}}for(let a=0;a<28;a++)r.fillStyle="#100f0d",r.globalAlpha=.033*(1-a/30),r.fillRect(0,0,256,a),r.fillRect(0,256-a,256,a),r.fillRect(0,0,a/2,256),r.fillRect(256-a/2,0,a/2,256);const o=new cs(s);return o.colorSpace=Ce,o.magFilter=Ue,new pe({map:o,roughness:n==="steel"?.65:n==="paint"?.76:.94,metalness:n==="steel"?.24:0})}return{render:t("#ada797","render"),paint:t("#487060","paint"),door:t("#36494b","steel"),floor:t("#8e816b","floor"),canopy:t("#757267","canopy")}}function V_(i,t){const e=new _e,n=new cc,s=n.box;s(t.floor,0,.031,-1.345,3.75,.146,3.74),s(i.trim,0,3.33,-1.344,3.85,.17,3.54),s(i.plaster,0,3.267,-1.344,3.61,.081,3.54),s(i.plaster,0,4.708,-5.23,3.86,.16,4.61),s(i.plaster,0,3.934,-3.015,3.82,1.44,.17),s(t.render,0,2.317,-7.371,3.92,4.688,.236),s(t.paint,0,2.26,-7.223,3.68,1.56,.064),s(i.trim,0,3.053,-7.185,3.68,.029,.025);for(const f of[-1,1]){const g=1.871*f;s(t.render,g,1.667,-1.342,.19,3.388,3.462),s(t.render,g,2.324,-5.2,.19,4.69,4.43),s(t.paint,1.76*f,.787,-1.231,.041,1.495,3.129),s(i.trim,1.735*f,1.549,-1.231,.021,.031,3.129),s(i.trimSteel,1.73*f,.166,-1.231,.055,.135,3.129),s(t.paint,1.76*f,2.287,-6.397,.041,1.496,1.81),s(i.trim,1.736*f,3.05,-6.397,.022,.03,1.81)}const r=-2.769,o=.306,a=.166,h=9,c=Math.atan2(a,o),l=Math.hypot(o,a)*h,u=r-o*h/2,d=.104+a*h/2;for(let f=0;f<h;f++){const g=r-o*(f+.5),_=.104+(f+1)*a;s(i.concrete,-.379,_/2-.02,g,2.82,_,o+.005),s(t.canopy,-.379,_,g+.017,2.82,.044,o+.028),s(i.pale,-.379,_+.021,g+.126,2.8,.007,.045),s(i.trim,-.379,_-.033,g+.152,2.8,.017,.014);for(const m of[-.076,.075])s(i.metal,.839,_+.437,g+m,.031,.902,.03)}s(t.paint,-1.766,d+.186,u,.047,2.182,l+1.02,c),s(i.trim,-1.724,d+1.433,u,.039,.035,l,c),s(i.metal,.839,d+.246,u,.045,.052,l,c);for(const f of[-1.6,.839])s(i.metal,f,d+.971,u,.065,.065,l+.13,c),s(i.wood,f,d+1.019,u,.102,.058,l+.22,c);for(const f of[r-.092,u,r-h*o+.092])s(i.metal,-1.674,.979+(r-f)*a/o,f,.184,.045,.043),s(i.metal,-1.601,1.023+(r-f)*a/o,f,.042,.118,.042);s(i.metal,.839,.636,-2.774,.085,1.064,.074),s(i.concrete,0,.761,-6.42,3.721,1.631,1.89),s(t.floor,0,1.591,-6.42,3.61,.055,1.89),s(i.trimSteel,-.498,2.731,-7.13,1.428,2.265,.16),s(i.steel[1],-.498,2.709,-7.027,1.286,2.164,.071),s(i.foil,-.07,2.692,-6.97,.076,.244,.066),s(i.can,-.145,2.743,-6.935,.168,.041,.054),s(i.metal,-.488,3.154,-6.981,.042,.042,.035),s(i.pale,-.488,3.406,-6.98,.212,.088,.045),s(i.metal,-.498,4.136,-7.089,.68,.216,.206),s(i.amber,-.498,4.113,-6.961,.589,.124,.053),s(t.render,1.385,1.628,-4.053,.849,3.255,2.479),s(t.paint,1.376,.825,-2.793,.795,1.487,.066),s(i.trimSteel,1.36,1.38,-2.687,.777,1.371,.198);for(let f=0;f<6;f++)for(let g=0;g<2;g++){const _=1.181+g*.356,m=.856+f*.208,p=f===3&&g===0;s(i.steel[f===2?2:0],_,m,p?-2.523:-2.57,.342,.197,.038,p?.48:0),s(i.shadow,_,m+.049,p?-2.466:-2.544,.253,.021,.013),s(i.can,_+.113,m-.043,p?-2.507:-2.532,.025,.032,.046),s(i.pale,_-.078,m-.04,p?-2.505:-2.54,.093,.045,.023),(f+2*g)%5===0&&s(i.porcelain,_,m+.078,-2.502,.194,.008,.127,-.56,.09)}s(i.wood,-1.689,1.684,-1.394,.087,1.005,1.375),s(i.trim,-1.639,1.684,-1.394,.025,.921,1.306);for(const[f,g,_,m]of[[0,1.847,-1.085,-.05],[1,1.47,-1.552,.078],[2,1.908,-1.694,.025]])s(i.notices[f],-1.619,g,_,.496,.366,.017,m,Math.PI/2);for(const f of[-1.635,-1.539]){s(i.metal,f,2.871,-3.591,.064,.064,7.151);for(const g of[-.205,-2.035,-4.132,-6.004])s(i.foil,f,2.87,g,.082,.084,.046)}s(i.trim,1.655,2.514,-1.632,.117,.283,.268),s(i.metal,1.67,2.514,-1.14,.044,.044,2.736),s(i.trim,1.691,1.283,-2.508,.057,2.563,.053),s(i.metal,0,3.182,-1.836,3.545,.043,.041),s(i.trimSteel,0,3.107,-1.836,1.116,.121,.344);for(const f of[-1.903,-1.769])s(i.amber,0,3.027,f,.992,.042,.058);return n.mount(e),e}const Us={left:-.6,right:.94,threshold:-1.5};class G_{constructor(t,e){K(this,"root",new _e);K(this,"door",new _e);K(this,"lobby");K(this,"surfaces",H_());K(this,"inside",new Li(16772533,0,7.5,1.57));K(this,"lamp",new Li(16763005,30,8,1.52));K(this,"moving",!1);K(this,"angle",0);K(this,"elapsed",0);K(this,"led");K(this,"wingMaterial");K(this,"mothBodies");K(this,"mothWings");K(this,"insect",new ve);K(this,"body",new ve);K(this,"wing",new ve);t.add(this.root);const n=this.surfaces,s=new cc,r=s.box,o=new cc,a=o.box;r(n.render,0,3.125,.275,4.08,.74,.294),r(n.canopy,0,2.946,1.315,4.46,.28,2.767),r(e.trim,0,3.093,1.467,4.491,.047,2.515),r(e.metal,0,3.036,2.708,4.484,.096,.035),r(e.trim,0,2.801,2.57,4.32,.048,.1),r(n.render,0,2.564,.429,4.04,.5,.784),r(e.trim,0,2.773,.856,3.68,.065,.117);for(const x of[-1,1]){const v=x*1.903;r(n.render,v,1.388,1.105,.351,2.85,1.79),r(n.paint,v-x*.01,.654,1.112,.37,1.26,1.794),r(e.trim,v-x*.009,1.274,1.117,.378,.031,1.794),r(n.canopy,v,.165,1.12,.397,.373,1.793),r(e.metal,v+x*.004,2.743,1.582,.389,.128,.967)}for(const[x,v]of[[-1.355,1.397],[1.563,1.03]])r(n.paint,x,.596,.436,v,1.286,.808),r(e.trim,x,1.247,.433,v,.031,.827),r(n.render,x,1.788,.435,v,1.073,.81),r(e.trimSteel,x,.168,.438,v,.156,.834);r(n.canopy,0,.027,1.39,4.18,.185,2.21),r(n.canopy,0,.015,2.61,4.278,.092,.44),r(e.trim,0,.117,2.352,4.12,.014,.035),r(e.shadow,.19,.121,1.51,1.66,.023,.4);for(let x=0;x<17;x++)r(e.metal,-.59+x*.097,.132,1.51,.025,.012,.385);for(const x of[1.364,1.64])r(e.trimSteel,.19,.134,x,1.649,.015,.016);this.lobby=V_(e,n),this.lobby.visible=!1,this.inside.position.set(-.19,2.844,-2.482),this.root.add(this.lobby,this.inside);for(const x of[-.657,1.062])r(e.trimSteel,x,1.184,.828,.111,2.358,.142),r(e.metal,x,1.198,.916,.057,2.322,.046);r(e.trimSteel,.2,2.335,.826,1.837,.127,.158),r(e.metal,.2,.121,.827,1.724,.034,.176),this.root.add(this.door),this.door.position.set(1.015,.11,.863),a(n.door,-.813,1.096,0,1.626,2.179,.096),a(e.trimSteel,-.813,.129,.056,1.575,.217,.028);for(const x of[.24,1.026,2.115])a(e.trimSteel,-.813,x,.056,1.564,.037,.025);for(const x of[-1.57,-.058]){a(e.trimSteel,x,1.105,.053,.026,2.07,.018);for(const v of[.085,.261,1.026,2.095])a(e.foil,x,v,.074,.023,.022,.013)}for(const x of[.43,1.78])a(e.metal,-.047,x,.075,.093,.12,.089);for(const x of[-1.139,-.815,-.491])a(e.trimSteel,x,1.575,.051,.071,.84,.016),a(n.door,x+.012,1.584,.065,.052,.833,.013);a(e.metal,-1.345,1.09,.065,.127,.455,.035);for(const x of[.95,1.23])a(e.foil,-1.346,x,.109,.041,.048,.092),a(e.can,-1.346,x,.162,.033,.031,.019);const h=new Vt(new Hn(.019,.019,.28,10),e.foil);h.position.set(-1.346,1.09,.153),this.door.add(h),a(e.shadow,-1.349,.886,.09,.031,.036,.014),a(e.pale,-1.263,1.707,.052,.122,.078,.006,0,0,.054),a(e.paper,-1.242,1.712,.057,.082,.046,.005,0,0,-.177),a(e.trim,-.224,2.026,-.068,.348,.083,.046),o.mount(this.door),r(e.shadow,-.975,1.38,.868,.269,.521,.05),r(e.foil,-.975,1.38,.904,.241,.488,.027),r(e.shadow,-.975,1.534,.921,.178,.105,.009);for(let x=0;x<5;x++)r(e.pale,-.975,1.497+x*.018,.928,.126,.004,.006);r(e.shadow,-.975,1.428,.922,.168,.039,.009);for(let x=0;x<4;x++)for(let v=0;v<3;v++){const E=-1.031+v*.055,w=1.365-x*.054;r(e.trim,E,w,.925,.044,.041,.018)}for(const x of[-1.076,-.874])for(const v of[1.597,1.159])r(e.metal,x,v,.921,.013,.014,.009);r(e.trimSteel,-.975,1.071,.882,.127,.114,.087);const c=new Vt(new Hn(.044,.044,.029,12),e.foil);c.rotation.x=Math.PI/2,c.position.set(-.975,1.071,.929),this.root.add(c);const l=this.sign("ДОМОФОН",[],"#acae87","#383b31",208,164,(x,v,E)=>{x.clearRect(0,0,v,E),x.fillStyle="#d2ceb4",x.font="bold 22px Arial",x.textBaseline="middle";for(const[w,A]of[..."123456789*0#"].entries())x.fillText(A,(w%3+.5)*v/3,(Math.floor(w/3)+.5)*E/4)});l.material.transparent=!0,l.material.alphaTest=.11,l.position.set(-.975,1.284,.938),l.scale.set(.165,.216,1),this.root.add(l),this.led=new Rn({color:15223847}),r(this.led,-1.033,1.43,.931,.015,.012,.004),r(e.metal,-1.126,1.958,.847,.019,1.065,.026),r(e.trim,-1.126,2.636,.858,.026,.337,.019),r(e.metal,-1.084,2.795,1.202,.024,.022,.721,0,.137);for(const x of[1.719,2.227,2.607])r(e.foil,-1.126,x,.863,.075,.019,.034);const u=this.sign("ПОДЪЕЗД 1",["КВАРТИРЫ 1–40"],"#e4dbb5","#3a4a42",256,100);r(e.trimSteel,.21,2.574,.844,.93,.326,.052),u.position.set(.21,2.574,.876),u.scale.set(.891,.292,1),this.root.add(u);const d=this.sign("ОБЪЯВЛЕНИЕ",["Не оставляйте дверь","открытой"],"#34322b","#bcb59b",208,164);r(e.trimSteel,1.412,1.706,.855,.53,.698,.046),r(e.wood,1.412,1.706,.882,.488,.649,.018),r(e.pale,1.373,1.694,.897,.341,.411,.008,0,0,.107),r(e.notices[0],1.432,1.546,.906,.31,.213,.006,0,0,.038),r(e.can,1.408,1.958,.924,.018,.017,.013),d.position.set(1.408,1.808,.914),d.scale.set(.414,.346,1),d.rotation.z=-.071,this.root.add(d);const f=new I(-1.03,2.56,1.55);r(e.metal,f.x,2.774,f.z,.104,.112,.104);const g=new Vt(new Hn(.108,.085,.075,12),e.metal);g.position.copy(f).add(new I(0,.143,0)),this.root.add(g);const _=new Vt(new hs(1,16,12),e.amber);_.position.copy(f),_.scale.set(.093,.132,.091),this.root.add(_);for(let x=0;x<8;x++){const v=x/8*Math.PI*2;r(e.foil,f.x+Math.sin(v)*.112,f.y+.012,f.z+Math.cos(v)*.112,.009,.23,.01)}const m=new Vt(new dr(.113,.008,6,22),e.foil);m.position.copy(f).add(new I(0,-.108,0)),m.rotation.x=Math.PI/2,this.root.add(m),this.lamp.position.copy(f),this.lamp.position.y-=.12,this.root.add(this.lamp),s.mount(this.root);const p=new io;p.moveTo(0,0),p.quadraticCurveTo(.041,.014,.058,-.022),p.quadraticCurveTo(.035,-.046,.009,-.019),p.closePath();const M=new va(p);this.wingMaterial=new pe({color:10720106,roughness:.88,side:ke,emissive:2168843,emissiveIntensity:.55}),this.mothBodies=new li(new ci(.012,.011,.045),e.trim,7),this.mothWings=new li(M,this.wingMaterial,14);for(const x of[this.mothBodies,this.mothWings])x.instanceMatrix.setUsage(Pc),x.boundingSphere=new ur(f,.98),this.root.add(x);this.body.position.z=-.013,this.insect.add(this.body,this.wing),this.animate(0)}sign(t,e,n,s,r,o,a){const h=document.createElement("canvas");h.width=r,h.height=o;const c=h.getContext("2d");c.fillStyle=s,c.fillRect(0,0,r,o),c.lineWidth=2,c.strokeStyle=n,c.strokeRect(4,4,r-8,o-8),c.fillStyle=n,c.font=`bold ${Math.round(r*.115)}px Arial`,c.textAlign="center",c.fillText(t,r/2,o*.397,r*.9),c.font=`${Math.round(r*.08)}px Arial`,e.forEach((u,d)=>c.fillText(u,r/2,o*(.705+d*.131),r*.88)),a==null||a(c,r,o);const l=new cs(h);return l.colorSpace=Ce,new Vt(new Wn(1,1),new pe({map:l,roughness:.84}))}get passable(){return this.angle>1.4}get open(){return this.moving}openDoor(){return this.moving?!1:(this.moving=!0,this.lobby.visible=!0,this.led.color.set(7128667),!0)}animate(t){this.elapsed+=t,this.moving&&(this.angle=Math.min(Math.PI/2,this.angle+t*2.94),this.door.rotation.y=-this.angle,this.inside.intensity=Math.min(1,this.angle*1.8)*(15.5+.31*Math.sin(this.elapsed*16))),this.lamp.intensity=29+Math.sin(this.elapsed*5.1)*.83+Math.sin(this.elapsed*17.3)*.22;for(let e=0;e<this.mothBodies.count;e++){const n=2.37*e,s=1.25+.119*e,r=this.elapsed*s+n,o=.21+.061*e+Math.sin(r*1.71+n)*.065;this.insect.position.set(this.lamp.position.x+Math.cos(r)*o,this.lamp.position.y-.08+Math.sin(r*1.94)*.14,this.lamp.position.z+Math.sin(r)*o+.11),this.insect.scale.setScalar(.53+e*.053),this.insect.rotation.set(Math.sin(r*1.7)*.15,-r+.13,Math.sin(r*.83)*.23);const a=.87*Math.sin(this.elapsed*(60+s*8)+n);this.wing.rotation.set(-Math.PI/2,Math.PI,-a,"ZXY"),this.insect.updateMatrixWorld(!0),this.mothBodies.setMatrixAt(e,this.body.matrixWorld),this.mothWings.setMatrixAt(2*e,this.wing.matrixWorld),this.wing.rotation.set(-Math.PI/2,0,a,"ZXY"),this.wing.updateMatrixWorld(!0),this.mothWings.setMatrixAt(2*e+1,this.wing.matrixWorld)}this.mothBodies.instanceMatrix.needsUpdate=!0,this.mothWings.instanceMatrix.needsUpdate=!0}dispose(){var t;this.root.traverse(e=>{var n;e instanceof Vt&&e.material instanceof pe&&e.geometry.type==="PlaneGeometry"&&((n=e.material.map)==null||n.dispose(),e.material.dispose())});for(const e of Object.values(this.surfaces))(t=e.map)==null||t.dispose(),e.dispose();this.led.dispose(),this.wingMaterial.dispose()}}function W_(i){return i<.48?"plaster":i<.85?"mildew":"moss"}function Su(i,t,e,n,s,r,o){i.beginPath();for(let a=0;a<26;a++){const h=a/26*Math.PI*2,c=.76+r()*o,l=t+Math.cos(h)*n*c,u=e+Math.sin(h)*s*c;a===0?i.moveTo(l,u):i.lineTo(l,u)}i.closePath()}function X_(i,t){const e=[[119,83,88,48],[57,116,23,15],[198,45,26,15],[183,122,14,9]];for(const[n,s,r,o]of e){Su(i,n+1.5,s+1.8,r,o,t,.36),i.fillStyle="#302822aa",i.fill(),Su(i,n,s,r,o,t,.34),i.fillStyle="#858177",i.fill(),i.lineWidth=2.7,i.strokeStyle="#c0b39bd1",i.stroke(),i.save(),i.clip();for(let a=0;a<(r>50?2300:420);a++){const h=n+(t()*2-1)*r,c=s+(t()*2-1)*o;i.fillStyle=["#c2b3a1","#5f554b","#958475","#414039","#c3bfa6"][Math.floor(t()*5)],i.globalAlpha=.08+t()*.46,i.fillRect(h,c,1+t()*6,1+t()*2.4)}i.restore()}i.globalAlpha=1;for(let n=0;n<9;n++){const s=46+t()*159,r=43+t()*91;i.beginPath(),i.moveTo(s,r),i.lineTo(s+9+t()*24,r-2-t()*13),i.lineTo(s+20+t()*33,r-10-t()*13),i.lineWidth=.6+t()*1.27,i.strokeStyle=n%3?"#c3bfa67c":"#5d5348b4",i.stroke()}}function q_(i,t,e){const n=e?["#2a3025","#333c24","#526139","#566843","#748153","#85925d"]:["#161714","#22231e","#292924","#35342a","#474438"],s=e?[[70,120,52,27],[118,119,63,28],[158,130,53,19],[202,134,25,15]]:[[98,70,61,46],[137,88,74,46],[182,117,28,27],[67,119,30,20]];for(const[r,o,a,h]of s){i.save(),i.translate(r,o),i.scale(a/h,1);const c=i.createRadialGradient(0,0,0,0,0,h);c.addColorStop(0,e?"#24291eb0":"#29231f59"),c.addColorStop(.58,e?"#31392996":"#302d2354"),c.addColorStop(1,"#24291e00"),i.fillStyle=c,i.fillRect(-h,-h,2*h,2*h),i.restore();for(let l=0;l<(e?280:115);l++){const u=t()*Math.PI*2,d=Math.sqrt(t()),f=r+Math.cos(u)*a*d,g=o+Math.sin(u)*h*d,_=(e?3.4:2.4)*t()**1.4+.45;i.globalAlpha=(.17+t()*.65)*(1-d*.53),i.fillStyle=n[Math.floor(t()*n.length)],i.beginPath(),i.ellipse(f,g,_*(e?1.4:1),_,t(),0,Math.PI*2),i.fill(),e&&_>2&&(i.fillStyle="#8a9561",i.fillRect(f-_*.6,g-_*.65,_*.6,.8))}}i.globalAlpha=1}function Y_(){return{plaster:[Ns("plaster",182),Ns("plaster",514)],mildew:[Ns("mildew",81),Ns("mildew",142)],moss:[Ns("moss",264),Ns("moss",297)]}}function Ns(i,t){const e=document.createElement("canvas");e.width=256,e.height=160;const n=e.getContext("2d"),s=xe(t);i==="plaster"?X_(n,s):q_(n,s,i==="moss");const r=new cs(e);return r.colorSpace=Ce,r.anisotropy=2,new pe({map:r,transparent:!0,depthWrite:!1,alphaTest:.035,roughness:.97,polygonOffset:!0,polygonOffsetFactor:-1})}const bi=6,bu=.189;function Z_(i){return i<bu?"food":i<bu+.235?"water":null}function la(i){return i==="food"?"Консервы":"Вода"}function E0(i,t,e,n){const s=i[t];return s?(i[t]=null,{hunger:Math.min(100,e+(s==="food"?41:0)),thirst:Math.min(100,n+(s==="water"?45:0))}):{hunger:e,thirst:n}}const _i=Pe/2,cn=3.55,Qn=.16,vi=1.27,Fs=3.28,pl=-1.65,Ln=2.55,Je=.21,J_=1.66;function nr(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new cs(n);return s.colorSpace=Ce,s.magFilter=Ue,s}function In(i,t,e,n=1){const s=xe(e);return new pe({map:nr(128,128,r=>{r.fillStyle=i,r.fillRect(0,0,128,128);for(let o=0;o<4800;o++)r.fillStyle=s()>.58?t:s()>.5?"#151911":"#e4dbbf",r.globalAlpha=s()*.23,r.fillRect(s()*128,s()*128,1+s()*3,1+s()*n);r.fillStyle="#1f251c";for(let o=0;o<29;o++)r.globalAlpha=s()*.16,r.fillRect(s()*128,s()*128,1+s()*42,.9+s()*2.1)}),roughness:.93})}const hn=i=>new pe({color:i,roughness:.83}),Os=i=>new Rn({color:i});function Oo(i,t,e){const n=xe(e),s=nr(192,280,r=>{r.fillStyle=i,r.fillRect(0,0,192,280);for(let o=0;o<14e3;o++)r.globalAlpha=.035+n()*.15,r.fillStyle=o%3===0?"#c9c6bd":"#171414",r.fillRect(n()*192,n()*280,1+n()*2.7,1+n()*2.2);for(let o=0;o<660;o++){const a=n()*280,h=n()*192;(Math.min(h,192-h)<13||a>258||n()<.04)&&(r.globalAlpha=.3+n()*.6,r.fillStyle=o%4?t:"#b3b6b3",r.fillRect(h,a,1+n()*3,1+n()*11))}r.globalAlpha=.33,r.strokeStyle="#101517",r.lineWidth=2,r.strokeRect(4,4,184,272),r.strokeRect(11,11,170,258),r.globalAlpha=1});return new pe({map:s,roughness:.73,metalness:.31})}function zo(i,t,e,n,s=!1){return new pe({map:nr(256,192,r=>{const o=xe(n);r.fillStyle="#e3d9ae",r.fillRect(0,0,256,192),r.fillStyle="#ad9e78";for(let a=0;a<850;a++)r.globalAlpha=o()*.34,r.fillRect(o()*256,o()*192,1+o()*4,1+o()*2);r.globalAlpha=1,r.fillStyle=e,r.font="bold 25px Arial",r.fillText(i,16,43,224),r.font="18px Arial";for(let a=0;a<t.length;a++)r.fillText(t[a],16,77+a*23,224);if(s)for(let a=12;a<256;a+=26)r.fillRect(a,150,1,42),r.fillRect(a+4,155,4,19);r.fillStyle="#706b60",r.fillRect(103,0,54,14)}),roughness:.94})}function Eu(i){const t=nr(256,256,e=>{if(e.fillStyle=i?"#74a3b8":"#ada993",e.fillRect(0,0,256,256),i){e.fillStyle="#244774",e.fillRect(0,0,256,25);for(const s of[63,74,198,208,218,228])e.fillStyle="#38556a",e.fillRect(0,s,256,4),e.fillStyle="#c1e6e9",e.fillRect(0,s+4,256,2)}const n=i?"#164d75":"#9d281b";e.fillStyle=n,e.fillRect(0,i?88:26,256,i?91:205),e.fillStyle=i?"#d5ddd7":"#efdcb0",e.fillRect(0,100,256,64),e.fillStyle=n,e.textAlign="center",e.font="bold "+(i?36:24)+"px Arial";for(const s of[64,192])e.fillText(i?"ВОДА":"ТУШЁНКА",s,143,115);if(!i){e.fillStyle="#ead3a3";for(const s of[44,56,205,217])e.fillRect(0,s,256,4)}});return new pe({map:t,roughness:i?.42:.67})}function wu(i,t){const e=i==="water",n=e?[[0,0],[.042,0],[.05,.01],[.049,.053],[.046,.059],[.049,.065],[.05,.18],[.046,.185],[.049,.193],[.047,.21],[.022,.238],[.021,.251],[.025,.254],[.025,.279],[0,.28]]:[[0,0],[.066,0],[.068,.006],[.064,.01],[.064,.11],[.068,.114],[.068,.121],[.059,.121],[.057,.117],[0,.117]],s=new Hc(n.map(([a,h])=>new rt(a,h)),12),{position:r,uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setY(a,r.getY(a)/(e?.28:.121));return new Vt(s,e?t.bottle:t.tin)}function K_(){return{steel:[Oo("#454b4e","#795241",737),Oo("#543c40","#6c4c3a",1103),Oo("#434b40","#8a553b",1663)],trimSteel:Oo("#303335","#866b53",244),notices:[zo("ПРОДАМ ГАРАЖ",["Сухой, с ямой","Спросить в кв. 18"],"#3b3432",174,!0),zo("ОТКЛЮЧЕНИЕ ВОДЫ",["В четверг с 10:00","Управляющая компания"],"#263e3d",330),zo("НАЙДЕНЫ КЛЮЧИ",["Связка у домофона","Кв. 12, после 19:00"],"#424032",623,!0)],...h_(nr),bottle:Eu(!0),tin:Eu(!1),numberPlate:zo("КВАРТИРЫ",["Лестничная площадка","Не загромождать проход"],"#493f35",690),porcelain:hn(11710368),foil:hn(7701127),concrete:In("#696d65","#a6a39a",99),plaster:In("#96938a","#c7b898",21),green:In("#38594d","#9c9981",13,5),wood:In("#735442","#bc9370",54,16),darkWood:In("#483830","#a77e63",68,20),cloth:In("#50665d","#8f9a77",61,5),cushion:In("#978076","#b2a488",61,5),dirt:In("#333833","#787069",72,2),paving:In("#535958","#88847b",31,2),panel:In("#68695e","#b1b0a1",773),metal:hn(4279110),trim:hn(2765099),pale:hn(9274994),skin:hn(11381152),sleeve:hn(2632491),shadow:hn(1051405),can:hn(11576443),paper:hn(11696200),blue:hn(4813187),water:hn(6127494),night:Os(2239801),litWindow:Os(9401936),dimLamp:Os(6976088),amber:Os(16040839),lightBlue:Os(12241878),red:Os(8604215),refuge:u_(nr)}}const Jc=new ci;class Bo{constructor(){K(this,"batches",new Map);K(this,"dummy",new ve)}box(t,e,n,s,r,o,a,h=0){const c=this.batches.get(t)??[];this.dummy.position.set(e,n,s),this.dummy.rotation.y=h,this.dummy.scale.set(r,o,a),this.dummy.updateMatrix(),c.push(this.dummy.matrix.clone()),this.batches.set(t,c)}apply(t){for(const[e,n]of this.batches){const s=new li(Jc,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.computeBoundingSphere(),t.add(s)}}}function ie(i,t,e,n,s,r,o,a){const h=new Vt(Jc,t);return h.position.set(e,n,s),h.scale.set(r,o,a),i.add(h),h}function Tn(i){return{x:i.x*Pe,z:i.z*Pe}}function nn(i,t,e,n){const[s,r]=Ti[t];return{x:i.x*Pe+r*e+s*n,z:i.z*Pe-s*e+r*n}}function Gi(i,t,e,n=0,s=0){const r=new _e,o=nn(t,e,n,s);r.position.set(o.x,0,o.z);const[a,h]=Ti[e];return r.rotation.y=Math.atan2(a,h),i.add(r),r}class $_{constructor(t){K(this,"materials",K_());K(this,"root",new _e);K(this,"wearMaterials",Y_());K(this,"doors",new Map);K(this,"fixtures",[]);K(this,"searched",new Set);K(this,"walls",[]);K(this,"decor",[]);K(this,"decoratedCell",-1);K(this,"wallGrid",new Map);K(this,"stair");K(this,"entry");K(this,"bench");K(this,"highrise");K(this,"asphalt");K(this,"rats");K(this,"plan",null);t.add(this.root),this.rats=new c_(t)}clear(){var t,e,n,s;this.rats.clear(),(t=this.entry)==null||t.dispose(),this.entry=void 0,(e=this.bench)==null||e.dispose(),this.bench=void 0,(n=this.highrise)==null||n.dispose(),this.highrise=void 0,(s=this.asphalt)==null||s.dispose(),this.asphalt=void 0,this.root.traverse(r=>{r instanceof li&&r.dispose(),r instanceof Vt&&r.geometry!==Jc&&r.geometry.dispose()}),this.root.clear(),this.doors.clear(),this.searched.clear(),this.fixtures.length=0,this.walls=[],this.decor=[],this.decoratedCell=-1,this.wallGrid.clear(),this.stair=void 0,this.plan=null}street(t=!1){this.clear();const e=this.materials,n=new Bo,s=xe(60832);if(t){n.box(e.paving,0,-.17,1,21,.33,19),n.box(e.panel,0,.47,-8.6,21,.94,.35);for(const r of[-10.5,10.5])n.box(e.panel,r,.48,1,.35,.96,19);for(const r of[-7,6,8])n.box(e.metal,r,.9,-3.2,.48,1.8,.42);for(let r=0;r<29;r++){const o=(s()-.5)*130,a=3+s()*14,h=-20-s()*65;n.box(e.trim,o,a/2-9,h,2+s()*5,a,4),r%4===0&&n.box(e.litWindow,o,a-10,h+2.02,.26,.3,.045)}}else this.highrise=new E_(this.root,n,e),this.asphalt=new S_(this.root),this.bench=new k_(this.root),this.entry=new G_(this.root,e);n.apply(this.root)}floor(t,e,n,s=[]){var x;this.clear(),this.plan=t;const r=this.materials,o=new Bo,a=xe(e^Math.imul(n,359987)),h=new Set(s),c=xe(e^Math.imul(n,6037312)),l=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start&&v.links.filter(E=>E>=0).length===2&&v.links[0]>=0==v.links[2]>=0&&v.links[1]>=0==v.links[3]>=0),u=new Map,d=new Set;for(;l.length&&u.size<12;){const[v]=l.splice(Math.floor(c()*l.length),1);u.size<4&&d.add(v.id),u.set(v.id,u.size%4)}const f=xe(e^Math.imul(n,193711093)),g=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start&&!u.has(v.id)&&v.links.includes(-1)),_=new Map,m=5+Math.floor(f()*3);for(;g.length&&_.size<m;){const[v]=g.splice(Math.floor(f()*g.length),1),E=v.links.flatMap((w,A)=>w<0?[A]:[]);_.set(v.id,E[Math.floor(f()*E.length)])}const p=[],M=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start);for(;M.length&&p.length<(n>=4?3:2);){const[v]=M.splice(Math.floor(a()*M.length),1);p.every(E=>Math.abs(E.x-v.x)+Math.abs(E.z-v.z)>5)&&p.push(v)}for(const v of t.cells){const{x:E,z:w}=Tn(v);o.box(r.concrete,E,-.105,w,Pe+.016,.19,Pe+.016);const A=v.kind==="stairs";o.box(r.plaster,E,A?cn+Ln:cn,w,Pe+.03,.16,Pe+.03);const R=v.links.findIndex(y=>y>=0);for(let y=0;y<4;y++){const S=v.links[y];if(S<0){const[C,N]=Ti[y],z=_u(t.side,E+C*Pe,w+N*Pe);if(z<0||z>v.id){const H=A||((x=t.cells[z])==null?void 0:x.kind)==="stairs";this.wall(o,v,y,0,Pe+Qn,H?cn+Ln:cn)}}else if(S>v.id||v.kind==="safe"||v.kind==="apartment"){const C=v.kind==="safe"||v.kind==="apartment"?v:t.cells[S];if(C.kind==="safe"||C.kind==="apartment")C===v&&this.roomDoor(o,v,y);else{const z=(Pe-2.86)/2;for(const H of[-1,1])this.wall(o,v,y,H*(_i-z/2),z+Qn,cn)}}}if(v.kind==="hall"){this.hallShape(o,v);const y=_.get(v.id);y!==void 0&&this.wallWear(v,y,f);const S=u.get(v.id),C=v.links.findIndex(N=>N<0);C>=0&&(S!==void 0||v.id===t.start)&&this.landmark(v,C,v.id===t.start?2:S),d.has(v.id)&&C>=0&&this.ratHoles(v,C,c())}if(v.kind==="stairs")this.staircase(o,v,Ws(R),n);else if(v.kind==="safe")this.safeRoom(v,R,h);else if(v.kind==="apartment")this.apartment(v,R,a,h);else if(p.includes(v)){o.box(r.metal,E,cn-.13,w,1.08,.12,.26),o.box(r.dimLamp,E,cn-.2,w,.94,.048,.18);const y=new Li(12634532,17,7,1.55);y.position.set(E,cn-.27,w),this.root.add(y)}else a()<.17&&o.box(r.metal,E,cn-.13,w,.79,.12,.22)}o.apply(this.root);for(const v of this.walls){const E=w=>Math.floor(w/Pe+.5);for(let w=E(v.x-v.hx-.36);w<=E(v.x+v.hx+.36);w++)for(let A=E(v.z-v.hz-.36);A<=E(v.z+v.hz+.36);A++){if(w<0||w>=t.side||A<0||A>=t.side)continue;const R=A*t.side+w,y=this.wallGrid.get(R)??[];y.push(v),this.wallGrid.set(R,y)}}}rect(t,e,n,s,r,o){return{...nn(t,e,n,s),hx:(e%2?o:r)/2,hz:(e%2?r:o)/2}}wall(t,e,n,s,r,o){const a=this.materials,h=nn(e,n,s,_i),c=n%2?Math.PI/2:0;t.box(a.green,h.x,.66,h.z,r,1.32,Qn,c),t.box(a.plaster,h.x,(o+1.32)/2,h.z,r,o-1.32,Qn,c),t.box(a.trim,h.x,.061,h.z,r,.122,Qn+.04,c),this.walls.push(this.rect(e,n,s,_i,r,Qn))}hallShape(t,e){const n=this.materials,s=_i-vi,r=vi+s/2,o=(a,h,c,l)=>{const u=nn(e,2,a,h);t.box(n.green,u.x,.65,u.z,c,1.3,l),t.box(n.plaster,u.x,(cn+1.3)/2,u.z,c,cn-1.3,l),t.box(n.trim,u.x,.063,u.z,c+.021,.126,l+.021),this.walls.push(this.rect(e,2,a,h,c,l))};for(const a of[-r,r])for(const h of[-r,r])o(a,h,s,s);for(let a=0;a<4;a++){if(e.links[a]>=0)continue;const[h,c]=Ti[a];o(h*r,c*r,h?s:2*vi,c?s:2*vi)}}wallWear(t,e,n){const s=W_(n()),r=this.wearMaterials[s],o=s==="moss"?.76+n()*.37:.74+n()*.69,a=o*(s==="moss"?.45:.6),h=Gi(this.root,t,e,(n()-.5)*(2*vi-o-.24),vi-.013),c=s==="moss"?.12+a*.5:s==="mildew"?.37+n()*1.79:.83+n()*1.33,l=new Vt(new Wn(o,a),r[Math.floor(n()*r.length)]);l.position.y=c,l.rotation.set(0,Math.PI,(n()-.5)*.37),h.add(l),this.decor.push(h)}landmark(t,e,n){const s=this.materials,r=Gi(this.root,t,e,0,vi-.017);this.decor.push(r);const o=(a,h,c,l,u,d=0,f=-.07)=>{const g=new Vt(new Wn(l,u),a);g.position.set(h,c,f),g.rotation.set(0,Math.PI,d),r.add(g)};if(n===0||n===3)ie(r,s.darkWood,0,1.62,-.035,1.5,.91,.065),o(s.notices[0],-.35,1.65,.63,.51,-.055),o(s.notices[1],.33,1.72,.57,.45,.05),o(s.notices[2],.36,1.43,.36,.28,-.08,-.077);else if(n===2){for(const a of[0,1])for(let h=0;h<5;h++){const c=(h-2)*.29,l=1.31+a*.27;ie(r,s.trimSteel,c,l,-.098,.271,.242,.181),ie(r,s.shadow,c,l+.051,-.194,.158,.025,.012),ie(r,s.pale,c+.059,l-.06,-.198,.058,.034,.016),ie(r,s.metal,c-.066,l-.043,-.196,.023,.025,.014)}o(s.numberPlate,-.11,1.93,.53,.34,-.017)}else{for(let a=0;a<10;a++)ie(r,s.porcelain,(a-4.5)*.108,.39,-.074,.087,.58,.137);for(const a of[.18,.61])ie(r,s.foil,0,a,-.072,1.23,.057,.11);ie(r,s.foil,.67,1.38,-.05,.062,2.76,.081),ie(r,s.red,.63,.62,-.11,.13,.095,.16)}}ratHoles(t,e,n){const s=vi-.035,r=nn(t,e,-2.32,s),o=nn(t,e,2.32,s),[a,h]=Ti[e],c=Gi(this.root,t,e,0,s+.015),l=new io;l.moveTo(-.16,.003),l.lineTo(-.169,.11),l.quadraticCurveTo(-.133,.231,-.01,.222),l.quadraticCurveTo(.152,.208,.165,.085),l.lineTo(.14,.003),l.closePath();const u=this.materials.shadow,d=new va(l);for(const f of[-2.32,2.32]){const g=new Vt(d,u);g.position.set(f,.004,-.023),g.rotation.y=Math.PI,c.add(g)}this.rats.add(r,o,{x:-.62*a,z:-.62*h},n)}roomDoor(t,e,n){const s=this.materials,r=1.56,o=(Pe-r)/2;for(const f of[-1,1])this.wall(t,e,n,f*(_i-o/2),o+.04,cn);const a=Gi(this.root,e,n,0,_i);ie(a,s.plaster,0,2.93,0,r+.03,1.24,.18);const h=new _e;a.add(h);for(const f of[-.79,.79])ie(h,s.trimSteel,f,1.16,0,.13,2.32,.26);ie(h,s.trimSteel,0,2.27,0,1.7,.13,.28);const c=e.kind==="safe",l=new _e;l.position.set(-.72,0,-.025),a.add(l);const u=s.steel[(e.id+(c?1:0))%s.steel.length];ie(l,u,.72,1.13,0,1.44,2.21,.11);for(const f of[.105,2.17])ie(l,s.trimSteel,.72,f,.069,1.4,.061,.032);for(const f of[.3,1.96])ie(l,s.metal,.052,f,.087,.114,.162,.077);ie(l,s.foil,1.246,1.08,.067,.111,.34,.043),ie(l,s.pale,1.17,1.125,.127,.23,.048,.12),ie(l,s.shadow,1.246,.99,.112,.031,.034,.022),ie(l,s.foil,.72,1.61,.063,.069,.069,.037),ie(l,s.shadow,.72,1.61,.086,.027,.027,.012);let d;if(c){ie(l,s.amber,.72,.016,.014,1.39,.035,.12);for(const g of[-.718,.718])ie(h,s.amber,g,1.126,.047,.017,2.2,.024);ie(h,s.amber,0,2.211,.046,1.425,.023,.029);const f=new Li(16760696,10,4.1,1.54);f.position.set(0,.45,.71),h.add(f),d=new _e,a.add(d),ie(d,s.green,0,.66,0,r+.03,1.32,Qn),ie(d,s.plaster,0,1.84,0,r+.03,1.06,Qn),ie(d,s.trim,0,.061,0,r+.03,.122,Qn+.04),d.visible=!1}this.doors.set(e.id,{cell:e.id,open:!1,sealed:!1,pivot:l,casing:h,plug:d,angle:0,barrier:this.rect(e,n,0,_i,r,.23)})}staircase(t,e,n,s){this.stair={cell:e,dir:n};const r=this.materials,o=n%2?Math.PI/2:0;for(let c=0;c<13;c++){const l=nn(e,n,0,pl+(c+.5)*Fs/13),u=(c+1)*Ln/13;t.box(r.concrete,l.x,u-.145,l.z,2.45,.29,Fs/13+.012,o);for(const d of[-1,1]){const f=nn(e,n,d*1.26,pl+(c+.5)*Fs/13);t.box(r.metal,f.x,u+.49,f.z,.08,.98,.08)}}for(const c of[-1.26,1.26])this.walls.push(this.rect(e,n,c,.04,.13,3.65));const a=Gi(this.root,e,n),h=-Math.atan2(Ln,Fs);for(const c of[-1.26,1.26])ie(a,r.wood,c,2.35,-.03,.115,.08,Math.hypot(Ln,Fs)).rotation.x=h;if(ie(a,r.concrete,0,Ln-.12,1.88,2.46,.24,.55),ie(a,r.metal,0,Ln+1.22,1.99,1.59,2.44,.15),ie(a,s===oa?r.lightBlue:r.dimLamp,0,Ln+2.56,1.96,.47,.12,.045),s===oa){const c=new Li(9679813,13,5,1.5);c.position.set(0,Ln+2.2,1.68),a.add(c)}}safeRoom(t,e,n){const s=Ws(e),r=Gi(this.root,t,s);r.visible=!1,this.doors.get(t.id).interior=r,d_({room:r,materials:this.materials,boxes:new Bo,block:(o,a,h,c)=>this.walls.push(this.rect(t,s,o,a,h,c)),stock:(o,a,h,c)=>{const l="refuge:"+o;if(n.has(l)){this.searched.add(l);return}const u=new _e;u.position.set(a,h,c),u.rotation.y=Math.PI,u.scale.setScalar(1.33),u.add(wu(o,this.materials)),r.add(u),this.fixtures.push({id:l,...nn(t,s,a,c),y:h+(o==="water"?.18:.08),kind:"loose",supply:o,display:u,label:o==="water"?"Взять воду":"Взять тушёнку"})}}),this.fixtures.push({id:"couch",...nn(t,s,0,1.547),y:.89,kind:"couch",label:"Сесть и сохраниться",supply:null})}apartment(t,e,n,s){const r=Ws(e),o=Gi(this.root,t,r);o.visible=!1,this.doors.get(t.id).interior=o,p_({room:o,cell:t,materials:this.materials,boxes:new Bo,draw:ie,random:n,block:(a,h,c,l)=>this.walls.push(this.rect(t,r,a,h,c,l)),hide:(a,h)=>this.fixtures.push({id:t.id+":hide",...nn(t,r,a,h),y:1.22,kind:"hide",label:"Спрятаться в шкафу",supply:null}),container:(a,h,c,l,u,d)=>this.loot(t,r,h,c,l,d,"container",n,s,o,a,u),loose:(a,h,c,l)=>this.loot(t,r,h,c,l,"","loose",n,s,o,a)})}loot(t,e,n,s,r,o,a,h,c,l,u,d){const f=t.id+":"+(a==="container"?o:"loose")+":"+u,g=o==="аптечку"?h()<.45?"water":null:Z_(h()),_=nn(t,e,n,r);if(c.has(f)&&this.searched.add(f),a==="loose"&&(!g||c.has(f)))return;let m;a==="loose"&&g&&(m=new _e,m.position.set(n,s,r),m.rotation.y=Math.PI/3,m.add(wu(g,this.materials)),l.add(m)),this.fixtures.push({id:f,..._,y:s,label:g&&a==="loose"?"Взять "+la(g).toLowerCase():"Осмотреть "+o,kind:a,supply:g,display:m,lid:d}),c.has(f)&&d&&this.openFixture(d,o)}search(t){this.searched.add(t.id),t.display&&(t.display.visible=!1),t.lid&&this.openFixture(t.lid,t.id.split(":")[1])}openFixture(t,e){e==="аптечку"?t.rotation.y=1.29:t.translateX(.18)}openDoor(t){t.sealed||(t.open=!0,t.interior&&(t.interior.visible=!0))}sealDoor(t){const e=this.doors.get(t);e!=null&&e.plug&&(e.sealed=!0,e.open=!1,e.pivot.visible=!1,e.casing.visible=!1,e.plug.visible=!0,e.interior&&(e.interior.visible=!1))}animate(t,e){if(this.plan&&e>=0&&this.decoratedCell!==e){this.decoratedCell=e;const n=Tn(this.plan.cells[e]);for(const s of this.decor)s.visible=Math.hypot(s.position.x-n.x,s.position.z-n.z)<21;for(const{interior:s,open:r}of this.doors.values())s&&(s.visible=r&&Math.hypot(s.position.x-n.x,s.position.z-n.z)<21)}for(const n of this.doors.values()){if(n.sealed)continue;const s=n.plug?1.98:1.62;n.angle=Qt.damp(n.angle,n.open?s:0,8,t),n.pivot.rotation.y=n.angle}}at(t,e){return this.plan?_u(this.plan.side,t,e):-1}solid(t,e,n,s=-1){const r=a=>Math.abs(t-a.x)<a.hx+n&&Math.abs(e-a.z)<a.hz+n;if((n<=.36?this.wallGrid.get(this.at(t,e))??this.walls:this.walls).some(r))return!0;for(const a of this.doors.values())if(!a.open&&a.cell!==s&&r(a.barrier))return!0;return!1}yardClear(t,e){var n;return Math.abs(t-6.4)<1.12+Je&&Math.abs(e-4.57)<.35+Je||Math.abs(t-7.76)<.145+Je&&Math.abs(e-4.33)<.145+Je?!1:Math.abs(t)>2.1+Je?e>.67+Je:Math.abs(t)>1.7-Je?e>2+Je:e>1.04+Je||((n=this.entry)==null?void 0:n.passable)&&t>Us.left+Je&&t<Us.right-Je}move(t,e,n,s=!1){var c;const r=t.x+e,o=t.z+n;if(!this.plan){this.yardClear(r,t.z)&&(t.x=Qt.clamp(r,-13,13)),this.yardClear(t.x,o)&&(t.z=Qt.clamp(o,Us.threshold-.13,15.5));return}const a=s?(c=this.doors.get(this.plan.safe))==null?void 0:c.barrier:void 0,h=(l,u)=>!(a&&Math.abs(l-a.x)<a.hx+.58&&Math.abs(u-a.z)<a.hz+.58)&&!this.solid(l,u,Je);h(r,t.z)&&(t.x=r),h(t.x,o)&&(t.z=o)}clearLine(t,e,n=-1,s=0,r=0){const o=Math.hypot(e.x-t.x,e.z-t.z),a=Math.ceil(o/.12);for(let h=1;h<a;h++){const c=h/a;if(c*o>=o-s)break;if(this.solid(Qt.lerp(t.x,e.x,c),Qt.lerp(t.z,e.z,c),r,n))return!1}return!0}apartmentEntry(t){var s;const e=(s=this.plan)==null?void 0:s.cells[t];if((e==null?void 0:e.kind)!=="apartment")return;const n=e.links.findIndex(r=>r>=0);return nn(e,n,0,_i-.48)}roomDetour(t,e,n){const s=this.plan.cells[t],r=this.apartmentEntry(t),o=this.at(n.x,n.z)===t?n:r,a=Tn(s),h=(f,g)=>this.clearLine(f,g,-1,0,.245);if(h(e,o))return o;const c=[e,o,r];for(let f=-.42;f<=.43;f+=.14)for(let g=-.42;g<=.43;g+=.14){const _={x:a.x+Pe*f,z:a.z+Pe*g};this.solid(_.x,_.z,.26)||c.push(_)}const l=[0],u=Array(c.length).fill(-1);u[0]=0;for(let f=0;f<l.length&&u[1]<0;f++){const g=l[f];for(let _=1;_<c.length;_++)u[_]>=0||!h(c[g],c[_])||(u[_]=g,l.push(_))}if(u[1]<0)return;let d=1;for(;u[d]!==0;)d=u[d];return c[d]}entered(t,e){var n;return!!((n=this.entry)!=null&&n.passable&&t>Us.left+Je&&t<Us.right-Je&&e<Us.threshold+.18)}stairPosition(t,e){if(!this.stair||this.at(t,e)!==this.stair.cell.id)return{y:0,complete:!1};const n=Tn(this.stair.cell),[s,r]=Ti[this.stair.dir],o=(t-n.x)*-r+(e-n.z)*s;if(Math.abs(o)>=1.23)return{y:0,complete:!1};const a=(t-n.x)*s+(e-n.z)*r;return{y:Qt.clamp((a-pl)/Fs,0,1)*Ln,complete:a>J_}}}function j_(i){const t=Math.floor(i*1.92),e=new Float32Array(t),n=[{f:720,q:4.6,gain:2.12},{f:1390,q:6.2,gain:1.56},{f:2780,q:8.1,gain:.86},{f:3670,q:8.4,gain:.52}].map(c=>{const l=2*Math.PI*c.f/i,u=Math.sin(l)/(2*c.q);return{a:-2*Math.cos(l)/(1+u),b:(1-u)/(1+u),gain:c.gain*u/(1+u),y1:0,y2:0}});let s=0,r=0,o=0,a=0,h=1201791761;for(let c=0;c<t;c++){const l=c/i,u=c/t;h=Math.imul(h,1664525)+1013904223>>>0;const d=h/2147483648-1;a+=(d-a)*.14;const f=Math.max(0,(u-.41)/.59),g=325+131*(1-Math.exp(-19*u))-256*f**1.08+Math.sin(l*68)*17+Math.sin(l*123.8)*9+a*39;o+=g/i;const _=o%1,m=_<.58?Math.sin(Math.PI*(_/.58)**.56)**1.28:0,p=Math.sin(o*Math.PI)*.33+Math.sin(o*2*Math.PI*.73)*.18,M=m*(.82+p)+d*(.08+.26*f)+a*.19;let x=.065*(M-s);for(const A of n){const R=(M-r)*A.gain-A.a*A.y1-A.b*A.y2;A.y2=A.y1,A.y1=R,x+=R}r=s,s=M;const v=Math.min(1,u*13)*(.87+.13*Math.sin(l*44)),E=(1-u)**.45*Math.min(1,(1-u)*6),w=1-Math.max(0,u-.54)*Math.max(0,Math.sin(l*38))*.62;e[c]=Math.tanh(x*2.5)*v*E*w*.84}return e}class Q_{constructor(){K(this,"context");K(this,"output");K(this,"master");K(this,"volume",1);K(this,"echo");K(this,"hum");K(this,"dread");K(this,"chase");K(this,"voice");K(this,"chaseFilter");K(this,"hunting",!1);K(this,"noise");K(this,"corridorFocus");K(this,"corridorField");K(this,"corridorBus");K(this,"corridorAudible",!1);K(this,"corridorSources",new Set)}setVolume(t){if(this.volume=t/100,!this.master||!this.context)return;const e=this.context.currentTime,n=this.master.gain;n.cancelScheduledValues(e),n.setValueAtTime(n.value,e),n.linearRampToValueAtTime(this.volume,e+.025)}async start(){if(!this.context){const t=new AudioContext;this.context=t,this.output=t.createGain(),this.output.gain.value=.58;const e=t.createDynamicsCompressor();e.threshold.value=-19,e.knee.value=15,e.ratio.value=4,e.attack.value=.012,e.release.value=.24,this.master=t.createGain(),this.master.gain.value=this.volume;const n=t.createGain();n.gain.value=.25;const s=t.createWaveShaper(),r=new Float32Array(4097);for(let l=0;l<r.length;l++){const u=8*l/(r.length-1)-4,d=Math.abs(u)-.8;r[l]=d<=0?u:Math.sign(u)*(.8+.18*Math.tanh(d/.18))}s.curve=r,this.output.connect(e).connect(this.master).connect(n).connect(s).connect(t.destination);const o=t.createBuffer(2,Math.floor(t.sampleRate*1.55),t.sampleRate);for(let l=0;l<2;l++){const u=o.getChannelData(l);for(let d=0;d<u.length;d++)u[d]=(Math.random()*2-1)*Math.pow(1-d/u.length,4)*.32}this.echo=t.createConvolver(),this.echo.buffer=o;const a=t.createGain();a.gain.value=.16,this.echo.connect(a).connect(this.output),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);const h=this.noise.getChannelData(0);for(let l=0;l<h.length;l++)h[l]=Math.random()*2-1;this.hum=t.createGain(),this.hum.gain.value=0,this.hum.connect(this.output);for(const l of[50,101,151]){const u=t.createOscillator();u.type=l===50?"sine":"triangle",u.frequency.value=l,u.connect(this.hum),u.start()}this.buildProximityScore(t),this.chase=t.createGain(),this.chase.gain.value=0,this.chase.connect(this.output),this.chase.connect(this.echo),this.chaseFilter=t.createBiquadFilter(),this.chaseFilter.type="lowpass",this.chaseFilter.frequency.value=520,this.chaseFilter.Q.value=.82,this.chaseFilter.connect(this.chase),this.buildChase(t),this.buildCorridor(t);const c=j_(t.sampleRate);this.voice=t.createBuffer(1,c.length,t.sampleRate),this.voice.copyToChannel(c,0)}await this.context.resume()}buildProximityScore(t){this.dread=t.createGain(),this.dread.gain.value=0,this.dread.connect(this.output);const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=285,e.Q.value=1.1,e.connect(this.dread);for(const s of[44.5,46.2,62.4,67.8]){const r=t.createOscillator(),o=t.createGain();r.type="triangle",r.frequency.value=s,o.gain.value=.27,r.connect(o).connect(e),r.start()}const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=1030,n.Q.value=.82,n.connect(this.dread);for(const[s,r,o]of[[224,.148,.13],[237,.117,.18],[334.5,.071,.23],[466,.05,.087]]){const a=t.createOscillator(),h=t.createGain();a.type="triangle",a.frequency.value=s,h.gain.value=r,a.connect(h).connect(n),this.modulate(t,o,2.45,a.frequency),this.modulate(t,o*.66,r*.23,h.gain),a.start()}}buildChase(t){for(const[n,s,r,o]of[[37.5,.2,.14,2.5],[53.6,.15,.22,3.8],[104.5,.085,.09,5.4],[112.8,.072,.31,6.8],[152.4,.057,.19,4.2],[181.3,.049,.24,8.7],[283,.094,.17,6.1],[302.5,.081,.125,4.7],[451,.054,.21,9.1]]){const a=t.createOscillator(),h=t.createGain();a.type=n<60?"triangle":"sawtooth",a.frequency.value=n,h.gain.value=s,a.connect(h).connect(this.chaseFilter),this.modulate(t,r,o,a.frequency),this.modulate(t,r*.57,s*.3,h.gain),a.start()}const e=t.createBufferSource();e.buffer=this.noise,e.loop=!0;for(const[n,s,r,o,a]of[[250,2.1,.54,.11,66],[690,5.6,.48,.18,149],[1280,4.8,.15,.27,301]]){const h=t.createBiquadFilter(),c=t.createGain();h.type="bandpass",h.frequency.value=n,h.Q.value=s,c.gain.value=r,e.connect(h).connect(c).connect(this.chaseFilter),this.modulate(t,o,a,h.frequency),this.modulate(t,o*1.71,r*.25,c.gain)}e.start()}buildCorridor(t){this.corridorBus=t.createGain(),this.corridorBus.gain.value=0,this.corridorBus.connect(this.output),this.corridorBus.connect(this.echo);const e=this.corridorField=t.createGain();e.connect(this.corridorBus);for(const[n,s,r,o]of[[.053,2350,.24,-.77],[.126,1280,.16,.64]]){const a=t.createDelay(.15);a.delayTime.value=n;const h=t.createBiquadFilter();h.frequency.value=s;const c=t.createGain();c.gain.value=r,e.connect(a).connect(h).connect(c).connect(this.stereo(o,this.corridorBus))}}modulate(t,e,n,s){const r=t.createOscillator(),o=t.createGain();r.frequency.value=e,o.gain.value=n,r.connect(o).connect(s),r.start()}ambience(t,e,n,s,r=!1){if(!this.context)return;const o=this.context.currentTime,a=t&&!s,h=a&&n,c=a?e**1.04:0;this.hum.gain.setTargetAtTime(a?.006+e*.009:0,o,.12),this.dread.gain.setTargetAtTime(c*(h?.22:.6),o,a?.35:.16),this.chase.gain.setTargetAtTime(h?.6+.39*e:0,o,h?.085:.41),this.chaseFilter.frequency.setTargetAtTime(560+e**1.6*940,o,.27),h&&!this.hunting&&this.chaseSurge(),this.hunting=h;const l=a&&r&&!h,u=1-.84*Math.min(1,c/.34);this.corridorBus.gain.setTargetAtTime(l?u:0,o,l?.13:.07),!l&&this.corridorAudible&&this.clearCorridorSounds(),this.corridorAudible=l}clearCorridorSounds(){this.corridorFocus=void 0;for(const t of this.corridorSources)t.stop();this.corridorSources.clear()}remember(t){this.corridorSources.add(t),t.onended=()=>{this.corridorSources.delete(t),this.corridorSources.size||(this.corridorFocus=void 0)}}stereo(t,e,n){const s=this.context;if(typeof s.createStereoPanner!="function")return e;const r=s.createStereoPanner();return r.pan.setValueAtTime(Math.max(-.89,Math.min(.89,t)),s.currentTime),r.connect(e),n&&(this.corridorFocus={point:n,pan:r.pan}),r}trackCorridor(t){const e=this.corridorFocus;e&&e.pan.setTargetAtTime(t(e.point)*.83,this.context.currentTime,.09)}corridorEvent(t,e,n){if(!this.context)return;const s=this.stereo(e,this.corridorField,n);switch(t){case"gust":this.gust(s);break;case"rustle":this.rustle(s);break;case"running":{const r=5+Math.floor(Math.random()*4),o=e<0?-1:1;for(let a=0,h=0;a<r;a++){const c=a/(r-1),l=.23+.77*Math.sin(Math.PI*c)**.72,u=this.stereo(.62*o*(c-.32),s);this.burst(410+620*(1-c)+Math.random()*90,.112*l,.13,h,u),this.tone(89+a%2*12,36,.054*l,.106,h,u),a%2===1&&this.burst(1440,.04*l,.12,h+.038,u),h+=.108+Math.random()*.087+c*.031}break}case"pipes":{const r=.29+Math.random()*.46;this.tone(357,332,.051,.38,0,s),this.tone(617,495,.024,.25,0,s),this.burst(640,.062,.21,r,s),this.tone(338,291,.031,.25,r,s);break}case"plaster":{this.burst(1650,.097,.18,0,s),this.burst(2380,.047,.23,.095,s),this.burst(2850,.066,.32,.22,s);break}}}gust(t){const e=this.context,n=e.currentTime,s=3.9+Math.random()*2.2,r=.26+Math.random()*.17,o=r+.19+Math.random()*.15,a=.32+Math.random()*.48,h=.85+Math.random()*.3,c=Math.random()<.5?1:-1,l=d=>Math.exp(-d*d),u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2180*h,u.Q.value=-.5,u.connect(t);for(const[d,f,g,_,m,p]of[[125,172,.85,.205,0,-.28],[300,235,21,.5,.06,.48],[521,452,49,.42,.14,.26],[1020,1470,1.7,.039,.04,-.58]]){const M=e.createBufferSource();M.buffer=this.noise,M.loop=!0;const x=e.createBiquadFilter();x.type="bandpass",x.Q.value=g;const v=e.createGain();M.connect(x).connect(v).connect(this.stereo(p*c,u));const E=new Float32Array(112),w=new Float32Array(E.length),A=Math.random()*Math.PI*2;for(let y=0;y<E.length;y++){const S=y/(E.length-1),C=l((S-r)/.16)+a*l((S-o)/.14),N=.055*Math.sin(31*S+A)+.025*Math.sin(63*S)+.018*(Math.random()-.5);E[y]=h*(d+f*(C+N)),w[y]=_*C*(1+N*2.8)*Math.sin(Math.PI*S)**.55}const R=n+m;x.frequency.setValueCurveAtTime(E,R,s),v.gain.setValueCurveAtTime(w,R,s),M.playbackRate.setValueAtTime(.77+Math.random()*.28,R),M.playbackRate.linearRampToValueAtTime(.84+Math.random()*.45,R+s),this.remember(M),M.start(R,Math.random()),M.stop(R+s)}}rustle(t){const e=Math.random()<.65?2:3;for(let n=0,s=0;n<e;n++){const r=.13+Math.random()*.24,o=n===0?.11:.068;for(let a=.01;a<r;a+=.014+Math.random()*.036){const h=o*Math.sin(Math.PI*a/r)*(.4+Math.random()*.6);this.burst(1800+Math.random()*3500,h,.057+Math.random()*.067,s+a,t)}s+=r+.04+Math.random()*.23}}plasterImpact(t,e){if(!this.context)return;const n=this.stereo(t,this.corridorField),s=e?1:.54;this.burst(790,.19*s,.18,0,n),this.tone(102,52,.071*s,.12,0,n),this.burst(2110,.075*s,.18,.085,n),this.burst(1320,.054*s,.14,.19,n),this.burst(1835,.036*s,.13,.31,n)}chaseSurge(){const t=this.context,e=t.currentTime;for(const[n,s,r,o]of[[89,47,.2,1.58],[121,58,.12,1.37],[310,167,.079,1.94]]){const a=t.createOscillator(),h=t.createGain();a.type="triangle",a.frequency.setValueAtTime(n,e),a.frequency.exponentialRampToValueAtTime(s,e+o),h.gain.setValueAtTime(.001,e),h.gain.exponentialRampToValueAtTime(r,e+.16),h.gain.exponentialRampToValueAtTime(.001,e+o),a.connect(h).connect(this.chase),a.start(e),a.stop(e+o)}}scream(){if(!this.context||!this.voice)return;const t=this.context.createBufferSource();t.buffer=this.voice,t.playbackRate.value=.96+Math.random()*.08;const e=this.context.createGain();e.gain.value=.93,t.connect(e).connect(this.output),e.connect(this.echo),t.start()}rat(){this.burst(1750,.089,.15),this.burst(1410,.052,.115,.17),this.burst(1350,.035,.12,.37),this.tone(1910,2640,.032,.086,.075),this.tone(3010,2190,.022,.1,.22)}burst(t,e,n,s=0,r){if(!this.context)return;const o=this.context,a=o.currentTime+s,h=o.createBufferSource();h.buffer=this.noise;const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=t;const l=o.createGain();l.gain.setValueAtTime(e,a),l.gain.exponentialRampToValueAtTime(.001,a+n),h.connect(c).connect(l).connect(r??this.output),r?this.remember(h):l.connect(this.echo),h.start(a,Math.random()*.3,n)}tone(t,e,n,s,r=0,o){if(!this.context)return;const a=this.context,h=a.currentTime+r,c=a.createOscillator();c.type="triangle",c.frequency.setValueAtTime(t,h),c.frequency.exponentialRampToValueAtTime(e,h+s);const l=a.createGain();l.gain.setValueAtTime(.001,h),l.gain.linearRampToValueAtTime(n,h+.016),l.gain.exponentialRampToValueAtTime(.001,h+s),c.connect(l).connect(o??this.output),o?this.remember(c):l.connect(this.echo),c.start(h),c.stop(h+s)}step(t,e){const n=t?.079:.041;this.burst((e?525:390)+Math.random()*170,n,t?.15:.12),this.tone(68+Math.random()*17,39,n*.42,.095)}grab(){this.burst(1890,.13,.21,.09),this.tone(73,45,.08,.19,.2)}entry(){this.tone(138,112,.056,.17),this.burst(1450,.091,.18,.1),this.burst(510,.05,.23,.16)}latch(){this.burst(1250,.13,.21),this.tone(145,73,.075,.32)}backpack(t){if(!this.context)return;const e=this.context,n=e.currentTime,s=t?.32:.24,r=e.createBufferSource();r.buffer=this.noise;const o=e.createBiquadFilter();o.type="bandpass",o.Q.value=1.3,o.frequency.setValueAtTime(t?870:2450,n),o.frequency.exponentialRampToValueAtTime(t?2450:870,n+s);const a=e.createGain(),h=new Float32Array(280);for(let c=0;c<h.length;c++){const l=c/(h.length-1),u=l*l*(3-2*l),d=Math.abs(Math.sin(Math.PI*25*u))**4;h[c]=(.029+d*.094)*Math.sin(Math.PI*l)**.5}a.gain.setValueCurveAtTime(h,n,s),r.connect(o).connect(a).connect(this.output),r.start(n,Math.random()*.5,s),this.burst(2950,.059,.063,t?0:s),this.burst(550,.068,.14,t?.071:s-.06)}found(){this.burst(1860,.095,.16)}safe(){this.tone(196,186,.046,.69),this.tone(294,280,.027,.85,.16)}collapse(){this.burst(670,.2,.44),this.tone(90,36,.117,.63)}}const Cr=15196106,ko=6499634,Tu=15127725,tv=12821099;function ev(i){i.cut(4476016,[[.338,.108,.104,.012,-.018,1.1,.013],[.321,.161,.144,.012,-.008,1.3,.011],[.279,.143,.127,.005,-.014,.77,.006],[.269,.141,.117,.003,-.019,.56]]),i.cut(2105908,[[.275,.142,.129,0,-.015],[.228,.137,.127,0,-.015,.48]]),i.cut(8942684,[[.248,.143,.131,0,-.014],[.241,.143,.131,0,-.014,.69]]);const t=[[-.136,.24,.046],[-.133,.239,.142],[-.088,.237,.199],[.083,.237,.196],[.132,.239,.144],[.137,.24,.046]],e=t.map(([n,s,r])=>[n,s-.012,r,.47]);i.cap(2763322,t),i.join(5724006,t,e),i.cap(1381403,e.reverse()),i.face(tv,[-.029,.285,.134],[0,.252,.138,.72],[.029,.285,.134],[0,.317,.143,1.3]),i.face(5126967,[-.013,.285,.14],[0,.27,.14],[.013,.285,.14],[0,.299,.146])}function Au(i,t){const e=t?[.034,.042,.024,.029,.037,.023,.042,.036]:[.031,.05,.035,.041,.046,.026,.057,.032],n=t?1:-1;for(let s=0;s<e.length;s++){const r=(s-3.5)*.0195,o=(t?-.209:-.087)-n*Math.abs(r)*.16,a=.127-r*r*3.5-(t?.006:0),h=e[s],c=r-r*.095+Math.sin(s*2.6)*.006,l=[[r-.009,o,a,.48],[r+.009,o,a,.53],[r+.008,o,a-.013,.4],[r-.009,o,a-.013,.3]],u=[[r-.009,o+n*.012,a+.003],[r+.008,o+n*.012,a+.003],[r+.008,o+n*.012,a-.008],[r-.008,o+n*.012,a-.008]];i.join(Tu,l,u),i.join(Tu,u,u.map(([d,,f])=>[c+(d-r)*.18,o+n*h,f+.005,1.25]))}}function nv(i,t){const e=new Ye;let n;function s(f,g,_,m,p){const M=v=>[0,.185,.36,.55,.75,.91,1].map((E,w)=>[v*E*g,f+v*E*.007,_[w],m[w]]),x=[...M(-1).reverse(),...M(1).slice(1),[g,f,p*.58,.64],[g*.56,f,p,.76],[-g*.59,f,p,.7],[-g,f,p*.59,.58]];n?e.join(Cr,n,x):e.cap(Cr,x),n=x}s(.257,.116,[.087,.086,.084,.078,.073,.043,-.004],[.64,.63,.61,.59,.56,.58,.52],-.133),s(.194,.133,[.111,.108,.107,.101,.095,.073,.024],[.84,.85,.82,.83,.76,.79,.64],-.139),s(.161,.131,[.116,.114,.118,.119,.105,.069,.021],[1,1,1.1,1.13,1.19,.9,.72],-.13),s(.127,.128,[.115,.11,.081,.068,.091,.063,.01],[.91,.8,.41,.26,.56,.71,.64],-.126),s(.097,.125,[.122,.107,.066,.049,.075,.061,.012],[1,.74,.28,.13,.34,.72,.69],-.119),s(.063,.124,[.132,.11,.079,.068,.089,.073,.022],[1,.71,.56,.39,.61,.79,.74],-.114),s(.036,.134,[.144,.112,.105,.112,.109,.094,.038],[1,.81,.81,.89,1,1.1,.86],-.111),s(-.012,.118,[.159,.131,.112,.102,.087,.07,.022],[1,1,.75,.73,.68,.77,.71],-.089),s(-.036,.112,[.134,.124,.119,.097,.083,.061,.014],[.66,.68,.78,.72,.59,.55,.49],-.08),s(-.065,.11,[.128,.126,.121,.113,.095,.07,.01],[.87,.88,.86,.81,.61,.46,.39],-.073),s(-.087,.112,[.122,.121,.116,.107,.091,.063,.006],[.47,.54,.48,.56,.53,.44,.38],-.067);const r=[[-.093,-.104,.089],[-.059,-.082,.121],[.007,-.077,.13],[.066,-.085,.118],[.09,-.101,.09]];e.join(ko,r,r.map(([f,g,_])=>[f*.96,g-.015,_-.001,.52]),!1),Au(e,!1),ev(e),e.attach(i,t,"Впалые глазницы и фуражка");const o=new Ye,a=(f,g,_)=>[[-.089,f,.097,.55],[-.074,f,.081,_],[-.042,f,g,_],[.041,f,g,_],[.077,f,.083,_],[.09,f,.092,.59]];o.join(2232088,a(.006,.057,1),a(-.063,.025,.14),!1),o.join(2232088,a(-.063,.025,.14),a(-.135,.069,.88),!1);const h=(f,g,_)=>[[.089,f,.09,.48],[g,f,.044,.83],[g*.92,f,-.021,.76],[g*.63,f,_,.44],[-g*.58,f,_,.48],[-g*.94,f,-.021,.75],[-g,f,.045,.87],[-.089,f,.097,.56]];o.join(Cr,h(.001,.112,-.067),h(-.08,.109,-.061),!1),o.join(Cr,h(-.08,.109,-.061),h(-.125,.107,-.045),!1);for(const f of[-1,1]){const g=[[f*.074,-.005,.112],[f*.081,-.033,.101],[f*.075,-.061+f*.012,.102],[f*.087,-.084+f*.009,.098],[f*.071,-.116,.114],[f*.056,-.126,.123]],_=g.map(([m,p,M],x)=>[f*[.087,.097,.094,.1,.092,.084][x],p,M-.009,x%2?.82:.48]);o.join(ko,g,_,!1)}const c=o.attach(i,t,"Зев");c.position.y=-.081;const l=new Ye;l.cut(Cr,[[-.198,.109,.078,0,.033,.41],[-.215,.111,.084,0,.034,.82],[-.253,.091,.067,-.004,.047,1],[-.27,.064,.043,-.003,.055,.73]]),l.cut(ko,[[-.196,.094,.049,0,.074,.81],[-.215,.098,.051,0,.072,.63]]);const u=[[-.094,-.192,.096],[-.057,-.204,.125],[-.019,-.2,.127],[.031,-.206,.127],[.061,-.199,.122],[.088,-.187,.098]];l.join(ko,u,u.map(([f,g,_],m)=>[f,g-.012-m%3*.005,_-.001,.62]),!1),Au(l,!0);const d=l.attach(i,t,"Нижняя челюсть");return{mouth:c,jaw:d}}const ca=5199225,ni=2698312,$i=11572068,Qo=14604230,Ru=3487827,hc=2236457,uc=8224893;function mn(i,t,e,n,s){const r=new _e;return r.name=t,r.position.set(e,n,s),i.add(r),r}function iv(i,t){const e=new Ye;e.cut(ca,[[2.568,.087,.075,-.021,.028,1.3],[2.539,.208,.129,-.018,.034,1.24,.013],[2.466,.265,.16,-.016,.031,1.1,.008],[2.307,.223,.142,-.012,.045,1.04,-.011],[2.179,.185,.117,-.004,.037,.77,.023],[2.063,.149,.106,.005,.01,.64,-.016],[1.961,.157,.105,.006,.003,1.03,.024],[1.931,.151,.093,.003,.008,.54,.026],[1.865,.165,.11,0,0,.91,-.007],[1.825,.151,.103,0,0,.61],[1.743,.189,.119,.001,-.003,.98,.009],[1.71,.19,.12,.001,-.004,.58,.009]]),e.cut(Qo,[[2.872,.068,.064,-.048,.214,.36],[2.77,.066,.059,-.048,.184,.71],[2.695,.056,.055,.013,.147,1.06],[2.631,.065,.063,.039,.096,.93],[2.573,.072,.077,.014,.049,.79],[2.506,.081,.074,-.005,.044,.46]]),e.cut(ni,[[2.613,.099,.098,.023,.086,1.2,.018],[2.522,.128,.112,-.007,.049,.78]]);const n=[[-.015,2.489,.197],[-.016,2.451,.199],[-.013,2.311,.192],[-.006,2.176,.162],[.006,2.067,.121],[.007,1.96,.115],[.004,1.929,.114],[0,1.86,.116],[0,1.721,.126]];e.strap(ni,.048,n),e.strap(uc,.009,n.map(([s,r,o])=>[s,r,o+.003])),e.strap($i,.016,[[-.015,2.462,.206],[-.023,2.411,.212,.72]]);for(const s of[-1,1]){const r=o=>o*s-.014;e.face(13223351,[r(0),2.52,.184],[r(.113),2.587,.169],[r(.087),2.431,.211],[r(.022),2.493,.207]),e.face(ni,[r(.11),2.556,.168],[r(.183),2.461,.187],[r(.076),2.329,.204]),e.face(ca,[r(.09),2.504,.185],[r(.171),2.447,.197],[r(.076),2.329,.204,1.26]),e.face(ni,[r(.048),2.31,.195],[r(.15),2.314,.191],[r(.136),2.216,.178],[r(.046),2.204,.179]),e.face(6317705,[r(.044),2.313,.201],[r(.152),2.318,.194],[r(.142),2.292,.196],[r(.099),2.279,.2]),e.face(6317705,[r(.044),2.313,.201],[r(.099),2.279,.2],[r(.047),2.289,.2]),e.face($i,[r(.087),2.299,.204],[r(.096),2.288,.204],[r(.106),2.299,.204],[r(.096),2.308,.205]),e.face(ni,[r(.09),2.566,.127],[r(.236),2.535,.129],[r(.253),2.504,.096],[r(.1),2.558,.061]),e.strap(ni,.022,[[s*.122,2.108,.111],[s*.07,1.967,.117]]),e.strap(6843272,.009,[[s*.134,2.108,.112],[s*.082,1.967,.119]]),e.strap(ni,.011,[[s*.138,2.48,-.131],[s*.104,2.285,-.101],[s*.069,1.95,-.106]])}e.face($i,[.043,2.367,.203],[.117,2.36,.2],[.115,2.341,.2],[.041,2.349,.202]),e.cut(hc,[[1.879,.172,.12,0,0,1.2],[1.812,.17,.119,0,0,.7]]),e.face($i,[-.05,1.874,.124],[.043,1.877,.124],[.046,1.816,.124,.68],[-.047,1.813,.124,.68]),e.face(hc,[-.036,1.865,.126],[.03,1.868,.126],[.031,1.825,.126],[-.034,1.822,.126]),e.face(uc,[-.005,1.852,.128],[.041,1.853,.128],[.041,1.843,.128],[-.005,1.842,.128]),e.attach(i,t,"Потёртый китель")}function Cu(i,t,e){const n=mn(i,"Бедро",.071*e,1.76,0);n.scale.x=.78;const s=new Ye;s.cut(Ru,[[.036,.083,.086],[-.077,.087,.099,.003,-.006,.95,e*.009],[-.194,.091,.092,.008*e,-.013,.89,-e*.032],[-.447,.069,.073,.014*e,.011,.77,e*.02],[-.669,.057,.061,0,.013,.96,-e*.02],[-.712,.059,.054,.001,.005,.45,-e*.024],[-.773,.061,.072,0,.011,1.15],[-.812,.053,.058,0,.016,.68]]),s.strap(5658741,.009,[[0,-.116,.098],[e*.019,-.356,.09],[0,-.664,.077]]),s.attach(n,t,"Брюки");const r=mn(n,"Колено",0,-.785,0),o=new Ye;o.cut(Ru,[[.044,.054,.061,0,.01,.98],[-.029,.064,.071,0,.006,.97,e*.013],[-.068,.057,.063,0,.002,.48,e*.012],[-.174,.062,.074,-e*.004,-.012,.95,-e*.019],[-.327,.057,.064,-e*.006,-.025,1.05],[-.564,.044,.041,0,-.015,.82],[-.639,.059,.054,0,-.009,1.13,e*.026],[-.671,.053,.047,0,-.014,.65,e*.02],[-.706,.062,.056,0,-.006,.94,-e*.017],[-.722,.065,.057,0,-.009,.61,-e*.017]]),o.cut(hc,[[-.659,.057,.047,0,-.009],[-.767,.071,.074,0,-.005,1.23],[-.792,.074,.135,.006*e,.055,1.39],[-.833,.081,.155,.009*e,.064,1.13],[-.852,.081,.155,.009*e,.064,.62]]),o.cut(3683381,[[-.848,.084,.158,.008*e,.065],[-.878,.085,.159,.008*e,.065,.58]]);for(let a=0;a<3;a++){const h=a*.033;o.face(6051666,[-.04,-.767-h*.24,.08+h],[.047,-.767-h*.24,.08+h],[.047,-.769-h*.24,.091+h],[-.04,-.769-h*.24,.091+h])}return o.attach(r,t,"Голень и ботинок"),{leg:n,shin:r}}function sv(i,t,e){const n=mn(i,"Кисть",0,-.805,.008),s=new Ye;s.cut(Qo,[[.012,.029,.026,0,0,.49],[-.039,.044,.03,0,.009,.78],[-.094,.056,.027,0,.016,1.06],[-.124,.053,.02,0,.02,.79,-e*.004]]);for(let a=0;a<4;a++){const h=(a-1.5)*.026;s.strap(12236200,.006,[[h*.44,-.047,.042],[h,-.093,.045],[h,-.119,.043]])}s.attach(n,t,"Ладонь");const r=[],o=[[-.69,1],[.69,1],[1,-.28],[0,-1],[-1,-.28]];for(let a=0;a<5;a++){const h=a===4,c=h?-.042*e:(a-1.5)*.026,l=[.121,.157,.143,.116,.107][a],u=mn(n,"Палец",c,h?-.061:-.119,.019),d=h?-.64*e:(a-1.5)*.135,f=new Ye;f.cut(Qo,[[.014,.014,.016,0,0,.69],[0,.013,.014,0,0,1.13],[-l*.45,.009,.011,0,0,.73],[-l*.55,.011,.011]],o),f.attach(u,t,"Костяшка");const g=mn(u,"Сгиб",0,-l*.51,0),_=new Ye;_.cut(Qo,[[.008,.011,.011],[-l*.24,.009,.009,0,.002,.78],[-l*.4,.008,.008,0,.008,1],[-l*.48,.006,.005,0,.014,.77]],o),_.face(11905929,[-.006,-l*.31,-.004],[.006,-l*.31,-.004],[.004,-l*.52,.009],[0,-l*.59,.021,.39]),_.attach(g,t,"Ноготь"),r.push({base:u,tip:g,spread:d})}return{wrist:n,fingers:r}}function Pu(i,t,e){const n=mn(i,"Плечо",.211*e-.016,2.465,.074),s=new Ye;s.cut(ca,[[.071,.065,.065,.03*e,0,1.21,-e*.014],[.027,.1,.097,.054*e,0,1.16,-e*.022],[-.083,.095,.093,.081*e,-.012,.96,-e*.027],[-.206,.081,.074,.134*e,-.031,.93,-e*.021],[-.39,.068,.063,.168*e,-.068,.85,e*.034],[-.583,.057,.055,.137*e,-.047,.77,-e*.019],[-.681,.057,.05,.106*e,-.033,1.04,e*.032],[-.727,.05,.048,.095*e,-.029,.55,e*.029],[-.796,.061,.056,.091*e,-.021,1.09],[-.824,.05,.051,.091*e,-.021,.82]]);const r=(h,c,l)=>[h*e,c,l];s.face(ni,r(.178,-.083,.02),r(.175,-.082,-.055),r(.22,-.196,-.072),r(.216,-.196,.006)),s.face($i,r(.194,-.115,.013),r(.19,-.115,-.054),r(.197,-.133,-.054),r(.2,-.133,.01)),s.face($i,r(.205,-.149,.006),r(.201,-.149,-.052),r(.208,-.166,-.05),r(.212,-.166,.002)),s.attach(n,t,"Рукав с нашивкой");const o=mn(n,"Локоть",.091*e,-.79,-.021),a=new Ye;return a.cut(ca,[[.039,.054,.05,0,0,.87],[-.029,.063,.059,-e*.004,.009,1.07,e*.008],[-.104,.056,.051,-e*.026,.037,.57,e*.022],[-.221,.065,.059,-e*.057,.084,1.02,-e*.034],[-.411,.059,.053,-e*.077,.091,.88,-e*.014],[-.655,.045,.045,-e*.027,.033,.69,e*.023],[-.699,.054,.049,-e*.016,.026,1.04,-e*.017],[-.756,.047,.045,0,.009,.8]]),a.cut(ni,[[-.733,.057,.049,-.003*e,.015,1.3],[-.821,.053,.046,0,.01,.88]]),a.cut($i,[[-.752,.058,.051,-.002*e,.014],[-.763,.058,.051,-.002*e,.014,.76]]),a.cut(12236460,[[-.818,.047,.041,0,.009],[-.836,.046,.039,0,.009,.71]]),a.attach(o,t,"Манжета"),{arm:n,forearm:o,hand:sv(o,t,e)}}function rv(i,t){const e=mn(i,"Рукоять",.015,-.857,.056);e.rotation.x=Math.PI/2;const n=mn(e,"Фонарь",0,-.056,0),s=new Ye;s.cut(3487543,[[.228,.065,.065],[.178,.064,.064],[.153,.045,.045],[.017,.043,.043]]);for(const o of[.224,.193,.162,.083,.063,.042])s.cut(uc,[[o,.068,.068],[o-.01,.068,.068,0,0,.68]]);s.attach(n,t,"Корпус фонаря");const r=new Ye;return r.cut(14153215,[[.234,.053,.053],[.229,.057,.057]]),r.attach(n,new Rn({vertexColors:!0}),"Стекло"),e}function ov(){const i=g_(),t=new _e;t.name="Контролёр",t.scale.y=1.105;const e=mn(t,"Спина",0,1.76,0),n=mn(e,"Торс",0,-1.76,0);n.scale.x=.69,iv(n,i);const s=mn(n,"Голова",-.049,2.818,.223);s.scale.x=1.16;const{mouth:r,jaw:o}=nv(s,i),a=Pu(n,i,-1),h=Pu(n,i,1),c=rv(h.forearm,i),l=Cu(t,i,-1),u=Cu(t,i,1);return{mesh:t,upper:e,chest:n,head:s,mouth:r,jaw:o,grip:c,arms:[a.arm,h.arm],hands:[a.hand,h.hand],forearms:[a.forearm,h.forearm],legs:[l.leg,u.leg],shins:[l.shin,u.shin]}}const Ho=.29,Vo=.36,Go=.49,ml=.72,av=new I(0,1,0),lv=new I(0,-1,0);function Wo(i,t){return Math.atan2(Math.sin(t-i),Math.cos(t-i))}class cv{constructor(t,e){K(this,"model",ov());K(this,"aim",new I);K(this,"handPosition",new I);K(this,"reachRotation",new as);K(this,"grab");K(this,"nextGrab",0);K(this,"scan",0);K(this,"scanTime",0);K(this,"patrolSteps",0);K(this,"motion",0);K(this,"pursuit",0);K(this,"detour");K(this,"replan",0);K(this,"beam",new Wc(11127256,18,12.5,.25,.62,1.7));K(this,"position",{x:0,z:0});K(this,"lastSeen",null);K(this,"route",[]);K(this,"direction",0);K(this,"nextPatrol",0);K(this,"memory",0);K(this,"turn",0);K(this,"stride",0);K(this,"protection",0);this.world=e,this.poseMouth(),t.add(this.model.mesh,this.beam,this.beam.target),this.hide()}hide(){this.model.mesh.visible=this.beam.visible=!1,this.lastSeen=null,this.memory=0,this.grab=void 0}spawn(){const t=this.world.plan;this.position=Tn(t.cells[t.stalker]),this.model.mesh.position.set(this.position.x,0,this.position.z),this.model.mesh.visible=this.beam.visible=!0,this.protection=13,this.lastSeen=null,this.route=[],this.nextPatrol=this.memory=this.turn=this.replan=0,this.detour=void 0,this.scan=1.25,this.scanTime=0,this.patrolSteps=0,this.motion=this.pursuit=0,this.stride=0,this.grab=void 0,this.nextGrab=0}giveSpace(){this.lastSeen=null,this.memory=0,this.protection=7,this.nextPatrol=0,this.route=[],this.grab=void 0,this.nextGrab=0}witnessedHiding(t){return this.memory>0&&Math.hypot(t.x-this.position.x,t.z-this.position.z)<4.4&&this.world.clearLine(this.position,t)}update(t,e){var w,A;const n=this.world.plan,s=Math.hypot(e.x-this.position.x,e.z-this.position.z),r=this.memory>0;this.protection=Math.max(0,this.protection-t),this.memory=Math.max(0,this.memory-t),this.turn-=t,this.replan-=t,this.nextGrab=Math.max(0,this.nextGrab-t),this.scan=Math.max(0,this.scan-t),this.scanTime+=t;const o=this.direction+this.model.head.rotation.y*.85,a=s<2.6||((e.x-this.position.x)*Math.sin(o)+(e.z-this.position.z)*Math.cos(o))/s>(e.torch?.28:.55),h=!e.safe&&!e.concealed&&this.protection<=0&&s<(e.torch?12:6.8)&&(a||r)&&this.world.clearLine(this.position,e),c=e.running&&!e.concealed&&!e.safe&&this.protection<=0&&s<8.5&&this.world.clearLine(this.position,e);(h||c)&&(this.scan=0,this.memory=h?7:Math.max(this.memory,3.8),this.lastSeen={x:e.x,z:e.z}),e.safe&&r&&this.giveSpace();const l=this.memory>0,u=this.world.at(this.position.x,this.position.z),d=R=>{var S;const y=n.cells[R].kind;return y==="hall"||y==="apartment"&&((S=this.world.doors.get(R))==null?void 0:S.open)===!0};let f;if(l&&this.lastSeen){const R=this.world.at(this.lastSeen.x,this.lastSeen.z);if(u>=0&&R>=0&&d(R)&&this.turn<=0){const y=this.world.apartmentEntry(u)??Tn(n.cells[u]),S=lc(n.cells,u,R,d);S.length&&this.route[0]===u&&Math.hypot(this.position.x-y.x,this.position.z-y.z)>.22&&S.unshift(u),this.route=S,this.turn=.24}h&&s<6.2&&this.world.clearLine(this.position,e,-1,0,.23)?f=e:this.route.length?f=this.world.apartmentEntry(this.route[0])??Tn(n.cells[this.route[0]]):u===R&&(f=this.lastSeen)}else{if(this.nextPatrol-=t,u>=0&&this.nextPatrol<=0&&!this.route.length){const R=n.cells.filter(S=>S.kind==="hall"&&S.id!==u&&Math.hypot(S.x-n.cells[u].x,S.z-n.cells[u].z)<5),y=R[Math.floor(Math.random()*R.length)];y&&(this.route=lc(n.cells,u,y.id,d)),this.nextPatrol=.65}this.route.length&&!this.scan&&(f=Tn(n.cells[this.route[0]]))}f&&((w=n.cells[u])==null?void 0:w.kind)==="apartment"&&!this.world.clearLine(this.position,f,-1,0,.25)?(this.replan<=0&&(this.detour=this.world.roomDetour(u,this.position,f),this.replan=.19),this.detour&&(f=this.detour)):this.detour=void 0;const g=Math.atan2(e.x-this.position.x,e.z-this.position.z);(!l||e.safe||e.concealed)&&(this.grab=void 0),this.grab&&(this.grab.age+=t,this.grab.age>ml&&(this.grab=void 0,this.nextGrab=.52));const _=l&&!this.grab&&!this.nextGrab&&h&&s<1.92&&(s<.51||Math.abs(Wo(this.direction,g))<.84);_&&(this.grab={age:0,heading:s<.08?this.direction:g});const m=((A=this.grab)==null?void 0:A.age)??0,p=!!(this.grab&&m>=Ho&&m<=Go);if(this.grab){const{heading:R}=this.grab;this.direction+=Wo(this.direction,R)*Math.min(1,t*18),f=m<=Go&&s>.47?{x:this.position.x+Math.sin(R),z:this.position.z+Math.cos(R)}:void 0}let M=0;if(f){const R=f.x-this.position.x,y=f.z-this.position.z,S=Math.hypot(R,y);if(S<.17)this.route.length&&f!==this.detour&&this.route.shift(),!l&&++this.patrolSteps%3===0&&(this.scan=1.75+Math.random()*1.45,this.scanTime=0);else{const C=Math.atan2(R,y);this.direction+=Wo(this.direction,C)*Math.min(1,t*(l?9:5));const N=this.grab?p?4.1:2.15:l?3.12:1.61,z=Math.min(S,N*t),H=this.position.x,W=this.position.z;this.world.move(this.position,R/S*z,y/S*z,!0),M=Math.hypot(this.position.x-H,this.position.z-W),this.stride+=M*(l?2.69:3.79)}}this.motion=Qt.damp(this.motion,Math.min(1,M/Math.max(.001,t)/1.25),9,t),this.pursuit=Qt.damp(this.pursuit,l?1:0,l?9:4,t),this.pose(t,e,h,s,m),this.poseMouth(),this.model.mesh.updateMatrixWorld();const x=this.model.shins[0].localToWorld(this.aim.set(0,-.878,.066)).y,v=this.model.shins[1].localToWorld(this.aim.set(0,-.878,.066)).y,E=Math.min(x,v);return this.model.mesh.position.y-=Qt.clamp(E,-.15,.24),this.aimTorch(),{hunting:l,scream:l&&!r,grabStarted:_,caught:p&&m>=Vo&&!e.safe&&!e.concealed&&this.touches(e),threat:e.safe?0:1-Math.min(1,s/17)}}aimTorch(){const t=this.direction+this.model.head.rotation.y*.59;this.beam.target.position.set(this.position.x+Math.sin(t)*7,1.39+.045*Math.sin(this.stride)*this.motion,this.position.z+Math.cos(t)*7);const{grip:e,forearms:n}=this.model;e.position.set(.015+this.pursuit*.068,-.857+this.pursuit*.037,.056),n[1].worldToLocal(this.aim.copy(this.beam.target.position)),e.quaternion.setFromUnitVectors(av,this.aim.sub(e.position).normalize()),e.localToWorld(this.beam.position.set(0,.194,0)),this.beam.intensity=(this.memory>0?23:15)+Math.sin(this.stride*5)*3.2}poseMouth(){const t=this.pursuit*(.078+Math.sin(this.scanTime*20)*.012);this.model.jaw.position.y=-t,this.model.mouth.scale.y=1+t/.134}pose(t,e,n,s,r){var M;const o=this.stride,a=Math.sin(o)*this.motion,h=this.pursuit,c=this.grab?Qt.smoothstep(r,Ho,Vo)*(1-Qt.smoothstep(r,Go,ml)):0,l=(1-Math.cos(o*2))*this.motion*(.02+.025*h);this.model.mesh.position.set(this.position.x,l,this.position.z),this.model.mesh.rotation.y=this.direction,this.model.upper.rotation.set(.14+.2*h+.16*c,-.07*a*(1-h*.72),.046*a*(1-h*.71)),this.model.head.rotation.z=-.133+Math.sin(this.scanTime*1.9)*.05*(1-h)-a*.019;const u=n?Qt.clamp(Wo(this.direction,Math.atan2(e.x-this.position.x,e.z-this.position.z)),-.57,.57):Math.sin(this.scanTime*(this.scan?2.7:.74))*(this.scan?.93:.22);this.model.head.rotation.y=Qt.damp(this.model.head.rotation.y,u,5.8,t),this.model.head.rotation.x=-.09*h+.07*Math.sin(this.scanTime*2.3)*(this.scan?1:.1);const d=((M=this.grab)==null?void 0:M.heading)??this.direction,f=e.torsoY??1.55,g=this.grab?1.62:n?Math.max(1.7,Math.min(s,3.4)):2.65,_=this.grab?Qt.smoothstep(r,Ho,Vo):0,m=Qt.lerp(.28,.095,_),p=this.grab?Qt.smoothstep(r,Ho+.015,Vo+.035)*(1-Qt.smoothstep(r,Go,ml)):0;this.model.chest.updateWorldMatrix(!0,!1);for(let x=0;x<2;x++){const v=x===0?-1:1,E=(o/(Math.PI*2)+x*.5)%1,w=Qt.clamp((E-.54)/.46,0,1),A=E<.54?-.62+1.13*E/.54:.51-1.13*Qt.smoothstep(w,0,1),R=this.model.legs[x];R.rotation.x=this.motion*Qt.lerp(-v*Math.sin(o)*.32,A,h),this.model.shins[x].rotation.x=this.motion*Qt.lerp(Math.max(0,-v*a)*.36,.1+Math.sin(Math.PI*w)*1.08,h);const y=this.model.arms[x];y.rotation.set(x===0?-.17-a*.29:.035+a*.17,0,v*.048),this.aim.set(this.position.x+Math.sin(d)*g+Math.cos(d)*m*v,f+.12*(1-c),this.position.z+Math.cos(d)*g-Math.sin(d)*m*v),this.model.chest.worldToLocal(this.aim).sub(y.position).normalize(),this.reachRotation.setFromUnitVectors(lv,this.aim),y.quaternion.slerp(this.reachRotation,h),this.model.forearms[x].rotation.x=Qt.lerp(-.24-v*a*.105,-.025,h);const{wrist:S,fingers:C}=this.model.hands[x];S.rotation.set(-.04*h,v*(.23+.33*h),0);for(const{base:N,tip:z,spread:H}of C)N.rotation.z=H*(.39+.61*h-.72*p),N.rotation.x=-.27*(1-h)-.9*p,z.rotation.x=-.18*(1-h)-1.05*p}}touches(t){const e=Math.hypot(t.x-this.position.x,t.z-this.position.z);if(e>2.02||!this.world.clearLine(this.position,t))return!1;if(e<.48)return!0;for(const{wrist:n}of this.model.hands)if(n.localToWorld(this.handPosition.set(0,-.16,.025)),Math.abs(this.handPosition.y-(t.torsoY??1.55))<.65&&Math.hypot(this.handPosition.x-t.x,this.handPosition.z-t.z)<.48&&this.world.clearLine(this.handPosition,t))return!0;return!1}}const hv=["gust","rustle","running","pipes","plaster"];class uv{constructor(t=Math.random){K(this,"fear",0);K(this,"chargeTime",0);K(this,"remaining",[]);K(this,"lastSound",null);this.random=t,this.reset()}reset(){this.fear=0,this.chargeTime=15+this.random()*11,this.remaining=[],this.lastSound=null}update(t,e,n,s=!0,r=0){if(!e||t<=0)return null;if(r>=.45)return this.fear=Math.min(this.fear,.8),null;if(this.fear+=t*(n?1:.55)*(s?1:1.24)/this.chargeTime,this.fear<1)return null;const o=c=>c!==this.lastSound&&(n||c!=="plaster");this.remaining.some(o)||(this.remaining=[...hv]);const a=this.remaining.filter(o),h=a[Math.floor(this.random()*a.length)];return this.remaining.splice(this.remaining.indexOf(h),1),this.fear=0,this.chargeTime=24+this.random()*19,this.lastSound=h,h}}const fc=3.42,Kr=13.3,Bs=Math.sqrt(2*(fc-.065)/Kr),w0=Kr*Bs*.18,Lu=2*w0/Kr;class fv{constructor(t,e=Math.random){K(this,"chips",[]);K(this,"fragments");K(this,"dust");K(this,"matrix",new ve);K(this,"age",0);K(this,"impactPlayed",!1);K(this,"origin",{x:0,z:0});this.random=e;const n=new _a(1,0);this.fragments=new li(n,new pe({color:12037527,roughness:1,emissive:2630942,emissiveIntensity:.23}),10),this.dust=new li(n,new Rn({color:12037527,transparent:!0,opacity:.14,depthWrite:!1}),14);for(const s of[this.fragments,this.dust])s.frustumCulled=!1,s.instanceMatrix.setUsage(Pc),t.add(s);for(let s=0;s<this.fragments.count;s++)this.fragments.setColorAt(s,new Yt(s%3?16777215:9932930));this.clear()}get active(){return this.fragments.visible}clear(){this.fragments.visible=!1,this.dust.visible=!1,this.chips.length=0}drop(t){this.clear(),this.origin={...t},this.age=0,this.impactPlayed=!1;for(let e=0;e<this.fragments.count;e++)this.chips.push({delay:e===0?0:this.random()*.22,size:e<2?.105+this.random()*.034:.028+this.random()*.068,x:(this.random()-.5)*.37,z:(this.random()-.5)*.31,dx:(this.random()-.5)*.88,dz:(this.random()-.5)*.81,spin:(this.random()-.5)*12});this.fragments.visible=this.dust.visible=!0,this.update(0)}update(t){if(!this.active)return;if(this.age+=t,this.age>=7){this.clear();return}const e=1-Qt.smoothstep(this.age,5.4,7);for(const[n,s]of this.chips.entries()){const r=Math.max(0,this.age-s.delay),o=Qt.clamp(r-Bs,0,Lu),a=r<Bs?fc-Kr*r*r/2:.065+w0*o-Kr*o*o/2,h=Math.min(r,Bs+Lu*.53);this.matrix.position.set(this.origin.x+s.x+s.dx*h,a,this.origin.z+s.z+s.dz*h),this.matrix.rotation.set(.19+h*s.spin,n+h*s.spin*.63,.81+h*s.spin*.86);const c=this.age<s.delay?0:s.size*e;this.matrix.scale.set(c*1.35,c*.49,c*.96),this.matrix.updateMatrix(),this.fragments.setMatrixAt(n,this.matrix.matrix)}if(this.fragments.instanceMatrix.needsUpdate=!0,this.dust.visible=this.age<1.46,this.dust.visible){this.dust.material.opacity=.16*(1-Qt.smoothstep(this.age,.42,1.46));for(let n=0;n<this.dust.count;n++){const s=n*2.399,r=Math.max(0,this.age-n*.016),o=n>=9,a=o?Math.max(0,r-Bs):r,h=.1+a*(.17+n%3*.11),c=o?.067+Math.sin(Math.min(a,.7)*Math.PI)*.18:Math.max(.11,fc-r*(1.97+n%4*.31));this.matrix.position.set(this.origin.x+Math.cos(s)*h,c,this.origin.z+Math.sin(s)*h);const l=a>0?.024+n%4*.007+a*.052:0;this.matrix.scale.set(l*1.4,l,l*1.24),this.matrix.updateMatrix(),this.dust.setMatrixAt(n,this.matrix.matrix)}this.dust.instanceMatrix.needsUpdate=!0}if(!this.impactPlayed&&this.age>=Bs)return this.impactPlayed=!0,this.origin}}function Ai(i,t){let e=-1/0;i.addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&n.pointerType!=="pen"||i.matches(":disabled")||(n.preventDefault(),e=performance.now(),t())}),i.addEventListener("click",n=>{const s=n.pointerType;s==="touch"||s==="pen"||!s&&n.detail>0&&performance.now()-e<900||t()})}const Iu="podezd.preferences.1";function dv(i,t,e){const n={volume:100,mouse:100,touch:100,sprint:t?"toggle":"hold"},s={...n},r=document.getElementById("overlay"),o={volume:document.getElementById("volume"),mouse:document.getElementById("mouse"),touch:document.getElementById("touch-sensitivity")},a=Object.keys(o),h=Array.from(r.querySelectorAll("input[name=sprint-mode]"));try{const g=JSON.parse(localStorage.getItem(Iu)||"{}");for(const _ of a){const m=o[_];Number.isInteger(g[_])&&g[_]>=+m.min&&g[_]<=+m.max&&(s[_]=g[_])}(g.sprint==="toggle"||g.sprint==="hold")&&(s.sprint=g.sprint)}catch{}function c(){try{localStorage.setItem(Iu,JSON.stringify(s))}catch{}}function l(){for(const g of a){const _=o[g];_.value=String(s[g]),_.style.setProperty("--level",(s[g]-+_.min)/(+_.max-+_.min)*100+"%");const m=s[g]+"%";_.setAttribute("aria-valuetext",m),_.parentElement.querySelector("output").textContent=m}for(const g of h)g.checked=g.value===s.sprint;i.setVolume(s.volume)}l();let u=-1/0;for(const g of a)o[g].addEventListener("input",()=>{s[g]=+o[g].value,l(),c(),g==="volume"&&s.volume&&performance.now()-u>230&&(u=performance.now(),i.start().then(()=>i.latch()).catch(()=>{}))});for(const g of h)g.addEventListener("change",()=>{g.checked&&(e(),s.sprint=g.value==="hold"?"hold":"toggle",c())});document.getElementById("defaults").addEventListener("click",()=>{e(),Object.assign(s,n),l(),c()});let d="home";function f(g){var M;if(d===g)return;const _=(M=document.activeElement)==null?void 0:M.matches(":focus-visible"),m=d;d=g,r.dataset.page=g,document.getElementById(m).hidden=!0,document.getElementById(g).hidden=!1;const p=g==="home"?document.getElementById("open-"+m):document.getElementById(g).querySelector("input,button");_&&(p==null||p.focus({preventScroll:!0}))}document.getElementById("open-settings").onclick=()=>f("settings"),document.getElementById("open-help").onclick=()=>f("help");for(const g of Array.from(r.querySelectorAll(".back")))g.onclick=()=>f("home");return{options:s,get page(){return d},home:()=>f("home")}}const Mn=i=>document.getElementById(i),zs=Mn("backpack"),Xo=Mn("bag-button"),gl=Mn("bag-close"),ti=Mn("bag-use"),pv=Mn("inventory"),Pr=[];let Dn=0;function mv(i,t,e){function n(h){Dn=h,a(),Pr[Dn].focus({preventScroll:!0})}for(let h=0;h<bi;h++){const c=document.createElement("button");c.type="button",c.innerHTML=`<span aria-hidden="true"></span><small>${h+1}</small>`,Ai(c,()=>n(h)),Pr.push(c),pv.append(c)}let s=[],r=100,o=100;function a(){Pr.forEach((l,u)=>{const d=s[u];l.dataset.item=d??"",l.setAttribute("aria-label",`Ячейка ${u+1}, ${d?la(d):"пусто"}`),l.setAttribute("aria-pressed",String(u===Dn)),l.tabIndex=u===Dn?0:-1});for(const[l,u]of[[".food-level",r],[".water-level",o]]){const d=zs.querySelector(l);d.querySelector("strong").textContent=Math.ceil(u)+"%",d.querySelector("i").style.width=u+"%"}const h=s[Dn],c=h==="food"?r>=100:o>=100;if(Mn("bag-item").textContent=h?la(h):s.some(Boolean)?"Пустая ячейка":"Рюкзак пуст",h){const l=E0([...s],Dn,r,o),u=h==="food"?l.hunger-r:l.thirst-o;Mn("bag-description").textContent=c?h==="food"?"Вы уже сыты.":"Вы не хотите пить.":(h==="food"?"Утоляет голод":"Утоляет жажду")+" на "+Math.ceil(u)+"%."}else Mn("bag-description").textContent=s.some(Boolean)?"Выберите ячейку с припасами.":"Ищите припасы в шкафах и аптечках.";ti.disabled=!h||c,ti.querySelector("span").textContent=h==="food"?"Съесть":"Выпить",ti.hidden=!h}return Ai(Xo,()=>i()),Ai(gl,t),zs.addEventListener("click",h=>{h.target===zs&&t()}),Ai(ti,()=>{ti.disabled||(e(Dn),Pr[Dn].focus({preventScroll:!0}))}),{sync(h,c,l){s=h,r=c,o=l;const u=s.filter(Boolean).length;Mn("bag-count").textContent=String(u),Mn("bag-count").hidden=!u,Xo.setAttribute("aria-label",`Открыть рюкзак. Занято ${u} из ${bi}`),Mn("bag-capacity").textContent=u+" / "+bi,zs.hidden||a()},show(h){zs.hidden=!1,Xo.setAttribute("aria-expanded","true"),n(h??Math.max(0,s.findIndex(Boolean)))},hide(){zs.hidden=!0,Xo.setAttribute("aria-expanded","false")},key(h){if(h.altKey||h.metaKey||h.ctrlKey||(h.preventDefault(),h.repeat))return;const c=h.code;if(["Escape","KeyI","KeyB"].includes(c))t();else if(/^Digit[1-6]$/.test(c))n(Number(c.at(-1))-1);else if(c==="KeyE")ti.click();else if(c==="Enter"||c==="Space")document.activeElement===gl?t():ti.click();else if(c==="Tab"){const l=[Pr[Dn],...ti.disabled?[]:[ti],gl];l[(l.indexOf(document.activeElement)+(h.shiftKey?-1:1)+l.length)%l.length].focus()}else{const l={ArrowRight:1,ArrowLeft:-1,ArrowUp:-3,ArrowDown:3};c in l&&n((Dn+l[c]+bi)%bi)}}}}const T0="podezd.checkpoint.3",Me=i=>document.getElementById(i),A0=Me("world"),dc=Me("overlay"),ya=Me("action"),Kc=Me("restore"),so=Me("hud"),Ei=Me("prompt"),R0=Me("notice"),gv=Me("blackout"),rs=Me("sprint"),$r=Me("hide-curtain"),C0=Me("flashlight"),_v=window.location.protocol==="podezd:"&&matchMedia("(any-pointer: fine)").matches,Ui=!_v&&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(any-pointer: coarse)").matches),P0=matchMedia("(orientation: portrait)");document.body.classList.toggle("touch-ui",Ui);function vv(){try{return new e_({antialias:!Ui,powerPreference:"high-performance"})}catch(i){throw ya.hidden=Kc.hidden=!0,Me("subtitle").textContent="Не удалось запустить 3D. Проверьте поддержку WebGL 2 в браузере.",i}}const Xn=vv();Xn.setPixelRatio(Math.min(devicePixelRatio,Ui?1.15:1.5));Xn.toneMapping=Ou;Xn.toneMappingExposure=1.02;A0.append(Xn.domElement);const dn=new Ed,xv=new Yt(6518918),$c=new Yt(1383979),Mv=new Yt(526858);dn.background=$c;const pc=new Dc($c,.037);dn.fog=pc;const Ae=new Ke(67,1,.07,185);Ae.rotation.order="YXZ";const L0=new pp(12898529,7828835,.67);dn.add(L0);const ii=new Wc(16772832,61,21,.56,.62,1.44);ii.visible=!1;dn.add(ii,ii.target);const mc=new Li(10925239,.45,3.7,1.75);dn.add(mc);const qt=new $_(dn),ir=new cv(dn,qt),oe=new Q_,I0=new uv,jr=new fv(dn),kt={x:0,z:10.65},Ri={x:0,z:0},yn=new Set,ts=new rt,ha=new I,Lr=new I;let Ii=Array(bi).fill(null),sr=yv(),Qr=0,gc=!1,Ne=0,ai=100,Bn=100,ta=0,le="menu",He=!1,_c=!1,mr=!1,Sa=!1,kr=!1,ba=!1,$e=!1,Hr=!1,ji=!1,rr=null,or=null,Nn=null,pn=0,ar=0,Qi=0,wi=0,Ur=0,fn=0,sn=0,_l=0,lr=null,ua=0,to=0,D0=0,fa=!1,bn=!1,eo=!1,Ea=0,Du=performance.now();function yv(){try{const i=localStorage.getItem(T0),t=i??localStorage.getItem("podezd.checkpoint.2")??localStorage.getItem("podezd.checkpoint.1");if(!t)return null;const e=JSON.parse(t);return!i&&e&&(e.searched=[],e.doors=[]),!Number.isSafeInteger(e.seed)||!Number.isInteger(e.floor)||e.floor<2||e.floor>oa||!Number.isFinite(e.hunger)||!Number.isFinite(e.thirst)||!Array.isArray(e.inventory)||e.inventory.length!==bi||e.inventory.some(n=>n!==null&&n!=="food"&&n!=="water")||!Array.isArray(e.searched)||!Array.isArray(e.doors)?null:e}catch{return null}}const es=dv(oe,Ui,()=>{lr=null,fs(!1)}),us=es.options;function wa(){const i=Ui&&P0.matches;i!==He&&hi(),He=i,Me("rotate").hidden=!He;const{clientWidth:t,clientHeight:e}=A0;Ae.aspect=t/Math.max(1,e),Ae.updateProjectionMatrix(),Xn.setSize(t,e,!1),_c=!0}window.addEventListener("resize",wa);var Uu;(Uu=window.visualViewport)==null||Uu.addEventListener("resize",wa);P0.addEventListener("change",wa);const Sv=n_(Ui,wa);function hi(){yn.clear(),lr=null,us.sprint==="hold"&&fs(!1),ts.set(0,0),Me("stick").firstElementChild.removeAttribute("style"),rr=or=null,ji=!1,Sa=!1}function U0(){var t;if(Ui)return;const i=Xn.domElement;try{i.requestPointerLock?(t=i.requestPointerLock())==null||t.catch(()=>{kr=!0}):kr=!0}catch{kr=!0}}function jc(i,t){le=i,es.home(),dc.dataset.kind=i;const[e,n,s]={menu:["Подъезд","","Начать игру"],pause:["Пауза","","Продолжить"],dead:["Тишина",t??"Подъезд оставил вас у себя.","Новый забег"],complete:["Рассвет","Слышен город. Дверь на крышу тихо закрылась за вами.","Новый забег"]}[i];Me("heading").textContent=e,Me("subtitle").textContent=n,ya.querySelector("span").textContent=s,Kc.hidden=!sr||i!=="menu"&&!(i==="dead"&&sr.seed===Qr),dc.hidden=!1,so.hidden=!0,$r.hidden=!0}function ri(i,t=4){R0.textContent=i,D0=to+t}function cr(i){gv.classList.toggle("active",i)}function Qc(){bn=fa=eo=$e=Hr=!1,$r.hidden=!0,Ea=0,document.body.classList.remove("hunting")}function vc(i,t){hi(),cr(!1),jc(i,t),jr.clear(),oe.clearCorridorSounds(),i==="dead"&&oe.collapse(),Qc(),document.pointerLockElement&&document.exitPointerLock()}function Ta(){le==="play"&&(oe.ambience(!1,0,!1,!1),hi(),cr(!1),jc("pause"),document.pointerLockElement&&document.exitPointerLock())}function th(i){mr=i,C0.setAttribute("aria-pressed",String(i))}function fs(i){ba=i,rs.setAttribute("aria-pressed",String(i))}function N0(){Me("floor-label").textContent=Ne?"ЭТАЖ":"ДВОР",Me("number").textContent=Ne?String(Ne).padStart(2,"0"):"—"}function eh(){Me("hunger").value=ai,Me("thirst").value=Bn}const Aa=mv(F0,bv,Ev);function Ra(){Aa.sync(Ii,ai,Bn)}function F0(i){le!=="play"||He||fn>0||sn>0||(le="bag",hi(),so.hidden=!0,document.pointerLockElement&&document.exitPointerLock(),Ra(),Aa.show(i),oe.ambience(!1,0,!1,!1),oe.backpack(!0))}function bv(){le!=="bag"||He||(Aa.hide(),le="play",so.hidden=!1,oe.backpack(!1),U0())}function Ev(i){if(le!=="bag"||He||!Ii[i])return;const t=Ii[i];({hunger:ai,thirst:Bn}=E0(Ii,i,ai,Bn)),eh(),Ra(),oe.found(),ri(t==="food"?"Вы поели.":"Вы выпили воду.",2)}function nh(i=null){He||es.page!=="home"||(Ae.fov=67,Ae.updateProjectionMatrix(),le!=="pause"&&(Qr=(i==null?void 0:i.seed)??crypto.getRandomValues(new Uint32Array(1))[0],ai=(i==null?void 0:i.hunger)??100,Bn=(i==null?void 0:i.thirst)??100,Ii=i?[...i.inventory]:Array(bi).fill(null),to=Ur=ua=ta=fn=sn=Qi=wi=0,I0.reset(),jr.clear(),Ne=0,Ei.hidden=!0,Nn=null,Qc(),Ra(),eh(),th(!1),fs(!1),i?xc(i.floor,i):(le!=="menu"&&qt.street(),ir.hide(),kt.x=0,kt.z=10.65,pn=0,ar=-.055,ri("Войдите в подъезд.",4))),hi(),le="play",dc.hidden=!0,so.hidden=!1,$r.hidden=!$e,N0(),cr(fn>0||sn>0),oe.start().catch(()=>{}),Sv(),U0())}function xc(i,t){Qc(),jr.clear(),oe.clearCorridorSounds(),wi=0,Ne=i,gc=!!t&&t.layout!==2;const e=i_(Qr,i,gc);qt.floor(e,Qr,i,t==null?void 0:t.searched);const n=e.cells[t?e.safe:e.start],s=!t&&e.safe>=0?n.links.indexOf(e.safe):n.links.findIndex(a=>a>=0),[r,o]=Ti[s];if(Object.assign(kt,Tn(n)),ar=0,pn=Math.atan2(-r,-o),t){for(const h of t.doors){const c=qt.doors.get(h);c&&qt.openDoor(c)}const a=qt.doors.get(e.safe);qt.openDoor(a),fa=bn=!0,pn+=Math.PI}ir.spawn(),fn=.43,cr(!0),N0(),ri(t?"Сохранение загружено.":i===1?"Фонарик поможет найти лестницу наверх.":"Этаж "+i,4.2)}function wv(){Qi=1.4,hi(),sr={layout:gc?void 0:2,seed:Qr,floor:Ne,hunger:ai,thirst:Bn,inventory:[...Ii],searched:[...qt.searched],doors:[...qt.doors.values()].filter(i=>i.open).map(i=>i.cell)};try{localStorage.setItem(T0,JSON.stringify(sr)),ri("Вы отдохнули. Игра сохранена.")}catch{ri("Вы отдохнули. Сохранение доступно до закрытия страницы.")}oe.safe()}function O0(){var i;if(!(le!=="play"||fn>0||sn>0||Qi>0||He)){if($e){$e=Hr=!1,$r.hidden=!0,oe.latch();return}if(Nn){if(Nn.kind==="entrance")(i=qt.entry)!=null&&i.openDoor()&&oe.entry();else if(Nn.kind==="door")qt.openDoor(Nn.door),oe.latch();else{const t=Nn.fixture;if(t.kind==="couch"){bn&&wv();return}if(t.kind==="hide"){$e=!0,Hr=ir.witnessedHiding(kt),pn+=Math.PI,ar=0,$r.hidden=!1,hi(),oe.latch(),Hr&&ri("Контролёр видел, где вы спрятались.",2.1);return}if(t.supply){const e=Ii.indexOf(null);if(e<0){ri("Нет свободной ячейки.");return}Ii[e]=t.supply,Ra(),ri(la(t.supply)+" в рюкзаке.",2.4),oe.found()}else oe.latch(),ri("Пусто.",1.75);qt.search(t)}Nn=null,Ei.hidden=!0}}}ya.addEventListener("click",()=>nh());Kc.addEventListener("click",()=>{sr&&nh(sr)});Ai(Me("pause"),Ta);Ai(C0,()=>{le==="play"&&!He&&th(!mr)});Ai(Ei,O0);Ai(rs,()=>{us.sprint==="toggle"&&le==="play"&&!He&&fs(!ba)});rs.addEventListener("pointerdown",i=>{us.sprint!=="hold"||le!=="play"||He||lr!==null||(lr=i.pointerId,document.pointerLockElement||rs.setPointerCapture(i.pointerId),fs(!0))});function ih(i){i.pointerId===lr&&(lr=null,fs(!1))}rs.addEventListener("pointerup",ih);rs.addEventListener("pointercancel",ih);rs.addEventListener("lostpointercapture",ih);window.addEventListener("keydown",i=>{if(!He){if(le==="bag")return Aa.key(i);if(le!=="play"){if(i.repeat||Me("screen-guide").open)return;i.code==="Escape"?(i.preventDefault(),es.page!=="home"?es.home():le==="pause"&&nh()):es.page==="home"&&i.code==="Enter"&&!(i.target instanceof HTMLButtonElement)&&ya.click();return}if(["KeyW","KeyA","KeyS","KeyD","KeyF","KeyE","Escape"].includes(i.code)&&i.preventDefault(),!i.repeat){if(i.code==="Escape"){Ta();return}us.sprint==="toggle"&&(i.code==="ShiftLeft"||i.code==="ShiftRight")&&!yn.has("ShiftLeft")&&!yn.has("ShiftRight")&&fs(!ba),i.code==="KeyE"&&O0(),i.code==="KeyF"&&th(!mr);const t=/^Digit([1-6])$/.exec(i.code);if(!i.metaKey&&!i.ctrlKey&&(t||i.code==="KeyI"||i.code==="KeyB")){i.preventDefault(),F0(t?Number(t[1])-1:void 0);return}}yn.add(i.code)}});window.addEventListener("keyup",i=>yn.delete(i.code));document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!Ui?Ta():document.pointerLockElement&&le!=="play"&&document.exitPointerLock()});document.addEventListener("pointerlockerror",()=>{kr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&Ta()});window.addEventListener("blur",hi);function z0(i,t,e){He||le!=="play"||fn>0||sn>0||$e||(pn-=i*e,ar=Qt.clamp(ar-t*e,-1.43,1.43))}Xn.domElement.addEventListener("pointerdown",()=>{Sa=!0});window.addEventListener("pointerup",()=>{Sa=!1});window.addEventListener("mousemove",i=>{(document.pointerLockElement===Xn.domElement||kr&&Sa)&&z0(i.movementX,i.movementY,.00235*us.mouse/100)});const os=Me("stick");function B0(i){const t=os.getBoundingClientRect(),e=t.width*.4;ts.set((i.clientX-t.left-t.width/2)/e,(i.clientY-t.top-t.height/2)/e).clampLength(0,1);const n=t.width*.25;os.firstElementChild.style.transform=`translate(${ts.x*n}px,${ts.y*n}px)`}os.addEventListener("pointerdown",i=>{He||le!=="play"||rr!==null||(rr=i.pointerId,document.pointerLockElement||os.setPointerCapture(i.pointerId),B0(i))});os.addEventListener("pointermove",i=>{i.pointerId===rr&&B0(i)});function Tv(i){i.pointerId===rr&&(rr=null,ts.set(0,0),os.firstElementChild.removeAttribute("style"))}for(const i of["pointerup","pointercancel","lostpointercapture"])os.addEventListener(i,Tv);const da=Me("look");let Mc=0,yc=0;da.addEventListener("pointerdown",i=>{He||le!=="play"||i.pointerType==="mouse"||or!==null||(or=i.pointerId,document.pointerLockElement||da.setPointerCapture(i.pointerId),Mc=i.clientX,yc=i.clientY)});da.addEventListener("pointermove",i=>{i.pointerId===or&&(z0(i.clientX-Mc,i.clientY-yc,.005*us.touch/100),Mc=i.clientX,yc=i.clientY)});for(const i of["pointerup","pointercancel","lostpointercapture"])da.addEventListener(i,t=>{t.pointerId===or&&(or=null)});function Av(){var n;if(Nn=null,Ei.hidden=!0,fn>0||sn>0)return;if($e){Ei.hidden=!1,Ei.querySelector("span").textContent="Выйти из укрытия";return}Ae.getWorldDirection(ha);let i=1/0,t="";function e(s,r,o,a,h,c=2.18){Lr.set(r,o,a).sub(Ae.position);const l=Lr.length();if(l>c)return;s.kind==="fixture"&&s.fixture.kind==="couch"&&(Lr.y=Math.min(0,Lr.y+.57));const u=Lr.normalize().dot(ha);if(u<.63)return;const d=bn?(1-u)*12+l*.09:l+(1-u)*2.1;d>=i||(i=d,Nn=s,t=h)}if(Ne){const s=qt.at(kt.x,kt.z);for(const r of qt.doors.values())!r.open&&!r.sealed&&Math.hypot(r.barrier.x-kt.x,r.barrier.z-kt.z)<2.4&&qt.clearLine(kt,r.barrier,r.cell)&&e({kind:"door",door:r},r.barrier.x,1.43,r.barrier.z,"Открыть дверь");for(const r of qt.fixtures)!qt.searched.has(r.id)&&qt.at(r.x,r.z)===s&&qt.clearLine(kt,r,-1,r.kind==="loose"?.32:0)&&e({kind:"fixture",fixture:r},r.x,r.y,r.z,r.label,r.kind==="couch"?2.42:2.15)}else{if((n=qt.entry)!=null&&n.open)return;e({kind:"entrance"},.16,1.31,.91,"Открыть дверь",2.45),e({kind:"entrance"},-.975,1.38,.94,"Нажать кнопку домофона",1.62)}Nn&&(Ei.querySelector("span").textContent=t,Ei.hidden=!1)}function Rv(i){const t=kt.x,e=kt.z,n=Number(yn.has("KeyW"))-Number(yn.has("KeyS"))-ts.y,s=Number(yn.has("KeyD"))-Number(yn.has("KeyA"))+ts.x,r=qt.stairPosition(kt.x,kt.z),o=ba||us.sprint==="hold"&&(yn.has("ShiftLeft")||yn.has("ShiftRight")),a=(r.y>0?o?2.22:1.64:o?3.6:2.24)*i/Math.max(1,Math.hypot(n,s));qt.move(kt,(-Math.sin(pn)*n+Math.cos(pn)*s)*a,(-Math.cos(pn)*n-Math.sin(pn)*s)*a),i>0&&(Ri.x=(kt.x-t)/i,Ri.z=(kt.z-e)/i);const h=Math.hypot(kt.x-t,kt.z-e);ji=o&&h>.008;const c=r.y>.1?.82:ji?1.1:1.23;Ur+=h,Ur>=c&&(Ur-=c,oe.step(ji,r.y>.1)),ua=Qt.damp(ua,h>.001?Math.sin(Ur/c*Math.PI*2)*(ji?.045:.018):0,9,i)}function qo(i){const t=i.x-kt.x,e=i.z-kt.z,n=Math.hypot(t,e);return n>.05?(Math.cos(pn)*t-Math.sin(pn)*e)/n:0}function Cv(i,t){var a;oe.trackCorridor(qo);const e=jr.update(i),n=qt.plan,s=n.cells[t],r=(s==null?void 0:s.kind)==="hall"&&!$e&&!eo;if(e&&r){const h=Math.hypot(kt.x-e.x,kt.z-e.z)<1.45;h&&(wi=.23),oe.plasterImpact(qo(e),h)}const o=I0.update(i,r,Math.hypot(Ri.x,Ri.z)>.45,mr,Ea);if(o)if(o==="plaster"){let h={...kt};for(const c of[.56,.33,.16]){const l={x:kt.x+Ri.x*c,z:kt.z+Ri.z*c};if(((a=n.cells[qt.at(l.x,l.z)])==null?void 0:a.kind)==="hall"&&!qt.solid(l.x,l.z,.39)&&qt.clearLine(kt,l)){h=l;break}}jr.drop(h),oe.corridorEvent(o,qo(h))}else{const h=s.links.filter(u=>u>=0&&n.cells[u].kind==="hall"),c=h[Math.floor(Math.random()*h.length)],l=Tn(c!==void 0?n.cells[c]:s);oe.corridorEvent(o,qo(l)*.83,l)}}function Pv(i){const t=qt.plan,e=qt.at(kt.x,kt.z),n=qt.doors.get(t.safe),s=e>=0&&e===t.safe;s&&!bn&&(fa=!0,oe.safe()),!s&&fa&&(n!=null&&n.open)&&(n.barrier.hx<n.barrier.hz?Math.abs(kt.x-n.barrier.x):Math.abs(kt.z-n.barrier.z))>.39&&(qt.sealDoor(n.cell),ir.giveSpace(),oe.latch()),bn=s,qt.animate(i,e),!bn&&qt.rats.update(to,kt,(a,h)=>qt.clearLine(a,h))&&oe.rat();const r=qt.stairPosition(kt.x,kt.z).y,o=ir.update(i,{...kt,safe:bn||r>1.4,torch:mr,running:ji,concealed:$e&&!Hr,torsoY:r+($e?1.21:1.48)});if(eo=o.hunting,Ea=o.threat,document.body.classList.toggle("hunting",eo),o.scream&&oe.scream(),o.grabStarted&&oe.grab(),o.caught){vc("dead","Контролёр схватил вас.");return}Cv(i,e),!bn&&(ai=Math.max(0,ai-i*.205),Bn=Math.max(0,Bn-i*.268),ta=Math.max(0,ta+(ai===0||Bn===0?i:-2*i)),ta>23&&vc("dead",Bn===0?"Вы выбились из сил от жажды.":"Вы выбились из сил от голода."),eh())}function Lv(){qt.street(!0),ir.hide(),Ae.position.set(0,1.74,-4.66),Ae.lookAt(-.42,1.44,-20),vc("complete")}function Iv(i,t){_l=Qt.clamp(_l+(es.page==="settings"?1:-1)*t/1.32,0,1);const e=Qt.smootherstep(_l,0,1),n=(o,a)=>Qt.lerp(o,a,e),s=Math.sin(i/7150),r=Math.atan(.44*Ae.aspect*Math.tan(25*Math.PI/180));Ae.fov=n(67,50),Ae.position.set(n(-9.45,4.4),n(1.05,1.27),n(7.7,9.6)),Ae.rotation.set(n(1.09,.071)+.002*s,n(.025,r-.38)-.17*Math.sin(e*Math.PI)+.005*s,0,"YXZ"),Ae.updateProjectionMatrix()}qt.street();jc("menu");function ea(i){var o,a,h,c;const t=Math.max(0,(i-Du)/1e3),e=Math.min(t,.05);if(Du=i,He){oe.ambience(!1,0,!1,!1),requestAnimationFrame(ea);return}if(le==="bag"){_c&&(Xn.render(dn,Ae),_c=!1),requestAnimationFrame(ea);return}if((le==="menu"||le==="play")&&((o=qt.entry)==null||o.animate(e),(a=qt.bench)==null||a.animate(e)),le==="menu")Iv(i,Math.min(.18,t));else if(le==="play"&&(to+=e,sn>0?(sn=Math.max(0,sn-e),sn||xc(1)):fn>0?(fn=Math.max(0,fn-e),fn||cr(!1)):(ji=!1,Ri.x=Ri.z=0,wi=Math.max(0,wi-e),Qi>0?Qi=Math.max(0,Qi-e):$e||Rv(e),Ne&&Pv(e)),le==="play")){const l=qt.stairPosition(kt.x,kt.z);if(Ne&&l.complete?(oe.latch(),Ne===oa?Lv():xc(Ne+1)):!Ne&&!sn&&qt.entered(kt.x,kt.z)&&(sn=.47,hi(),cr(!0)),so.hidden===!1){const u=$e?.29:.49*Math.sin(Math.PI*Qi/1.4),d=!Ne&&Math.abs(kt.x)<2.1?.12*(1-Qt.smoothstep(kt.z,2.5,3)):0;Ae.position.set(kt.x,1.61+d+qt.stairPosition(kt.x,kt.z).y+ua-u,kt.z);const f=wi>0?Math.sin(wi*47)*wi*.12:0;Ae.rotation.set(ar+f,pn,f*.66,"YXZ"),Av()}to>D0&&(R0.textContent="")}const n=le==="play"&&!fn&&!sn,s=Ne===0||le==="complete";dn.background=Ne?s?$c:Mv:xv,pc.color.copy(dn.background),pc.density=Ne?s?.026:.072:.021,L0.intensity=Ne?s?.96:bn?.53:.12:.74,mc.intensity=s?0:.26,mc.position.copy(Ae.position),ii.visible=mr&&n&&!$e,ii.visible&&(Ae.getWorldDirection(ha),ii.position.copy(Ae.position),ii.position.y-=.105,ii.target.position.copy(ii.position).add(ha));const r=!$e&&((c=(h=qt.plan)==null?void 0:h.cells[qt.at(kt.x,kt.z)])==null?void 0:c.kind)==="hall";oe.ambience(n&&!s,Ea,eo,bn,r),Xn.render(dn,Ae),requestAnimationFrame(ea)}requestAnimationFrame(ea);
