var gf=Object.defineProperty;var _f=(s,t,e)=>t in s?gf(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var q=(s,t,e)=>_f(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nc="179",vf=0,wh=1,xf=2,t0=1,Mf=2,ri=3,Ui=0,qe=1,ke=2,Pi=0,Zs=1,Dl=2,Th=3,Ah=4,yf=5,$i=100,Sf=101,bf=102,Ef=103,wf=104,Tf=200,Af=201,Rf=202,Cf=203,Ul=204,Nl=205,Pf=206,Lf=207,If=208,Df=209,Uf=210,Nf=211,Ff=212,Of=213,zf=214,Fl=0,Ol=1,zl=2,er=3,Bl=4,kl=5,Hl=6,Vl=7,e0=0,Bf=1,kf=2,Li=0,Hf=1,Vf=2,Gf=3,n0=4,Wf=5,Xf=6,qf=7,i0=300,nr=301,ir=302,Gl=303,Wl=304,wa=306,sr=1e3,ts=1001,Xl=1002,Ne=1003,Yf=1004,mo=1005,An=1006,Xa=1007,ai=1008,qn=1009,s0=1010,r0=1011,jr=1012,Fc=1013,os=1014,Bn=1015,ho=1016,Oc=1017,zc=1018,Qr=1020,o0=35902,a0=1021,l0=1022,Rn=1023,to=1026,eo=1027,Bc=1028,kc=1029,c0=1030,Hc=1031,Vc=1033,ia=33776,sa=33777,ra=33778,oa=33779,ql=35840,Yl=35841,Zl=35842,Jl=35843,Kl=36196,$l=37492,jl=37496,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,aa=36492,dc=36494,pc=36495,h0=36283,mc=36284,gc=36285,_c=36286,Zf=3200,Jf=3201,u0=0,Kf=1,Mi="",Ce="srgb",rr="srgb-linear",fa="linear",ue="srgb",xs=7680,Rh=519,$f=512,jf=513,Qf=514,f0=515,td=516,ed=517,nd=518,id=519,vc=35044,Gc=35048,Ch="300 es",kn=2e3,da=2001;class _r{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ph=1234567;const Wr=Math.PI/180,or=180/Math.PI;function Vn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Wc(s,t){return(s%t+t)%t}function sd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function rd(s,t,e){return s!==t?(e-s)/(t-s):0}function Xr(s,t,e){return(1-e)*s+e*t}function od(s,t,e,n){return Xr(s,t,1-Math.exp(-e*n))}function ad(s,t=1){return t-Math.abs(Wc(s,t*2)-t)}function ld(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function cd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function hd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ud(s,t){return s+Math.random()*(t-s)}function fd(s){return s*(.5-Math.random())}function dd(s){s!==void 0&&(Ph=s);let t=Ph+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pd(s){return s*Wr}function md(s){return s*or}function gd(s){return(s&s-1)===0&&s!==0}function _d(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xd(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),c=r((t+n)/2),l=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*l,h*u,h*d,a*c);break;case"YZY":s.set(h*d,a*l,h*u,a*c);break;case"ZXZ":s.set(h*u,h*d,a*l,a*c);break;case"XZX":s.set(a*l,h*g,h*f,a*c);break;case"YXY":s.set(h*f,a*l,h*g,a*c);break;case"ZYZ":s.set(h*g,h*f,a*l,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function le(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Yt={DEG2RAD:Wr,RAD2DEG:or,generateUUID:Vn,clamp:te,euclideanModulo:Wc,mapLinear:sd,inverseLerp:rd,lerp:Xr,damp:od,pingpong:ad,smoothstep:ld,smootherstep:cd,randInt:hd,randFloat:ud,randFloatSpread:fd,seededRandom:dd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:_d,floorPowerOfTwo:vd,setQuaternionFromProperEuler:xd,normalize:le,denormalize:Tn};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ni{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let h=n[i+0],c=n[i+1],l=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=h,t[e+1]=c,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||h!==d||c!==f||l!==g){let m=1-a;const p=h*d+c*f+l*g+u*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),w=Math.atan2(E,p*M);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const v=a*M;if(h=h*m+d*v,c=c*m+f*v,l=l*m+g*v,u=u*m+_*v,m===1-a){const E=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=E,c*=E,l*=E,u*=E}}t[e]=h,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],h=n[i+1],c=n[i+2],l=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+l*u+h*f-c*d,t[e+1]=h*g+l*d+c*u-a*f,t[e+2]=c*g+l*f+a*d-h*u,t[e+3]=l*g-a*u-h*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(n/2),l=a(i/2),u=a(r/2),d=h(n/2),f=h(i/2),g=h(r/2);switch(o){case"XYZ":this._x=d*l*u+c*f*g,this._y=c*f*u-d*l*g,this._z=c*l*g+d*f*u,this._w=c*l*u-d*f*g;break;case"YXZ":this._x=d*l*u+c*f*g,this._y=c*f*u-d*l*g,this._z=c*l*g-d*f*u,this._w=c*l*u+d*f*g;break;case"ZXY":this._x=d*l*u-c*f*g,this._y=c*f*u+d*l*g,this._z=c*l*g+d*f*u,this._w=c*l*u-d*f*g;break;case"ZYX":this._x=d*l*u-c*f*g,this._y=c*f*u+d*l*g,this._z=c*l*g-d*f*u,this._w=c*l*u+d*f*g;break;case"YZX":this._x=d*l*u+c*f*g,this._y=c*f*u+d*l*g,this._z=c*l*g-d*f*u,this._w=c*l*u-d*f*g;break;case"XZY":this._x=d*l*u-c*f*g,this._y=c*f*u-d*l*g,this._z=c*l*g+d*f*u,this._w=c*l*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],h=e[9],c=e[2],l=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-h)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(l-h)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(h+l)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,h=e._y,c=e._z,l=e._w;return this._x=n*l+o*a+i*c-r*h,this._y=i*l+o*h+r*a-n*c,this._z=r*l+o*c+n*h-i*a,this._w=o*l-n*a-i*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(h),l=Math.atan2(c,a),u=Math.sin((1-e)*l)/c,d=Math.sin(e*l)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*i-a*n),l=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+h*c+o*u-a*l,this.y=n+h*l+a*c-r*u,this.z=i+h*u+r*l-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=i*h-r*a,this.y=r*o-n*h,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qa=new L,Lh=new Ni;class Kt{constructor(t,e,n,i,r,o,a,h,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,h,c)}set(t,e,n,i,r,o,a,h,c){const l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],x=i[4],v=i[7],E=i[2],w=i[5],A=i[8];return r[0]=o*_+a*M+h*E,r[3]=o*m+a*x+h*w,r[6]=o*p+a*v+h*A,r[1]=c*_+l*M+u*E,r[4]=c*m+l*x+u*w,r[7]=c*p+l*v+u*A,r[2]=d*_+f*M+g*E,r[5]=d*m+f*x+g*w,r[8]=d*p+f*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],l=t[8];return e*o*l-e*a*c-n*r*l+n*a*h+i*r*c-i*o*h}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],l=t[8],u=l*o-a*c,d=a*h-l*r,f=c*r-o*h,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-l*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(l*e-i*h)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*h-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+t,-i*c,i*h,-i*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ya=new Kt;function d0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function no(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Md(){const s=no("canvas");return s.style.display="block",s}const Ih={};function Js(s){s in Ih||(Ih[s]=!0,console.warn(s))}function yd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Dh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sd(){const s={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rr]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),s}const se=Sd();function ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ms;class bd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=no("canvas")),Ms.width=t.width,Ms.height=t.height;const i=Ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=no("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ed=0;class Xc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Za(i[o].image)):r.push(Za(i[o]))}else r=Za(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Za(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wd=0;const Ja=new L;class Fe extends _r{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=ts,i=ts,r=An,o=ai,a=Rn,h=qn,c=Fe.DEFAULT_ANISOTROPY,l=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Vn(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ja).x}get height(){return this.source.getSize(Ja).y}get depth(){return this.source.getSize(Ja).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==i0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=i0;Fe.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const h=t.elements,c=h[0],l=h[4],u=h[8],d=h[1],f=h[5],g=h[9],_=h[2],m=h[6],p=h[10];if(Math.abs(l-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,E=(p+1)/2,w=(l+d)/4,A=(u+_)/4,R=(g+m)/4;return x>v&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=A/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=R/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=R/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-l)*(d-l));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-l)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Td extends _r{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Fe(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Xc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class as extends Td{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class p0 extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ad extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ds{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),_o.subVectors(this.max,wr),ys.subVectors(t.a,wr),Ss.subVectors(t.b,wr),bs.subVectors(t.c,wr),fi.subVectors(Ss,ys),di.subVectors(bs,Ss),Bi.subVectors(ys,bs);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Bi.z,Bi.y,fi.z,0,-fi.x,di.z,0,-di.x,Bi.z,0,-Bi.x,-fi.y,fi.x,0,-di.y,di.x,0,-Bi.y,Bi.x,0];return!Ka(e,ys,Ss,bs,_o)||(e=[1,0,0,0,1,0,0,0,1],!Ka(e,ys,Ss,bs,_o))?!1:(vo.crossVectors(fi,di),e=[vo.x,vo.y,vo.z],Ka(e,ys,Ss,bs,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const jn=[new L,new L,new L,new L,new L,new L,new L,new L],vn=new L,go=new ds,ys=new L,Ss=new L,bs=new L,fi=new L,di=new L,Bi=new L,wr=new L,_o=new L,vo=new L,ki=new L;function Ka(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ki.fromArray(s,r);const a=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),h=t.dot(ki),c=e.dot(ki),l=n.dot(ki);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>a)return!1}return!0}const Rd=new ds,Tr=new L,$a=new L;class vr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);const e=Tr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add($a)),this.expandByPoint(Tr.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Qn=new L,ja=new L,xo=new L,pi=new L,Qa=new L,Mo=new L,tl=new L;class Cd{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ja.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(ja);const r=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=pi.dot(this.direction),h=-pi.dot(xo),c=pi.lengthSq(),l=Math.abs(1-o*o);let u,d,f,g;if(l>0)if(u=o*h-a,d=o*a-h,g=r*l,u>=0)if(d>=-g)if(d<=g){const _=1/l;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*h)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*h)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*h)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-h),r),f=-u*u+d*(d+2*h)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-h),r),f=-u*u+d*(d+2*h)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ja).addScaledVector(xo,d),f}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,h;const c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),n>h||a>i)||((a>n||n!==n)&&(n=a),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,i,r){Qa.subVectors(e,t),Mo.subVectors(n,t),tl.crossVectors(Qa,Mo);let o=this.direction.dot(tl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);const h=a*this.direction.dot(Mo.crossVectors(pi,Mo));if(h<0)return null;const c=a*this.direction.dot(Qa.cross(pi));if(c<0||h+c>o)return null;const l=-a*pi.dot(tl);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,i,r,o,a,h,c,l,u,d,f,g,_,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,h,c,l,u,d,f,g,_,m)}set(t,e,n,i,r,o,a,h,c,l,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=h,p[2]=c,p[6]=l,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(i),c=Math.sin(i),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*l,f=o*u,g=a*l,_=a*u;e[0]=h*l,e[4]=-h*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*h,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*h}else if(t.order==="YXZ"){const d=h*l,f=h*u,g=c*l,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*h}else if(t.order==="ZXY"){const d=h*l,f=h*u,g=c*l,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*l,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){const d=o*l,f=o*u,g=a*l,_=a*u;e[0]=h*l,e[4]=g*c-f,e[8]=d*c+_,e[1]=h*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){const d=o*h,f=o*c,g=a*h,_=a*c;e[0]=h*l,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-c*l,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*h,f=o*c,g=a*h,_=a*c;e[0]=h*l,e[4]=-u,e[8]=c*l,e[1]=d*u+_,e[5]=o*l,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*l,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pd,t,Ld)}lookAt(t,e,n){const i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),mi.crossVectors(n,tn),mi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),mi.crossVectors(n,tn)),mi.normalize(),yo.crossVectors(tn,mi),i[0]=mi.x,i[4]=yo.x,i[8]=tn.x,i[1]=mi.y,i[5]=yo.y,i[9]=tn.y,i[2]=mi.z,i[6]=yo.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],x=n[7],v=n[11],E=n[15],w=i[0],A=i[4],R=i[8],y=i[12],S=i[1],C=i[5],N=i[9],z=i[13],H=i[2],W=i[6],I=i[10],U=i[14],F=i[3],$=i[7],Z=i[11],et=i[15];return r[0]=o*w+a*S+h*H+c*F,r[4]=o*A+a*C+h*W+c*$,r[8]=o*R+a*N+h*I+c*Z,r[12]=o*y+a*z+h*U+c*et,r[1]=l*w+u*S+d*H+f*F,r[5]=l*A+u*C+d*W+f*$,r[9]=l*R+u*N+d*I+f*Z,r[13]=l*y+u*z+d*U+f*et,r[2]=g*w+_*S+m*H+p*F,r[6]=g*A+_*C+m*W+p*$,r[10]=g*R+_*N+m*I+p*Z,r[14]=g*y+_*z+m*U+p*et,r[3]=M*w+x*S+v*H+E*F,r[7]=M*A+x*C+v*W+E*$,r[11]=M*R+x*N+v*I+E*Z,r[15]=M*y+x*z+v*U+E*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],h=t[9],c=t[13],l=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*h*u-i*c*u-r*a*d+n*c*d+i*a*f-n*h*f)+_*(+e*h*f-e*c*d+r*o*d-i*o*f+i*c*l-r*h*l)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*l-n*c*l)+p*(-i*a*l-e*h*u+e*a*d+i*o*u-n*o*d+n*h*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*c-_*d*c+_*h*f-a*m*f-u*h*p+a*d*p,x=g*d*c-l*m*c-g*h*f+o*m*f+l*h*p-o*d*p,v=l*_*c-g*u*c+g*a*f-o*_*f-l*a*p+o*u*p,E=g*u*h-l*_*h-g*a*d+o*_*d+l*a*m-o*u*m,w=e*M+n*x+i*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=M*A,t[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(a*m*r-_*h*r+_*i*c-n*m*c-a*i*p+n*h*p)*A,t[3]=(u*h*r-a*d*r-u*i*c+n*d*c+a*i*f-n*h*f)*A,t[4]=x*A,t[5]=(l*m*r-g*d*r+g*i*f-e*m*f-l*i*p+e*d*p)*A,t[6]=(g*h*r-o*m*r-g*i*c+e*m*c+o*i*p-e*h*p)*A,t[7]=(o*d*r-l*h*r+l*i*c-e*d*c-o*i*f+e*h*f)*A,t[8]=v*A,t[9]=(g*u*r-l*_*r-g*n*f+e*_*f+l*n*p-e*u*p)*A,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(l*a*r-o*u*r-l*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=E*A,t[13]=(l*_*i-g*u*i+g*n*d-e*_*d-l*n*m+e*u*m)*A,t[14]=(g*a*i-o*_*i-g*n*h+e*_*h+o*n*m-e*a*m)*A,t[15]=(o*u*i-l*a*i+l*n*h-e*u*h-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-i*h,c*h+i*a,0,c*a+i*h,l*a+n,l*h-i*o,0,c*h-i*a,l*h+i*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,c=r+r,l=o+o,u=a+a,d=r*c,f=r*l,g=r*u,_=o*l,m=o*u,p=a*u,M=h*c,x=h*l,v=h*u,E=n.x,w=n.y,A=n.z;return i[0]=(1-(_+p))*E,i[1]=(f+v)*E,i[2]=(g-x)*E,i[3]=0,i[4]=(f-v)*w,i[5]=(1-(d+p))*w,i[6]=(m+M)*w,i[7]=0,i[8]=(g+x)*A,i[9]=(m-M)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Es.set(i[0],i[1],i[2]).length();const o=Es.set(i[4],i[5],i[6]).length(),a=Es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],xn.copy(this);const c=1/r,l=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=l,xn.elements[5]*=l,xn.elements[6]*=l,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=kn,h=!1){const c=this.elements,l=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,_;if(h)g=r/(o-r),_=o*r/(o-r);else if(a===kn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===da)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=kn,h=!1){const c=this.elements,l=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,_;if(h)g=1/(o-r),_=o/(o-r);else if(a===kn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===da)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Es=new L,xn=new ce,Pd=new L(0,0,0),Ld=new L(1,1,1),mi=new L,yo=new L,tn=new L,Nh=new ce,Fh=new Ni;class Ln{constructor(t=0,e=0,n=0,i=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],h=i[1],c=i[5],l=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class m0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Id=0;const Oh=new L,ws=new Ni,ti=new ce,So=new L,Ar=new L,Dd=new L,Ud=new Ni,zh=new L(1,0,0),Bh=new L(0,1,0),kh=new L(0,0,1),Hh={type:"added"},Nd={type:"removed"},Ts={type:"childadded",child:null},el={type:"childremoved",child:null};class ge extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new L,e=new Ln,n=new Ni,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new Kt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new m0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(zh,t)}rotateY(t){return this.rotateOnAxis(Bh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Oh.copy(t).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zh,t)}translateY(t){return this.translateOnAxis(Bh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ar,So,this.up):ti.lookAt(So,Ar,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),ws.setFromRotationMatrix(ti),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nd),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){const u=h[c];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(t.materials,this.material[h]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];i.animations.push(r(t.animations,h))}}if(e){const a=o(t.geometries),h=o(t.materials),c=o(t.textures),l=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const h=[];for(const c in a){const l=a[c];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ge.DEFAULT_UP=new L(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new L,ei=new L,nl=new L,ni=new L,As=new L,Rs=new L,Vh=new L,il=new L,sl=new L,rl=new L,ol=new fe,al=new fe,ll=new fe;class pn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mn.subVectors(t,e),i.cross(Mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Mn.subVectors(i,e),ei.subVectors(n,e),nl.subVectors(t,e);const o=Mn.dot(Mn),a=Mn.dot(ei),h=Mn.dot(nl),c=ei.dot(ei),l=ei.dot(nl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*h-a*l)*d,g=(o*l-a*h)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,i,r,o,a,h){return this.getBarycoord(t,e,n,i,ni)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ni.x),h.addScaledVector(o,ni.y),h.addScaledVector(a,ni.z),h)}static getInterpolatedAttribute(t,e,n,i,r,o){return ol.setScalar(0),al.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(t,e),al.fromBufferAttribute(t,n),ll.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ol,r.x),o.addScaledVector(al,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(t,e,n,i){return Mn.subVectors(n,e),ei.subVectors(t,e),Mn.cross(ei).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Mn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;As.subVectors(i,n),Rs.subVectors(r,n),il.subVectors(t,n);const h=As.dot(il),c=Rs.dot(il);if(h<=0&&c<=0)return e.copy(n);sl.subVectors(t,i);const l=As.dot(sl),u=Rs.dot(sl);if(l>=0&&u<=l)return e.copy(i);const d=h*u-l*c;if(d<=0&&h>=0&&l<=0)return o=h/(h-l),e.copy(n).addScaledVector(As,o);rl.subVectors(t,r);const f=As.dot(rl),g=Rs.dot(rl);if(g>=0&&f<=g)return e.copy(r);const _=f*c-h*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Rs,a);const m=l*g-f*u;if(m<=0&&u-l>=0&&f-g>=0)return Vh.subVectors(r,i),a=(u-l)/(u-l+(f-g)),e.copy(i).addScaledVector(Vh,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},bo={h:0,s:0,l:0};function cl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=Wc(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cl(o,r,t+1/3),this.g=cl(o,r,t),this.b=cl(o,r,t-1/3)}return se.colorSpaceToWorking(this,i),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=g0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return se.workingToColorSpace(ze.copy(this),t),Math.round(te(ze.r*255,0,255))*65536+Math.round(te(ze.g*255,0,255))*256+Math.round(te(ze.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(ze.copy(this),e);const n=ze.r,i=ze.g,r=ze.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let h,c;const l=(a+o)/2;if(a===o)h=0,c=0;else{const u=o-a;switch(c=l<=.5?u/(o+a):u/(2-o-a),o){case n:h=(i-r)/u+(i<r?6:0);break;case i:h=(r-n)/u+2;break;case r:h=(n-i)/u+4;break}h/=6}return t.h=h,t.s=c,t.l=l,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ce){se.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,i=ze.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(bo);const n=Xr(gi.h,bo.h,e),i=Xr(gi.s,bo.s,e),r=Xr(gi.l,bo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Zt;Zt.NAMES=g0;let Fd=0;class xr extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=Zs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Nl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ul&&(n.blendSrc=this.blendSrc),this.blendDst!==Nl&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class In extends xr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=e0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new L,Eo=new rt;let Od=0;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vc&&(t.usage=this.usage),t}}class _0 extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class v0 extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jt extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zd=0;const hn=new ce,hl=new ge,Cs=new L,en=new ds,Rr=new ds,De=new L;class Ae extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d0(t)?v0:_0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return hl.lookAt(t),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(en.min,Rr.min),en.expandByPoint(De),De.addVectors(en.max,Rr.max),en.expandByPoint(De)):(en.expandByPoint(Rr.min),en.expandByPoint(Rr.max))}en.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],h=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)De.fromBufferAttribute(a,c),h&&(Cs.fromBufferAttribute(t,c),De.add(Cs)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let R=0;R<n.count;R++)a[R]=new L,h[R]=new L;const c=new L,l=new L,u=new L,d=new rt,f=new rt,g=new rt,_=new L,m=new L;function p(R,y,S){c.fromBufferAttribute(n,R),l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),l.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(l).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(l,-g.x).multiplyScalar(C),a[R].add(_),a[y].add(_),a[S].add(_),h[R].add(m),h[y].add(m),h[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,y=M.length;R<y;++R){const S=M[R],C=S.start,N=S.count;for(let z=C,H=C+N;z<H;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new L,v=new L,E=new L,w=new L;function A(R){E.fromBufferAttribute(i,R),w.copy(E);const y=a[R];x.copy(y),x.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(w,y);const C=v.dot(h[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,y=M.length;R<y;++R){const S=M[R],C=S.start,N=S.count;for(let z=C,H=C+N;z<H;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,o=new L,a=new L,h=new L,c=new L,l=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),l.subVectors(o,r),u.subVectors(i,r),l.cross(u),a.fromBufferAttribute(n,g),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(l),h.add(l),c.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),u.subVectors(i,r),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,h){const c=a.array,l=a.itemSize,u=a.normalized,d=new c.constructor(h.length*l);let f=0,g=0;for(let _=0,m=h.length;_<m;_++){a.isInterleavedBufferAttribute?f=h[_]*a.data.stride+a.offset:f=h[_]*l;for(let p=0;p<l;p++)d[g++]=c[f++]}return new Ye(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,i=this.attributes;for(const a in i){const h=i[a],c=t(h,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const h=[],c=r[a];for(let l=0,u=c.length;l<u;l++){const d=c[l],f=t(d,n);h.push(f)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const h in n){const c=n[h];t.data.attributes[h]=c.toJSON(t.data)}const i={};let r=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],l=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];l.push(f.toJSON(t.data))}l.length>0&&(i[h]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const l=i[c];this.setAttribute(c,l.clone(e))}const r=t.morphAttributes;for(const c in r){const l=[],u=r[c];for(let d=0,f=u.length;d<f;d++)l.push(u[d].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,l=o.length;c<l;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gh=new ce,Hi=new Cd,wo=new vr,Wh=new L,To=new L,Ao=new L,Ro=new L,ul=new L,Co=new L,Xh=new L,Po=new L;class Gt extends ge{constructor(t=new Ae,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let h=0,c=r.length;h<c;h++){const l=a[h],u=r[h];l!==0&&(ul.fromBufferAttribute(u,t),o?Co.addScaledVector(ul,l):Co.addScaledVector(ul.sub(e),l))}e.add(Co)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(wo.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(wo,Wh)===null||Hi.origin.distanceToSquared(Wh)>(t.far-t.near)**2))&&(Gh.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=x;v<E;v+=3){const w=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);i=Lo(this,p,t,n,c,l,u,w,A,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);i=Lo(this,o,t,n,c,l,u,M,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(h.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=x;v<E;v+=3){const w=v,A=v+1,R=v+2;i=Lo(this,p,t,n,c,l,u,w,A,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(h.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,x=m+1,v=m+2;i=Lo(this,o,t,n,c,l,u,M,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Bd(s,t,e,n,i,r,o,a){let h;if(t.side===qe?h=n.intersectTriangle(o,r,i,!0,a):h=n.intersectTriangle(i,r,o,t.side===Ui,a),h===null)return null;Po.copy(a),Po.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:s}}function Lo(s,t,e,n,i,r,o,a,h,c){s.getVertexPosition(a,To),s.getVertexPosition(h,Ao),s.getVertexPosition(c,Ro);const l=Bd(s,t,e,n,To,Ao,Ro,Xh);if(l){const u=new L;pn.getBarycoord(Xh,To,Ao,Ro,u),i&&(l.uv=pn.getInterpolatedAttribute(i,a,h,c,u,new rt)),r&&(l.uv1=pn.getInterpolatedAttribute(r,a,h,c,u,new rt)),o&&(l.normal=pn.getInterpolatedAttribute(o,a,h,c,u,new L),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:h,c,normal:new L,materialIndex:0};pn.getNormal(To,Ao,Ro,d.normal),l.face=d,l.barycoord=u}return l}class ui extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const h=[],c=[],l=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(h),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(u,2));function g(_,m,p,M,x,v,E,w,A,R,y){const S=v/A,C=E/R,N=v/2,z=E/2,H=w/2,W=A+1,I=R+1;let U=0,F=0;const $=new L;for(let Z=0;Z<I;Z++){const et=Z*C-z;for(let ot=0;ot<W;ot++){const It=ot*S-N;$[_]=It*M,$[m]=et*x,$[p]=H,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=w>0?1:-1,l.push($.x,$.y,$.z),u.push(ot/A),u.push(1-Z/R),U+=1}}for(let Z=0;Z<R;Z++)for(let et=0;et<A;et++){const ot=d+et+W*Z,It=d+et+W*(Z+1),Tt=d+(et+1)+W*(Z+1),K=d+(et+1)+W*Z;h.push(ot,It,K),h.push(It,Tt,K),F+=6}a.addGroup(f,F,y),f+=F,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ar(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){const t={};for(let e=0;e<s.length;e++){const n=ar(s[e]);for(const i in n)t[i]=n[i]}return t}function kd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function x0(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Hd={clone:ar,merge:We};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends xr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=Gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class M0 extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new L,qh=new rt,Yh=new rt;class Xe extends M0{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,qh,Yh),e.subVectors(Yh,qh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/h,e-=o.offsetY*n/c,i*=o.width/h,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ps=-90,Ls=1;class Wd extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xe(Ps,Ls,t,e);i.layers=this.layers,this.add(i);const r=new Xe(Ps,Ls,t,e);r.layers=this.layers,this.add(r);const o=new Xe(Ps,Ls,t,e);o.layers=this.layers,this.add(o);const a=new Xe(Ps,Ls,t,e);a.layers=this.layers,this.add(a);const h=new Xe(Ps,Ls,t,e);h.layers=this.layers,this.add(h);const c=new Xe(Ps,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,h]=e;for(const c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,c,l]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,h),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,l),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class y0 extends Fe{constructor(t=[],e=nr,n,i,r,o,a,h,c,l){super(t,e,n,i,r,o,a,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xd extends as{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new y0(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ui(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Pi});r.uniforms.tEquirect.value=e;const o=new Gt(i,r),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=An),new Wd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Me extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qd={type:"move"};class fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=l.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return a!==null&&(a.visible=i!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class qc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new qc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class S0 extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new L;class pa{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new pa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class b0 extends xr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Is;const Cr=new L,Ds=new L,Us=new L,Ns=new rt,Pr=new rt,E0=new ce,Io=new L,Lr=new L,Do=new L,Zh=new rt,dl=new rt,Jh=new rt;class w0 extends ge{constructor(t=new b0){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yd(e,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new pa(n,3,0,!1)),Is.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=Is,this.material=t,this.center=new rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),E0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Us.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Uo(Io.set(-.5,-.5,0),Us,o,Ds,i,r),Uo(Lr.set(.5,-.5,0),Us,o,Ds,i,r),Uo(Do.set(.5,.5,0),Us,o,Ds,i,r),Zh.set(0,0),dl.set(1,0),Jh.set(1,1);let a=t.ray.intersectTriangle(Io,Lr,Do,!1,Cr);if(a===null&&(Uo(Lr.set(-.5,.5,0),Us,o,Ds,i,r),dl.set(0,1),a=t.ray.intersectTriangle(Io,Do,Lr,!1,Cr),a===null))return;const h=t.ray.origin.distanceTo(Cr);h<t.near||h>t.far||e.push({distance:h,point:Cr.clone(),uv:pn.getInterpolation(Cr,Io,Lr,Do,Zh,dl,Jh,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Uo(s,t,e,n,i,r){Ns.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Pr.x=r*Ns.x-i*Ns.y,Pr.y=i*Ns.x+r*Ns.y):Pr.copy(Ns),s.copy(t),s.x+=Pr.x,s.y+=Pr.y,s.applyMatrix4(E0)}class Yc extends Fe{constructor(t=null,e=1,n=1,i,r,o,a,h,c=Ne,l=Ne,u,d){super(null,o,a,h,c,l,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kh extends Ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fs=new ce,$h=new ce,No=[],jh=new ds,Zd=new ce,Ir=new Gt,Dr=new vr;class hi extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),jh.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(jh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Dr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fs),$h.multiplyMatrices(n,Fs),Ir.matrixWorld=$h,Ir.raycast(t,No);for(let o=0,a=No.length;o<a;o++){const h=No[o];h.instanceId=r,h.object=this,e.push(h)}No.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yc(new Float32Array(i*this.count),i,this.count,Bc,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,h=i*t;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pl=new L,Jd=new L,Kd=new Kt;class qi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=pl.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Kd.getNormalMatrix(t),i=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vi=new vr,$d=new rt(.5,.5),Fo=new L;class Zc{constructor(t=new qi,e=new qi,n=new qi,i=new qi,r=new qi,o=new qi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],c=r[3],l=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],x=r[13],v=r[14],E=r[15];if(i[0].setComponents(c-o,f-l,p-g,E-M).normalize(),i[1].setComponents(c+o,f+l,p+g,E+M).normalize(),i[2].setComponents(c+a,f+u,p+_,E+x).normalize(),i[3].setComponents(c-a,f-u,p-_,E-x).normalize(),n)i[4].setComponents(h,d,m,v).normalize(),i[5].setComponents(c-h,f-d,p-m,E-v).normalize();else if(i[4].setComponents(c-h,f-d,p-m,E-v).normalize(),e===kn)i[5].setComponents(c+h,f+d,p+m,E+v).normalize();else if(e===da)i[5].setComponents(h,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);const e=$d.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Fo.x=i.normal.x>0?t.max.x:t.min.x,Fo.y=i.normal.y>0?t.max.y:t.min.y,Fo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ps extends Fe{constructor(t,e,n,i,r,o,a,h,c){super(t,e,n,i,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class T0 extends Fe{constructor(t,e,n=os,i,r,o,a=Ne,h=Ne,c,l=to,u=1){if(l!==to&&l!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ta extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],h=[],c=new L,l=new rt;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(o[d]/t+1)/2,l.y=(o[d+1]/t+1)/2,h.push(l.x,l.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gn extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const c=this;i=Math.floor(i),r=Math.floor(r);const l=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(l),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function M(){const v=new L,E=new L;let w=0;const A=(e-t)/n;for(let R=0;R<=r;R++){const y=[],S=R/r,C=S*(e-t)+t;for(let N=0;N<=i;N++){const z=N/i,H=z*h+a,W=Math.sin(H),I=Math.cos(H);E.x=C*W,E.y=-S*n+m,E.z=C*I,u.push(E.x,E.y,E.z),v.set(W,A,I).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-S),y.push(g++)}_.push(y)}for(let R=0;R<i;R++)for(let y=0;y<r;y++){const S=_[y][R],C=_[y+1][R],N=_[y+1][R+1],z=_[y][R+1];(t>0||y!==0)&&(l.push(S,C,z),w+=3),(e>0||y!==r-1)&&(l.push(C,N,z),w+=3)}c.addGroup(p,w,0),p+=w}function x(v){const E=g,w=new rt,A=new L;let R=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const C=g;for(let N=0;N<=i;N++){const H=N/i*h+a,W=Math.cos(H),I=Math.sin(H);A.x=y*I,A.y=m*S,A.z=y*W,u.push(A.x,A.y,A.z),d.push(0,S,0),w.x=W*.5+.5,w.y=I*.5*S+.5,f.push(w.x,w.y),g++}for(let N=0;N<i;N++){const z=E+N,H=C+N;v===!0?l.push(H,H+1,z):l.push(H+1,H,z),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Aa extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),l(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new L,v=new L,E=new L;for(let w=0;w<e.length;w+=3)f(e[w+0],x),f(e[w+1],v),f(e[w+2],E),h(x,v,E,M)}function h(M,x,v,E){const w=E+1,A=[];for(let R=0;R<=w;R++){A[R]=[];const y=M.clone().lerp(v,R/w),S=x.clone().lerp(v,R/w),C=w-R;for(let N=0;N<=C;N++)N===0&&R===w?A[R][N]=y:A[R][N]=y.clone().lerp(S,N/C)}for(let R=0;R<w;R++)for(let y=0;y<2*(w-R)-1;y++){const S=Math.floor(y/2);y%2===0?(d(A[R][S+1]),d(A[R+1][S]),d(A[R][S])):(d(A[R][S+1]),d(A[R+1][S+1]),d(A[R+1][S]))}}function c(M){const x=new L;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function l(){const M=new L;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=m(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const x=o[M+0],v=o[M+2],E=o[M+4],w=Math.max(x,v,E),A=Math.min(x,v,E);w>.9&&A<.1&&(x<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const M=new L,x=new L,v=new L,E=new L,w=new rt,A=new rt,R=new rt;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),w.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),E.copy(M).add(x).add(v).divideScalar(3);const C=m(E);_(w,S+0,M,C),_(A,S+2,x,C),_(R,S+4,v,C)}}function _(M,x,v,E){E<0&&M.x===1&&(o[x]=M.x-1),v.x===0&&v.z===0&&(o[x]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.vertices,t.indices,t.radius,t.details)}}class Jc extends Aa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jc(t.radius,t.detail)}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(i=Math.floor(a+(h-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)h=i-1;else{h=i;break}if(i=h,n[i]===o)return i/(r-1);const l=n[i],d=n[i+1]-l,f=(o-l)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),h=e||(o.isVector2?new rt:new L);return h.copy(a).sub(o).normalize(),h}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],o=[],a=new L,h=new ce;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const l=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(te(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(h.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kc extends Jn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(t,e=new rt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=h-this.aX,f=c-this.aY;h=d*l-f*u+this.aX,c=d*u+f*l+this.aY}return n.set(h,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jd extends Kc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function $c(){let s=0,t=0,e=0,n=0;function i(r,o,a,h){s=r,t=a,e=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){i(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,l,u){let d=(o-r)/c-(a-r)/(c+l)+(a-o)/l,f=(a-o)/l-(h-o)/(l+u)+(h-a)/u;d*=l,f*=l,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Oo=new L,ml=new $c,gl=new $c,_l=new $c;class jc extends Jn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,l;this.closed||a>0?c=i[(a-1)%r]:(Oo.subVectors(i[0],i[1]).add(i[0]),c=Oo);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?l=i[(a+2)%r]:(Oo.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ml.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,g,_,m),gl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,g,_,m),_l.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,g,_,m)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),gl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),_l.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ml.calc(h),gl.calc(h),_l.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Qh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,h=s*a;return(2*e-2*n+r+o)*h+(-3*e+3*n-2*r-o)*a+r*s+e}function Qd(s,t){const e=1-s;return e*e*t}function tp(s,t){return 2*(1-s)*s*t}function ep(s,t){return s*s*t}function qr(s,t,e,n){return Qd(s,t)+tp(s,e)+ep(s,n)}function np(s,t){const e=1-s;return e*e*e*t}function ip(s,t){const e=1-s;return 3*e*e*s*t}function sp(s,t){return 3*(1-s)*s*s*t}function rp(s,t){return s*s*s*t}function Yr(s,t,e,n,i){return np(s,t)+ip(s,e)+sp(s,n)+rp(s,i)}class A0 extends Jn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,i.x,r.x,o.x,a.x),Yr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class op extends Jn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,i.x,r.x,o.x,a.x),Yr(t,i.y,r.y,o.y,a.y),Yr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class R0 extends Jn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ap extends Jn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class C0 extends Jn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,i.x,r.x,o.x),qr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class P0 extends Jn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,i.x,r.x,o.x),qr(t,i.y,r.y,o.y),qr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class L0 extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,h=i[o===0?o:o-1],c=i[o],l=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Qh(a,h.x,c.x,l.x,u.x),Qh(a,h.y,c.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new rt().fromArray(i))}return this}}var ma=Object.freeze({__proto__:null,ArcCurve:jd,CatmullRomCurve3:jc,CubicBezierCurve:A0,CubicBezierCurve3:op,EllipseCurve:Kc,LineCurve:R0,LineCurve3:ap,QuadraticBezierCurve:C0,QuadraticBezierCurve3:P0,SplineCurve:L0});class lp extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],h=a.getLength(),c=h===0?0:1-o/h;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,h=o.getPoints(a);for(let c=0;c<h.length;c++){const l=h[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ma[i.type]().fromJSON(i))}return this}}class tu extends lp{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new R0(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new C0(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new A0(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new L0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+a,e+h,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,h){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,n,i,r,o,a,h),this}absellipse(t,e,n,i,r,o,a,h){const c=new Kc(t,e,n,i,r,o,a,h);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class uo extends tu{constructor(t){super(t),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new tu().fromJSON(i))}return this}}function cp(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=I0(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,c;if(n&&(r=pp(s,t,r,e)),s.length>80*e){a=1/0,h=1/0;let l=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],g=s[d+1];f<a&&(a=f),g<h&&(h=g),f>l&&(l=f),g>u&&(u=g)}c=Math.max(l-a,u-h),c=c!==0?32767/c:0}return io(r,o,e,a,h,c,0),o}function I0(s,t,e,n,i){let r;if(i===wp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=eu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=eu(o/n|0,s[o],s[o+1],r);return r&&lr(r,r.next)&&(ro(r),r=r.next),r}function ls(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(lr(e,e.next)||we(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function io(s,t,e,n,i,r,o){if(!s)return;!o&&r&&xp(s,n,i,r);let a=s;for(;s.prev!==s.next;){const h=s.prev,c=s.next;if(r?up(s,n,i,r):hp(s)){t.push(h.i,s.i,c.i),ro(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=fp(ls(s),t),io(s,t,e,n,i,r,2)):o===2&&dp(s,t,e,n,i,r):io(ls(s),t,e,n,i,r,1);break}}}function hp(s){const t=s.prev,e=s,n=s.next;if(we(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,h=e.y,c=n.y,l=Math.min(i,r,o),u=Math.min(a,h,c),d=Math.max(i,r,o),f=Math.max(a,h,c);let g=n.next;for(;g!==t;){if(g.x>=l&&g.x<=d&&g.y>=u&&g.y<=f&&Hr(i,a,r,h,o,c,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function up(s,t,e,n){const i=s.prev,r=s,o=s.next;if(we(i,r,o)>=0)return!1;const a=i.x,h=r.x,c=o.x,l=i.y,u=r.y,d=o.y,f=Math.min(a,h,c),g=Math.min(l,u,d),_=Math.max(a,h,c),m=Math.max(l,u,d),p=xc(f,g,t,e,n),M=xc(_,m,t,e,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=p&&v&&v.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Hr(a,l,h,u,c,d,x.x,x.y)&&we(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Hr(a,l,h,u,c,d,v.x,v.y)&&we(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Hr(a,l,h,u,c,d,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Hr(a,l,h,u,c,d,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function fp(s,t){let e=s;do{const n=e.prev,i=e.next.next;!lr(n,i)&&U0(n,e,e.next,i)&&so(n,i)&&so(i,n)&&(t.push(n.i,e.i,i.i),ro(e),ro(e.next),e=s=i),e=e.next}while(e!==s);return ls(e)}function dp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sp(o,a)){let h=N0(o,a);o=ls(o,o.next),h=ls(h,h.next),io(o,t,e,n,i,r,0),io(h,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function pp(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,h=r<o-1?t[r+1]*n:s.length,c=I0(s,a,h,n,!1);c===c.next&&(c.steiner=!0),i.push(yp(c))}i.sort(mp);for(let r=0;r<i.length;r++)e=gp(i[r],e);return e}function mp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function gp(s,t){const e=_p(s,t);if(!e)return t;const n=N0(e,s);return ls(n,n.next),ls(e,e.next)}function _p(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(lr(s,e))return e;do{if(lr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,h=o.x,c=o.y;let l=1/0;e=o;do{if(n>=e.x&&e.x>=h&&n!==e.x&&D0(i<c?n:r,i,h,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);so(e,s)&&(u<l||u===l&&(e.x>o.x||e.x===o.x&&vp(o,e)))&&(o=e,l=u)}e=e.next}while(e!==a);return o}function vp(s,t){return we(s.prev,s,t.prev)<0&&we(t.next,s,s.next)<0}function xp(s,t,e,n){let i=s;do i.z===0&&(i.z=xc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Mp(i)}function Mp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let h=e;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,h--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function xc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function yp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function D0(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Hr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&D0(s,t,e,n,i,r,o,a)}function Sp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!bp(s,t)&&(so(s,t)&&so(t,s)&&Ep(s,t)&&(we(s.prev,s,t.prev)||we(s,t.prev,t))||lr(s,t)&&we(s.prev,s,s.next)>0&&we(t.prev,t,t.next)>0)}function we(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function lr(s,t){return s.x===t.x&&s.y===t.y}function U0(s,t,e,n){const i=Bo(we(s,t,e)),r=Bo(we(s,t,n)),o=Bo(we(e,n,s)),a=Bo(we(e,n,t));return!!(i!==r&&o!==a||i===0&&zo(s,e,t)||r===0&&zo(s,n,t)||o===0&&zo(e,s,n)||a===0&&zo(e,t,n))}function zo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Bo(s){return s>0?1:s<0?-1:0}function bp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&U0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function so(s,t){return we(s.prev,s,s.next)<0?we(s,t,s.next)>=0&&we(s,s.prev,t)>=0:we(s,t,s.prev)<0||we(s,s.next,t)<0}function Ep(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function N0(s,t){const e=Mc(s.i,s.x,s.y),n=Mc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function eu(s,t,e,n){const i=Mc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ro(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Tp{static triangulate(t,e,n=2){return cp(t,e,n)}}class Hn{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Hn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];nu(t),iu(n,t);let o=t.length;e.forEach(nu);for(let h=0;h<e.length;h++)i.push(o),o+=e[h].length,iu(n,e[h]);const a=Tp.triangulate(n,i);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function nu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function iu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Qc extends Ae{constructor(t=new uo([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,h=t.length;a<h;a++){const c=t[a];o(c)}this.setAttribute("position",new jt(i,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){const h=[],c=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Ap;let x,v=!1,E,w,A,R;p&&(x=p.getSpacedPoints(l),v=!0,d=!1,E=p.computeFrenetFrames(l,!1),w=new L,A=new L,R=new L),d||(m=0,f=0,g=0,_=0);const y=a.extractPoints(c);let S=y.shape;const C=y.holes;if(!Hn.isClockWise(S)){S=S.reverse();for(let nt=0,j=C.length;nt<j;nt++){const st=C[nt];Hn.isClockWise(st)&&(C[nt]=st.reverse())}}function z(nt){const st=10000000000000001e-36;let Q=nt[0];for(let pt=1;pt<=nt.length;pt++){const at=pt%nt.length,gt=nt[at],Xt=gt.x-Q.x,Ht=gt.y-Q.y,P=Xt*Xt+Ht*Ht,b=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(Q.x),Math.abs(Q.y)),V=st*b*b;if(P<=V){nt.splice(at,1),pt--;continue}Q=gt}}z(S),C.forEach(z);const H=C.length,W=S;for(let nt=0;nt<H;nt++){const j=C[nt];S=S.concat(j)}function I(nt,j,st){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(j,st)}const U=S.length;function F(nt,j,st){let Q,pt,at;const gt=nt.x-j.x,Xt=nt.y-j.y,Ht=st.x-nt.x,P=st.y-nt.y,b=gt*gt+Xt*Xt,V=gt*P-Xt*Ht;if(Math.abs(V)>Number.EPSILON){const Y=Math.sqrt(b),it=Math.sqrt(Ht*Ht+P*P),J=j.x-Xt/Y,Pt=j.y+gt/Y,dt=st.x-P/it,At=st.y+Ht/it,Rt=((dt-J)*P-(At-Pt)*Ht)/(gt*P-Xt*Ht);Q=J+gt*Rt-nt.x,pt=Pt+Xt*Rt-nt.y;const lt=Q*Q+pt*pt;if(lt<=2)return new rt(Q,pt);at=Math.sqrt(lt/2)}else{let Y=!1;gt>Number.EPSILON?Ht>Number.EPSILON&&(Y=!0):gt<-Number.EPSILON?Ht<-Number.EPSILON&&(Y=!0):Math.sign(Xt)===Math.sign(P)&&(Y=!0),Y?(Q=-Xt,pt=gt,at=Math.sqrt(b)):(Q=gt,pt=Xt,at=Math.sqrt(b/2))}return new rt(Q/at,pt/at)}const $=[];for(let nt=0,j=W.length,st=j-1,Q=nt+1;nt<j;nt++,st++,Q++)st===j&&(st=0),Q===j&&(Q=0),$[nt]=F(W[nt],W[st],W[Q]);const Z=[];let et,ot=$.concat();for(let nt=0,j=H;nt<j;nt++){const st=C[nt];et=[];for(let Q=0,pt=st.length,at=pt-1,gt=Q+1;Q<pt;Q++,at++,gt++)at===pt&&(at=0),gt===pt&&(gt=0),et[Q]=F(st[Q],st[at],st[gt]);Z.push(et),ot=ot.concat(et)}let It;if(m===0)It=Hn.triangulateShape(W,C);else{const nt=[],j=[];for(let st=0;st<m;st++){const Q=st/m,pt=f*Math.cos(Q*Math.PI/2),at=g*Math.sin(Q*Math.PI/2)+_;for(let gt=0,Xt=W.length;gt<Xt;gt++){const Ht=I(W[gt],$[gt],at);bt(Ht.x,Ht.y,-pt),Q===0&&nt.push(Ht)}for(let gt=0,Xt=H;gt<Xt;gt++){const Ht=C[gt];et=Z[gt];const P=[];for(let b=0,V=Ht.length;b<V;b++){const Y=I(Ht[b],et[b],at);bt(Y.x,Y.y,-pt),Q===0&&P.push(Y)}Q===0&&j.push(P)}}It=Hn.triangulateShape(nt,j)}const Tt=It.length,K=g+_;for(let nt=0;nt<U;nt++){const j=d?I(S[nt],ot[nt],K):S[nt];v?(A.copy(E.normals[0]).multiplyScalar(j.x),w.copy(E.binormals[0]).multiplyScalar(j.y),R.copy(x[0]).add(A).add(w),bt(R.x,R.y,R.z)):bt(j.x,j.y,0)}for(let nt=1;nt<=l;nt++)for(let j=0;j<U;j++){const st=d?I(S[j],ot[j],K):S[j];v?(A.copy(E.normals[nt]).multiplyScalar(st.x),w.copy(E.binormals[nt]).multiplyScalar(st.y),R.copy(x[nt]).add(A).add(w),bt(R.x,R.y,R.z)):bt(st.x,st.y,u/l*nt)}for(let nt=m-1;nt>=0;nt--){const j=nt/m,st=f*Math.cos(j*Math.PI/2),Q=g*Math.sin(j*Math.PI/2)+_;for(let pt=0,at=W.length;pt<at;pt++){const gt=I(W[pt],$[pt],Q);bt(gt.x,gt.y,u+st)}for(let pt=0,at=C.length;pt<at;pt++){const gt=C[pt];et=Z[pt];for(let Xt=0,Ht=gt.length;Xt<Ht;Xt++){const P=I(gt[Xt],et[Xt],Q);v?bt(P.x,P.y+x[l-1].y,x[l-1].x+st):bt(P.x,P.y,u+st)}}}mt(),ft();function mt(){const nt=i.length/3;if(d){let j=0,st=U*j;for(let Q=0;Q<Tt;Q++){const pt=It[Q];zt(pt[2]+st,pt[1]+st,pt[0]+st)}j=l+m*2,st=U*j;for(let Q=0;Q<Tt;Q++){const pt=It[Q];zt(pt[0]+st,pt[1]+st,pt[2]+st)}}else{for(let j=0;j<Tt;j++){const st=It[j];zt(st[2],st[1],st[0])}for(let j=0;j<Tt;j++){const st=It[j];zt(st[0]+U*l,st[1]+U*l,st[2]+U*l)}}n.addGroup(nt,i.length/3-nt,0)}function ft(){const nt=i.length/3;let j=0;Dt(W,j),j+=W.length;for(let st=0,Q=C.length;st<Q;st++){const pt=C[st];Dt(pt,j),j+=pt.length}n.addGroup(nt,i.length/3-nt,1)}function Dt(nt,j){let st=nt.length;for(;--st>=0;){const Q=st;let pt=st-1;pt<0&&(pt=nt.length-1);for(let at=0,gt=l+m*2;at<gt;at++){const Xt=U*at,Ht=U*(at+1),P=j+Q+Xt,b=j+pt+Xt,V=j+pt+Ht,Y=j+Q+Ht;Se(P,b,V,Y)}}}function bt(nt,j,st){h.push(nt),h.push(j),h.push(st)}function zt(nt,j,st){Wt(nt),Wt(j),Wt(st);const Q=i.length/3,pt=M.generateTopUV(n,i,Q-3,Q-2,Q-1);D(pt[0]),D(pt[1]),D(pt[2])}function Se(nt,j,st,Q){Wt(nt),Wt(j),Wt(Q),Wt(j),Wt(st),Wt(Q);const pt=i.length/3,at=M.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);D(at[0]),D(at[1]),D(at[3]),D(at[1]),D(at[2]),D(at[3])}function Wt(nt){i.push(h[nt*3+0]),i.push(h[nt*3+1]),i.push(h[nt*3+2])}function D(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ma[i.type]().fromJSON(i)),new Qc(n,t.options)}}const Ap={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],h=t[n*3+1],c=t[i*3],l=t[i*3+1];return[new rt(r,o),new rt(a,h),new rt(c,l)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],h=t[e*3+2],c=t[n*3],l=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new rt(o,1-h),new rt(c,1-u),new rt(d,1-g),new rt(_,1-p)]:[new rt(a,1-h),new rt(l,1-u),new rt(f,1-g),new rt(m,1-p)]}};function Rp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ra extends Aa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ra(t.radius,t.detail)}}class th extends Ae{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=te(i,0,Math.PI*2);const r=[],o=[],a=[],h=[],c=[],l=1/e,u=new L,d=new rt,f=new L,g=new L,_=new L;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),h.push(f.x,f.y,f.z);break;case t.length-1:h.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),h.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){const x=n+M*l*i,v=Math.sin(x),E=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),d.x=M/e,d.y=w/(t.length-1),a.push(d.x,d.y);const A=h[3*w+0]*v,R=h[3*w+1],y=h[3*w+0]*E;c.push(A,R,y)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const v=x+M*t.length,E=v,w=v+t.length,A=v+t.length+1,R=v+1;r.push(E,w,R),r.push(A,R,w)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new th(t.points,t.segments,t.phiStart,t.phiLength)}}class Zn extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(i),c=a+1,l=h+1,u=t/a,d=e/h,f=[],g=[],_=[],m=[];for(let p=0;p<l;p++){const M=p*d-o;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(x/a),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let M=0;M<a;M++){const x=M+c*p,v=M+c*(p+1),E=M+1+c*(p+1),w=M+1+c*p;f.push(x,v,w),f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ca extends Ae{constructor(t=new uo([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,h=0;if(Array.isArray(t)===!1)c(t);else for(let l=0;l<t.length;l++)c(t[l]),this.addGroup(a,h,l),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new jt(i,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function c(l){const u=i.length/3,d=l.extractPoints(e);let f=d.shape;const g=d.holes;Hn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];Hn.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=Hn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];i.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],x=M[0]+u,v=M[1]+u,E=M[2]+u;n.push(x,v,E),h+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Cp(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Ca(n,t.curveSegments)}}function Cp(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class ms extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let c=0;const l=[],u=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&h===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const w=E/e;u.x=-t*Math.cos(i+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+w*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-x),M.push(c++)}l.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=l[p][M+1],v=l[p][M],E=l[p+1][M],w=l[p+1][M+1];(p!==0||o>0)&&f.push(x,v,w),(p!==n-1||h<Math.PI)&&f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mr extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],h=[],c=[],l=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),l.x=t*Math.cos(_),l.y=t*Math.sin(_),d.subVectors(u,l).normalize(),h.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Pa extends Ae{constructor(t=new P0(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,h=new L,c=new rt;let l=new L;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),M(),p()}function m(x){l=t.getPointAt(x/e,l);const v=o.normals[x],E=o.binormals[x];for(let w=0;w<=i;w++){const A=w/i*Math.PI*2,R=Math.sin(A),y=-Math.cos(A);h.x=y*v.x+R*E.x,h.y=y*v.y+R*E.y,h.z=y*v.z+R*E.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=i;v++){const E=(i+1)*(x-1)+(v-1),w=(i+1)*x+(v-1),A=(i+1)*x+v,R=(i+1)*(x-1)+v;g.push(E,w,R),g.push(w,A,R)}}function M(){for(let x=0;x<=e;x++)for(let v=0;v<=i;v++)c.x=x/e,c.y=v/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Pa(new ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class pe extends xr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=u0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pp extends xr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lp extends xr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vl={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ip{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,h;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,r===!1&&i.onStart!==void 0&&i.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){const u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Dp=new Ip;class eh{constructor(t){this.manager=t!==void 0?t:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}eh.DEFAULT_MATERIAL_NAME="__DEFAULT";const Os=new WeakMap;class Up extends eh{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=vl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Os.get(o);u===void 0&&(u=[],Os.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=no("img");function h(){l(),e&&e(this);const u=Os.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Os.delete(this),r.manager.itemEnd(t)}function c(u){l(),i&&i(u),vl.remove(`image:${t}`);const d=Os.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Os.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){a.removeEventListener("load",h,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",h,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Np extends eh{constructor(t){super(t)}load(t,e,n,i){const r=new Fe,o=new Up(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class La extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class F0 extends La{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xl=new ce,su=new L,ru=new L;class nh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;su.setFromMatrixPosition(t.matrixWorld),e.position.copy(su),ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ru),e.updateMatrixWorld(),xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Fp extends nh{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=or*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ih extends La{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ou=new ce,Ur=new L,Ml=new L;class Op extends nh{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ur),Ml.copy(n.position),Ml.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ml),n.updateMatrixWorld(),i.makeTranslation(-Ur.x,-Ur.y,-Ur.z),ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou,n.coordinateSystem,n.reversedDepth)}}class Ii extends La{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Op}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class O0 extends M0{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,h=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zp extends nh{constructor(){super(new O0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class au extends La{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new zp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Bp extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function lu(s,t,e,n){const i=kp(n);switch(e){case a0:return s*t;case Bc:return s*t/i.components*i.byteLength;case kc:return s*t/i.components*i.byteLength;case c0:return s*t*2/i.components*i.byteLength;case Hc:return s*t*2/i.components*i.byteLength;case l0:return s*t*3/i.components*i.byteLength;case Rn:return s*t*4/i.components*i.byteLength;case Vc:return s*t*4/i.components*i.byteLength;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ra:case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yl:case Jl:return Math.max(s,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(s,8)*Math.max(t,8)/2;case Kl:case $l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case aa:case dc:case pc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case h0:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case gc:case _c:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(s){switch(s){case qn:case s0:return{byteLength:1,components:1};case jr:case r0:case ho:return{byteLength:2,components:1};case Oc:case zc:return{byteLength:2,components:4};case os:case Fc:case Bn:return{byteLength:4,components:1};case o0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function z0(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hp(s){const t=new WeakMap;function e(a,h){const c=a.array,l=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(h,d),s.bufferData(h,c,l),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,h,c){const l=h.array,u=h.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,l);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(c,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=t.get(a);h&&(s.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:i,remove:r,update:o}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,km=`struct PhysicalMaterial {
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
}`,Hm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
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
#endif`,s1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h1=`#ifdef USE_NORMALMAP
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
#endif`,u1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,L1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const H1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V1=`uniform sampler2D t2D;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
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
}`,Z1=`#if DEPTH_PACKING == 3200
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
}`,J1=`#define DISTANCE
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
}`,K1=`#define DISTANCE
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Vp,alphahash_pars_fragment:Gp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:Kp,batching_vertex:$p,begin_vertex:jp,beginnormal_vertex:Qp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:om,color_fragment:am,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,cube_uv_reflection_fragment:fm,defaultnormal_vertex:dm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:_m,colorspace_fragment:vm,colorspace_pars_fragment:xm,envmap_fragment:Mm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Sm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Um,envmap_vertex:Em,fog_vertex:wm,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Im,lights_pars_begin:Dm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Fm,lights_phong_fragment:Om,lights_phong_pars_fragment:zm,lights_physical_fragment:Bm,lights_physical_pars_fragment:km,lights_fragment_begin:Hm,lights_fragment_maps:Vm,lights_fragment_end:Gm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:Km,map_particle_pars_fragment:$m,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:t1,morphcolor_vertex:e1,morphnormal_vertex:n1,morphtarget_pars_vertex:i1,morphtarget_vertex:s1,normal_fragment_begin:r1,normal_fragment_maps:o1,normal_pars_fragment:a1,normal_pars_vertex:l1,normal_vertex:c1,normalmap_pars_fragment:h1,clearcoat_normal_fragment_begin:u1,clearcoat_normal_fragment_maps:f1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:p1,opaque_fragment:m1,packing:g1,premultiplied_alpha_fragment:_1,project_vertex:v1,dithering_fragment:x1,dithering_pars_fragment:M1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:S1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:E1,shadowmap_vertex:w1,shadowmask_pars_fragment:T1,skinbase_vertex:A1,skinning_pars_vertex:R1,skinning_vertex:C1,skinnormal_vertex:P1,specularmap_fragment:L1,specularmap_pars_fragment:I1,tonemapping_fragment:D1,tonemapping_pars_fragment:U1,transmission_fragment:N1,transmission_pars_fragment:F1,uv_pars_fragment:O1,uv_pars_vertex:z1,uv_vertex:B1,worldpos_vertex:k1,background_vert:H1,background_frag:V1,backgroundCube_vert:G1,backgroundCube_frag:W1,cube_vert:X1,cube_frag:q1,depth_vert:Y1,depth_frag:Z1,distanceRGBA_vert:J1,distanceRGBA_frag:K1,equirect_vert:$1,equirect_frag:j1,linedashed_vert:Q1,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:_g,shadow_frag:vg,sprite_vert:xg,sprite_frag:Mg},vt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},zn={basic:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:We([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:We([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:We([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:We([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:We([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:We([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:We([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:We([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:We([vt.common,vt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:We([vt.lights,vt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};zn.physical={uniforms:We([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const ko={r:0,b:0,g:0},Gi=new Ln,yg=new ce;function Sg(s,t,e,n,i,r,o){const a=new Zt(0);let h=r===!0?0:1,c,l,u=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const E=g(x);E===null?p(a,h):E&&E.isColor&&(p(E,1),v=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,v){const E=g(v);E&&(E.isCubeTexture||E.mapping===wa)?(l===void 0&&(l=new Gt(new ui(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ar(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Gi.copy(v.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),l.material.uniforms.envMap.value=E,l.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Gi)),l.material.toneMapped=se.getTransfer(E.colorSpace)!==ue,(u!==E||d!==E.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Gt(new Zn(2,2),new Yn({name:"BackgroundMaterial",uniforms:ar(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=se.getTransfer(E.colorSpace)!==ue,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(ko,x0(s)),n.buffers.color.setClear(ko.r,ko.g,ko.b,v,o)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),h=v,p(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(x){h=x,p(a,h)},render:_,addToRenderList:m,dispose:M}}function bg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,C,N,z,H){let W=!1;const I=u(z,N,C);r!==I&&(r=I,c(r.object)),W=f(S,z,N,H),W&&g(S,z,N,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(S,C,N,z),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function h(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function l(S){return s.deleteVertexArray(S)}function u(S,C,N){const z=N.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let W=H[C.id];W===void 0&&(W={},H[C.id]=W);let I=W[z];return I===void 0&&(I=d(h()),W[z]=I),I}function d(S){const C=[],N=[],z=[];for(let H=0;H<e;H++)C[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,C,N,z){const H=r.attributes,W=C.attributes;let I=0;const U=N.getAttributes();for(const F in U)if(U[F].location>=0){const Z=H[F];let et=W[F];if(et===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),Z===void 0||Z.attribute!==et||et&&Z.data!==et.data)return!0;I++}return r.attributesNum!==I||r.index!==z}function g(S,C,N,z){const H={},W=C.attributes;let I=0;const U=N.getAttributes();for(const F in U)if(U[F].location>=0){let Z=W[F];Z===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));const et={};et.attribute=Z,Z&&Z.data&&(et.data=Z.data),H[F]=et,I++}r.attributes=H,r.attributesNum=I,r.index=z}function _(){const S=r.newAttributes;for(let C=0,N=S.length;C<N;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const N=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;N[S]=1,z[S]===0&&(s.enableVertexAttribArray(S),z[S]=1),H[S]!==C&&(s.vertexAttribDivisor(S,C),H[S]=C)}function M(){const S=r.newAttributes,C=r.enabledAttributes;for(let N=0,z=C.length;N<z;N++)C[N]!==S[N]&&(s.disableVertexAttribArray(N),C[N]=0)}function x(S,C,N,z,H,W,I){I===!0?s.vertexAttribIPointer(S,C,N,H,W):s.vertexAttribPointer(S,C,N,z,H,W)}function v(S,C,N,z){_();const H=z.attributes,W=N.getAttributes(),I=C.defaultAttributeValues;for(const U in W){const F=W[U];if(F.location>=0){let $=H[U];if($===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const Z=$.normalized,et=$.itemSize,ot=t.get($);if(ot===void 0)continue;const It=ot.buffer,Tt=ot.type,K=ot.bytesPerElement,mt=Tt===s.INT||Tt===s.UNSIGNED_INT||$.gpuType===Fc;if($.isInterleavedBufferAttribute){const ft=$.data,Dt=ft.stride,bt=$.offset;if(ft.isInstancedInterleavedBuffer){for(let zt=0;zt<F.locationSize;zt++)p(F.location+zt,ft.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let zt=0;zt<F.locationSize;zt++)m(F.location+zt);s.bindBuffer(s.ARRAY_BUFFER,It);for(let zt=0;zt<F.locationSize;zt++)x(F.location+zt,et/F.locationSize,Tt,Z,Dt*K,(bt+et/F.locationSize*zt)*K,mt)}else{if($.isInstancedBufferAttribute){for(let ft=0;ft<F.locationSize;ft++)p(F.location+ft,$.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ft=0;ft<F.locationSize;ft++)m(F.location+ft);s.bindBuffer(s.ARRAY_BUFFER,It);for(let ft=0;ft<F.locationSize;ft++)x(F.location+ft,et/F.locationSize,Tt,Z,et*K,et/F.locationSize*ft*K,mt)}}else if(I!==void 0){const Z=I[U];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(F.location,Z);break;case 3:s.vertexAttrib3fv(F.location,Z);break;case 4:s.vertexAttrib4fv(F.location,Z);break;default:s.vertexAttrib1fv(F.location,Z)}}}}M()}function E(){R();for(const S in n){const C=n[S];for(const N in C){const z=C[N];for(const H in z)l(z[H].object),delete z[H];delete C[N]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const N in C){const z=C[N];for(const H in z)l(z[H].object),delete z[H];delete C[N]}delete n[S.id]}function A(S){for(const C in n){const N=n[C];if(N[S.id]===void 0)continue;const z=N[S.id];for(const H in z)l(z[H].object),delete z[H];delete N[S.id]}}function R(){y(),o=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Eg(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let g=0;g<u;g++)f+=l[g];e.update(f,n,1)}function h(c,l,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],l[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,l,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=l[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function wg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Rn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==qn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bn&&!R)}function h(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function Tg(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new qi,a=new Kt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=l(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?l(null):c();else{const M=r?0:n,x=M*4;let v=p.clippingState||null;h.value=v,v=l(g,d,x,f);for(let E=0;E!==x;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=h.value,g!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ag(s){let t=new WeakMap;function e(o,a){return a===Gl?o.mapping=nr:a===Wl&&(o.mapping=ir),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Gl||a===Wl)if(t.has(o)){const h=t.get(o).texture;return e(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const c=new Xd(h.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ys=4,cu=[.125,.215,.35,.446,.526,.582],ji=20,yl=new O0,hu=new Zt;let Sl=null,bl=0,El=0,wl=!1;const Yi=(1+Math.sqrt(5))/2,zs=1/Yi,uu=[new L(-Yi,zs,0),new L(Yi,zs,0),new L(-zs,0,Yi),new L(zs,0,Yi),new L(0,Yi,-zs),new L(0,Yi,zs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Rg=new L;class fu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Rg}=r;Sl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,n,i,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sl,bl,El),this._renderer.xr.enabled=wl,t.scissorTest=!1,Ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:ho,format:Rn,colorSpace:rr,depthBuffer:!1},i=du(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=du(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(r)),this._blurMaterial=Pg(r,t,e)}return i}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,yl)}_sceneToCubeUV(t,e,n,i,r){const h=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(hu),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new In({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new Gt(new ui,_);let p=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(hu),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(h.up.set(0,c[x],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[x],r.y,r.z)):v===1?(h.up.set(0,0,c[x]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[x],r.z)):(h.up.set(0,c[x],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[x]));const E=this._cubeSize;Ho(i,v*E,x>2?E:0,E,E),u.setRenderTarget(i),p&&u.render(m,h),u.render(t,h)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===nr||t.mapping===ir;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const h=this._cubeSize;Ho(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,yl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uu[(i-r-1)%uu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new Gt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ji-1),_=r/g,m=isFinite(r)?1+Math.floor(l*_):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);const p=[];let M=0;for(let A=0;A<ji;++A){const R=A/_,y=Math.exp(-R*R/2);p.push(y),A===0?M+=y:A<m&&(M+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[i],E=3*v*(i>x-Ys?i-x+Ys:0),w=4*(this._cubeSize-v);Ho(e,E,w,3*v,2*v),h.setRenderTarget(e),h.render(u,yl)}}function Cg(s){const t=[],e=[],n=[];let i=s;const r=s-Ys+1+cu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let h=1/a;o>s-Ys?h=cu[o-s+Ys-1]:o===0&&(h=0),n.push(h);const c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,R=w>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(y,_*g*w),x.set(d,m*g*w);const S=[w,w,w,w,w,w];v.set(S,p*g*w)}const E=new Ae;E.setAttribute("position",new Ye(M,_)),E.setAttribute("uv",new Ye(x,m)),E.setAttribute("faceIndex",new Ye(v,p)),t.push(E),i>Ys&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function du(s,t,e){const n=new as(s,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Pg(s,t,e){const n=new Float32Array(ji),i=new L(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function pu(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function mu(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function Lg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const h=a.mapping,c=h===Gl||h===Wl,l=h===nr||h===ir;if(c||l){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new fu(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||l&&f&&i(f)?(e===null&&(e=new fu(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let h=0;const c=6;for(let l=0;l<c;l++)a[l]!==void 0&&h++;return h===c}function r(a){const h=a.target;h.removeEventListener("dispose",r);const c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ig(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Dg(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function h(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){const E=M[x+0],w=M[x+1],A=M[x+2];d.push(E,w,w,A,A,E)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const E=x+0,w=x+1,A=x+2;d.push(E,w,w,A,A,E)}}else return;const m=new(d0(d)?v0:_0)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function l(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:h,getWireframeAttribute:l}}function Ug(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function h(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function l(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Ng(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Fg(s,t,e){const n=new WeakMap,i=new fe;function r(o,a,h){const c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let E=a.attributes.position.count*v,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*w*4*u),R=new p0(A,E,w,u);R.type=Bn,R.needsUpdate=!0;const y=v*4;for(let C=0;C<u;C++){const N=p[C],z=M[C],H=x[C],W=E*w*4*C;for(let I=0;I<N.count;I++){const U=I*y;g===!0&&(i.fromBufferAttribute(N,I),A[W+U+0]=i.x,A[W+U+1]=i.y,A[W+U+2]=i.z,A[W+U+3]=0),_===!0&&(i.fromBufferAttribute(z,I),A[W+U+4]=i.x,A[W+U+5]=i.y,A[W+U+6]=i.z,A[W+U+7]=0),m===!0&&(i.fromBufferAttribute(H,I),A[W+U+8]=i.x,A[W+U+9]=i.y,A[W+U+10]=i.z,A[W+U+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new rt(E,w)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(s,"morphTargetBaseInfluence",_),h.getUniforms().setValue(s,"morphTargetInfluences",c)}h.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Og(s,t,e,n){let i=new WeakMap;function r(h){const c=n.render.frame,l=h.geometry,u=t.get(h,l);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),i.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),i.set(h,c))),h.isSkinnedMesh){const d=h.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(h){const c=h.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const B0=new Fe,gu=new T0(1,1),k0=new p0,H0=new Ad,V0=new y0,_u=[],vu=[],xu=new Float32Array(16),Mu=new Float32Array(9),yu=new Float32Array(4);function yr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=_u[i];if(r===void 0&&(r=new Float32Array(i),_u[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ie(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ia(s,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function zg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Bg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Ie(e,t)}}function kg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Ie(e,t)}}function Hg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Ie(e,t)}}function Vg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;yu.set(n),s.uniformMatrix2fv(this.addr,!1,yu),Ie(e,n)}}function Gg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Mu.set(n),s.uniformMatrix3fv(this.addr,!1,Mu),Ie(e,n)}}function Wg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;xu.set(n),s.uniformMatrix4fv(this.addr,!1,xu),Ie(e,n)}}function Xg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function qg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Ie(e,t)}}function Yg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Ie(e,t)}}function Zg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Ie(e,t)}}function Jg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Kg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Ie(e,t)}}function $g(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Ie(e,t)}}function jg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Ie(e,t)}}function Qg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(gu.compareFunction=f0,r=gu):r=B0,e.setTexture2D(t||r,i)}function t2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||H0,i)}function e2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||V0,i)}function n2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||k0,i)}function i2(s){switch(s){case 5126:return zg;case 35664:return Bg;case 35665:return kg;case 35666:return Hg;case 35674:return Vg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return $g;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return e2;case 36289:case 36303:case 36311:case 36292:return n2}}function s2(s,t){s.uniform1fv(this.addr,t)}function r2(s,t){const e=yr(t,this.size,2);s.uniform2fv(this.addr,e)}function o2(s,t){const e=yr(t,this.size,3);s.uniform3fv(this.addr,e)}function a2(s,t){const e=yr(t,this.size,4);s.uniform4fv(this.addr,e)}function l2(s,t){const e=yr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function c2(s,t){const e=yr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function h2(s,t){const e=yr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function u2(s,t){s.uniform1iv(this.addr,t)}function f2(s,t){s.uniform2iv(this.addr,t)}function d2(s,t){s.uniform3iv(this.addr,t)}function p2(s,t){s.uniform4iv(this.addr,t)}function m2(s,t){s.uniform1uiv(this.addr,t)}function g2(s,t){s.uniform2uiv(this.addr,t)}function _2(s,t){s.uniform3uiv(this.addr,t)}function v2(s,t){s.uniform4uiv(this.addr,t)}function x2(s,t,e){const n=this.cache,i=t.length,r=Ia(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||B0,r[o])}function M2(s,t,e){const n=this.cache,i=t.length,r=Ia(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||H0,r[o])}function y2(s,t,e){const n=this.cache,i=t.length,r=Ia(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||V0,r[o])}function S2(s,t,e){const n=this.cache,i=t.length,r=Ia(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||k0,r[o])}function b2(s){switch(s){case 5126:return s2;case 35664:return r2;case 35665:return o2;case 35666:return a2;case 35674:return l2;case 35675:return c2;case 35676:return h2;case 5124:case 35670:return u2;case 35667:case 35671:return f2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return _2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return y2;case 36289:case 36303:case 36311:case 36292:return S2}}class E2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i2(e.type)}}class w2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b2(e.type)}}class T2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Tl=/(\w+)(\])?(\[|\.)?/g;function Su(s,t){s.seq.push(t),s.map[t.id]=t}function A2(s,t,e){const n=s.name,i=n.length;for(Tl.lastIndex=0;;){const r=Tl.exec(n),o=Tl.lastIndex;let a=r[1];const h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===i){Su(e,c===void 0?new E2(a,s,t):new w2(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new T2(a),Su(e,u)),e=u}}}class la{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);A2(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function bu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const R2=37297;let C2=0;function P2(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Eu=new Kt;function L2(s){se._getMatrix(Eu,se.workingColorSpace,s);const t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case fa:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function wu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+P2(s.getShaderSource(t),a)}else return r}function I2(s,t){const e=L2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D2(s,t){let e;switch(t){case Hf:e="Linear";break;case Vf:e="Reinhard";break;case Gf:e="Cineon";break;case n0:e="ACESFilmic";break;case Xf:e="AgX";break;case qf:e="Neutral";break;case Wf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vo=new L;function U2(){se.getLuminanceCoefficients(Vo);const s=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function F2(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function O2(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Vr(s){return s!==""}function Tu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Au(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const z2=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(s){return s.replace(z2,k2)}const B2=new Map;function k2(s,t){let e=Qt[t];if(e===void 0){const n=B2.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}const H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(s){return s.replace(H2,V2)}function V2(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Cu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function G2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===t0?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function W2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X2(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ir:t="ENVMAP_MODE_REFRACTION";break}return t}function q2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case e0:t="ENVMAP_BLENDING_MULTIPLY";break;case Bf:t="ENVMAP_BLENDING_MIX";break;case kf:t="ENVMAP_BLENDING_ADD";break}return t}function Y2(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Z2(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const h=G2(e),c=W2(e),l=X2(e),u=q2(e),d=Y2(e),f=N2(e),g=F2(r),_=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(m=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Li?D2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,I2("linearToOutputTexel",e.outputColorSpace),U2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),o=yc(o),o=Tu(o,e),o=Au(o,e),a=yc(a),a=Tu(a,e),a=Au(a,e),o=Ru(o),a=Ru(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,v=M+p+a,E=bu(i,i.VERTEX_SHADER,x),w=bu(i,i.FRAGMENT_SHADER,v);i.attachShader(_,E),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(C){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(_)||"",z=i.getShaderInfoLog(E)||"",H=i.getShaderInfoLog(w)||"",W=N.trim(),I=z.trim(),U=H.trim();let F=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,w);else{const Z=wu(i,E,"vertex"),et=wu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+Z+`
`+et)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(I===""||U==="")&&($=!1);$&&(C.diagnostics={runnable:F,programLog:W,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:p}})}i.deleteShader(E),i.deleteShader(w),R=new la(i,_),y=O2(i,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,R2)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let J2=0;class K2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $2(t),e.set(t,n)),n}}class $2{constructor(t){this.id=J2++,this.code=t,this.usedTimes=0}}function j2(s,t,e,n,i,r,o){const a=new m0,h=new K2,c=new Set,l=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,C,N,z){const H=N.fog,W=z.geometry,I=y.isMeshStandardMaterial?N.environment:null,U=(y.isMeshStandardMaterial?e:t).get(y.envMap||I),F=U&&U.mapping===wa?U.image.height:null,$=g[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const Z=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,et=Z!==void 0?Z.length:0;let ot=0;W.morphAttributes.position!==void 0&&(ot=1),W.morphAttributes.normal!==void 0&&(ot=2),W.morphAttributes.color!==void 0&&(ot=3);let It,Tt,K,mt;if($){const ae=zn[$];It=ae.vertexShader,Tt=ae.fragmentShader}else It=y.vertexShader,Tt=y.fragmentShader,h.update(y),K=h.getVertexShaderID(y),mt=h.getFragmentShaderID(y);const ft=s.getRenderTarget(),Dt=s.state.buffers.depth.getReversed(),bt=z.isInstancedMesh===!0,zt=z.isBatchedMesh===!0,Se=!!y.map,Wt=!!y.matcap,D=!!U,nt=!!y.aoMap,j=!!y.lightMap,st=!!y.bumpMap,Q=!!y.normalMap,pt=!!y.displacementMap,at=!!y.emissiveMap,gt=!!y.metalnessMap,Xt=!!y.roughnessMap,Ht=y.anisotropy>0,P=y.clearcoat>0,b=y.dispersion>0,V=y.iridescence>0,Y=y.sheen>0,it=y.transmission>0,J=Ht&&!!y.anisotropyMap,Pt=P&&!!y.clearcoatMap,dt=P&&!!y.clearcoatNormalMap,At=P&&!!y.clearcoatRoughnessMap,Rt=V&&!!y.iridescenceMap,lt=V&&!!y.iridescenceThicknessMap,yt=Y&&!!y.sheenColorMap,Bt=Y&&!!y.sheenRoughnessMap,Lt=!!y.specularMap,xt=!!y.specularColorMap,Jt=!!y.specularIntensityMap,O=it&&!!y.transmissionMap,ut=it&&!!y.thicknessMap,_t=!!y.gradientMap,Et=!!y.alphaMap,ct=y.alphaTest>0,tt=!!y.alphaHash,Ct=!!y.extensions;let qt=Li;y.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(qt=s.toneMapping);const _e={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:Tt,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:zt,batchingColor:zt&&z._colorsTexture!==null,instancing:bt,instancingColor:bt&&z.instanceColor!==null,instancingMorph:bt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ft===null?s.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:rr,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:Wt,envMap:D,envMapMode:D&&U.mapping,envMapCubeUVHeight:F,aoMap:nt,lightMap:j,bumpMap:st,normalMap:Q,displacementMap:d&&pt,emissiveMap:at,normalMapObjectSpace:Q&&y.normalMapType===Kf,normalMapTangentSpace:Q&&y.normalMapType===u0,metalnessMap:gt,roughnessMap:Xt,anisotropy:Ht,anisotropyMap:J,clearcoat:P,clearcoatMap:Pt,clearcoatNormalMap:dt,clearcoatRoughnessMap:At,dispersion:b,iridescence:V,iridescenceMap:Rt,iridescenceThicknessMap:lt,sheen:Y,sheenColorMap:yt,sheenRoughnessMap:Bt,specularMap:Lt,specularColorMap:xt,specularIntensityMap:Jt,transmission:it,transmissionMap:O,thicknessMap:ut,gradientMap:_t,opaque:y.transparent===!1&&y.blending===Zs&&y.alphaToCoverage===!1,alphaMap:Et,alphaTest:ct,alphaHash:tt,combine:y.combine,mapUv:Se&&_(y.map.channel),aoMapUv:nt&&_(y.aoMap.channel),lightMapUv:j&&_(y.lightMap.channel),bumpMapUv:st&&_(y.bumpMap.channel),normalMapUv:Q&&_(y.normalMap.channel),displacementMapUv:pt&&_(y.displacementMap.channel),emissiveMapUv:at&&_(y.emissiveMap.channel),metalnessMapUv:gt&&_(y.metalnessMap.channel),roughnessMapUv:Xt&&_(y.roughnessMap.channel),anisotropyMapUv:J&&_(y.anisotropyMap.channel),clearcoatMapUv:Pt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&_(y.sheenRoughnessMap.channel),specularMapUv:Lt&&_(y.specularMap.channel),specularColorMapUv:xt&&_(y.specularColorMap.channel),specularIntensityMapUv:Jt&&_(y.specularIntensityMap.channel),transmissionMapUv:O&&_(y.transmissionMap.channel),thicknessMapUv:ut&&_(y.thicknessMap.channel),alphaMapUv:Et&&_(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Q||Ht),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(Se||Et),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Dt,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:qt,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:at&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(M(S,y),x(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=g[y.type];let C;if(S){const N=zn[S];C=Hd.clone(N.uniforms)}else C=y.uniforms;return C}function E(y,S){let C;for(let N=0,z=l.length;N<z;N++){const H=l[N];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new Z2(s,S,y,r),l.push(C)),C}function w(y){if(--y.usedTimes===0){const S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),y.destroy()}}function A(y){h.remove(y)}function R(){h.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:R}}function Q2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,h){s.get(o)[a]=h}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function t_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Pu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Lu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function h(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||t_),n.length>1&&n.sort(d||Pu),i.length>1&&i.sort(d||Pu)}function l(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:h,finish:l,sort:c}}function e_(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Lu,s.set(n,[o])):i>=r.length?(o=new Lu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function n_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Zt};break;case"SpotLight":e={position:new L,direction:new L,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function i_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let s_=0;function r_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function o_(s){const t=new n_,e=i_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new ce,o=new ce;function a(c){let l=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,x=0,v=0,E=0,w=0,A=0;c.sort(r_);for(let y=0,S=c.length;y<S;y++){const C=c[y],N=C.color,z=C.intensity,H=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)l+=N.r*z,u+=N.g*z,d+=N.b*z;else if(C.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(C.sh.coefficients[I],z);A++}else if(C.isDirectionalLight){const I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const U=C.shadow,F=e.get(C);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=I,f++}else if(C.isSpotLight){const I=t.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(N).multiplyScalar(z),I.distance=H,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,n.spot[_]=I;const U=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,U.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[_]=U.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=W,v++}_++}else if(C.isRectAreaLight){const I=t.get(C);I.color.copy(N).multiplyScalar(z),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=I,m++}else if(C.isPointLight){const I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){const U=C.shadow,F=e.get(C);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=I,g++}else if(C.isHemisphereLight){const I=t.get(C);I.skyColor.copy(C.color).multiplyScalar(z),I.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=I,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=E,R.numLightProbes=A,n.version=s_++)}function h(c,l){let u=0,d=0,f=0,g=0,_=0;const m=l.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:h,state:n}}function Iu(s){const t=new o_(s),e=[],n=[];function i(l){c.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function h(l){t.setupView(e,l)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function a_(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Iu(s),t.set(i,[a])):r>=o.length?(a=new Iu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`;function h_(s,t,e){let n=new Zc;const i=new rt,r=new rt,o=new fe,a=new Pp({depthPacking:Jf}),h=new Lp,c={},l=e.maxTextureSize,u={[Ui]:qe,[qe]:Ui,[ke]:ke},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Gt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=t0;let p=this.type;this.render=function(w,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=s.getRenderTarget(),S=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Pi),N.buffers.depth.getReversed()?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=p!==ri&&this.type===ri,H=p===ri&&this.type!==ri;for(let W=0,I=w.length;W<I;W++){const U=w[W],F=U.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const $=F.getFrameExtents();if(i.multiply($),r.copy(F.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/$.x),i.x=r.x*$.x,F.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/$.y),i.y=r.y*$.y,F.mapSize.y=r.y)),F.map===null||z===!0||H===!0){const et=this.type!==ri?{minFilter:Ne,magFilter:Ne}:{};F.map!==null&&F.map.dispose(),F.map=new as(i.x,i.y,et),F.map.texture.name=U.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const Z=F.getViewportCount();for(let et=0;et<Z;et++){const ot=F.getViewport(et);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),N.viewport(o),F.updateMatrices(U,et),n=F.getFrustum(),v(A,R,F.camera,U,this.type)}F.isPointLightShadow!==!0&&this.type===ri&&M(F,R),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(y,S,C)};function M(w,A){const R=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new as(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,R,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,R,f,_,null)}function x(w,A,R,y){let S=null;const C=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?h:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=S.uuid,z=A.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let W=H[z];W===void 0&&(W=S.clone(),H[z]=W,A.addEventListener("dispose",E)),S=W}if(S.visible=A.visible,S.wireframe=A.wireframe,y===ri?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=s.properties.get(S);N.light=R}return S}function v(w,A,R,y,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const z=t.update(w),H=w.material;if(Array.isArray(H)){const W=z.groups;for(let I=0,U=W.length;I<U;I++){const F=W[I],$=H[F.materialIndex];if($&&$.visible){const Z=x(w,$,y,S);w.onBeforeShadow(s,w,A,R,z,Z,F),s.renderBufferDirect(R,null,z,Z,w,F),w.onAfterShadow(s,w,A,R,z,Z,F)}}}else if(H.visible){const W=x(w,H,y,S);w.onBeforeShadow(s,w,A,R,z,W,null),s.renderBufferDirect(R,null,z,W,w,null),w.onAfterShadow(s,w,A,R,z,W,null)}}const N=w.children;for(let z=0,H=N.length;z<H;z++)v(N[z],A,R,y,S)}function E(w){w.target.removeEventListener("dispose",E);for(const R in c){const y=c[R],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const u_={[Fl]:Ol,[zl]:Hl,[Bl]:Vl,[er]:kl,[Ol]:Fl,[Hl]:zl,[Vl]:Bl,[kl]:er};function f_(s,t){function e(){let O=!1;const ut=new fe;let _t=null;const Et=new fe(0,0,0,0);return{setMask:function(ct){_t!==ct&&!O&&(s.colorMask(ct,ct,ct,ct),_t=ct)},setLocked:function(ct){O=ct},setClear:function(ct,tt,Ct,qt,_e){_e===!0&&(ct*=qt,tt*=qt,Ct*=qt),ut.set(ct,tt,Ct,qt),Et.equals(ut)===!1&&(s.clearColor(ct,tt,Ct,qt),Et.copy(ut))},reset:function(){O=!1,_t=null,Et.set(-1,0,0,0)}}}function n(){let O=!1,ut=!1,_t=null,Et=null,ct=null;return{setReversed:function(tt){if(ut!==tt){const Ct=t.get("EXT_clip_control");tt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ut=tt;const qt=ct;ct=null,this.setClear(qt)}},getReversed:function(){return ut},setTest:function(tt){tt?ft(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(tt){_t!==tt&&!O&&(s.depthMask(tt),_t=tt)},setFunc:function(tt){if(ut&&(tt=u_[tt]),Et!==tt){switch(tt){case Fl:s.depthFunc(s.NEVER);break;case Ol:s.depthFunc(s.ALWAYS);break;case zl:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case Bl:s.depthFunc(s.EQUAL);break;case kl:s.depthFunc(s.GEQUAL);break;case Hl:s.depthFunc(s.GREATER);break;case Vl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Et=tt}},setLocked:function(tt){O=tt},setClear:function(tt){ct!==tt&&(ut&&(tt=1-tt),s.clearDepth(tt),ct=tt)},reset:function(){O=!1,_t=null,Et=null,ct=null,ut=!1}}}function i(){let O=!1,ut=null,_t=null,Et=null,ct=null,tt=null,Ct=null,qt=null,_e=null;return{setTest:function(ae){O||(ae?ft(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(ae){ut!==ae&&!O&&(s.stencilMask(ae),ut=ae)},setFunc:function(ae,$n,Dn){(_t!==ae||Et!==$n||ct!==Dn)&&(s.stencilFunc(ae,$n,Dn),_t=ae,Et=$n,ct=Dn)},setOp:function(ae,$n,Dn){(tt!==ae||Ct!==$n||qt!==Dn)&&(s.stencilOp(ae,$n,Dn),tt=ae,Ct=$n,qt=Dn)},setLocked:function(ae){O=ae},setClear:function(ae){_e!==ae&&(s.clearStencil(ae),_e=ae)},reset:function(){O=!1,ut=null,_t=null,Et=null,ct=null,tt=null,Ct=null,qt=null,_e=null}}}const r=new e,o=new n,a=new i,h=new WeakMap,c=new WeakMap;let l={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,E=null,w=null,A=new Zt(0,0,0),R=0,y=!1,S=null,C=null,N=null,z=null,H=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,U=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),I=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),I=U>=2);let $=null,Z={};const et=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),It=new fe().fromArray(et),Tt=new fe().fromArray(ot);function K(O,ut,_t,Et){const ct=new Uint8Array(4),tt=s.createTexture();s.bindTexture(O,tt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ct=0;Ct<_t;Ct++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,Et,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(ut+Ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return tt}const mt={};mt[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(s.DEPTH_TEST),o.setFunc(er),st(!1),Q(wh),ft(s.CULL_FACE),nt(Pi);function ft(O){l[O]!==!0&&(s.enable(O),l[O]=!0)}function Dt(O){l[O]!==!1&&(s.disable(O),l[O]=!1)}function bt(O,ut){return u[O]!==ut?(s.bindFramebuffer(O,ut),u[O]=ut,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function zt(O,ut){let _t=f,Et=!1;if(O){_t=d.get(ut),_t===void 0&&(_t=[],d.set(ut,_t));const ct=O.textures;if(_t.length!==ct.length||_t[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,Ct=ct.length;tt<Ct;tt++)_t[tt]=s.COLOR_ATTACHMENT0+tt;_t.length=ct.length,Et=!0}}else _t[0]!==s.BACK&&(_t[0]=s.BACK,Et=!0);Et&&s.drawBuffers(_t)}function Se(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const Wt={[$i]:s.FUNC_ADD,[Sf]:s.FUNC_SUBTRACT,[bf]:s.FUNC_REVERSE_SUBTRACT};Wt[Ef]=s.MIN,Wt[wf]=s.MAX;const D={[Tf]:s.ZERO,[Af]:s.ONE,[Rf]:s.SRC_COLOR,[Ul]:s.SRC_ALPHA,[Uf]:s.SRC_ALPHA_SATURATE,[If]:s.DST_COLOR,[Pf]:s.DST_ALPHA,[Cf]:s.ONE_MINUS_SRC_COLOR,[Nl]:s.ONE_MINUS_SRC_ALPHA,[Df]:s.ONE_MINUS_DST_COLOR,[Lf]:s.ONE_MINUS_DST_ALPHA,[Nf]:s.CONSTANT_COLOR,[Ff]:s.ONE_MINUS_CONSTANT_COLOR,[Of]:s.CONSTANT_ALPHA,[zf]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(O,ut,_t,Et,ct,tt,Ct,qt,_e,ae){if(O===Pi){_===!0&&(Dt(s.BLEND),_=!1);return}if(_===!1&&(ft(s.BLEND),_=!0),O!==yf){if(O!==m||ae!==y){if((p!==$i||v!==$i)&&(s.blendEquation(s.FUNC_ADD),p=$i,v=$i),ae)switch(O){case Zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dl:s.blendFunc(s.ONE,s.ONE);break;case Th:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ah:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,x=null,E=null,w=null,A.set(0,0,0),R=0,m=O,y=ae}return}ct=ct||ut,tt=tt||_t,Ct=Ct||Et,(ut!==p||ct!==v)&&(s.blendEquationSeparate(Wt[ut],Wt[ct]),p=ut,v=ct),(_t!==M||Et!==x||tt!==E||Ct!==w)&&(s.blendFuncSeparate(D[_t],D[Et],D[tt],D[Ct]),M=_t,x=Et,E=tt,w=Ct),(qt.equals(A)===!1||_e!==R)&&(s.blendColor(qt.r,qt.g,qt.b,_e),A.copy(qt),R=_e),m=O,y=!1}function j(O,ut){O.side===ke?Dt(s.CULL_FACE):ft(s.CULL_FACE);let _t=O.side===qe;ut&&(_t=!_t),st(_t),O.blending===Zs&&O.transparent===!1?nt(Pi):nt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Et=O.stencilWrite;a.setTest(Et),Et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),at(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ft(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function st(O){S!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),S=O)}function Q(O){O!==vf?(ft(s.CULL_FACE),O!==C&&(O===wh?s.cullFace(s.BACK):O===xf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),C=O}function pt(O){O!==N&&(I&&s.lineWidth(O),N=O)}function at(O,ut,_t){O?(ft(s.POLYGON_OFFSET_FILL),(z!==ut||H!==_t)&&(s.polygonOffset(ut,_t),z=ut,H=_t)):Dt(s.POLYGON_OFFSET_FILL)}function gt(O){O?ft(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function Xt(O){O===void 0&&(O=s.TEXTURE0+W-1),$!==O&&(s.activeTexture(O),$=O)}function Ht(O,ut,_t){_t===void 0&&($===null?_t=s.TEXTURE0+W-1:_t=$);let Et=Z[_t];Et===void 0&&(Et={type:void 0,texture:void 0},Z[_t]=Et),(Et.type!==O||Et.texture!==ut)&&($!==_t&&(s.activeTexture(_t),$=_t),s.bindTexture(O,ut||mt[O]),Et.type=O,Et.texture=ut)}function P(){const O=Z[$];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(O){It.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),It.copy(O))}function Bt(O){Tt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Tt.copy(O))}function Lt(O,ut){let _t=c.get(ut);_t===void 0&&(_t=new WeakMap,c.set(ut,_t));let Et=_t.get(O);Et===void 0&&(Et=s.getUniformBlockIndex(ut,O.name),_t.set(O,Et))}function xt(O,ut){const Et=c.get(ut).get(O);h.get(ut)!==Et&&(s.uniformBlockBinding(ut,Et,O.__bindingPointIndex),h.set(ut,Et))}function Jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},$=null,Z={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,E=null,w=null,A=new Zt(0,0,0),R=0,y=!1,S=null,C=null,N=null,z=null,H=null,It.set(0,0,s.canvas.width,s.canvas.height),Tt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Dt,bindFramebuffer:bt,drawBuffers:zt,useProgram:Se,setBlending:nt,setMaterial:j,setFlipSided:st,setCullFace:Q,setLineWidth:pt,setPolygonOffset:at,setScissorTest:gt,activeTexture:Xt,bindTexture:Ht,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Rt,texImage3D:lt,updateUBOMapping:Lt,uniformBlockBinding:xt,texStorage2D:dt,texStorage3D:At,texSubImage2D:Y,texSubImage3D:it,compressedTexSubImage2D:J,compressedTexSubImage3D:Pt,scissor:yt,viewport:Bt,reset:Jt}}function d_(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,l=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):no("canvas")}function _(P,b,V){let Y=1;const it=Ht(P);if((it.width>V||it.height>V)&&(Y=V/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(Y*it.width),Pt=Math.floor(Y*it.height);u===void 0&&(u=g(J,Pt));const dt=b?g(J,Pt):u;return dt.width=J,dt.height=Pt,dt.getContext("2d").drawImage(P,0,0,J,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+Pt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(P,b,V,Y,it=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=b;if(b===s.RED&&(V===s.FLOAT&&(J=s.R32F),V===s.HALF_FLOAT&&(J=s.R16F),V===s.UNSIGNED_BYTE&&(J=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.R8UI),V===s.UNSIGNED_SHORT&&(J=s.R16UI),V===s.UNSIGNED_INT&&(J=s.R32UI),V===s.BYTE&&(J=s.R8I),V===s.SHORT&&(J=s.R16I),V===s.INT&&(J=s.R32I)),b===s.RG&&(V===s.FLOAT&&(J=s.RG32F),V===s.HALF_FLOAT&&(J=s.RG16F),V===s.UNSIGNED_BYTE&&(J=s.RG8)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RG8UI),V===s.UNSIGNED_SHORT&&(J=s.RG16UI),V===s.UNSIGNED_INT&&(J=s.RG32UI),V===s.BYTE&&(J=s.RG8I),V===s.SHORT&&(J=s.RG16I),V===s.INT&&(J=s.RG32I)),b===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGB8UI),V===s.UNSIGNED_SHORT&&(J=s.RGB16UI),V===s.UNSIGNED_INT&&(J=s.RGB32UI),V===s.BYTE&&(J=s.RGB8I),V===s.SHORT&&(J=s.RGB16I),V===s.INT&&(J=s.RGB32I)),b===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),V===s.UNSIGNED_INT&&(J=s.RGBA32UI),V===s.BYTE&&(J=s.RGBA8I),V===s.SHORT&&(J=s.RGBA16I),V===s.INT&&(J=s.RGBA32I)),b===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),b===s.RGBA){const Pt=it?fa:se.getTransfer(Y);V===s.FLOAT&&(J=s.RGBA32F),V===s.HALF_FLOAT&&(J=s.RGBA16F),V===s.UNSIGNED_BYTE&&(J=Pt===ue?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(P,b){let V;return P?b===null||b===os||b===Qr?V=s.DEPTH24_STENCIL8:b===Bn?V=s.DEPTH32F_STENCIL8:b===jr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===os||b===Qr?V=s.DEPTH_COMPONENT24:b===Bn?V=s.DEPTH_COMPONENT32F:b===jr&&(V=s.DEPTH_COMPONENT16),V}function E(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ne&&P.minFilter!==An?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function w(P){const b=P.target;b.removeEventListener("dispose",w),R(b),b.isVideoTexture&&l.delete(b)}function A(P){const b=P.target;b.removeEventListener("dispose",A),S(b)}function R(P){const b=n.get(P);if(b.__webglInit===void 0)return;const V=P.source,Y=d.get(V);if(Y){const it=Y[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(P),Object.keys(Y).length===0&&d.delete(V)}n.remove(P)}function y(P){const b=n.get(P);s.deleteTexture(b.__webglTexture);const V=P.source,Y=d.get(V);delete Y[b.__cacheKey],o.memory.textures--}function S(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let it=0;it<b.__webglFramebuffer[Y].length;it++)s.deleteFramebuffer(b.__webglFramebuffer[Y][it]);else s.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)s.deleteFramebuffer(b.__webglFramebuffer[Y]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=P.textures;for(let Y=0,it=V.length;Y<it;Y++){const J=n.get(V[Y]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[Y])}n.remove(P)}let C=0;function N(){C=0}function z(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function H(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function W(P,b){const V=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(V,P,b);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function I(P,b){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){mt(V,P,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function U(P,b){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){mt(V,P,b);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function F(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){ft(V,P,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}const $={[sr]:s.REPEAT,[ts]:s.CLAMP_TO_EDGE,[Xl]:s.MIRRORED_REPEAT},Z={[Ne]:s.NEAREST,[Yf]:s.NEAREST_MIPMAP_NEAREST,[mo]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[Xa]:s.LINEAR_MIPMAP_NEAREST,[ai]:s.LINEAR_MIPMAP_LINEAR},et={[$f]:s.NEVER,[id]:s.ALWAYS,[jf]:s.LESS,[f0]:s.LEQUAL,[Qf]:s.EQUAL,[nd]:s.GEQUAL,[td]:s.GREATER,[ed]:s.NOTEQUAL};function ot(P,b){if(b.type===Bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===An||b.magFilter===Xa||b.magFilter===mo||b.magFilter===ai||b.minFilter===An||b.minFilter===Xa||b.minFilter===mo||b.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,$[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,$[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,$[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Z[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ne||b.minFilter!==mo&&b.minFilter!==ai||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function It(P,b){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",w));const Y=b.source;let it=d.get(Y);it===void 0&&(it={},d.set(Y,it));const J=H(b);if(J!==P.__cacheKey){it[J]===void 0&&(it[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[J].usedTimes++;const Pt=it[P.__cacheKey];Pt!==void 0&&(it[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(b)),P.__cacheKey=J,P.__webglTexture=it[J].texture}return V}function Tt(P,b,V){return Math.floor(Math.floor(P/V)/b)}function K(P,b,V,Y){const J=P.updateRanges;if(J.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,V,Y,b.data);else{J.sort((lt,yt)=>lt.start-yt.start);let Pt=0;for(let lt=1;lt<J.length;lt++){const yt=J[Pt],Bt=J[lt],Lt=yt.start+yt.count,xt=Tt(Bt.start,b.width,4),Jt=Tt(yt.start,b.width,4);Bt.start<=Lt+1&&xt===Jt&&Tt(Bt.start+Bt.count-1,b.width,4)===xt?yt.count=Math.max(yt.count,Bt.start+Bt.count-yt.start):(++Pt,J[Pt]=Bt)}J.length=Pt+1;const dt=s.getParameter(s.UNPACK_ROW_LENGTH),At=s.getParameter(s.UNPACK_SKIP_PIXELS),Rt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let lt=0,yt=J.length;lt<yt;lt++){const Bt=J[lt],Lt=Math.floor(Bt.start/4),xt=Math.ceil(Bt.count/4),Jt=Lt%b.width,O=Math.floor(Lt/b.width),ut=xt,_t=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Jt),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),e.texSubImage2D(s.TEXTURE_2D,0,Jt,O,ut,_t,V,Y,b.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,dt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,At),s.pixelStorei(s.UNPACK_SKIP_ROWS,Rt)}}function mt(P,b,V){let Y=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=s.TEXTURE_3D);const it=It(P,b),J=b.source;e.bindTexture(Y,P.__webglTexture,s.TEXTURE0+V);const Pt=n.get(J);if(J.version!==Pt.__version||it===!0){e.activeTexture(s.TEXTURE0+V);const dt=se.getPrimaries(se.workingColorSpace),At=b.colorSpace===Mi?null:se.getPrimaries(b.colorSpace),Rt=b.colorSpace===Mi||dt===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let lt=_(b.image,!1,i.maxTextureSize);lt=Xt(b,lt);const yt=r.convert(b.format,b.colorSpace),Bt=r.convert(b.type);let Lt=x(b.internalFormat,yt,Bt,b.colorSpace,b.isVideoTexture);ot(Y,b);let xt;const Jt=b.mipmaps,O=b.isVideoTexture!==!0,ut=Pt.__version===void 0||it===!0,_t=J.dataReady,Et=E(b,lt);if(b.isDepthTexture)Lt=v(b.format===eo,b.type),ut&&(O?e.texStorage2D(s.TEXTURE_2D,1,Lt,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Lt,lt.width,lt.height,0,yt,Bt,null));else if(b.isDataTexture)if(Jt.length>0){O&&ut&&e.texStorage2D(s.TEXTURE_2D,Et,Lt,Jt[0].width,Jt[0].height);for(let ct=0,tt=Jt.length;ct<tt;ct++)xt=Jt[ct],O?_t&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,xt.width,xt.height,yt,Bt,xt.data):e.texImage2D(s.TEXTURE_2D,ct,Lt,xt.width,xt.height,0,yt,Bt,xt.data);b.generateMipmaps=!1}else O?(ut&&e.texStorage2D(s.TEXTURE_2D,Et,Lt,lt.width,lt.height),_t&&K(b,lt,yt,Bt)):e.texImage2D(s.TEXTURE_2D,0,Lt,lt.width,lt.height,0,yt,Bt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,Lt,Jt[0].width,Jt[0].height,lt.depth);for(let ct=0,tt=Jt.length;ct<tt;ct++)if(xt=Jt[ct],b.format!==Rn)if(yt!==null)if(O){if(_t)if(b.layerUpdates.size>0){const Ct=lu(xt.width,xt.height,b.format,b.type);for(const qt of b.layerUpdates){const _e=xt.data.subarray(qt*Ct/xt.data.BYTES_PER_ELEMENT,(qt+1)*Ct/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,qt,xt.width,xt.height,1,yt,_e)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,lt.depth,yt,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,Lt,xt.width,xt.height,lt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,lt.depth,yt,Bt,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,Lt,xt.width,xt.height,lt.depth,0,yt,Bt,xt.data)}else{O&&ut&&e.texStorage2D(s.TEXTURE_2D,Et,Lt,Jt[0].width,Jt[0].height);for(let ct=0,tt=Jt.length;ct<tt;ct++)xt=Jt[ct],b.format!==Rn?yt!==null?O?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,Lt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?_t&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,xt.width,xt.height,yt,Bt,xt.data):e.texImage2D(s.TEXTURE_2D,ct,Lt,xt.width,xt.height,0,yt,Bt,xt.data)}else if(b.isDataArrayTexture)if(O){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,Lt,lt.width,lt.height,lt.depth),_t)if(b.layerUpdates.size>0){const ct=lu(lt.width,lt.height,b.format,b.type);for(const tt of b.layerUpdates){const Ct=lt.data.subarray(tt*ct/lt.data.BYTES_PER_ELEMENT,(tt+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,yt,Bt,Ct)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,Bt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Lt,lt.width,lt.height,lt.depth,0,yt,Bt,lt.data);else if(b.isData3DTexture)O?(ut&&e.texStorage3D(s.TEXTURE_3D,Et,Lt,lt.width,lt.height,lt.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,Bt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Lt,lt.width,lt.height,lt.depth,0,yt,Bt,lt.data);else if(b.isFramebufferTexture){if(ut)if(O)e.texStorage2D(s.TEXTURE_2D,Et,Lt,lt.width,lt.height);else{let ct=lt.width,tt=lt.height;for(let Ct=0;Ct<Et;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,Lt,ct,tt,0,yt,Bt,null),ct>>=1,tt>>=1}}else if(Jt.length>0){if(O&&ut){const ct=Ht(Jt[0]);e.texStorage2D(s.TEXTURE_2D,Et,Lt,ct.width,ct.height)}for(let ct=0,tt=Jt.length;ct<tt;ct++)xt=Jt[ct],O?_t&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,yt,Bt,xt):e.texImage2D(s.TEXTURE_2D,ct,Lt,yt,Bt,xt);b.generateMipmaps=!1}else if(O){if(ut){const ct=Ht(lt);e.texStorage2D(s.TEXTURE_2D,Et,Lt,ct.width,ct.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Bt,lt)}else e.texImage2D(s.TEXTURE_2D,0,Lt,yt,Bt,lt);m(b)&&p(Y),Pt.__version=J.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ft(P,b,V){if(b.image.length!==6)return;const Y=It(P,b),it=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);const J=n.get(it);if(it.version!==J.__version||Y===!0){e.activeTexture(s.TEXTURE0+V);const Pt=se.getPrimaries(se.workingColorSpace),dt=b.colorSpace===Mi?null:se.getPrimaries(b.colorSpace),At=b.colorSpace===Mi||Pt===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,yt=[];for(let tt=0;tt<6;tt++)!Rt&&!lt?yt[tt]=_(b.image[tt],!0,i.maxCubemapSize):yt[tt]=lt?b.image[tt].image:b.image[tt],yt[tt]=Xt(b,yt[tt]);const Bt=yt[0],Lt=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Jt=x(b.internalFormat,Lt,xt,b.colorSpace),O=b.isVideoTexture!==!0,ut=J.__version===void 0||Y===!0,_t=it.dataReady;let Et=E(b,Bt);ot(s.TEXTURE_CUBE_MAP,b);let ct;if(Rt){O&&ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,Jt,Bt.width,Bt.height);for(let tt=0;tt<6;tt++){ct=yt[tt].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const qt=ct[Ct];b.format!==Rn?Lt!==null?O?_t&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,qt.width,qt.height,Lt,qt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,Jt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,qt.width,qt.height,Lt,xt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,Jt,qt.width,qt.height,0,Lt,xt,qt.data)}}}else{if(ct=b.mipmaps,O&&ut){ct.length>0&&Et++;const tt=Ht(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,Jt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){O?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt[tt].width,yt[tt].height,Lt,xt,yt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Jt,yt[tt].width,yt[tt].height,0,Lt,xt,yt[tt].data);for(let Ct=0;Ct<ct.length;Ct++){const _e=ct[Ct].image[tt].image;O?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,_e.width,_e.height,Lt,xt,_e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,Jt,_e.width,_e.height,0,Lt,xt,_e.data)}}else{O?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Lt,xt,yt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Jt,Lt,xt,yt[tt]);for(let Ct=0;Ct<ct.length;Ct++){const qt=ct[Ct];O?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,Lt,xt,qt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,Jt,Lt,xt,qt.image[tt])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),J.__version=it.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Dt(P,b,V,Y,it,J){const Pt=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),At=x(V.internalFormat,Pt,dt,V.colorSpace),Rt=n.get(b),lt=n.get(V);if(lt.__renderTarget=b,!Rt.__hasExternalTextures){const yt=Math.max(1,b.width>>J),Bt=Math.max(1,b.height>>J);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,J,At,yt,Bt,b.depth,0,Pt,dt,null):e.texImage2D(it,J,At,yt,Bt,0,Pt,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),at(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,it,lt.__webglTexture,0,pt(b)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,it,lt.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(P,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer){const Y=b.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,J=v(b.stencilBuffer,it),Pt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=pt(b);at(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,J,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,J,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,J,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,P)}else{const Y=b.textures;for(let it=0;it<Y.length;it++){const J=Y[it],Pt=r.convert(J.format,J.colorSpace),dt=r.convert(J.type),At=x(J.internalFormat,Pt,dt,J.colorSpace),Rt=pt(b);V&&at(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,At,b.width,b.height):at(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt,At,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,At,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const it=Y.__webglTexture,J=pt(b);if(b.depthTexture.format===to)at(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(b.depthTexture.format===eo)at(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Se(P){const b=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Y=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=Y}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Y=P.texture.mipmaps;Y&&Y.length>0?zt(b.__webglFramebuffer[0],P):zt(b.__webglFramebuffer,P)}else if(V){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=s.createRenderbuffer(),bt(b.__webglDepthbuffer[Y],P,!1);else{const it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,J)}}else{const Y=P.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),bt(b.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,J)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(P,b,V){const Y=n.get(P);b!==void 0&&Dt(Y.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Se(P)}function D(P){const b=P.texture,V=n.get(P),Y=n.get(b);P.addEventListener("dispose",A);const it=P.textures,J=P.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=b.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let At=0;At<b.mipmaps.length;At++)V.__webglFramebuffer[dt][At]=s.createFramebuffer()}else V.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)V.__webglFramebuffer[dt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let dt=0,At=it.length;dt<At;dt++){const Rt=n.get(it[dt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&at(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<it.length;dt++){const At=it[dt];V.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);const Rt=r.convert(At.format,At.colorSpace),lt=r.convert(At.type),yt=x(At.internalFormat,Rt,lt,At.colorSpace,P.isXRRenderTarget===!0),Bt=pt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,yt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),bt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),ot(s.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Dt(V.__webglFramebuffer[dt][At],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,At);else Dt(V.__webglFramebuffer[dt],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let dt=0,At=it.length;dt<At;dt++){const Rt=it[dt],lt=n.get(Rt);let yt=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),ot(yt,Rt),Dt(V.__webglFramebuffer,P,Rt,s.COLOR_ATTACHMENT0+dt,yt,0),m(Rt)&&p(yt)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,Y.__webglTexture),ot(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Dt(V.__webglFramebuffer[At],P,b,s.COLOR_ATTACHMENT0,dt,At);else Dt(V.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,dt,0);m(b)&&p(dt),e.unbindTexture()}P.depthBuffer&&Se(P)}function nt(P){const b=P.textures;for(let V=0,Y=b.length;V<Y;V++){const it=b[V];if(m(it)){const J=M(P),Pt=n.get(it).__webglTexture;e.bindTexture(J,Pt),p(J),e.unbindTexture()}}}const j=[],st=[];function Q(P){if(P.samples>0){if(at(P)===!1){const b=P.textures,V=P.width,Y=P.height;let it=s.COLOR_BUFFER_BIT;const J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(P),dt=b.length>1;if(dt)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const At=P.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const lt=n.get(b[Rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,V,Y,0,0,V,Y,it,s.NEAREST),h===!0&&(j.length=0,st.length=0,j.push(s.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(j.push(J),st.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,st)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const lt=n.get(b[Rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){const b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function pt(P){return Math.min(i.maxSamples,P.samples)}function at(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(P){const b=o.render.frame;l.get(P)!==b&&(l.set(P,b),P.update())}function Xt(P,b){const V=P.colorSpace,Y=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==rr&&V!==Mi&&(se.getTransfer(V)===ue?(Y!==Rn||it!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Ht(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=I,this.setTexture3D=U,this.setTextureCube=F,this.rebindTextures=Wt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=at}function p_(s,t){function e(n,i=Mi){let r;const o=se.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Oc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===o0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===s0)return s.BYTE;if(n===r0)return s.SHORT;if(n===jr)return s.UNSIGNED_SHORT;if(n===Fc)return s.INT;if(n===os)return s.UNSIGNED_INT;if(n===Bn)return s.FLOAT;if(n===ho)return s.HALF_FLOAT;if(n===a0)return s.ALPHA;if(n===l0)return s.RGB;if(n===Rn)return s.RGBA;if(n===to)return s.DEPTH_COMPONENT;if(n===eo)return s.DEPTH_STENCIL;if(n===Bc)return s.RED;if(n===kc)return s.RED_INTEGER;if(n===c0)return s.RG;if(n===Hc)return s.RG_INTEGER;if(n===Vc)return s.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===oa)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===$l||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===$l)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===aa||n===dc||n===pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===aa)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===h0||n===mc||n===gc||n===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class G0 extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`;class __{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new G0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Yn({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v_ extends _r{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",h=1,c=null,l=null,u=null,d=null,f=null,g=null;const _=new __,m={},p=e.getContextAttributes();let M=null,x=null;const v=[],E=[],w=new rt;let A=null;const R=new Xe;R.viewport=new fe;const y=new Xe;y.viewport=new fe;const S=[R,y],C=new Bp;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=v[K];return mt===void 0&&(mt=new fl,v[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=v[K];return mt===void 0&&(mt=new fl,v[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=v[K];return mt===void 0&&(mt=new fl,v[K]=mt),mt.getHandSpace()};function H(K){const mt=E.indexOf(K.inputSource);if(mt===-1)return;const ft=v[mt];ft!==void 0&&(ft.update(K.inputSource,K.frame,c||o),ft.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",I);for(let K=0;K<v.length;K++){const mt=E[K];mt!==null&&(E[K]=null,v[K].disconnect(mt))}N=null,z=null,_.reset();for(const K in m)delete m[K];t.setRenderTarget(M),f=null,d=null,u=null,i=null,x=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",W),i.addEventListener("inputsourceschange",I),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(i,e)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Dt=null,bt=null;p.depth&&(bt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=p.stencil?eo:to,Dt=p.stencil?Qr:os);const zt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=u.createProjectionLayer(zt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new as(d.textureWidth,d.textureHeight,{format:Rn,type:qn,depthTexture:new T0(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ft={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ft),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new as(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await i.requestReferenceSpace(a),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function I(K){for(let mt=0;mt<K.removed.length;mt++){const ft=K.removed[mt],Dt=E.indexOf(ft);Dt>=0&&(E[Dt]=null,v[Dt].disconnect(ft))}for(let mt=0;mt<K.added.length;mt++){const ft=K.added[mt];let Dt=E.indexOf(ft);if(Dt===-1){for(let zt=0;zt<v.length;zt++)if(zt>=E.length){E.push(ft),Dt=zt;break}else if(E[zt]===null){E[zt]=ft,Dt=zt;break}if(Dt===-1)break}const bt=v[Dt];bt&&bt.connect(ft)}}const U=new L,F=new L;function $(K,mt,ft){U.setFromMatrixPosition(mt.matrixWorld),F.setFromMatrixPosition(ft.matrixWorld);const Dt=U.distanceTo(F),bt=mt.projectionMatrix.elements,zt=ft.projectionMatrix.elements,Se=bt[14]/(bt[10]-1),Wt=bt[14]/(bt[10]+1),D=(bt[9]+1)/bt[5],nt=(bt[9]-1)/bt[5],j=(bt[8]-1)/bt[0],st=(zt[8]+1)/zt[0],Q=Se*j,pt=Se*st,at=Dt/(-j+st),gt=at*-j;if(mt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(gt),K.translateZ(at),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),bt[10]===-1)K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const Xt=Se+at,Ht=Wt+at,P=Q-gt,b=pt+(Dt-gt),V=D*Wt/Ht*Xt,Y=nt*Wt/Ht*Xt;K.projectionMatrix.makePerspective(P,b,V,Y,Xt,Ht),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Z(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let mt=K.near,ft=K.far;_.texture!==null&&(_.depthNear>0&&(mt=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),C.near=y.near=R.near=mt,C.far=y.far=R.far=ft,(N!==C.near||z!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,z=C.far),C.layers.mask=K.layers.mask|6,R.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;const Dt=K.parent,bt=C.cameras;Z(C,Dt);for(let zt=0;zt<bt.length;zt++)Z(bt[zt],Dt);bt.length===2?$(C,R,y):C.projectionMatrix.copy(R.projectionMatrix),et(K,C,Dt)};function et(K,mt,ft){ft===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(ft.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=or*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(K){h=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(K){return m[K]};let ot=null;function It(K,mt){if(l=mt.getViewerPose(c||o),g=mt,l!==null){const ft=l.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Dt=!1;ft.length!==C.cameras.length&&(C.cameras.length=0,Dt=!0);for(let Wt=0;Wt<ft.length;Wt++){const D=ft[Wt];let nt=null;if(f!==null)nt=f.getViewport(D);else{const st=u.getViewSubImage(d,D);nt=st.viewport,Wt===0&&(t.setRenderTargetTextures(x,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(x))}let j=S[Wt];j===void 0&&(j=new Xe,j.layers.enable(Wt),j.viewport=new fe,S[Wt]=j),j.matrix.fromArray(D.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(D.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(nt.x,nt.y,nt.width,nt.height),Wt===0&&(C.matrix.copy(j.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Dt===!0&&C.cameras.push(j)}const bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Wt=u.getDepthInformation(ft[0]);Wt&&Wt.isValid&&Wt.texture&&_.init(Wt,i.renderState)}if(bt&&bt.includes("camera-access")&&(t.state.unbindTexture(),u))for(let Wt=0;Wt<ft.length;Wt++){const D=ft[Wt].camera;if(D){let nt=m[D];nt||(nt=new G0,m[D]=nt);const j=u.getCameraImage(D);nt.sourceTexture=j}}}for(let ft=0;ft<v.length;ft++){const Dt=E[ft],bt=v[ft];Dt!==null&&bt!==void 0&&bt.update(Dt,mt,c||o)}ot&&ot(K,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}const Tt=new z0;Tt.setAnimationLoop(It),this.setAnimationLoop=function(K){ot=K},this.dispose=function(){}}}const Wi=new Ln,x_=new ce;function M_(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,x0(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?h(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,Wi.copy(v),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(Wi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function y_(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function c(M,x){let v=i[M.id];v===void 0&&(g(M),v=l(M),i[M.id]=v,M.addEventListener("dispose",m));const E=x.program;n.updateUBOMapping(M,E);const w=t.render.frame;r[M.id]!==w&&(d(M),r[M.id]=w)}function l(M){const x=u();M.__bindingPointIndex=x;const v=s.createBuffer(),E=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=i[M.id],v=M.uniforms,E=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,A=v.length;w<A;w++){const R=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,S=R.length;y<S;y++){const C=R[y];if(f(C,w,y,E)===!0){const N=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let W=0;W<z.length;W++){const I=z[W],U=_(I);typeof I=="number"||typeof I=="boolean"?(C.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,N+H,C.__data)):I.isMatrix3?(C.__data[0]=I.elements[0],C.__data[1]=I.elements[1],C.__data[2]=I.elements[2],C.__data[3]=0,C.__data[4]=I.elements[3],C.__data[5]=I.elements[4],C.__data[6]=I.elements[5],C.__data[7]=0,C.__data[8]=I.elements[6],C.__data[9]=I.elements[7],C.__data[10]=I.elements[8],C.__data[11]=0):(I.toArray(C.__data,H),H+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,x,v,E){const w=M.value,A=x+"_"+v;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{const R=E[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return E[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(M){const x=M.uniforms;let v=0;const E=16;for(let A=0,R=x.length;A<R;A++){const y=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,C=y.length;S<C;S++){const N=y[S],z=Array.isArray(N.value)?N.value:[N.value];for(let H=0,W=z.length;H<W;H++){const I=z[H],U=_(I),F=v%E,$=F%U.boundary,Z=F+$;v+=$,Z!==0&&E-Z<U.storage&&(v+=E-Z),N.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=U.storage}}}const w=v%E;return w>0&&(v+=E-w),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:h,update:c,dispose:p}}class S_{constructor(t={}){const{canvas:e=Md(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=Ce;let w=0,A=0,R=null,y=-1,S=null;const C=new fe,N=new fe;let z=null;const H=new Zt(0);let W=0,I=e.width,U=e.height,F=1,$=null,Z=null;const et=new fe(0,0,I,U),ot=new fe(0,0,I,U);let It=!1;const Tt=new Zc;let K=!1,mt=!1;const ft=new ce,Dt=new L,bt=new fe,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function Wt(){return R===null?F:1}let D=n;function nt(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nc}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ct,!1),D===null){const B="webgl2";if(D=nt(B,T),D===null)throw nt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let j,st,Q,pt,at,gt,Xt,Ht,P,b,V,Y,it,J,Pt,dt,At,Rt,lt,yt,Bt,Lt,xt,Jt;function O(){j=new Ig(D),j.init(),Lt=new p_(D,j),st=new wg(D,j,t,Lt),Q=new f_(D,j),st.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),pt=new Ng(D),at=new Q2,gt=new d_(D,j,Q,at,st,Lt,pt),Xt=new Ag(v),Ht=new Lg(v),P=new Hp(D),xt=new bg(D,P),b=new Dg(D,P,pt,xt),V=new Og(D,b,P,pt),lt=new Fg(D,st,gt),dt=new Tg(at),Y=new j2(v,Xt,Ht,j,st,xt,dt),it=new M_(v,at),J=new e_,Pt=new a_(j),Rt=new Sg(v,Xt,Ht,Q,V,f,h),At=new h_(v,V,st),Jt=new y_(D,pt,st,Q),yt=new Eg(D,j,pt),Bt=new Ug(D,j,pt),pt.programs=Y.programs,v.capabilities=st,v.extensions=j,v.properties=at,v.renderLists=J,v.shadowMap=At,v.state=Q,v.info=pt}O();const ut=new v_(v,D);this.xr=ut,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=j.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=j.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(I,U,!1))},this.getSize=function(T){return T.set(I,U)},this.setSize=function(T,B,G=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=T,U=B,e.width=Math.floor(T*F),e.height=Math.floor(B*F),G===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(I*F,U*F).floor()},this.setDrawingBufferSize=function(T,B,G){I=T,U=B,F=G,e.width=Math.floor(T*G),e.height=Math.floor(B*G),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(et)},this.setViewport=function(T,B,G,X){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,B,G,X),Q.viewport(C.copy(et).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(ot)},this.setScissor=function(T,B,G,X){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,B,G,X),Q.scissor(N.copy(ot).multiplyScalar(F).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(T){Q.setScissorTest(It=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,G=!0){let X=0;if(T){let k=!1;if(R!==null){const ht=R.texture.format;k=ht===Vc||ht===Hc||ht===kc}if(k){const ht=R.texture.type,Mt=ht===qn||ht===os||ht===jr||ht===Qr||ht===Oc||ht===zc,wt=Rt.getClearColor(),St=Rt.getClearAlpha(),Ot=wt.r,kt=wt.g,Ut=wt.b;Mt?(g[0]=Ot,g[1]=kt,g[2]=Ut,g[3]=St,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ot,_[1]=kt,_[2]=Ut,_[3]=St,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}B&&(X|=D.DEPTH_BUFFER_BIT),G&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Rt.dispose(),J.dispose(),Pt.dispose(),at.dispose(),Xt.dispose(),Ht.dispose(),V.dispose(),xt.dispose(),Jt.dispose(),Y.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Dn),ut.removeEventListener("sessionend",xh),Oi.stop()};function _t(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=pt.autoReset,B=At.enabled,G=At.autoUpdate,X=At.needsUpdate,k=At.type;O(),pt.autoReset=T,At.enabled=B,At.autoUpdate=G,At.needsUpdate=X,At.type=k}function ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function tt(T){const B=T.target;B.removeEventListener("dispose",tt),Ct(B)}function Ct(T){qt(T),at.remove(T)}function qt(T){const B=at.get(T).programs;B!==void 0&&(B.forEach(function(G){Y.releaseProgram(G)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,G,X,k,ht){B===null&&(B=zt);const Mt=k.isMesh&&k.matrixWorld.determinant()<0,wt=hf(T,B,G,X,k);Q.setMaterial(X,Mt);let St=G.index,Ot=1;if(X.wireframe===!0){if(St=b.getWireframeAttribute(G),St===void 0)return;Ot=2}const kt=G.drawRange,Ut=G.attributes.position;let ee=kt.start*Ot,he=(kt.start+kt.count)*Ot;ht!==null&&(ee=Math.max(ee,ht.start*Ot),he=Math.min(he,(ht.start+ht.count)*Ot)),St!==null?(ee=Math.max(ee,0),he=Math.min(he,St.count)):Ut!=null&&(ee=Math.max(ee,0),he=Math.min(he,Ut.count));const Te=he-ee;if(Te<0||Te===1/0)return;xt.setup(k,X,wt,G,St);let xe,de=yt;if(St!==null&&(xe=P.get(St),de=Bt,de.setIndex(xe)),k.isMesh)X.wireframe===!0?(Q.setLineWidth(X.wireframeLinewidth*Wt()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(k.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),Q.setLineWidth(Nt*Wt()),k.isLineSegments?de.setMode(D.LINES):k.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else k.isPoints?de.setMode(D.POINTS):k.isSprite&&de.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Nt=k._multiDrawStarts,be=k._multiDrawCounts,ie=k._multiDrawCount,je=St?P.get(St).bytesPerElement:1,vs=at.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<ie;Qe++)vs.setValue(D,"_gl_DrawID",Qe),de.render(Nt[Qe]/je,be[Qe])}else if(k.isInstancedMesh)de.renderInstances(ee,Te,k.count);else if(G.isInstancedBufferGeometry){const Nt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,be=Math.min(G.instanceCount,Nt);de.renderInstances(ee,Te,be)}else de.render(ee,Te)};function _e(T,B,G){T.transparent===!0&&T.side===ke&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,po(T,B,G),T.side=Ui,T.needsUpdate=!0,po(T,B,G),T.side=ke):po(T,B,G)}this.compile=function(T,B,G=null){G===null&&(G=T),p=Pt.get(G),p.init(B),x.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==G&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ht=k.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){const wt=ht[Mt];_e(wt,G,k),X.add(wt)}else _e(ht,G,k),X.add(ht)}),p=x.pop(),X},this.compileAsync=function(T,B,G=null){const X=this.compile(T,B,G);return new Promise(k=>{function ht(){if(X.forEach(function(Mt){at.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){k(T);return}setTimeout(ht,10)}j.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ae=null;function $n(T){ae&&ae(T)}function Dn(){Oi.stop()}function xh(){Oi.start()}const Oi=new z0;Oi.setAnimationLoop($n),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(T){ae=T,ut.setAnimationLoop(T),T===null?Oi.stop():Oi.start()},ut.addEventListener("sessionstart",Dn),ut.addEventListener("sessionend",xh),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,R),p=Pt.get(T,x.length),p.init(B),x.push(p),ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Tt.setFromProjectionMatrix(ft,kn,B.reversedDepth),mt=this.localClippingEnabled,K=dt.init(this.clippingPlanes,mt),m=J.get(T,M.length),m.init(),M.push(m),ut.enabled===!0&&ut.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&Ga(ht,B,-1/0,v.sortObjects)}Ga(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,Z),Se=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Se&&Rt.addToRenderList(m,T),this.info.render.frame++,K===!0&&dt.beginShadows();const G=p.state.shadowsArray;At.render(G,T,B),K===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ht=B.cameras;if(k.length>0)for(let Mt=0,wt=ht.length;Mt<wt;Mt++){const St=ht[Mt];yh(X,k,T,St)}Se&&Rt.render(T);for(let Mt=0,wt=ht.length;Mt<wt;Mt++){const St=ht[Mt];Mh(m,T,St,St.viewport)}}else k.length>0&&yh(X,k,T,B),Se&&Rt.render(T),Mh(m,T,B);R!==null&&A===0&&(gt.updateMultisampleRenderTarget(R),gt.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(v,T,B),xt.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],K===!0&&dt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ga(T,B,G,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Tt.intersectsSprite(T)){X&&bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ft);const Mt=V.update(T),wt=T.material;wt.visible&&m.push(T,Mt,wt,G,bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Tt.intersectsObject(T))){const Mt=V.update(T),wt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),bt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),bt.copy(Mt.boundingSphere.center)),bt.applyMatrix4(T.matrixWorld).applyMatrix4(ft)),Array.isArray(wt)){const St=Mt.groups;for(let Ot=0,kt=St.length;Ot<kt;Ot++){const Ut=St[Ot],ee=wt[Ut.materialIndex];ee&&ee.visible&&m.push(T,Mt,ee,G,bt.z,Ut)}}else wt.visible&&m.push(T,Mt,wt,G,bt.z,null)}}const ht=T.children;for(let Mt=0,wt=ht.length;Mt<wt;Mt++)Ga(ht[Mt],B,G,X)}function Mh(T,B,G,X){const k=T.opaque,ht=T.transmissive,Mt=T.transparent;p.setupLightsView(G),K===!0&&dt.setGlobalState(v.clippingPlanes,G),X&&Q.viewport(C.copy(X)),k.length>0&&fo(k,B,G),ht.length>0&&fo(ht,B,G),Mt.length>0&&fo(Mt,B,G),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function yh(T,B,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new as(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?ho:qn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ht=p.state.transmissionRenderTarget[X.id],Mt=X.viewport||C;ht.setSize(Mt.z*v.transmissionResolutionScale,Mt.w*v.transmissionResolutionScale);const wt=v.getRenderTarget(),St=v.getActiveCubeFace(),Ot=v.getActiveMipmapLevel();v.setRenderTarget(ht),v.getClearColor(H),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Se&&Rt.render(G);const kt=v.toneMapping;v.toneMapping=Li;const Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),K===!0&&dt.setGlobalState(v.clippingPlanes,X),fo(T,G,X),gt.updateMultisampleRenderTarget(ht),gt.updateRenderTargetMipmap(ht),j.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let he=0,Te=B.length;he<Te;he++){const xe=B[he],de=xe.object,Nt=xe.geometry,be=xe.material,ie=xe.group;if(be.side===ke&&de.layers.test(X.layers)){const je=be.side;be.side=qe,be.needsUpdate=!0,Sh(de,G,X,Nt,be,ie),be.side=je,be.needsUpdate=!0,ee=!0}}ee===!0&&(gt.updateMultisampleRenderTarget(ht),gt.updateRenderTargetMipmap(ht))}v.setRenderTarget(wt,St,Ot),v.setClearColor(H,W),Ut!==void 0&&(X.viewport=Ut),v.toneMapping=kt}function fo(T,B,G){const X=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ht=T.length;k<ht;k++){const Mt=T[k],wt=Mt.object,St=Mt.geometry,Ot=Mt.group;let kt=Mt.material;kt.allowOverride===!0&&X!==null&&(kt=X),wt.layers.test(G.layers)&&Sh(wt,B,G,St,kt,Ot)}}function Sh(T,B,G,X,k,ht){T.onBeforeRender(v,B,G,X,k,ht),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,B,G,X,T,ht),k.transparent===!0&&k.side===ke&&k.forceSinglePass===!1?(k.side=qe,k.needsUpdate=!0,v.renderBufferDirect(G,B,X,k,T,ht),k.side=Ui,k.needsUpdate=!0,v.renderBufferDirect(G,B,X,k,T,ht),k.side=ke):v.renderBufferDirect(G,B,X,k,T,ht),T.onAfterRender(v,B,G,X,k,ht)}function po(T,B,G){B.isScene!==!0&&(B=zt);const X=at.get(T),k=p.state.lights,ht=p.state.shadowsArray,Mt=k.state.version,wt=Y.getParameters(T,k.state,ht,B,G),St=Y.getProgramCacheKey(wt);let Ot=X.programs;X.environment=T.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(T.isMeshStandardMaterial?Ht:Xt).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",tt),Ot=new Map,X.programs=Ot);let kt=Ot.get(St);if(kt!==void 0){if(X.currentProgram===kt&&X.lightsStateVersion===Mt)return Eh(T,wt),kt}else wt.uniforms=Y.getUniforms(T),T.onBeforeCompile(wt,v),kt=Y.acquireProgram(wt,St),Ot.set(St,kt),X.uniforms=wt.uniforms;const Ut=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=dt.uniform),Eh(T,wt),X.needsLights=ff(T),X.lightsStateVersion=Mt,X.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=kt,X.uniformsList=null,kt}function bh(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=la.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Eh(T,B){const G=at.get(T);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function hf(T,B,G,X,k){B.isScene!==!0&&(B=zt),gt.resetTextureUnits();const ht=B.fog,Mt=X.isMeshStandardMaterial?B.environment:null,wt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:rr,St=(X.isMeshStandardMaterial?Ht:Xt).get(X.envMap||Mt),Ot=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!G.morphAttributes.position,ee=!!G.morphAttributes.normal,he=!!G.morphAttributes.color;let Te=Li;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Te=v.toneMapping);const xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=xe!==void 0?xe.length:0,Nt=at.get(X),be=p.state.lights;if(K===!0&&(mt===!0||T!==S)){const Ve=T===S&&X.id===y;dt.setState(X,T,Ve)}let ie=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==be.state.version||Nt.outputColorSpace!==wt||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==St||X.fog===!0&&Nt.fog!==ht||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==dt.numPlanes||Nt.numIntersection!==dt.numIntersection)||Nt.vertexAlphas!==Ot||Nt.vertexTangents!==kt||Nt.morphTargets!==Ut||Nt.morphNormals!==ee||Nt.morphColors!==he||Nt.toneMapping!==Te||Nt.morphTargetsCount!==de)&&(ie=!0):(ie=!0,Nt.__version=X.version);let je=Nt.currentProgram;ie===!0&&(je=po(X,B,k));let vs=!1,Qe=!1,Er=!1;const Ee=je.getUniforms(),ln=Nt.uniforms;if(Q.useProgram(je.program)&&(vs=!0,Qe=!0,Er=!0),X.id!==y&&(y=X.id,Qe=!0),vs||S!==T){Q.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ee.setValue(D,"projectionMatrix",T.projectionMatrix),Ee.setValue(D,"viewMatrix",T.matrixWorldInverse);const Je=Ee.map.cameraPosition;Je!==void 0&&Je.setValue(D,Dt.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&Ee.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ee.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Qe=!0,Er=!0)}if(k.isSkinnedMesh){Ee.setOptional(D,k,"bindMatrix"),Ee.setOptional(D,k,"bindMatrixInverse");const Ve=k.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Ee.setValue(D,"boneTexture",Ve.boneTexture,gt))}k.isBatchedMesh&&(Ee.setOptional(D,k,"batchingTexture"),Ee.setValue(D,"batchingTexture",k._matricesTexture,gt),Ee.setOptional(D,k,"batchingIdTexture"),Ee.setValue(D,"batchingIdTexture",k._indirectTexture,gt),Ee.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Ee.setValue(D,"batchingColorTexture",k._colorsTexture,gt));const cn=G.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&lt.update(k,G,je),(Qe||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,Ee.setValue(D,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ln.envMap.value=St,ln.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(ln.envMapIntensity.value=B.environmentIntensity),Qe&&(Ee.setValue(D,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&uf(ln,Er),ht&&X.fog===!0&&it.refreshFogUniforms(ln,ht),it.refreshMaterialUniforms(ln,X,F,U,p.state.transmissionRenderTarget[T.id]),la.upload(D,bh(Nt),ln,gt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(la.upload(D,bh(Nt),ln,gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ee.setValue(D,"center",k.center),Ee.setValue(D,"modelViewMatrix",k.modelViewMatrix),Ee.setValue(D,"normalMatrix",k.normalMatrix),Ee.setValue(D,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ve=X.uniformsGroups;for(let Je=0,Wa=Ve.length;Je<Wa;Je++){const zi=Ve[Je];Jt.update(zi,je),Jt.bind(zi,je)}}return je}function uf(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function ff(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,B,G){const X=at.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),at.get(T.texture).__webglTexture=B,at.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const G=at.get(T);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};const df=D.createFramebuffer();this.setRenderTarget=function(T,B=0,G=0){R=T,w=B,A=G;let X=!0,k=null,ht=!1,Mt=!1;if(T){const St=at.get(T);if(St.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)gt.setupRenderTarget(T);else if(St.__hasExternalTextures)gt.rebindTextures(T,at.get(T.texture).__webglTexture,at.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ut=T.depthTexture;if(St.__boundDepthTexture!==Ut){if(Ut!==null&&at.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(T)}}const Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Mt=!0);const kt=at.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[B])?k=kt[B][G]:k=kt[B],ht=!0):T.samples>0&&gt.useMultisampledRTT(T)===!1?k=at.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?k=kt[G]:k=kt,C.copy(T.viewport),N.copy(T.scissor),z=T.scissorTest}else C.copy(et).multiplyScalar(F).floor(),N.copy(ot).multiplyScalar(F).floor(),z=It;if(G!==0&&(k=df),Q.bindFramebuffer(D.FRAMEBUFFER,k)&&X&&Q.drawBuffers(T,k),Q.viewport(C),Q.scissor(N),Q.setScissorTest(z),ht){const St=at.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,G)}else if(Mt){const St=B;for(let Ot=0;Ot<T.textures.length;Ot++){const kt=at.get(T.textures[Ot]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ot,kt.__webglTexture,G,St)}}else if(T!==null&&G!==0){const St=at.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,St.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(T,B,G,X,k,ht,Mt,wt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=at.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(St=St[Mt]),St){Q.bindFramebuffer(D.FRAMEBUFFER,St);try{const Ot=T.textures[wt],kt=Ot.format,Ut=Ot.type;if(!st.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&G>=0&&G<=T.height-k&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(B,G,X,k,Lt.convert(kt),Lt.convert(Ut),ht))}finally{const Ot=R!==null?at.get(R).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,B,G,X,k,ht,Mt,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=at.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(St=St[Mt]),St)if(B>=0&&B<=T.width-X&&G>=0&&G<=T.height-k){Q.bindFramebuffer(D.FRAMEBUFFER,St);const Ot=T.textures[wt],kt=Ot.format,Ut=Ot.type;if(!st.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(B,G,X,k,Lt.convert(kt),Lt.convert(Ut),0);const he=R!==null?at.get(R).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,he);const Te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await yd(D,Te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(ee),D.deleteSync(Te),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,G=0){const X=Math.pow(2,-G),k=Math.floor(T.image.width*X),ht=Math.floor(T.image.height*X),Mt=B!==null?B.x:0,wt=B!==null?B.y:0;gt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,Mt,wt,k,ht),Q.unbindTexture()};const pf=D.createFramebuffer(),mf=D.createFramebuffer();this.copyTextureToTexture=function(T,B,G=null,X=null,k=0,ht=null){ht===null&&(k!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=k,k=0):ht=0);let Mt,wt,St,Ot,kt,Ut,ee,he,Te;const xe=T.isCompressedTexture?T.mipmaps[ht]:T.image;if(G!==null)Mt=G.max.x-G.min.x,wt=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,Ot=G.min.x,kt=G.min.y,Ut=G.isBox3?G.min.z:0;else{const cn=Math.pow(2,-k);Mt=Math.floor(xe.width*cn),wt=Math.floor(xe.height*cn),T.isDataArrayTexture?St=xe.depth:T.isData3DTexture?St=Math.floor(xe.depth*cn):St=1,Ot=0,kt=0,Ut=0}X!==null?(ee=X.x,he=X.y,Te=X.z):(ee=0,he=0,Te=0);const de=Lt.convert(B.format),Nt=Lt.convert(B.type);let be;B.isData3DTexture?(gt.setTexture3D(B,0),be=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(gt.setTexture2DArray(B,0),be=D.TEXTURE_2D_ARRAY):(gt.setTexture2D(B,0),be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const ie=D.getParameter(D.UNPACK_ROW_LENGTH),je=D.getParameter(D.UNPACK_IMAGE_HEIGHT),vs=D.getParameter(D.UNPACK_SKIP_PIXELS),Qe=D.getParameter(D.UNPACK_SKIP_ROWS),Er=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);const Ee=T.isDataArrayTexture||T.isData3DTexture,ln=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const cn=at.get(T),Ve=at.get(B),Je=at.get(cn.__renderTarget),Wa=at.get(Ve.__renderTarget);Q.bindFramebuffer(D.READ_FRAMEBUFFER,Je.__webglFramebuffer),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wa.__webglFramebuffer);for(let zi=0;zi<St;zi++)Ee&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(T).__webglTexture,k,Ut+zi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(B).__webglTexture,ht,Te+zi)),D.blitFramebuffer(Ot,kt,Mt,wt,ee,he,Mt,wt,D.DEPTH_BUFFER_BIT,D.NEAREST);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||at.has(T)){const cn=at.get(T),Ve=at.get(B);Q.bindFramebuffer(D.READ_FRAMEBUFFER,pf),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,mf);for(let Je=0;Je<St;Je++)Ee?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,cn.__webglTexture,k,Ut+Je):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,cn.__webglTexture,k),ln?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.__webglTexture,ht,Te+Je):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ve.__webglTexture,ht),k!==0?D.blitFramebuffer(Ot,kt,Mt,wt,ee,he,Mt,wt,D.COLOR_BUFFER_BIT,D.NEAREST):ln?D.copyTexSubImage3D(be,ht,ee,he,Te+Je,Ot,kt,Mt,wt):D.copyTexSubImage2D(be,ht,ee,he,Ot,kt,Mt,wt);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ln?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(be,ht,ee,he,Te,Mt,wt,St,de,Nt,xe.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(be,ht,ee,he,Te,Mt,wt,St,de,xe.data):D.texSubImage3D(be,ht,ee,he,Te,Mt,wt,St,de,Nt,xe):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,ee,he,Mt,wt,de,Nt,xe.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,ee,he,xe.width,xe.height,de,xe.data):D.texSubImage2D(D.TEXTURE_2D,ht,ee,he,Mt,wt,de,Nt,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,ie),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,je),D.pixelStorei(D.UNPACK_SKIP_PIXELS,vs),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Er),ht===0&&B.generateMipmaps&&D.generateMipmap(be),Q.unbindTexture()},this.copyTextureToTexture3D=function(T,B,G=null,X=null,k=0){return Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,G,X,k)},this.initRenderTarget=function(T){at.get(T).__webglFramebuffer===void 0&&gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?gt.setTextureCube(T,0):T.isData3DTexture?gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?gt.setTexture2DArray(T,0):gt.setTexture2D(T,0),Q.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,Q.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}function b_(s,t){const e=document.documentElement,n=document,i=document.getElementById("screen-mode"),r=document.getElementById("rotate-screen-mode"),o=document.getElementById("screen-guide"),a=document.getElementById("screen-guide-text"),h=document.getElementById("screen-guide-close"),c=matchMedia("(display-mode: standalone)"),l=matchMedia("(display-mode: fullscreen)"),u=navigator.standalone,d=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let f=!1,g=!1,_=null;const m=()=>n.fullscreenElement??n.webkitFullscreenElement,p=()=>typeof e.requestFullscreen=="function"&&n.fullscreenEnabled!==!1||typeof e.webkitRequestFullscreen=="function"&&n.webkitFullscreenEnabled!==!1;function M(){const E=!!m(),w=!!(u||c.matches||l.matches),A=E?"Выйти из полноэкранного режима":"На весь экран";i.hidden=r.hidden=!E&&(w||!s&&!p()),i.title=r.textContent=A,i.setAttribute("aria-label",A),i.setAttribute("aria-pressed",String(E)),t()}function x(E){_=E,a.textContent=d?"Откройте игру в Safari, нажмите «Поделиться» → «На экран „Домой“». Если есть переключатель «Открывать как веб‑приложение», включите его. Затем запустите «Подъезд» с домашнего экрана.":s?"Откройте игру в обычной вкладке браузера. Для запуска без адресной строки выберите в меню браузера «Установить приложение» или «Добавить на главный экран», затем откройте «Подъезд» со значка.":"Откройте игру в отдельной вкладке. Если полноэкранный режим недоступен, используйте команду полноэкранного просмотра в меню браузера.",typeof o.showModal=="function"?o.showModal():o.setAttribute("open",""),h.focus()}h.addEventListener("click",()=>{typeof o.close=="function"?o.close():(o.removeAttribute("open"),_==null||_.focus())}),o.addEventListener("close",()=>_==null?void 0:_.focus());async function v(E){var w,A;if(!g){g=!0;try{m()?typeof n.exitFullscreen=="function"?await n.exitFullscreen():await((w=n.webkitExitFullscreen)==null?void 0:w.call(n)):p()?typeof e.requestFullscreen=="function"&&n.fullscreenEnabled!==!1?await e.requestFullscreen({navigationUI:"hide"}):await((A=e.webkitRequestFullscreen)==null?void 0:A.call(e)):E&&x(E)}catch{E&&x(E)}finally{g=!1,M()}}}for(const E of[i,r])E.addEventListener("click",()=>{f=!0,v(E)});return document.addEventListener("fullscreenchange",M),document.addEventListener("webkitfullscreenchange",M),c.addEventListener("change",M),l.addEventListener("change",M),M(),()=>{f||!s||(f=!0,!m()&&!u&&!c.matches&&!l.matches&&p()&&v())}}const Pe=5.6,W0=[9,10,10,11,11],ga=W0.length,Ai=[[0,-1],[1,0],[0,1],[-1,0]],$s=s=>(s+2)%4;function ye(s){return()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Al(s,t){for(let e=s.length-1;e>0;e--){const n=Math.floor(t()*(e+1)),i=s[e];s[e]=s[n],s[n]=i}return s}function Sc(s,t,e=n=>!0){const n=[t],i=Array(s.length).fill(-1),r=Array(s.length).fill(-1);r[t]=0;for(let o=0;o<n.length;o++){const a=n[o];for(const h of s[a].links)h<0||r[h]>=0||!e(h)||(i[h]=a,r[h]=r[a]+1,n.push(h))}return{queue:n,parent:i,distance:r}}function bc(s,t,e,n){const{parent:i,distance:r}=Sc(s,t,n);if(r[e]<0)return[];const o=[];for(let a=e;a!==t;a=i[a])o.unshift(a);return o}function E_(s,t,e=!1){const n=W0[t-1],i=ye(s^Math.imul(t,95127411));for(;;){const r=Array.from({length:n*n},(N,z)=>({id:z,x:z%n,z:Math.floor(z/n),links:[-1,-1,-1,-1],kind:"hall"})),o=(N,z)=>{const[H,W]=Ai[z],I=N.x+H,U=N.z+W;return I>=0&&I<n&&U>=0&&U<n?U*n+I:-1},a=(N,z,H)=>{r[N].links[H]=z,r[z].links[$s(H)]=N},h=Math.floor(i()*n)+(i()<.5?0:n*(n-1)),c=[h],l=new Set(c);for(;c.length;){const N=c[c.length-1],z=c[c.length-2],H=z===void 0?-1:$s(r[N].links.indexOf(z)),W=Al([0,1,2,3],i);H>=0&&i()<.66&&W.unshift(H);const I=W.find(U=>{const F=o(r[N],U);return F>=0&&!l.has(F)});if(I===void 0)c.pop();else{const U=o(r[N],I);a(N,U,I),l.add(U),c.push(U)}}const u=t>1&&!e,d=r[h].links.filter(N=>N>=0);if(u&&d.length!==1)continue;const f=u?d[0]:h,g=r.filter(N=>N.id!==h&&N.id!==f&&N.links.filter(z=>z>=0).length===1);if(g.length<7)continue;const _=new Set([...g.map(N=>N.id),h,f]),m=Al(r.flatMap(N=>[1,2].flatMap(z=>{const H=o(N,z);return H>=0&&N.links[z]<0&&!_.has(N.id)&&!_.has(H)?[[N.id,H,z]]:[]})),i),p=17+(t>2?4:0);for(const[N,z,H]of m.slice(0,p))a(N,z,H);const{distance:M}=Sc(r,f);g.sort((N,z)=>M[z.id]-M[N.id]);const x=g[0];if(M[x.id]<14)continue;const v=[f,...bc(r,f,x.id,()=>!0)];let E=0;for(let N=1;N<v.length;N++){const z=v[N-1],H=v[N],W=r[z].links.indexOf(H);r[z].links[W]=r[H].links[$s(W)]=-1,Sc(r,z).distance[H]>=0&&E++,a(z,H,W)}if(E<v.length*.63)continue;x.kind="stairs";const w=g.slice(1).reverse();let A=-1;if(t>1){const N=u?r[h]:w.find(z=>M[z.id]>=3&&M[z.id]<=9)??w[0];N.kind="safe",A=N.id}const y=Al(w.filter(N=>N.id!==A),i).slice(0,5+Math.floor(i()*3)),S=ye(s^Math.imul(t,180113));for(const N of y)N.kind="apartment",N.rooms=1+Math.floor(i()*3),N.bathroom=S()<.62;y.some(N=>N.bathroom)||(y[0].bathroom=!0);const C=r.filter(N=>N.kind==="hall"&&M[N.id]>=9&&M[N.id]<=17);return{cells:r,side:n,start:f,stairs:x.id,safe:A,stalker:C[Math.floor(i()*C.length)].id}}}function Du(s,t,e){const n=Math.floor(t/Pe+.5),i=Math.floor(e/Pe+.5);return n>=0&&n<s&&i>=0&&i<s?i*s+n:-1}const Uu=new pe({color:4602674,roughness:.95}),w_=new pe({color:7627352,roughness:.95}),Go=new pe({color:7951179,roughness:.91}),T_=new pe({color:1445647,roughness:.58}),A_=new ms(1,12,8),R_=new Gn(.011,.015,.058,7);function C_(s){return s<.25}class P_{constructor(t){q(this,"model",new Me);q(this,"feet",[]);q(this,"tail",[]);q(this,"runs",[]);q(this,"current");const e=(n,i,r,o,a,h,c)=>{const l=new Gt(A_,n);return l.position.set(i,r,o),l.scale.set(a,h,c),this.model.add(l),l};e(Uu,0,.095,-.039,.103,.076,.152),e(w_,0,.071,.036,.086,.054,.123),e(Uu,0,.114,.109,.07,.061,.083),e(Go,0,.1,.178,.029,.021,.033);for(const n of[-1,1]){e(Go,n*.057,.155,.084,.033,.042,.017),e(T_,n*.058,.127,.14,.014,.014,.012);for(const i of[-.1,.08])this.feet.push(e(Go,n*.076,.033,i,.026,.02,.04))}for(let n=0;n<7;n++){const i=new Gt(R_,Go);i.rotation.x=Math.PI/2,i.position.set(0,.037,-.16-n*.045),i.scale.x=i.scale.z=1-n*.1,this.model.add(i),this.tail.push(i)}t.add(this.model),this.clear()}clear(){this.model.visible=!1,this.runs=[],this.current=void 0}add(t,e,n,i){this.runs.push({from:t,to:e,drift:n,ready:C_(i),triggered:!1,started:0})}update(t,e,n){let i=!1;if(!this.current){const l=this.runs.find(u=>!u.triggered&&Math.hypot(e.x-u.from.x,e.z-u.from.z)<4.3&&n(e,u.from));l&&(l.triggered=!0,l.ready&&(l.started=t,this.current=l,i=!0))}const r=this.current;if(!r)return i;const o=Math.hypot(r.to.x-r.from.x,r.to.z-r.from.z),a=(t-r.started)*4.25/o;if(a>1)return this.current=void 0,this.model.visible=!1,i;const h=Math.sin(Math.PI*a)**.67;this.model.visible=!0,this.model.position.set(Yt.lerp(r.from.x,r.to.x,a)+r.drift.x*h,Math.abs(Math.sin(t*43))*.025,Yt.lerp(r.from.z,r.to.z,a)+r.drift.z*h);const c=Math.sin(Math.PI*Math.min(1,a+.018))**.67;this.model.rotation.y=Math.atan2(r.to.x-r.from.x+(c-h)*r.drift.x*55,r.to.z-r.from.z+(c-h)*r.drift.z*55);for(let l=0;l<this.feet.length;l++){const u=Math.sin(t*46+(l===0||l===3?0:Math.PI));this.feet[l].rotation.x=.57*u,this.feet[l].position.y=.024+.024*Math.max(0,u)}for(let l=0;l<this.tail.length;l++)this.tail[l].position.x=Math.sin(t*19-l*.4)*l*.007,this.tail[l].rotation.y=Math.sin(t*19-l*.4)*.4;return i}}function L_(s){const t=ye(1982);function e(c,l=.91){const u=s(256,256,d=>{c(d);for(let f=0;f<16600;f++)d.fillStyle=f%2?"#f3eacc":"#1e120a",d.globalAlpha=t()*.14,d.fillRect(t()*256,t()*256,1+t()*2,1);d.globalAlpha=1});return new pe({map:u,roughness:l})}const n=e(c=>{c.fillStyle="#565b52",c.fillRect(0,0,256,256);for(let l=0;l<256;l+=32)for(let u=0;u<256;u+=32)c.fillStyle=l===32?"#437171":["#7eaaa6","#81a8a0","#8baea0"][Math.floor(t()*3)],c.fillRect(u+1,l+1,31,31),c.fillStyle="#c9dcc4",c.fillRect(u+2,l+2,28,1),l===32?(c.beginPath(),c.moveTo(u,l+16),c.lineTo(u+16,l+6),c.lineTo(u+32,l+16),c.lineTo(u+16,l+26),c.closePath(),c.fill(),c.fillStyle="#588181",c.fillRect(u+13,l+13,6,6)):t()<.1&&(c.strokeStyle="#496463",c.beginPath(),c.moveTo(u,l+16),c.lineTo(u+8,l+10),c.lineTo(u+12,l+12),c.lineTo(u+18,l),c.stroke())},.49),i=e(c=>{c.fillStyle="#ac9978",c.fillRect(0,0,256,256);for(let l=0;l<256;l+=16){c.fillStyle="#84694e",c.fillRect(l,0,1,256),c.fillStyle="#c4ae88",c.fillRect(l+1,0,1,256);for(let u=l%32-16;u<256;u+=32){c.fillStyle="#896e55",c.fillRect(l+8,u+9,1,15);for(const d of[-1,1])for(const f of[10,17])c.beginPath(),c.ellipse(l+8.5+d*2.8,u+f,3.9,1.65,d*-.9,0,2*Math.PI),c.fill()}}}),r=e(c=>{c.fillStyle="#342720",c.fillRect(0,0,256,256);for(let l=0;l<256;l+=32)for(let u=0;u<256;u+=32){c.save(),c.translate(u+16,l+16),(u+l)%64&&c.rotate(Math.PI/2);for(let d=-16;d<16;d+=8){c.fillStyle=["#785340","#76523c","#76553c","#825e44","#6c4938"][Math.floor(t()*5)],c.fillRect(-15.4,d+.5,31.4,7.5);for(let f=0;f<5;f++)c.fillStyle=t()>.5?"#38271e53":"#d1b48048",c.fillRect(-15+t()*14,d+t()*6+1,t()*16,.6)}c.restore()}},.74),o=e(c=>{c.fillStyle="#868a81",c.fillRect(0,0,256,256),c.fillStyle="#d7bc91",c.beginPath(),c.arc(62,81,31,0,2*Math.PI),c.fill();for(let l=0;l<95;l++){const u=t()*256;c.fillStyle="#4c5349",c.fillRect(u,98+18*Math.sin(u/50)-t()*28,16,110)}c.fillStyle="#798781",c.fillRect(0,135,256,130);for(let l=0;l<250;l++)c.fillStyle=l%2?"#505e58":"#a9ac9c",c.fillRect(t()*256,135+t()*121,t()*30,2);for(const[l,u]of[[32,99],[208,171],[234,117],[169,102]]){c.fillStyle="#403728",c.fillRect(l-4,231-u,8,u);for(let d=0;d<15;d++){const f=218-u+d*u/20;c.fillStyle=d%2?"#293a2b":"#334032",c.beginPath(),c.moveTo(l,f),c.lineTo(l+d*2.5,f+31),c.lineTo(l-d*2.5,f+31),c.fill()}}c.fillStyle="#48493a",c.fillRect(0,224,256,32)}),a=e(c=>{c.fillStyle="#c9c4a8",c.fillRect(0,0,256,256),c.strokeStyle="#777261",c.lineWidth=3,c.strokeRect(8,8,240,240),c.fillStyle="#9b3024",c.fillRect(63,81,130,44),c.fillRect(106,38,44,130),c.font="bold 32px Arial",c.textAlign="center",c.fillText("АПТЕЧКА",128,214);for(let l=0;l<380;l++){const u=t()*256,d=t()*256;Math.min(u,d,256-u,256-d)>10||(c.fillStyle="#734f32",c.fillRect(u,d,1+t()*7,t()*5))}},.57),h=new In({map:s(256,256,c=>{c.fillStyle="#263445",c.fillRect(0,0,256,256);for(let l=-17;l<256;l+=73){const u=69+t()*109;c.fillStyle="#151c25",c.fillRect(l,u,68,256);for(let d=u+7;d<256;d+=15)for(let f=0;f<5;f++)c.fillStyle=t()<.12?"#977a51":"#202a34",c.fillRect(l+6+f*12,d,7,9)}c.fillStyle="#96a6a722";for(let l=0;l<730;l++)c.fillRect(t()*256,t()*256,1,t()**3*28+1)})});return{wallPaper:i,parquet:r,ceramic:n,landscape:o,medicine:a,windowPane:h}}const Nr=new L;function un(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),h=Math.PI/4;Nr.copy(t),Nr[n]=0,Nr.normalize();const c=.5*o/(o+a),l=1-Nr.angleTo(s)/h;return Math.sign(Nr[e])===1?l*c:a/(o+a)+c+c*(1-l)}class js extends ui{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const h=new L,c=new L,l=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new L,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(h.fromArray(u,p),c.copy(h),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=l.x*Math.sign(h.x)+c.x*r,u[p+1]=l.y*Math.sign(h.y)+c.y*r,u[p+2]=l.z*Math.sign(h.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=un(_,c,"z","y",r,n),f[M+1]=1-un(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-un(_,c,"z","y",r,n),f[M+1]=1-un(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-un(_,c,"x","z",r,t),f[M+1]=un(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-un(_,c,"x","z",r,t),f[M+1]=1-un(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-un(_,c,"x","y",r,t),f[M+1]=1-un(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=un(_,c,"x","y",r,t),f[M+1]=1-un(_,c,"y","x",r,e);break}}static fromJSON(t){return new js(t.width,t.height,t.depth,t.segments,t.radius)}}function I_(s){const t=ye(1984),e=new Np;function n(l,u=0){const d=e.load("./pack/"+l);return d.colorSpace=Ce,d.anisotropy=4,new pe({map:d,roughness:1,emissiveMap:u?d:null,emissive:16777215,emissiveIntensity:u})}function i(l,u,d,f=1){const g=s(l,u,d);return g.magFilter=An,g.anisotropy=4,new pe({map:g,roughness:f})}function r(l,u,d){return i(l,u,f=>{f.fillStyle=d?"#a4866a":"#28463c",f.fillRect(0,0,l,u);for(let _=0;_<2;_++){f.setTransform(1-_,_,_,1-_,0,0);for(let m=0;m<=(_?u:l);m+=96)for(const[p,M,x]of[[-25,50,d?"#e5cfa66c":"#a9a68158"],[-13,26,"#1a14162f"],[-16,3,"#15141c99"],[13,3,"#15141c99"],[-9,3,"#ecdaba99"],[6,3,"#ecdaba99"],[-2,4,d?"#6a362d":"#727b64"],[44,2,"#efe0c44a"]])f.fillStyle=x,f.fillRect(m+p,0,M,_?l:u);for(let m=0;m<(_?u:l);m+=3)f.fillStyle=t()>.5?"#e3d69522":"#2016112f",f.fillRect(m,0,1,_?l:u)}f.resetTransform();const g=f.createLinearGradient(0,0,0,u);g.addColorStop(0,"#00000049"),g.addColorStop(.08,"#fff6bb1a"),g.addColorStop(.7,"#00000000"),g.addColorStop(1,"#0e061490"),f.fillStyle=g,f.fillRect(0,0,l,u)})}const o=i(384,512,l=>{l.fillStyle="#563a28",l.fillRect(0,0,384,512);for(let d=0;d<1800;d++){const f=t()*384,g=t()*912-400;l.strokeStyle=t()<.4?"#b084531f":"#170c061d",l.lineWidth=.4+t()*2.9,l.beginPath(),l.moveTo(f,g),l.quadraticCurveTo(f+Math.sin(f*.15)*9,g+149,f+2,g+144+t()*300),l.stroke()}const u=l.createLinearGradient(0,0,384,0);for(const[d,f]of[[0,"#230f0788"],[.015,"#db924533"],[.27,"#14080728"],[.94,"#cc814016"],[1,"#19080588"]])u.addColorStop(d,f);l.fillStyle=u,l.fillRect(0,0,384,512)},.48),a=i(768,896,l=>{l.fillStyle="#291e18",l.fillRect(0,0,768,896);for(let u=0;u<768;u+=32){l.fillStyle=["#7b583d","#806044","#634837","#886746","#77573b"][Math.floor(t()*5)],l.fillRect(u,0,31,896),l.fillStyle="#fed49c55",l.fillRect(u+1,0,1,896);for(let d=0;d<390;d++)l.fillStyle=t()<.5?"#23160f22":"#ffd69914",l.fillRect(u+t()*30,t()*1e3-110,1+t(),t()*118);l.fillStyle="#120e0bbb",l.fillRect(u,t()*600+120,32,1.3)}for(const[u,d,f,g]of[[0,2.1,2.87,.94],[1.91,-.43,.68,3.54],[-1.63,-.44,1,1.14],[-1.79,1.94,.67,.67]])for(let _=0;_<19;_++){const m=_*2.35;l.fillStyle="#0907091a",l.fillRect(384-(u+f/2)*169-m,448+(d-g/2)*164-m,f*169+2*m,g*164+2*m)}for(let u=0;u<80;u++)l.strokeStyle="#10080608",l.strokeRect(u,u,768-2*u,896-2*u)},.73),h=i(512,384,l=>{l.fillStyle="#cbb6a5",l.fillRect(0,0,512,384);for(let u=4;u<512;u+=13){l.fillStyle="#6d463215",l.fillRect(u,0,1,384);for(let d=u%2*13;d<384;d+=26)for(const f of[-1,1])l.beginPath(),l.ellipse(u+f*2.4,d,1.6,3.8,.67*f,0,Math.PI*2),l.fill()}for(let u=0;u<26e3;u++)l.fillStyle=t()<.5?"#66412318":"#fff4d633",l.fillRect(t()*512,t()*384,1+t()*2,1+t()*3);for(let u=0;u<28;u++)l.strokeStyle="#200e090d",l.strokeRect(u,u,512-2*u,384-2*u)}),c=i(768,160,l=>{l.fillStyle="#231d1c",l.fillRect(0,0,768,160);for(let u of[5,13,28,132,147,155])l.fillStyle="#d3b88a",l.fillRect(0,u,768,2);for(let u=0;u<=768;u+=64){for(let d=0;d<8;d++)l.fillStyle=d%2?"#36211e":"#c3ab82",l.beginPath(),l.ellipse(u,80,40-d*4,51-d*6,0,0,Math.PI*2),l.fill();l.fillStyle="#d1b892";for(let d of[21,140])for(let f=0;f<4;f++)l.fillRect(u+f*16,d-3,6,6)}});return{rug:n("tabriz.webp"),vladimir:n("vladimir.jpg",.18),sinai:n("sinai.jpg",.15),plaid:r(864,288,!1),wool:r(288,288,!0),runner:c,walnut:o,walls:h,floor:a,brass:new pe({color:11963470,roughness:.43,metalness:.22}),velvet:new pe({color:2703158,roughness:1}),shade:new pe({color:15118443,emissive:16751938,emissiveIntensity:.81,side:ke})}}function D_(s,t,e,n){const i=t.refuge,r=e.box.bind(e),o=-2.23,a=2.61,h=.7,c=new uo;c.moveTo(0,0),c.lineTo(h,0),c.lineTo(0,h),c.closePath();const l=new Gt(new Qc(c,{depth:.042,bevelEnabled:!1}),i.walnut);l.rotation.x=-Math.PI/2,l.position.set(o,n-.042,a),s.add(l);const u=h/2,d=h*Math.SQRT2;r(t.darkWood,o+u,n-.025,a-u,d,.05,.025,-Math.PI/4),r(i.brass,o+u+.01,n-.022,a-u-.01,d,.007,.005,-Math.PI/4);for(let m=0;m<3;m++){const p=.155-m*.054,M=n-.071-m*.058;r(i.walnut,o+.444,M,a-p/2,.055,.058,p),r(i.walnut,o+p/2,M,a-.444,p,.058,.055)}function f(m,p,M,x,v,E){const w=n+v/2,A=Math.sin(E),R=Math.cos(E);function y(C,N,z,H,W,I,U){r(C,p+R*N+A*H,w+z,M-A*N+R*H,W,I,U,E)}y(i.walnut,0,0,-.018,x,v,.036);for(const C of[-1,1])y(t.darkWood,C*(x/2-.006),0,.004,.012,v,.008),y(t.darkWood,0,C*(v/2-.006),.004,x-.024,.012,.008),y(i.brass,C*(x/2-.016),0,.003,.008,v-.024,.006),y(i.brass,0,C*(v/2-.016),.003,x-.04,.008,.006);const S=new Gt(new Zn(x-.038,v-.038),m);S.position.set(p+.001*A,w,M+.001*R),S.rotation.y=E,s.add(S)}f(i.vladimir,-1.81,2.45,.29,.405,Math.PI-.49),f(i.sinai,-2.062,2.225,.196,.327,Math.PI-.95);const g=o+.154,_=n+.615;r(t.darkWood,g,_,a-.014,.037,.258,.028),r(t.darkWood,g,_+.045,a-.014,.169,.035,.028),r(i.brass,g,_,a-.03,.009,.232,.005),r(i.brass,g,_+.045,a-.03,.145,.009,.005)}function U_({room:s,materials:t,boxes:e,block:n,stock:i}){const r=t.refuge,o=e.box.bind(e),a=ye(854),h=Math.PI;function c(m,p,M,x,v,E,w,A){const R=new Gt(new js(v,E,w,2,A),m);return R.position.set(p,M,x),s.add(R),R}function l(m,p,M,x,v,E,w){const A=new Gt(new Gn(v,E,w,24),m);return A.position.set(p,M,x),s.add(A),A}o(r.floor,0,.002,0,4.55,.02,5.46),o(t.plaster,0,3.29,0,4.61,.12,5.46),o(r.walls,0,1.61,2.66,4.55,3.23,.1),n(0,2.66,4.55,.1);for(const m of[-1,1])o(r.walls,m*2.31,1.61,0,.16,3.23,5.48),n(m*2.31,0,.16,5.48),o(r.walls,m*1.52,1.61,-2.682,1.36,3.23,.06),o(t.darkWood,m*2.21,.076,0,.06,.148,5.44),o(t.pale,m*2.21,3.194,0,.07,.092,5.44),o(t.darkWood,m*.804,1.16,-2.64,.1,2.32,.11);o(r.walls,0,2.77,-2.682,1.7,.92,.06),o(t.darkWood,0,2.3,-2.64,1.72,.1,.11),o(t.darkWood,0,.075,2.59,4.44,.15,.06),o(t.pale,0,3.194,2.58,4.44,.092,.068);const u=new Zn(2.94,1.57,62,12),d=u.attributes.position;for(let m=0;m<d.count;m++){const p=d.getX(m),M=d.getY(m);d.setXYZ(m,p,M-.015*Math.cos(p*7),.009*Math.sin(p*27)+.014*Math.cos(p*12)*(1-M))}u.computeVertexNormals();const f=new Gt(u,r.rug);f.position.set(0,2.086,2.544),f.rotation.y=h,s.add(f),o(t.darkWood,0,2.88,2.55,3.06,.035,.038);for(let m=0;m<178;m++){const p=m*.0165-1.46,M=.043+a()*.044;o(m%3?r.brass:t.pale,p,1.307-M*.5-.015*Math.cos(p*7),2.544-.009*Math.sin(p*27)-.025*Math.cos(p*12),.009,M,.012)}D_(s,t,e,f.position.y),n(0,2.075,2.79,1.03),o(t.shadow,0,.101,2.07,2.55,.17,.81),c(r.plaid,0,.26,2.07,2.68,.28,.92,.046),c(r.plaid,0,.467,2.01,2.31,.214,.8,.069),c(r.plaid,0,.841,2.375,2.42,.755,.31,.103).rotation.x=.12,c(r.runner,0,.578,1.92,2.18,.023,.55,.009),o(r.runner,0,.517,1.65,2.18,.119,.024);for(let m=-3;m<=3;m++)for(const p of[.735,1.021])o(r.velvet,m*.314,p,2.201+(p-.82)*.12,.032,.031,.024);for(const m of[-1,1])c(r.velvet,m*1.257,.693,2.343,.273,1.039,.379,.115),c(r.velvet,m*1.263,.491,1.991,.275,.489,.875,.104),c(r.walnut,m*1.263,.45,1.563,.139,.41,.035,.017),o(r.brass,m*1.263,.578,1.536,.043,.043,.021),o(r.walnut,m*1.27,.094,1.716,.125,.18,.116);n(1.922,-.43,.633,3.55),o(t.shadow,2.175,1.28,-.43,.079,2.54,3.52);for(const m of[.086,2.546])o(r.walnut,1.92,m,-.43,.645,.112,3.59);for(const m of[-2.18,-1.146,.286,1.31])o(r.walnut,1.928,1.32,m,.6,2.47,.05);for(const m of[-1.665,.802])for(const p of[-1,1]){const M=m+.242*p;o(r.walnut,1.624,1.575,M,.065,1.849,.473),o(r.walnut,1.616,.388,M,.064,.466,.473);for(const x of[.397,1.267]){const v=m+.071*p;o(r.brass,1.531,x,v,.024,.153,.022);for(const E of[-1,1])o(r.brass,1.556,x+E*.067,v,.071,.02,.025)}}for(const m of[.535,1.158,1.763,2.217])o(r.walnut,1.895,m,-.43,.595,.05,1.409);for(const m of[.316,.69,.998])o(r.walnut,1.604,m,-.43,.07,.263,1.337),o(r.brass,1.538,m,-.43,.032,.028,.314);o(r.walnut,2.109,1.456,-.43,.038,.57,1.383);for(let m=0;m<10;m++){const p=-1.05+m*.068,M=.22+a()*.15;o([t.paper,t.steel[2],t.blue,t.darkWood,t.steel[1]][m%5],1.864,1.79+M/2,p,.33,M,.062);for(const x of[.04,.08])o(r.brass,1.694,1.79+x,p,.012,.008,.057)}for(let m=0;m<3;m++){const p=-.13+.147*m;l(t.porcelain,1.85,1.844,p,.061,.041,.108),l(r.brass,1.85,1.893,p,.062,.062,.012)}i("water",1.68,1.184,-.758),i("food",1.68,1.184,-.121),n(-1.655,-.48,1.079,1.14);for(const m of[-1,1]){for(const p of[-1.366,-1.97])o(r.walnut,p,.155,-.48+m*.415,.086,.284,.09);c(t.cloth,-1.62,.532,-.48+m*.474,.936,.43,.173,.07),c(r.walnut,-1.584,.761,-.48+m*.474,.901,.068,.168,.03)}c(r.wool,-1.665,.361,-.48,1,.308,.926,.107),c(r.wool,-2,.812,-.48,.271,1.004,1.04,.115).rotation.z=.17,c(r.wool,-1.824,1.102,-.48,.153,.534,.994,.065).rotation.z=.21,c(r.wool,-1.95,1.307,-.48,.368,.112,1.001,.055),o(r.walnut,-2.176,1.817,-.495,.07,.864,1.218),o(t.landscape,-2.131,1.817,-.495,.025,.78,1.116),n(-1.798,1.923,.668,.672),o(r.walnut,-1.798,.334,1.923,.642,.627,.645),o(t.wood,-1.798,.66,1.923,.695,.05,.694);for(const m of[.212,.477])o(r.walnut,-1.798,m,1.589,.593,.243,.04),o(r.brass,-1.798,m,1.557,.109,.032,.047);l(r.brass,-1.798,.713,1.923,.126,.159,.059),l(r.brass,-1.798,.923,1.923,.026,.036,.386),l(r.shade,-1.798,1.227,1.923,.165,.277,.323);for(const[m,p]of[[.28,1.068],[.17,1.391]])l(r.brass,-1.798,p,1.923,m,m,.021);const g=new Ii(16756577,3.8,3.85,1.7);g.position.set(-1.709,1.176,1.885);const _=new Ii(16770758,16.5,5.81,1.55);_.position.set(.13,2.461,.064),s.add(g,_),l(t.porcelain,0,3.16,0,.277,.304,.094),l(t.amber,0,3.08,0,.295,.178,.098),e.apply(s)}function N_({room:s,cell:t,materials:e,boxes:n,draw:i,random:r,block:o,container:a,loose:h,hide:c}){const l=n.box.bind(n),u=t.rooms??1,d=t.bathroom,f=.64,g=-.96,_=Math.PI,m=t.id%2?e.cloth:e.cushion,p=t.id%2?e.cushion:e.cloth,M=3.47;function x(I,U,F,$,Z,et){l(I,U,Z*.5,F,$,Z,et),o(U,F,$,et)}function v(I,U,F,$,Z,et,ot,It=1){const Tt=new Gt(new Gn(.5,It*.5,1,12),I);return Tt.position.set(U,F,$),Tt.scale.set(Z,et,ot),s.add(Tt),Tt}function E(I,U,F,$,Z){const et=(It,Tt,K=0)=>{if(Tt<=It)return;const mt=I?(It+Tt)/2:U,ft=I?U:(It+Tt)/2,Dt=I?Tt-It:.12,bt=I?.12:Tt-It;l(e.wallPaper,mt,(M+K)/2,ft,Dt,M-K,bt),K||(l(e.darkWood,mt,.065,ft,Dt+.028,.13,bt+.028),o(mt,ft,Dt,bt))};if(Z===void 0)return et(F,$);const ot=.56;et(F,Z-ot),et(Z+ot,$),et(Z-ot,Z+ot,2.22);for(const It of[-1,1]){const Tt=Z+It*ot;l(e.wood,I?Tt:U,1.12,I?U:Tt,I?.085:.185,2.24,I?.185:.085)}l(e.wood,I?Z:U,2.22,I?U:Z,I?1.22:.19,.1,I?.19:1.22),l(e.darkWood,I?Z:U,.02,I?U:Z,I?1.15:.15,.034,I?.15:1.15)}l(e.parquet,0,-.003,0,5.44,.022,5.44);for(const I of[-1,1])l(e.wallPaper,I*2.703,1.72,0,.029,3.44,5.42),l(e.darkWood,I*2.68,.067,0,.041,.134,5.36),l(e.wallPaper,I*1.767,1.72,-2.703,1.868,3.44,.029),l(e.darkWood,I*1.767,.067,-2.68,1.869,.134,.041),l(e.pale,I*2.656,3.38,0,.085,.14,5.36),l(e.pale,0,3.38,I*2.656,5.36,.14,.085);l(e.wallPaper,0,1.72,2.703,5.4,3.44,.029),l(e.darkWood,0,.067,2.68,5.36,.134,.041),(u>1||d)&&(d&&(E(!1,g,-2.7,0,-1.31),E(!0,0,-2.7,g)),u===2&&E(!0,0,d?g:-2.7,2.7,0),u===3&&(E(!0,0,d?g:-2.7,f,0),E(!0,0,f,2.7,1.36),E(!1,f,.06,2.7)));function w(I,U){l(e.trim,I,3.42,U,.19,.09,.19),l(e.shadow,I,3.18,U,.022,.51,.022),v(e.porcelain,I,2.88,U,.21,.22,.21,2.08),v(e.pale,I,2.76,U,.45,.029,.45),v(e.porcelain,I,2.73,U,.1,.086,.1,.61)}function A(I,U,F,$){l(m,I,.016,U,F,.015,$);for(const Z of[-1,1]){for(const et of[.065,.135])l(e.pale,I,.025,U+Z*($/2-et),F,.002,.025),l(e.pale,I+Z*(F/2-et),.025,U,.025,.002,$);for(let et=0;et<17;et++)l(e.pale,I-F/2+F*(et+.5)/17,.013,U+Z*($/2+.025),.023,.009,.072)}}function R(I,U){const F=Math.sign(I);l(e.darkWood,I,1.83,U,.074,.79,1.03),l(e.can,I-.04*F,1.83,U,.02,.71,.95),l(e.landscape,I-.052*F,1.83,U,.015,.66,.9)}function y(I){l(e.trim,I,1.96,2.64,1.83,1.62,.096),l(e.windowPane,I,1.96,2.575,1.68,1.49,.038),l(e.pale,I-.18,1.96,2.54,.062,1.52,.072),l(e.pale,I,2.35,2.54,1.72,.063,.061),l(e.pale,I,1.14,2.55,1.97,.078,.22),l(e.darkWood,I,2.9,2.44,2.17,.045,.048);for(const U of[-1,1])for(let F=0;F<7;F++){const $=I+U*(.63+F*.06);l(m,$,1.92,2.427+F%2*.044,.079,1.93-F%3*.013,.055,U*(F%2?.54:-.54)),l(e.metal,$,2.89,2.44,.015,.079,.02)}}function S(I,U,F){const $=[e.cloth,e.paper,e.darkWood,e.blue,e.wood];for(let Z=0;Z<$.length;Z++){const et=.21+Z%3*.027,ot=I+Z*.052;l($[Z],ot,U+et/2,F,.049,et,.16),l(e.can,ot,U+et*.72,F-.081,.046,.014,.005)}}function C(I,U,F,$=!1){const Z=$?_/2:_;x(e.darkWood,U,F,$?.6:.48,.72,$?.48:.6),l(e.wood,U,.739,F,.524,.056,.64,Z);const et=new Me;et.position.set(U,0,F),et.rotation.y=Z,s.add(et),i(et,e.wood,.25,.495,0,.036,.37,.555),i(et,e.can,.29,.55,0,.065,.034,.185);const ot=Math.cos(Z),It=-Math.sin(Z);for(const Tt of[-1,1])i(et,e.darkWood,.13,.45,Tt*.255,.24,.26,.029);l(e.wood,U+ot*.245,.177,F+It*.245,.035,.2,.545,Z),l(e.pale,U+ot*.28,.193,F+It*.28,.058,.026,.126,Z),a(I,U+ot*.33,.54,F+It*.33,et,"тумбу")}function N(){const I=e.steel[t.id%e.steel.length];x(I,2.34,-1.33,.63,.85,.96),l(e.ceramic,2.66,1.44,-1.71,.037,1.29,1.86),l(e.foil,2.34,.87,-1.33,.67,.06,.99),l(e.shadow,2.34,.906,-1.38,.39,.012,.54),l(e.metal,2.34,.914,-1.38,.34,.009,.49),l(e.foil,2.57,1.055,-1.38,.038,.33,.037),l(e.foil,2.45,1.2,-1.38,.27,.036,.041),l(e.foil,2.33,1.17,-1.38,.032,.077,.035);for(const U of[-1,1])l(I,2.016,.446,-1.33+.23*U,.042,.71,.445),l(e.can,1.974,.617,-1.33+.085*U,.055,.19,.03),l(e.wood,2.47,1.99,-1.33+.25*U,.4,.62,.49),l(e.can,2.243,1.855,-1.33+.071*U,.057,.128,.028);x(e.porcelain,2.34,-2.174,.623,.88,.68),l(e.metal,2.014,.386,-2.174,.033,.472,.55),l(e.shadow,1.99,.386,-2.174,.024,.376,.441),l(e.foil,1.962,.642,-2.174,.084,.046,.559);for(let U=0;U<4;U++)v(e.trim,2.34+(U%2?.134:-.134),.893,-2.174+(U>1?.16:-.16),.218,.022,.218),l(e.metal,2,.755,-2.377+U*.135,.068,.06,.059);if(v(e.blue,2.47,.984,-2.01,.219,.161,.219,.93),v(e.foil,2.47,1.073,-2.01,.233,.021,.233),l(e.trim,2.47,1.105,-2.01,.058,.047,.058),l(e.metal,2.47,1.03,-2.215,.035,.033,.211),!d){x(e.pale,-2.22,-2.25,.77,1.87,.78);for(const[U,F]of[[.674,1.196],[1.587,.53]])l(e.porcelain,-2.22,U,-1.837,.753,F,.07),l(e.foil,-1.939,U+F*.25,-1.788,.05,.194,.064);l(e.paper,-2.23,.96,-1.795,.21,.265,.01,-.007),l(e.blue,-2.22,1.082,-1.78,.061,.041,.027),l(e.wood,-2.2,.777,-.71,.84,.072,.81),o(-2.2,-.71,.84,.81);for(const U of[-.32,.32])for(const F of[-.31,.31])l(e.darkWood,-2.2+U,.39,-.71+F,.062,.78,.062);v(e.porcelain,-2.36,.833,-.59,.25,.036,.25,.71),v(e.blue,-2.37,.876,-.94,.104,.13,.104,.91)}if(u>1)C(0,2.4,-.48),l(e.paper,2.41,.794,-.54,.234,.038,.167,.15),r()<.4?h(0,d?2.18:-1.95,d?.91:.82,d?-.945:-.71):r()<.25&&h(0,.36,.027,-.67),w(.53,-1.32);else{l(e.wood,2.357,.861,-.537,.659,.079,.637),o(2.357,-.537,.659,.637);for(const U of[2.089,2.596])for(const F of[-.754,-.302])l(e.darkWood,U,.41,F,.055,.821,.055);v(e.porcelain,2.285,.924,-.492,.239,.042,.239,.762),v(e.porcelain,2.464,.97,-.702,.111,.14,.111,.88),l(e.pale,2.443,1.786,-.493,.331,.058,.497);for(let U=0;U<3;U++)v([e.can,e.paper,e.porcelain][U],2.388,1.898,-.663+.146*U,.107,.167,.107),v(e.trim,2.388,1.994,-.663+.146*U,.113,.026,.113)}}function z(I){x(e.darkWood,-2.214,1.32,.8,.343,1.98),l(m,-2.504,.714,1.32,.245,.83,1.98);for(const U of[-1,1])l(m,-2.118,.454,1.32+U*.393,.657,.219,.772),l(m,-2.21,.61,1.32+U*.904,.89,.554,.201),l(p,-2.27,.765,1.32+U*.444,.202,.415,.48,U*.15);R(-2.636,1.36),y(-.7),A(-.767,1.05,1.69,1.36),x(e.wood,-.68,2.357,1.16,.619,.53),l(e.darkWood,-.68,.902,2.34,.858,.56,.486),l(e.trim,-.745,.909,2.08,.641,.477,.062),l(e.metal,-.745,.909,2.04,.573,.416,.037);for(const U of[.975,1.084])v(e.pale,-.33,U,2.07,.079,.065,.079).rotation.x=_/2;for(let U=0;U<6;U++)l(e.shadow,-.332,.724+U*.027,2.085,.103,.013,.026);S(-.89,.098,2.066),C(I,.237,2.36,!0),r()<.4?h(I,-1.182,.625,2.21):r()<.25&&h(I,-.721,.031,1.26),w(-.97,1.37)}function H(I){const U=u===3;x(e.darkWood,1.698,2.268,1.45,2.26,.72);for(const F of[-1,1]){const $=1.698+.353*F;l(e.wood,$,1.114,1.887,.684,2.072,.061),l(e.darkWood,$,1.299,1.85,.549,1.343,.021),l(e.wood,$,1.299,1.834,.473,1.272,.015),l(e.can,1.698+F*.094,1.156,1.802,.038,.202,.083)}l(e.wood,1.698,2.26,2.252,1.53,.113,.804),l(e.darkWood,1.611,2.461,2.255,.876,.288,.54);for(const F of[-1,1])l(e.metal,1.611+F*.272,2.467,2.255,.048,.3,.551);if(l(e.pale,1.611,2.467,1.965,.15,.044,.07),c(1.698,1.75),C(I,2.404,.862),l(e.darkWood,2.416,.8,.7,.29,.052,.179,.06),l(e.paper,2.416,.851,.7,.244,.047,.16,-.09),v(e.porcelain,2.425,.864,1,.104,.194,.104,1.22),U){R(2.626,.897),l(e.wood,.845,1.733,1.168,.301,.048,1.32);for(let F=0;F<12;F++){const $=.202+F%4*.028;l([e.wood,e.blue,e.can,e.cloth][F%4],.84,1.757+$/2,.774+F*.063,.224,$,.061)}A(1.48,.925,1.03,1.44),w(1.565,1.35)}else{y(-.407),R(-2.628,1.37),x(e.darkWood,-2.035,1.486,1.084,.372,2.082),l(e.wood,-2.035,.569,2.538,1.126,1.104,.078),l(e.porcelain,-2.035,.476,1.47,1.047,.228,2.013),l(m,-2.033,.601,1.133,1.081,.131,1.43),l(m,-1.496,.487,1.133,.05,.334,1.431);for(const F of[1.546,1.619,1.73])l(p,-2.033,.674,F,1.084,.017,.037);l(e.porcelain,-2.06,.697,2.204,.748,.209,.433,.094),x(e.wood,-1.095,2.307,.618,.626,.532),l(e.pale,-1.095,.736,2.307,.041,.261,.041),v(p,-1.095,.94,2.307,.212,.25,.212,1.6),A(-.232,1.131,2.097,1.526),w(-.27,1.164)}r()<.4?h(I,U?2.241:-1.28,U?.774:.637,U?.948:2.159):r()<.25&&h(I,U?1.28:.13,.031,.72)}function W(){l(e.ceramic,-1.86,.016,-1.38,1.65,.015,2.64);for(const ot of[-2.663,-.084])l(e.ceramic,-1.86,1.29,ot,1.646,2.544,.037);l(e.ceramic,-2.656,1.29,-1.373,.036,2.544,2.603);for(const[ot,It]of[[-2.27,.786],[-.409,.674]])l(e.ceramic,-1.035,1.29,ot,.028,2.544,It);l(e.pale,-2.103,2.94,-.126,.674,.36,.12);for(let ot=0;ot<7;ot++)l(e.trim,-2.103,2.818+ot*.041,-.196,.6,.019,.026);l(e.foil,-1.455,2.223,-2.573,.58,.137,.109),l(e.dimLamp,-1.455,2.222,-2.5,.492,.077,.05);for(const ot of[-2.534,-2.423]){v(e.foil,ot,1.752,-.231,.052,3.4,.052);for(const It of[.365,1.716,2.638])v(e.trim,ot,It,-.231,.072,.077,.072)}const I=-2.281,U=-1.788;x(e.pale,I,U,.723,.19,1.604),l(e.porcelain,I,.193,U,.62,.025,1.471);for(const ot of[-1,1])l(e.porcelain,I+ot*.325,.359,U,.073,.431,1.608),l(e.porcelain,I,.359,U+ot*.766,.637,.429,.078),l(e.porcelain,I+ot*.325,.59,U,.103,.052,1.63),l(e.porcelain,I,.59,U+ot*.786,.56,.052,.099);v(e.metal,I,.211,-2.359,.075,.013,.075),l(e.foil,I,.92,-2.553,.363,.057,.082),l(e.foil,I,.909,-2.436,.047,.041,.225),l(e.foil,I,.885,-2.327,.051,.067,.055);for(const ot of[-1,1])v(e.foil,I+ot*.145,.976,-2.552,.078,.077,.078),v(ot===1?e.blue:e.paper,I+ot*.145,1.019,-2.552,.042,.01,.042);v(e.foil,I,1.556,-2.584,.034,1.263,.034),l(e.foil,I,2.172,-2.432,.033,.035,.335),v(e.foil,I,2.124,-2.27,.072,.084,.072,2.27),v(e.trim,I,2.079,-2.27,.151,.014,.151),l(e.foil,-2.55,1.492,-1.637,.132,.038,.575),l(m,-2.493,1.284,-1.635,.042,.473,.407),l(p,-2.463,1.122,-1.635,.02,.036,.405);const F=-1.918;o(F,-.498,.49,.797),v(e.porcelain,F,.167,-.476,.258,.277,.293,1.27),v(e.porcelain,F,.358,-.551,.426,.24,.541,.5),v(e.trim,F,.482,-.551,.35,.013,.451),v(e.blue,F,.49,-.551,.237,.007,.315);const $=new Gt(new Mr(.178,.035,6,16),e.pale);$.rotation.x=_/2,$.position.set(F,.495,-.551),$.scale.y=1.235,s.add($),l(e.porcelain,F,.667,-.228,.465,.519,.212),l(e.porcelain,F,.945,-.228,.506,.055,.246),v(e.foil,F,.982,-.228,.076,.021,.076),l(e.foil,-1.396,.881,-.171,.241,.029,.104),v(e.porcelain,-1.385,.843,-.241,.121,.098,.121).rotation.z=_/2;const Z=-1.431;o(Z,-2.434,.644,.445),v(e.porcelain,Z,.423,-2.461,.194,.808,.152,1.36),v(e.porcelain,Z,.805,-2.428,.673,.226,.426,.51),v(e.foil,Z,.922,-2.398,.496,.011,.276),v(e.metal,Z,.93,-2.398,.051,.009,.048),v(e.foil,Z,.977,-2.573,.032,.185,.031),l(e.foil,Z,1.055,-2.511,.034,.032,.144),l(e.pale,Z,1.575,-2.595,.606,.642,.062);for(const ot of[-1,1])l(e.porcelain,Z+ot*.288,1.575,-2.548,.038,.632,.149);for(const ot of[1.275,1.575,1.874])l(e.porcelain,Z,ot,-2.548,.58,.036,.149);for(const[ot,It,Tt]of[[-.17,1.362,e.paper],[-.06,1.362,e.blue],[.164,1.662,e.cloth]])v(Tt,Z+ot,It,-2.517,.074,.132,.071),v(e.porcelain,Z+ot,It+.076,-2.517,.06,.026,.06);const et=new Me;et.position.set(Z+.302,1.575,-2.451),s.add(et),i(et,e.medicine,-.302,0,0,.604,.643,.043),i(et,e.foil,-.547,0,.039,.035,.094,.061),a(0,Z,1.575,-2.14,et,"аптечку")}l(e.pale,1.009,1.318,-2.66,.102,.149,.074),l(e.porcelain,1.008,1.316,-2.612,.066,.094,.028),l(e.wood,1.557,1.787,-2.628,.749,.15,.076);for(const I of[1.32,1.56,1.8])l(e.foil,I,1.792,-2.555,.031,.031,.098),l(e.foil,I,1.818,-2.507,.03,.061,.031);l(m,1.538,1.389,-2.555,.14,.804,.046),l(m,1.589,1.476,-2.494,.123,.67,.044),l(p,1.538,1.046,-2.522,.14,.027,.026),l(e.dirt,0,.017,-2.217,1.233,.017,.645);for(let I=0;I<8;I++)l(e.trim,0,.03,-2.481+.076*I,1.19,.013,.028);N(),u===3&&z(1),H(u-1),d&&W(),n.apply(s)}const F_=[[-.61,1],[.61,1],[1,.52],[1,-.55],[.62,-1],[-.62,-1],[-1,-.55],[-1,.52]];function O_(){const t=new Uint8Array(65536),e=ye(7921),n=Array.from({length:256},()=>e());for(let r=0;r<128;r++)for(let o=0;o<128;o++){const a=n[(o>>3)+(r>>3)*16],h=e()<.02?46:0,c=(o+r*2)%4===0?13:0,l=Math.floor(207+e()*27+a*19-c-h);t.set([l,l,l+2,255],(o+128*r)*4)}const i=new Yc(t,128,128);return i.wrapS=i.wrapT=sr,i.magFilter=Ne,i.minFilter=ai,i.generateMipmaps=i.needsUpdate=!0,new pe({map:i,vertexColors:!0,flatShading:!0,side:ke,roughness:.88})}class Ze{constructor(){q(this,"positions",[]);q(this,"colors",[]);q(this,"uv",[]);q(this,"paint",new Zt)}face(t,e,n,i,r){this.paint.setHex(t);const o=new L(n[0]-e[0],n[1]-e[1],n[2]-e[2]),a=new L(i[0]-e[0],i[1]-e[1],i[2]-e[2]),h=o.cross(a),c=Math.abs(h.y)>Math.max(Math.abs(h.x),Math.abs(h.z)),l=!c&&Math.abs(h.x)>Math.abs(h.z);for(const[u,d,f,g=1]of r?[e,n,i,e,i,r]:[e,n,i])this.positions.push(u,d,f),this.colors.push(this.paint.r*g,this.paint.g*g,this.paint.b*g),this.uv.push((l?f:u)*2.6,(c?f:d)*2.6)}join(t,e,n,i=!0){for(let r=0;r<e.length-(i?0:1);r++){const o=(r+1)%e.length;this.face(t,e[r],n[r],n[o],e[o])}}cap(t,e){for(let n=2;n<e.length;n++)this.face(t,e[0],e[n-1],e[n])}cut(t,e,n=F_){let i;for(const[r,o,a,h=0,c=0,l=1,u=0]of e){const d=n.map(([f,g])=>[h+o*f,r+u*(f+g*.34),c+a*g,l]);i?this.join(t,i,d):this.cap(t,d),i=d}this.cap(t,i.reverse())}strap(t,e,n){const i=r=>n.map(([o,a,h,c])=>[o+r*e/2,a,h,c]);this.join(t,i(-1),i(1),!1)}attach(t,e,n){const i=new Ae;i.setAttribute("position",new jt(this.positions,3)),i.setAttribute("color",new jt(this.colors,3)),i.setAttribute("uv",new jt(this.uv,2)),i.computeVertexNormals();const r=new Gt(i,e);return r.name=n,t.add(r),r}}const yi=Math.PI*2,rh=[[-55.8,-2.25],[2.28,4.12],[8.4,55.8]],_a=(s,t,e,n)=>[[s,t],[e,t],[e,n],[s,n]];function z_(){const s=ye(6944);return[[-.42,6.93,.77,.57,-.67,.043],[5.36,7.68,.99,.58,-.86,.034],[6.27,8.03,.26,.17,-.44,.016],[4.67,8.59,.23,.13,-1.14,-.081],[1.01,4.3,.46,.33,.38,-.123],[-.91,4.32,.39,.69,.14,.022],[.32,5.94,.17,.14,.83,-.061],[-1.6,7.5,.26,.16,1,-.076],[.69,8.68,.69,.42,-.14,-.098],[-1.57,9.34,.68,.4,-.63,.042],[-3.61,5.01,.37,.82,-.87,.044],[3.36,3.74,.6,.31,.9,.046],[-6.31,10.1,1.12,.43,-.17,-.14],[6.8,12.77,.95,.53,.42,.048],[-4.02,12.67,.76,.52,.9,.028],[2.91,11.55,.48,.57,1,-.123],[-9.7,3.1,.61,.48,.41,-.107],[11.11,5.98,1.28,.53,-.13,.052]].map(([t,e,n,i,r,o])=>{const a=Math.round(14+(n+i)*13),h=Array.from({length:a},(c,l)=>{const u=(l+s()*.57)*yi/a,d=.82+s()*.28+.102*Math.sin(3*u)+.073*Math.cos(7*u),f=n*d*Math.cos(u),g=i*d*Math.sin(u);return[t+f*Math.cos(r)-g*Math.sin(r),e+f*Math.sin(r)+g*Math.cos(r)]});return{center:[t,e],rim:h,wet:o>0,depth:Math.abs(o)}})}function B_(s){const t=document.createElement("canvas"),e=48;t.width=32*e,t.height=16*e;const n=t.getContext("2d"),i=ye(51710),{width:r,height:o}=t,a=n.createImageData(r,o),h=a.data,c=Float32Array.from({length:256*128},()=>i()-.5);for(let _=0,m=0;_<o;_++){const p=_>8.85*e,M=_<1.18*e;for(let x=0;x<r;x++,m+=4){const v=i(),E=c[(x>>1&255)+(_>>1&127)*256],w=c[(x>>3&255)+(_>>3)*256],A=(p?84:M?107:99)+E*27+w*10+(v>.936?43:v<.1?-39:(v-.5)*43);h[m]=A,h[m+1]=A+2,h[m+2]=A+(p?3:-1),h[m+3]=255}}n.putImageData(a,0,0),n.setTransform(e,0,0,e,r/2,0);const l=(_,m=!0)=>{n.beginPath();for(const[p,M]of _)n.lineTo(p,M);m&&n.closePath()},u=(_,m)=>{n.strokeStyle=_,n.lineWidth=m,n.stroke()},d=_=>{n.fillStyle=_,n.fill()};n.lineJoin="round";for(const _ of[10.02,11.55,12.85,14.37])for(let m=0;m<22;m++){const p=i()*38-23;n.fillStyle="#0c111516",n.fillRect(p,_+i()*.25,i()*10,.02+i()*.13)}for(let _=0;_<166;_++){const m=i()*30-15,p=i()*15.6,M=.1+i()*1.25,x=.07+i()*.64;l(Array.from({length:22},(v,E)=>{const w=E*yi/22,A=.4+i()*.76;return[m+Math.sin(w)*M*A,p+Math.cos(w)*x*A]})),d(_%5?"#09121923":"#9a856721")}for(const[_,m,p,M,x]of[[-.05,8.98,2.45,1.24,.061],[-1.21,4.8,1.31,2.3,-.075],[3.51,11.67,2.98,1.21,.041],[-6.46,11.22,3.8,2.44,-.074],[4.9,7.52,1.34,1.9,.18],[9.18,3.66,2.33,1.7,.07]]){n.save(),n.translate(_,m),n.rotate(x);const v=_a(-p/2,-M/2,p/2,M/2),E=[];v.forEach(([w,A],R)=>{const[y,S]=v[(R+1)%4];for(let C=0;C<17;C++)E.push([w+(y-w)*C/17+i()*.07,A+(S-A)*C/17+i()*.07])}),l(E),d("#22232964"),u("#16191c66",.082),u("#14161682",.028),n.restore()}function f(_,m,p,M,x){const v=[[_,m]];for(let E=0;E<M;E+=.109){const w=p+(i()-.5)*1.81;_+=Math.cos(w)*.14,m+=Math.sin(w)*.14,v.push([_,m]),x>.018&&i()<.18&&f(_,m,w+(i()<.5?1:-1)*.8,.26+i()*.68,x*.54)}l(v,!1),u("#23221e50",x*3),u("#111317c9",x)}for(let _=0;_<42;_++)f(i()*28-14,i()*15.6,i()*yi,.57+i()*2.2,.016+i()*.026);for(const{rim:_,center:[m,p],wet:M}of s){l(_),u(M?"#10151dc2":"#211f1a9a",.163),u("#121412ba",.086),u("#b7997245",.04);for(let x=1;x<_.length;x+=5+Math.floor(i()*5)){const[v,E]=_[x];f(v,E,Math.atan2(E-p,v-m),.17+i()*1.14,.017+i()*.037)}}n.fillStyle="#171a1990";for(let _=-16;_<16;_+=2)n.fillRect(_,.3,.025,.885);n.fillRect(-16,1.15,32,.032);for(let _=1;_<=5;_++){n.fillStyle="#0e121434",n.fillRect(-16,0,32,.27+_*.12),n.fillRect(-2.16,2.77,4.32,.055*_),n.fillRect(-16,15.48-.12*_,32,.12*_);for(const[m,p]of rh)l(_a(m,6.65,p,8.78)),u("#090b0a32",.14+_*.11)}for(const[_,m]of[[-2.91,9.21],[3.6,9.2],[8.93,9.21],[-5.5,15]]){n.fillStyle="#211f1d",n.fillRect(_-.36,m-.23,.72,.46);for(let p=0;p<13;p++)n.fillStyle=p%3?"#605443":"#50493d",n.fillRect(_-.344+p*.055,m-.198,.029,.396);n.fillStyle="#9b8261",n.fillRect(_-.355,m-.222,.71,.023)}n.save(),n.translate(1.48,7.53),n.rotate(.23),n.beginPath(),n.arc(0,0,.395,0,yi),d("#252525");for(const _ of[.389,.331,.285,.128])n.beginPath(),n.arc(0,0,_,0,yi),u("#695742",.032);for(let _=0;_<22;_++)n.fillStyle=_%2?"#645545":"#504738",n.fillRect(-.023,.133,.046,.16),n.rotate(yi/22);n.fillStyle="#978977",n.font="bold .11px sans-serif",n.textAlign="center",n.fillText("ГТС",0,.035),n.restore();const g=new ps(t);return g.wrapS=sr,g.colorSpace=Ce,g.magFilter=Ne,g.anisotropy=2,g}function k_(s){return new Yn({uniforms:{grain:{value:s}},side:ke,vertexShader:`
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
      }`})}function H_(s){const t=o=>o.map(([a,h])=>new rt(a,h)),e=t(_a(-56,0,56,15.51)),n=[...s.map(o=>t(o.rim)),...rh.map(([o,a])=>t(_a(o,6.65,a,8.78)))],i=[...e,...n.flat()],r=new Ae().setFromPoints(i.map(o=>new L(o.x,0,o.y)));return r.setAttribute("uv",new jt(i.flatMap(o=>[o.x/32+.5,1-o.y/16]),2)),r.setIndex(Hn.triangulateShape(e,n).flat().reverse()),r.computeVertexNormals(),r}function V_(s,t,e){const n=ye(12653);function i(h,c,l,u=0){const d=[h,u+l*.74,c],f=[h-l,u,c+l*.49],g=[h+l*.85,u,c+l*.59],_=[h+l*.17,u,c-l];s.face(6906192,f,g,d),s.face(4537906,g,_,d),s.face(10063482,_,f,d)}for(const{center:[h,c],rim:l,depth:u,wet:d}of e){const f=(p,M,x)=>l.map(([v,E])=>{const w=p+n()*M;return[h+(v-h)*w,x,c+(E-c)*w,.52+n()*.59]}),g=f(1,0,0),_=f(.93,.064,-Math.min(.016,u*.44)),m=f(d?.79:.61,.14,-u);s.join(9798510,g,_),s.join(4339241,_,m);for(let p=0;p<m.length;p++){const M=m[p],x=m[(p+1)%m.length];if(d?t.face(16777215,[h,-u,c],M,x):s.face(3353635,[h,-u*1.14,c],M,x),n()>.47){const[v,E]=l[p],w=1.03+n()*.37;i(h+(v-h)*w,c+(E-c)*w,.007+n()*.041)}}}function r(h,c,l,u=0){const d=4+Math.floor(n()*5);for(let f=0;f<d;f++){const g=n()*yi,_=Math.sin(g),m=Math.cos(g),p=h+_*l*.3,M=c+m*l*.3,x=l*(.35+n()*.93),v=.007+x*.047,E=n()>.73?10324562:n()<.5?5462323:7502149,w=[p-m*v,u,M+_*v,.31];s.face(E,w,[p+m*v,u,M-_*v,.53],[p+_*l*.42,u+x,M+m*l*.43,1.3])}}function o(h,c,l,u=!1){const d=Math.ceil(l/1.03),f=l/d,g=(_,m,p)=>u?[h+p,m,c+_]:[h+_,m,c+p];for(let _=0;_<d;_++){const m=_*f+.008,p=m+f-.019,M=n()<.06?.034:.083+n()*.036,x=A=>[g(A,0,-.071),g(A,M-.021,-.071),g(A,M,-.051),g(A,M,.051),g(A,M-.016,.071),g(A,0,.071)],v=x(m),E=x(p),w=n()<.56?9472888:10722955;s.join(w,v,E,!1),s.cap(5525566,v),s.cap(5525566,E),n()<.8&&r(u?h-.1:h+m,u?c+m:c+.1,.06+.16*n())}}const a=(h,c,l,u)=>s.face(3619879,[h,0,c],[h,0,u],[l,0,u],[l,0,c]);for(const[h,c]of rh){a(h,6.65,c,8.78);const l=Math.max(h,-23),u=Math.min(c,23);for(const d of[6.65,8.78])o(l,d,u-l);for(const d of[h,c])Math.abs(d)<20&&o(d,6.722,1.984,!0);for(let d=0;d<(u-l)*7;d++)r(l+.14+n()*(u-l-.28),6.79+n()*1.85,.064+n()*.28)}a(-56,15.51,56,56),o(-23,15.51,46);for(let h=0;h<126;h++)r(n()*36-18,15.65+n()*4,.08+n()*.31);for(let h=0;h<51;h++)r((n()>.5?-1:1)*(2.24+n()*12),.41+n()*.26,.08+n()*.17);for(let h=0;h<235;h++){const c=n()*26-13,l=(h%2?9.02:6.43)+(n()-.5)*.8;if(Math.abs(c)<2||c>4.18&&c<8.39)continue;const u=.024+n()*.055,d=n()*yi,f=Math.sin(d)*u,g=Math.cos(d)*u,_=[c-f,.005,l-g],m=[c+f,.015,l+g];s.face(9466170,_,[c-.53*g,.022,l+.53*f],m),s.face(5653800,_,[c+.57*g,.016,l-.57*f],m),n()<.44&&i(c+.09,l-.05,.008+n()*.02)}for(const[h,c]of[[-2.66,6.31],[3.22,8.98],[-1.95,3.47],[8.93,5.4],[-8.75,9.3]])s.face(11182475,[h,.005,c],[h+.154,.009,c+.066],[h+.108,.021,c+.19],[h-.025,.003,c+.154]),s.face(7694160,[h-.025,.003,c+.154],[h+.108,.021,c+.19],[h+.094,.04,c+.217])}class G_{constructor(t){q(this,"root",new Me);q(this,"map");q(this,"noise");const e=z_();this.map=B_(e);const n=new Gt(H_(e),new pe({map:this.map,roughness:.64}));n.name="Асфальт",this.root.add(n);const i=ye(1479),r=new Uint8Array(16384*4);for(let c=0;c<r.length;c+=4){const l=148+i()*107;r[c]=r[c+1]=r[c+2]=l,r[c+3]=255}const o=this.noise=new Yc(r,128,128);o.wrapS=o.wrapT=sr,o.minFilter=ai,o.magFilter=Ne,o.generateMipmaps=o.needsUpdate=!0;const a=new Ze,h=new Ze;V_(a,h,e),a.attach(this.root,new pe({map:o,vertexColors:!0,roughness:.93,side:ke}),"Обочина"),h.attach(this.root,k_(o),"Лужи"),t.add(this.root)}dispose(){this.root.removeFromParent();for(const t of this.root.children)t instanceof Gt&&(t.geometry.dispose(),t.material.dispose());this.map.dispose(),this.noise.dispose()}}const Un=192,Si=6;function W_(){const s=ye(407),t=document.createElement("canvas");t.width=t.height=Un*Si;const e=t.getContext("2d");function n(o,a,h,c,l){e.fillStyle=l,e.fillRect(o,a,h,c)}for(let o=0;o<36;o++){e.save(),e.translate(o%Si*Un,Math.floor(o/Si)*Un),e.beginPath(),e.rect(0,0,Un,Un),e.clip();const a=o>=24,h=o>=16&&o<24,c=["#495259","#3b4448","#475055","#505651","#39464b"][o%5];n(0,0,Un,Un,c);const l=e.createLinearGradient(0,0,0,192);l.addColorStop(0,"#00060b99"),l.addColorStop(.18,"#030e1512"),l.addColorStop(.92,"#10131823"),l.addColorStop(1,"#1114145c"),n(0,0,Un,Un,l);for(let u=0;u<150;u++)n(s()*192,s()*192,1+s()*12,2+s()*43,s()<.4?"#04081017":"#d7e2db08");for(let u=0;u<72;u++)n(s()*192,0,1+s()*8,s()**3*105,"#03080919");for(const u of[0,190])n(u,0,2,192,"#101419");for(const u of[0,190])n(0,u,192,2,"#141a20");if(n(3,3,186,1,"#939b985e"),n(2,2,1,187,"#737d7a80"),o<4)o===1&&n(3,3,186,186,"#16171c73");else if(h){const u=["#303a3e","#576365","#293337","#494a42","#343a3d","#294145","#333636","#40464a"][o-16];n(2,2,188,188,u);for(let d=3;d<190;d+=7)n(d,2,1,188,"#b3c0bc54"),n(d+1,2,3,188,"#03090957");for(let d=0;d<60;d++)n(s()*192,1,s()*4,s()*110,"#35271db0");n(0,2,192,11,"#172024"),n(0,4,192,2,"#849191"),n(0,169,192,6,"#1a1f22")}else{const u=o%3===0?123:98,d=(Un-u)/2,f=41,g=93;for(let M=0;M<36;M++)n(d+s()*u,f+g,s()*3,s()*54,"#040c1066");const _=["#edba7e","#ffd490","#ed9558","#e0aa63","#b7c8b3","#e89d5e","#ecd394","#ffbe65","#eb9554","#c3b994","#eabe86","#c9a989"][o-24];if(a){const M=e.createRadialGradient(96,90,29,96,90,110);M.addColorStop(0,_+"bc"),M.addColorStop(.55,_+"3f"),M.addColorStop(1,_+"00"),n(0,0,192,192,M)}n(d-5,f-5,u+10,g+10,"#161c20"),n(d-3,f-3,u+6,g+6,o%3===1?"#737977":"#43494b"),n(d,f,u,g,"#101416");const m=e.createLinearGradient(0,f,0,f+g);m.addColorStop(0,a?_:"#202d35"),m.addColorStop(.4,a?_:"#142028"),m.addColorStop(1,a?"#875337":"#060c12"),n(d+3,f+3,u-6,g-6,m);for(let M=0;M<2;M++){const x=s()*u*.42,v=M?d+u-3-x:d+3;n(v,f+3,x,g-6,a?"#311a1088":"#02060882");for(let E=0;E<x;E+=5)n(v+E,f+3,1+s()*2,g-6,"#03030347")}if(o%4===0){const M=s()*55+8;n(d+3,f+3,u-6,M,"#192229ba");for(let x=5;x<M;x+=4)n(d+3,f+x,u-6,2,"#88857862")}for(let M=0;M<6;M++){const x=s()**3*23;n(d+6+s()*(u-20),f+g-2-x,2+s()*11,x,a?"#301907bb":"#04090a9e")}const p=a?"#322821":"#394349";for(let M=1;M<(u>100?3:2);M++)n(d+u*M/(u>100?3:2)-2,f,4.6,g,p);o%3!==2&&n(d,f+24,u,4,p),n(d-6,f+g+3,u+12,3,a?"#927455":"#7b8380"),n(d-6,f+g+6,u+12,6,"#0e1114bd")}e.restore()}const i=e.getImageData(0,0,t.width,t.height);for(let o=0;o<i.data.length;o+=4){const a=(s()-.5)*18;for(let h=0;h<3;h++)i.data[o+h]+=a}e.putImageData(i,0,0);const r=new ps(t);return r.colorSpace=Ce,r.anisotropy=4,r}const Nu=`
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
`;class X_{constructor(t,e,n){q(this,"atlas",W_());q(this,"wall",new In({map:this.atlas,vertexColors:!0,side:ke,toneMapped:!1}));q(this,"sky",new Yn({side:qe,depthWrite:!1,vertexShader:`
    varying vec3 ray;
    void main() {
      ray = position;
      gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position,1.);
    }`,fragmentShader:`
    varying vec3 ray;
    ${Nu}
    void main() {
      gl_FragColor=vec4(mistColor(normalize(ray)),1.);
    }`}));const i=ye(4807),r=[],o=[],a=[],h=[],c=-4.95,l=.3,u=3.3,d=3.02;function f(p,M,x,v,E,w){const A=r.length/3,R=E%Si/Si,y=1-(Math.floor(E/Si)+1)/Si,S=.001,C=1/Si-S;r.push(...p,...M,...x,...v);for(let N=0;N<4;N++)o.push(w,w,w);a.push(R+S,y+S,R+C,y+S,R+C,y+C,R+S,y+C),h.push(A,A+1,A+2,A+2,A+3,A)}function g(p,M,x,v,E,w,A){function R(y,S,C=0){return E?[p-C,S,M-y]:[p+y,S,M+C]}for(let y=0;y<x;y++){const S=A&&(y%6===0||y%6===3||y%6===4),C=E&&(y<1||y%4===2),N=w*(.77+i()*.32);for(let z=0;z<v;z++){const H=y*u,W=H+u,I=3.45+z*d,U=C?y%3:i()<.157?24+Math.floor(i()*12):4+Math.floor(i()*12),F=U>=24?1.65:N*(.81+i()*.24);if(f(R(H,I),R(W,I),R(W,I+d),R(H,I+d),U,F),!(C||!A||z>18)){if(S){const Z=I+1.06,et=H+.075,ot=W-.075,It=16+Math.floor(i()*8);f(R(et,I,1.09),R(ot,I,1.09),R(ot,Z,1.09),R(et,Z,1.09),It,N);for(const Tt of[et,ot])f(R(Tt,I),R(Tt,I,1.09),R(Tt,Z,1.09),R(Tt,Z),It,N*.55);if(f(R(et,I-.015),R(ot,I-.015),R(ot,I-.015,1.09),R(et,I-.015,1.09),1,.25),i()<.38){f(R(et,Z,1.09),R(ot,Z,1.09),R(ot,I+d,1.09),R(et,I+d,1.09),U,F*.77);for(const Tt of[et,ot])f(R(Tt,Z),R(Tt,Z,1.09),R(Tt,I+d,1.09),R(Tt,I+d),4,N*.48)}}else if(z<10){const $=H+.53,Z=W-.53;f(R($,I+.805),R(Z,I+.805),R(Z,I+.805,.18),R($,I+.805,.18),1,.38),i()<.25&&!E&&(e.box(n.pale,p+W-.43,I+.53,M+.17,.66,.42,.35),e.box(n.trim,p+W-.51,I+.52,M+.36,.37,.31,.05))}}}}}g(c,l,22,36,!1,.72,!0),g(c,l,9,36,!0,.36,!0),g(c-16*u,-20,16,27,!1,.42,!1),g(-32,36,15,20,!0,.56,!1),g(-32,36,22,18,!1,.53,!1),g(37,36,11,22,!0,.53,!1);const _=new Ae;_.setAttribute("position",new jt(r,3)),_.setAttribute("color",new jt(o,3)),_.setAttribute("uv",new jt(a,2)),_.setIndex(h),this.wall.onBeforeCompile=p=>{p.vertexShader=`varying vec3 skyRay;
`+p.vertexShader.replace("#include <fog_vertex>",`
        #include <fog_vertex>
        skyRay = position - cameraPosition;
        vFogDepth += max(position.y-8.,0.)*.83;
      `),p.fragmentShader=`varying vec3 skyRay;
`+Nu+p.fragmentShader.replace("#include <fog_fragment>",`
        float amount = 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
        vec3 haze = fogColor;
        if (amount > .42) haze = mix(haze, mistColor(normalize(skyRay)), smoothstep(.42,.99,amount));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, amount);
      `)};const m=new Gt(new ms(139,24,16),this.sky);m.frustumCulled=!1,m.renderOrder=1,t.add(m,new Gt(_,this.wall));for(const p of[-1,1]){for(let M=0;M<17;M++){const x=p*(2+(M+.5)*u);e.box(n.panel,x,1.695,.04,u,3.51,.52)}e.box(n.trim,p*29,.29,.32,54,.59,.08),e.box(n.concrete,p*29,.62,.34,54,.09,.16);for(let M=0;M<15;M++){const x=p*(3.46+M*u);e.box(n.trim,p*(2.03+M*u),2,.307,.022,2.77,.018),e.box(n.metal,x,1.925,.38,1.78,1.82,.18),e.box(n.shadow,x,1.93,.48,1.63,1.68,.041),e.box(i()<.11?n.litWindow:n.night,x,1.93,.505,1.53,1.54,.02),e.box(n.trim,x,1.93,.526,.082,1.58,.045),e.box(n.trim,x,2.303,.528,1.57,.074,.04),e.box(n.concrete,x,1.015,.46,1.93,.085,.42);for(let v=-4;v<=4;v++)e.box(n.metal,x+v*.166,1.96,.586,.022,1.68,.027);for(const v of[1.37,2.5])e.box(n.metal,x,v,.58,1.57,.032,.037)}}e.box(n.concrete,0,3.4,.285,110,.127,.31),e.box(n.trim,c-25,3.36,-10,50,.18,21);for(const p of[-32,37])e.box(n.trim,p,1.6,15,.34,3.8,43);e.box(n.trim,2,1.6,36,70,3.8,.34);for(const p of[c+.035,4.92,14.82]){e.box(n.metal,p,22,.58,.114,44,.12);for(let M=0;M<10;M++)e.box(n.trimSteel,p,1.13+3.02*M,.58,.175,.1,.18)}for(const[p,M,x,v]of[[4.8,13.4,28,2.1],[4.8,13.58,28,2.22],[-4.8,22,17,3.7],[-4.8,22.17,17,3.9],[14.5,8,27,3.1]]){const E=[];for(let w=0;w<=12;w++){const A=w/12;E.push(new L(p-32*A,M-v*4*A*(1-A),.5+x*A))}t.add(new Gt(new Pa(new jc(E),24,.018,4),n.shadow))}}dispose(){this.atlas.dispose(),this.wall.dispose(),this.sky.dispose()}}function q_(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,h=new Ae;let c=0;for(let l=0;l<s.length;++l){const u=s[l];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,f,l),c+=f}}if(e){let l=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+l);l+=s[d].attributes.position.count}h.setIndex(u)}for(const l in r){const u=Fu(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;h.setAttribute(l,u)}for(const l in o){const u=o[l][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[l]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[l].length;++_)f.push(o[l][_][d]);const g=Fu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;h.morphAttributes[l].push(g)}}return h}function Fu(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const l=s[c];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}const o=new t(r),a=new Ye(o,e,n);let h=0;for(let c=0;c<s.length;++c){const l=s[c];if(l.isInterleavedBufferAttribute){const u=h/e;for(let d=0,f=l.count;d<f;d++)for(let g=0;g<e;g++){const _=l.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(l.array,h);h+=l.count*e}return i!==void 0&&(a.gpuType=i),a}const Y_=new L(0,1,0);class oh{constructor(){q(this,"pieces",[])}add(t,e,n,i){i&&t.applyMatrix4(new ce().makeRotationFromEuler(new Ln(...i))),t.translate(...n);const r=new Zt(e);if(!t.hasAttribute("color")){const o=new Float32Array(t.attributes.position.count*3);for(let a=0;a<o.length;a+=3)r.toArray(o,a);t.setAttribute("color",new Ye(o,3))}this.pieces.push(t.index?t.toNonIndexed():t)}oval(t,e,n,i=0,r=10){const o=new ms(1,r,Math.max(3,r*.5));this.add(o.scale(...n),t,e,[0,0,i])}rod(t,e,n,i,r=i,o=7){const a=new L(...n).sub(new L(...e)),h=new Gn(r,i,a.length(),o);h.applyQuaternion(new Ni().setFromUnitVectors(Y_,a.normalize())),this.add(h,t,[(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2])}mesh(t,e,n){const i=new Gt(q_(this.pieces),e);return i.name=n,t.add(i),this.pieces.length=0,i}}const Z_=8885935,J_=3622231,Ou=1778994;function K_(s){s.oval(9477553,[-.014,0,0],[.145,.091,.088],-.22,14),s.oval(11845065,[-.036,-.018,0],[.111,.086,.084],-.18,12);for(let t=-2;t<=2;t++){const e=.19-.008*Math.abs(t);s.oval(J_,[e,-.049,t*.021],[.115,.014,.026],-.27,8),s.oval(6648970,[e+.077,-.064,t*.021],[.023,.009,.023],-.28,8),s.oval(Ou,[e+.094,-.074,t*.021],[.021,.009,.018],-.26,8)}for(const t of[-1,1]){const e=(n,i,r)=>[n,i,r*t];s.oval(6912401,e(.055,.007,.063),[.145,.077,.039],-.26,14);for(let n=0;n<5;n++){const i=.147-n*.012,r=.017-n*.016,o=.065+n*.004;s.oval(n%2?3753561:4740714,e(i,r,o),[.112,.014,.016],-.34,8),s.oval(Ou,e(i+.061,r-.025,o),[.053,.009,.016],-.34,8)}s.oval(Z_,e(.014,.019,.082),[.104,.064,.03],-.24,14);for(let n=0;n<5;n++){const i=.068-n*.022;s.oval(n%2?10267326:9675448,e(i,.043-n*.006,.096),[.043,.022,.015],-.48,8)}for(const n of[.051,.095]){const i=n>.08?.103:.111;s.oval(2437960,e(n,.013,i-.009),[.013,.057,.013],-.37,9)}}}function $_(s){for(const t of[-1,1]){const e=.021*t,n=.036*t;s.oval(8226716,[e,.098,n],[.033,.052,.028],-.24),s.rod(9977673,[e+.01,.092,n],[e+.014,.049,n],.011,.008,6),s.rod(13328994,[e+.014,.049,n],[e-.009,.014,n],.008,.006,6);for(const[i,r]of[[-.065,.002],[-.045,.031],[-.043,-.021],[.031,0]])s.rod(13461345,[e-.009,.015,n],[e+i,.009,n+t*r],.006,.004,5),s.rod(3417386,[e+i,.009,n+t*r],[e+i*1.14,.005,n+t*r],.0037,.001,4)}}function j_(s){s.oval(4741230,[0,.005,0],[.065,.059,.054],-.09,16),s.oval(4215397,[-.006,-.013,0],[.055,.046,.054],0,12),s.rod(3158334,[-.039,-.012,0],[-.109,-.026,0],.021,.004,8),s.rod(1515307,[-.047,-.021,0],[-.108,-.029,0],.014,.003,8);for(const t of[-1,1])s.oval(14998989,[-.064,-.007,.008*t],[.019,.011,.01],.48),s.oval(3290181,[-.073,-.006,.015*t],[.006,.0025,.0025],.53,8)}function Q_(s){const t=[[.147,.034,4215397],[.118,.052,4215397],[.097,.056,3693673],[.084,.061,3444358],[.069,.065,2583914],[.056,.068,4473447],[.041,.071,6442357],[.017,.069,4280168],[-.046,.044,5662073]],e=new Gn(1,1,1,14,t.length-1,!0),n=e.attributes.position,i=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){const[o,a,h]=t[Math.floor(r/15)],c=n.getX(r),l=n.getZ(r);n.setXYZ(r,c*a,o+.011*c,a*l),new Zt(h).multiplyScalar(1-.13*c).toArray(i,r*3)}e.setAttribute("color",new Ye(i,3)),e.computeVertexNormals(),s.add(e,16777215,[0,0,0])}function tv(s){for(const t of[-1,1]){const e=(n,i,r)=>s.add(new Ta(i,12),n,[-.021,.012,(r+.004)*t],[0,t>0?-.21:Math.PI+.21,0]);e(1647409,.015,.048),e(14590563,.013,.051),e(15037227,.01,.052),e(724502,.0078,.054),s.oval(16776170,[-.024,.016,.059*t],[.0029,.003,.0019],0,8)}}const Fr=[[0,0,.53,.2],[.76,0,.53,.2],[.92,0,-.25,.04],[1.3,0,-.25,.04],[1.52,.46,0,.02],[1.68,1,0,0],[1.76,1,0,0],[1.98,.49,.07,0],[2.26,.49,.07,0],[2.43,1,0,0],[2.5,1,0,0],[2.74,.06,.12,.19],[3.43,0,.09,.16],[3.57,0,.91,.29],[4.14,0,.91,.29],[4.31,0,.17,.1],[4.72,.1,.17,.04],[4.93,.62,-.09,0],[5.16,.62,-.09,0],[5.29,1,0,0],[5.36,1,0,0],[5.63,.32,-.18,.08],[6.02,.32,-.18,.08],[6.16,1,0,0],[6.23,1,0,0],[6.4,.51,.04,0],[6.61,1,0,0],[6.69,1,0,0],[6.94,0,-.03,.22],[7.24,0,-.03,.22],[7.44,0,-.69,.13],[7.91,0,-.69,.13],[8.14,0,.53,.2],[8.49,0,.53,.2]];class ev{constructor(t){q(this,"body",new Me);q(this,"neck",new Me);q(this,"skull",new Me);q(this,"eyes");q(this,"morsel");q(this,"elapsed",0);const e=new Me;e.name="Голубь",e.position.set(5.95,0,5.65),e.rotation.y=-.09,e.scale.setScalar(1.16),t.add(e),e.add(this.body),this.body.add(this.neck),this.neck.position.set(-.084,.038,0),this.neck.add(this.skull),this.skull.position.y=.138;const n=new pe({vertexColors:!0,roughness:.74});n.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.32,.268,.216);
      `)};const i=new oh;$_(i),i.mesh(e,n,"Лапки"),K_(i),i.mesh(this.body,n,"Крылья и хвост"),Q_(i),i.mesh(this.neck,n,"Сизая шея"),j_(i),i.mesh(this.skull,n,"Голова"),tv(i),this.eyes=i.mesh(this.skull,n,"Глаза"),this.eyes.geometry.translate(0,-.012,0),this.eyes.position.y=.012;const r=ye(719);for(let o=0;o<27;o++){const a=o===0?0:.05+r()**2*.34,h=r()*Math.PI*2,c=-.3+Math.cos(h)*a,l=Math.sin(h)*a,u=o<4?.019+r()*.007:.005+r()*.009;i.add(new Ra(u).scale(1.23,.7,.95),o%3?15187840:11958332,[c,u*.64+.006,l],[r()*.4,o*.38,r()*.5]),i.add(new Ta(1,7).scale(u*1.6,u*1.1,1),4339241,[c+.005,.005,l-.005],[-Math.PI/2,0,0])}i.mesh(e,n,"Хлебные крошки"),i.add(new Jc(.012),15780238,[-.109,-.029,0]),this.morsel=i.mesh(this.skull,n,"Крошка"),this.animate(0)}animate(t){const e=this.elapsed=(this.elapsed+t)%Fr[Fr.length-1][0];let n=1;for(;Fr[n][0]<e;)n++;const i=Fr[n-1],r=Fr[n],o=Yt.smoothstep(e,i[0],r[0]),a=Yt.lerp(i[1],r[1],o),h=Yt.lerp(i[2],r[2],o),c=Yt.lerp(i[3],r[3],o),l=Math.sin(e*5.18)*(1-a);this.body.position.y=.157+.003*l,this.body.rotation.z=-.045+.676*a+.013*l,this.neck.rotation.z=.51+.903*a-c*.41,this.skull.rotation.order="YZX",this.skull.rotation.set(-.11*h,h,.315*a-this.body.rotation.z-this.neck.rotation.z-.29*c),this.eyes.scale.y=1-.92*Math.pow(Math.max(0,Math.cos(2.22*e+2.35)),330),this.morsel.visible=e>=2.46&&e<2.87||e>=6.65&&e<7.08}}const Sn=6.4,oe=4.6,Zi=7.76,Ji=4.33,Qs=new L(6.85,3.38,4.75),Be=3556165,bi=6647915,Zr=7754042;function ah(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"));const i=new ps(n);return i.colorSpace=Ce,i}function nv(){const s=ye(278);return ah(768,448,t=>{for(let e=0;e<7;e++){t.save(),t.translate(0,e*64);const n=t.createLinearGradient(0,0,0,64);n.addColorStop(0,"#9d9771"),n.addColorStop(.075,"#598078"),n.addColorStop(.34,e%2?"#3d7873":"#44716a"),n.addColorStop(.88,"#355650"),n.addColorStop(1,"#282b26"),t.fillStyle=n,t.fillRect(0,0,768,64);for(let i=0;i<165;i++){const r=s()*768,o=i<70?11+42*s():s()<.5?2:61,a=2+s()**3*44,h=1+s()**3*6;for(const[c,l]of["#272622","#aa8660","#715339"].entries()){t.fillStyle=l,t.globalAlpha=.72;for(let u=0;u<9;u++)t.fillRect(r+a*s(),Yt.clamp(o+h*(s()-.5)+c,1,62),a*s()*.45,1.3)}}for(let i=0;i<1200;i++)t.fillStyle=s()<.57?"#262521":"#ccbe87",t.globalAlpha=s()*.28,t.fillRect(s()*768,s()*63,1+s()**4*93,.4+s()**3*1.6);for(const i of[88,680]){const r=t.createRadialGradient(i,32,1,i,32,18);r.addColorStop(0,"#1f1512"),r.addColorStop(.42,"#513023cc"),r.addColorStop(1,"#67432500"),t.globalAlpha=.9,t.fillStyle=r,t.fillRect(i-18,14,36,36)}t.restore()}})}function tr(s,t,e,n,i=14){const r=new jc(e.map(o=>new L(...o)));s.add(new Pa(r,i,n,6,!1),t,[0,0,0])}function iv(s,t){const e=new oh,n=nv(),i=new pe({map:n,roughnessMap:n,roughness:.92,vertexColors:!0}),r=o=>o<4?oe-.187+o*.136:oe-.23-(o-4)*.029;for(let o=0;o<7;o++){const a=o>=4,h=a?.688+(o-4)*.149:.488+o*.003,c=r(o),l=new js(2.2,a?.13:.062,a?.056:.12,1,.009),u=l.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,(6-o+.016+.968*u.getY(d))/7);e.add(l,16777215,[Sn,h,c],[a?-.19:-.022,0,o===6?-.005:.001]);for(const d of[Sn-.846,Sn+.846])t.rod(Zr,[d,h,c],a?[d,h+.006,c+.035]:[d,h+.038,c],.017),t.rod(bi,[d,h,c],a?[d,h+.007,c+.04]:[d,h+.042,c],.012,.011,6)}e.mesh(s,i,"Доски с облупившейся краской");for(const o of[Sn-.846,Sn+.846]){tr(t,Be,[[o,.046,oe-.235],[o,.25,oe-.154],[o,.437,oe-.18],[o,.593,oe-.256],[o,1.045,oe-.345]],.034),tr(t,Be,[[o,.046,oe+.26],[o,.25,oe+.157],[o,.418,oe+.188],[o,.452,oe+.213]],.035),t.add(new js(.078,.055,.59,1,.007),Be,[o,.431,oe]),t.add(new Mr(.137,.017,6,24),Be,[o,.254,oe],[0,Math.PI/2,0]);for(const h of[oe-.235,oe+.26]){t.add(new js(.14,.038,.151,1,.01),Be,[o,.021,h]),t.rod(Zr,[o,.025,h],[o,.09,h],.05,.037);for(const c of[-.052,.052])t.rod(bi,[o+c,.04,h],[o+c,.053,h],.01,.01,6)}const a=o+Math.sign(o-Sn)*.086;tr(t,Be,[[o,.577,oe-.247],[a,.71,oe-.16],[a,.743,oe-.025],[a,.727,oe+.174],[a,.651,oe+.231],[a,.557,oe+.199],[a,.524,oe+.114]],.022),t.rod(Be,[a,.706,oe],[a,.518,oe-.09],.015),t.rod(bi,[o,.431,oe-.153],[o,.432,oe+.155],.031)}t.rod(Be,[Sn-.85,.351,oe-.169],[Sn+.85,.351,oe-.169],.027)}function sv(s,t){const e=(u,d,f,g,_=g)=>t.rod(u,[Zi,d,Ji],[Zi,f,Ji],g,_,14);e(Be,0,.098,.146),e(Zr,.074,.113,.148,.142),e(Be,.108,.54,.129,.114),e(Be,.54,.62,.114,.071),e(5332572,.614,3.257,.072,.054);for(const u of[.137,.48,.539])e(bi,u,u+.019,.131);for(const u of[.626,1.92,3.14,3.22])e(Be,u,u+.032,u<2?.081:.069);const n=ye(324);for(let u=0;u<38;u++){const d=.19+n()*.305,f=n()*Math.PI*2,g=Zi+Math.cos(f)*(.133-.035*d),_=Ji+Math.sin(f)*(.133-.035*d);t.rod(Zr,[g,d,_],[g,d+n()*.041,_],.004,.0025,4)}const{x:i,y:r,z:o}=Qs;tr(t,Be,[[Zi,3.16,Ji],[Zi,3.41,Ji],[7.62,3.675,4.41],[7.31,3.788,4.55],[6.991,3.764,4.69],[i,3.657,o],[i,3.547,o]],.039,21),tr(t,Be,[[Zi,3.097,Ji],[7.556,3.446,4.43],[7.103,3.795,4.635]],.017);for(const[u,d,f,g,_]of[[.135,.236,.105,.069,Be],[.082,.139,.166,.096,bi],[.023,.093,.299,.154,Be],[0,.03,.309,.302,bi],[-.008,.003,.302,.309,Zr]])t.rod(_,[i,r+u,o],[i,r+d,o],f,g,22);const a=new Gt(new ms(1,22,10),new In({color:16770734,toneMapped:!1}));a.scale.set(.246,.149,.246),a.position.set(i,r+.008,o),s.add(a);for(let u=0;u<8;u++){const d=Math.PI*u/4,f=Math.cos(d),g=Math.sin(d);tr(t,bi,[[i+.261*f,r,o+.261*g],[i+.223*f,r-.096,o+.223*g],[i+.132*f,r-.135,o+.132*g],[i,r-.152,o]],.0048,6)}t.add(new Mr(.196,.005,5,24),bi,[i,r-.117,o],[Math.PI/2,0,0]);const h=ah(128,128,u=>{const d=u.createRadialGradient(64,64,0,64,64,64);for(const[f,g]of[[0,"#fff6b8eb"],[.11,"#ffca69a8"],[.28,"#ffb34e68"],[.54,"#ffac4921"],[1,"#ff984000"]])d.addColorStop(f,g);u.fillStyle=d,u.fillRect(0,0,128,128)}),c=new w0(new b0({map:h,transparent:!0,opacity:.73,depthWrite:!1,blending:Dl,toneMapped:!1}));c.position.copy(Qs),c.position.y-=.107,c.scale.setScalar(1.77);const l=new ih(16764040,64,7.1,.704,.67,1.64);return l.position.copy(Qs),l.position.y-=.159,l.target.position.set(6.26,0,5.1),s.add(c,l,l.target),l}function rv(s){const t=ah(512,384,n=>{n.scale(128,128),n.translate(-4.3,-3.18);function i(r,o,a,h,c){n.save(),n.translate(r,o),n.scale(a,h);const l=n.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,"rgba(9,8,7,"+c+")"),l.addColorStop(.58,"rgba(9,8,7,"+c*.5+")"),l.addColorStop(1,"rgba(9,8,7,0)"),n.fillStyle=l,n.fillRect(-1,-1,2,2),n.restore()}i(Sn,oe,1.62,.67,.67);for(const r of[Sn-.846,Sn+.846])for(const o of[oe-.235,oe+.26])i(r,o,.205,.168,.96);i(Zi,Ji,.28,.28,.95),i(5.915,5.697,.365,.168,.72),i(5.958,5.647,.163,.098,.68),n.fillStyle="rgba(12,11,13,.44)",n.shadowColor="rgba(10,9,13,.55)",n.shadowBlur=6;for(let r=0;r<4;r++)n.fillRect(5.04,4.265+r*.16,2.597,.142);n.fillRect(4.66,4.025,3.07,.168),n.fillRect(4.876,4.203,2.82,.11)}),e=new Gt(new Zn(4,3),new In({map:t,transparent:!0,depthWrite:!1}));e.position.set(6.3,.004,4.68),e.rotation.x=-Math.PI*.5,s.add(e)}function ov(s){const t=new Ae;t.setAttribute("position",new jt([0,0,0,.031,0,-.017,.043,0,.005,0,0,0,.043,0,.005,.021,0,.017],3));const e=new hi(t,new In({color:16769453,side:ke,toneMapped:!1}),26);for(let n=0;n<e.count;n++)e.setColorAt(n,new Zt(Math.floor(n/2)%4?15851438:10321745));return e.frustumCulled=!1,e.instanceMatrix.setUsage(Gc),s.add(e),e}class av{constructor(t){q(this,"root",new Me);q(this,"light");q(this,"pigeon");q(this,"cloud");q(this,"wing",new ge);q(this,"time",0);const e=new oh;this.root.name="Дворовая скамейка",t.add(this.root),iv(this.root,e),this.light=sv(this.root,e),e.mesh(this.root,new pe({vertexColors:!0,metalness:.37,roughness:.35}),"Чугун"),rv(this.root),this.pigeon=new ev(this.root),this.cloud=ov(this.root),this.animate(0)}animate(t){this.pigeon.animate(t);const e=this.time+=t;this.light.intensity=63+Math.sin(e*7.28)*.88+Math.sin(e*21.13)*.38;for(let n=0;n<this.cloud.count/2;n++){const i=n*2.39+e*(1.71+n*.134),r=.243+n*.027+.052*Math.sin(i*1.92);this.wing.position.set(Qs.x+r*Math.cos(i),Qs.y-.228+.184*Math.sin(i*1.3)+.076*Math.cos(n*13+e*6),Qs.z+r*Math.sin(i));const o=.92*Math.cos(e*(44+n*.512)+n*4.74),a=.51+n*.034;for(let h=0;h<2;h++)this.wing.rotation.set(.26*Math.cos(i),-i+(h?Math.PI:0),o,"YXZ"),this.wing.scale.setScalar(a),this.wing.updateMatrix(),this.cloud.setMatrixAt(n*2+h,this.wing.matrix)}this.cloud.instanceMatrix.needsUpdate=!0}dispose(){var e;this.root.removeFromParent();const t=new Set;this.root.traverse(n=>{n instanceof Gt&&(n.geometry.dispose(),n instanceof hi&&n.dispose()),(n instanceof Gt||n instanceof w0)&&t.add(n.material)});for(const n of t)(e=n.map)==null||e.dispose(),n.dispose()}}class Ec{constructor(){q(this,"parts",new Map);q(this,"part",new ge);q(this,"box",(t,e,n,i,r,o,a,h=0,c=0,l=0)=>{this.part.position.set(e,n,i),this.part.rotation.set(h,c,l),this.part.scale.set(r,o,a),this.part.updateMatrix(),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(this.part.matrix.clone())})}mount(t){for(const[e,n]of this.parts){const i=new hi(new ui,e,n.length);n.forEach((r,o)=>i.setMatrixAt(o,r)),i.computeBoundingSphere(),t.add(i)}this.parts.clear()}}function lv(){const s=ye(19870814);function t(e,n){const i=document.createElement("canvas");i.width=i.height=256;const r=i.getContext("2d");if(r.fillStyle=e,r.fillRect(0,0,256,256),n==="floor"){r.fillStyle="#3e4137",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=16)for(let h=0;h<256;h+=16)r.fillStyle=(a+h)%32?"#837967":"#65635a",r.fillRect(a,h,15,15),r.fillStyle="#bdb8a167",r.fillRect(a+1,h+1,13,1),!(s()>.13)&&(r.fillStyle="#333a31aa",r.fillRect(a+15-s()*5,h+12,4,3))}for(let a=0;a<18e3;a++)r.fillStyle=s()>.55?"#fff1c8":"#131710",r.globalAlpha=s()*.165,r.fillRect(s()*256,s()*256,1+s()*2,1+s()*1.6);for(let a=0;a<180;a++){r.fillStyle="#140e05",r.globalAlpha=s()*.08;const h=s()*256,c=s()*256;r.fillRect(h,c,s()*22,s()*19),r.fillRect(h,c,s()*2,s()*78)}r.globalAlpha=1;for(let a=0;a<44;a++){const h=s()*256,c=s()*256,l=s()*(n==="canopy"?22:14);if(!(n==="steel"&&Math.min(h,256-h,c,256-c)>25))for(let u=0;u<48;u++){const d=h+(s()-.5)*l,f=c+(s()-.5)*l,g=1+s()*3,_=.65+s()*3;r.fillStyle="#27261e77",r.fillRect(d,f-.75,g,_+1),r.fillStyle=n==="steel"?"#9a6246aa":n==="paint"?"#ad9f79bd":"#605e5499",r.fillRect(d,f,g,_)}}if(n==="steel"){r.strokeStyle="#191b17ac",r.lineWidth=2,r.strokeRect(4,4,248,248);for(let a=0;a<170;a++){const h=s()*256,c=s()*363;r.strokeStyle=a%2?"#a4866644":"#1b170d55",r.lineWidth=.55+s()*.71,r.beginPath(),r.moveTo(h,c),r.lineTo(h+s()*28,c-s()*9),r.stroke()}}for(let a=0;a<28;a++)r.fillStyle="#100f0d",r.globalAlpha=.033*(1-a/30),r.fillRect(0,0,256,a),r.fillRect(0,256-a,256,a),r.fillRect(0,0,a/2,256),r.fillRect(256-a/2,0,a/2,256);const o=new ps(i);return o.colorSpace=Ce,o.magFilter=Ne,new pe({map:o,roughness:n==="steel"?.65:n==="paint"?.76:.94,metalness:n==="steel"?.24:0})}return{render:t("#ada797","render"),paint:t("#487060","paint"),door:t("#36494b","steel"),floor:t("#8e816b","floor"),canopy:t("#757267","canopy")}}function cv(s,t){const e=new Me,n=new Ec,i=n.box;i(t.floor,0,.031,-1.345,3.75,.146,3.74),i(s.trim,0,3.33,-1.344,3.85,.17,3.54),i(s.plaster,0,3.267,-1.344,3.61,.081,3.54),i(s.plaster,0,4.708,-5.23,3.86,.16,4.61),i(s.plaster,0,3.934,-3.015,3.82,1.44,.17),i(t.render,0,2.317,-7.371,3.92,4.688,.236),i(t.paint,0,2.26,-7.223,3.68,1.56,.064),i(s.trim,0,3.053,-7.185,3.68,.029,.025);for(const f of[-1,1]){const g=1.871*f;i(t.render,g,1.667,-1.342,.19,3.388,3.462),i(t.render,g,2.324,-5.2,.19,4.69,4.43),i(t.paint,1.76*f,.787,-1.231,.041,1.495,3.129),i(s.trim,1.735*f,1.549,-1.231,.021,.031,3.129),i(s.trimSteel,1.73*f,.166,-1.231,.055,.135,3.129),i(t.paint,1.76*f,2.287,-6.397,.041,1.496,1.81),i(s.trim,1.736*f,3.05,-6.397,.022,.03,1.81)}const r=-2.769,o=.306,a=.166,h=9,c=Math.atan2(a,o),l=Math.hypot(o,a)*h,u=r-o*h/2,d=.104+a*h/2;for(let f=0;f<h;f++){const g=r-o*(f+.5),_=.104+(f+1)*a;i(s.concrete,-.379,_/2-.02,g,2.82,_,o+.005),i(t.canopy,-.379,_,g+.017,2.82,.044,o+.028),i(s.pale,-.379,_+.021,g+.126,2.8,.007,.045),i(s.trim,-.379,_-.033,g+.152,2.8,.017,.014);for(const m of[-.076,.075])i(s.metal,.839,_+.437,g+m,.031,.902,.03)}i(t.paint,-1.766,d+.186,u,.047,2.182,l+1.02,c),i(s.trim,-1.724,d+1.433,u,.039,.035,l,c),i(s.metal,.839,d+.246,u,.045,.052,l,c);for(const f of[-1.6,.839])i(s.metal,f,d+.971,u,.065,.065,l+.13,c),i(s.wood,f,d+1.019,u,.102,.058,l+.22,c);for(const f of[r-.092,u,r-h*o+.092])i(s.metal,-1.674,.979+(r-f)*a/o,f,.184,.045,.043),i(s.metal,-1.601,1.023+(r-f)*a/o,f,.042,.118,.042);i(s.metal,.839,.636,-2.774,.085,1.064,.074),i(s.concrete,0,.761,-6.42,3.721,1.631,1.89),i(t.floor,0,1.591,-6.42,3.61,.055,1.89),i(s.trimSteel,-.498,2.731,-7.13,1.428,2.265,.16),i(s.steel[1],-.498,2.709,-7.027,1.286,2.164,.071),i(s.foil,-.07,2.692,-6.97,.076,.244,.066),i(s.can,-.145,2.743,-6.935,.168,.041,.054),i(s.metal,-.488,3.154,-6.981,.042,.042,.035),i(s.pale,-.488,3.406,-6.98,.212,.088,.045),i(s.metal,-.498,4.136,-7.089,.68,.216,.206),i(s.amber,-.498,4.113,-6.961,.589,.124,.053),i(t.render,1.385,1.628,-4.053,.849,3.255,2.479),i(t.paint,1.376,.825,-2.793,.795,1.487,.066),i(s.trimSteel,1.36,1.38,-2.687,.777,1.371,.198);for(let f=0;f<6;f++)for(let g=0;g<2;g++){const _=1.181+g*.356,m=.856+f*.208,p=f===3&&g===0;i(s.steel[f===2?2:0],_,m,p?-2.523:-2.57,.342,.197,.038,p?.48:0),i(s.shadow,_,m+.049,p?-2.466:-2.544,.253,.021,.013),i(s.can,_+.113,m-.043,p?-2.507:-2.532,.025,.032,.046),i(s.pale,_-.078,m-.04,p?-2.505:-2.54,.093,.045,.023),(f+2*g)%5===0&&i(s.porcelain,_,m+.078,-2.502,.194,.008,.127,-.56,.09)}i(s.wood,-1.689,1.684,-1.394,.087,1.005,1.375),i(s.trim,-1.639,1.684,-1.394,.025,.921,1.306);for(const[f,g,_,m]of[[0,1.847,-1.085,-.05],[1,1.47,-1.552,.078],[2,1.908,-1.694,.025]])i(s.notices[f],-1.619,g,_,.496,.366,.017,m,Math.PI/2);for(const f of[-1.635,-1.539]){i(s.metal,f,2.871,-3.591,.064,.064,7.151);for(const g of[-.205,-2.035,-4.132,-6.004])i(s.foil,f,2.87,g,.082,.084,.046)}i(s.trim,1.655,2.514,-1.632,.117,.283,.268),i(s.metal,1.67,2.514,-1.14,.044,.044,2.736),i(s.trim,1.691,1.283,-2.508,.057,2.563,.053),i(s.metal,0,3.182,-1.836,3.545,.043,.041),i(s.trimSteel,0,3.107,-1.836,1.116,.121,.344);for(const f of[-1.903,-1.769])i(s.amber,0,3.027,f,.992,.042,.058);return n.mount(e),e}const Bs={left:-.6,right:.94,threshold:-1.5};class hv{constructor(t,e){q(this,"root",new Me);q(this,"door",new Me);q(this,"lobby");q(this,"surfaces",lv());q(this,"inside",new Ii(16772533,0,7.5,1.57));q(this,"lamp",new Ii(16763005,30,8,1.52));q(this,"moving",!1);q(this,"angle",0);q(this,"elapsed",0);q(this,"led");q(this,"wingMaterial");q(this,"mothBodies");q(this,"mothWings");q(this,"insect",new ge);q(this,"body",new ge);q(this,"wing",new ge);t.add(this.root);const n=this.surfaces,i=new Ec,r=i.box,o=new Ec,a=o.box;r(n.render,0,3.125,.275,4.08,.74,.294),r(n.canopy,0,2.946,1.315,4.46,.28,2.767),r(e.trim,0,3.093,1.467,4.491,.047,2.515),r(e.metal,0,3.036,2.708,4.484,.096,.035),r(e.trim,0,2.801,2.57,4.32,.048,.1),r(n.render,0,2.564,.429,4.04,.5,.784),r(e.trim,0,2.773,.856,3.68,.065,.117);for(const x of[-1,1]){const v=x*1.903;r(n.render,v,1.388,1.105,.351,2.85,1.79),r(n.paint,v-x*.01,.654,1.112,.37,1.26,1.794),r(e.trim,v-x*.009,1.274,1.117,.378,.031,1.794),r(n.canopy,v,.165,1.12,.397,.373,1.793),r(e.metal,v+x*.004,2.743,1.582,.389,.128,.967)}for(const[x,v]of[[-1.355,1.397],[1.563,1.03]])r(n.paint,x,.596,.436,v,1.286,.808),r(e.trim,x,1.247,.433,v,.031,.827),r(n.render,x,1.788,.435,v,1.073,.81),r(e.trimSteel,x,.168,.438,v,.156,.834);r(n.canopy,0,.027,1.39,4.18,.185,2.21),r(n.canopy,0,.015,2.61,4.278,.092,.44),r(e.trim,0,.117,2.352,4.12,.014,.035),r(e.shadow,.19,.121,1.51,1.66,.023,.4);for(let x=0;x<17;x++)r(e.metal,-.59+x*.097,.132,1.51,.025,.012,.385);for(const x of[1.364,1.64])r(e.trimSteel,.19,.134,x,1.649,.015,.016);this.lobby=cv(e,n),this.lobby.visible=!1,this.inside.position.set(-.19,2.844,-2.482),this.root.add(this.lobby,this.inside);for(const x of[-.657,1.062])r(e.trimSteel,x,1.184,.828,.111,2.358,.142),r(e.metal,x,1.198,.916,.057,2.322,.046);r(e.trimSteel,.2,2.335,.826,1.837,.127,.158),r(e.metal,.2,.121,.827,1.724,.034,.176),this.root.add(this.door),this.door.position.set(1.015,.11,.863),a(n.door,-.813,1.096,0,1.626,2.179,.096),a(e.trimSteel,-.813,.129,.056,1.575,.217,.028);for(const x of[.24,1.026,2.115])a(e.trimSteel,-.813,x,.056,1.564,.037,.025);for(const x of[-1.57,-.058]){a(e.trimSteel,x,1.105,.053,.026,2.07,.018);for(const v of[.085,.261,1.026,2.095])a(e.foil,x,v,.074,.023,.022,.013)}for(const x of[.43,1.78])a(e.metal,-.047,x,.075,.093,.12,.089);for(const x of[-1.139,-.815,-.491])a(e.trimSteel,x,1.575,.051,.071,.84,.016),a(n.door,x+.012,1.584,.065,.052,.833,.013);a(e.metal,-1.345,1.09,.065,.127,.455,.035);for(const x of[.95,1.23])a(e.foil,-1.346,x,.109,.041,.048,.092),a(e.can,-1.346,x,.162,.033,.031,.019);const h=new Gt(new Gn(.019,.019,.28,10),e.foil);h.position.set(-1.346,1.09,.153),this.door.add(h),a(e.shadow,-1.349,.886,.09,.031,.036,.014),a(e.pale,-1.263,1.707,.052,.122,.078,.006,0,0,.054),a(e.paper,-1.242,1.712,.057,.082,.046,.005,0,0,-.177),a(e.trim,-.224,2.026,-.068,.348,.083,.046),o.mount(this.door),r(e.shadow,-.975,1.38,.868,.269,.521,.05),r(e.foil,-.975,1.38,.904,.241,.488,.027),r(e.shadow,-.975,1.534,.921,.178,.105,.009);for(let x=0;x<5;x++)r(e.pale,-.975,1.497+x*.018,.928,.126,.004,.006);r(e.shadow,-.975,1.428,.922,.168,.039,.009);for(let x=0;x<4;x++)for(let v=0;v<3;v++){const E=-1.031+v*.055,w=1.365-x*.054;r(e.trim,E,w,.925,.044,.041,.018)}for(const x of[-1.076,-.874])for(const v of[1.597,1.159])r(e.metal,x,v,.921,.013,.014,.009);r(e.trimSteel,-.975,1.071,.882,.127,.114,.087);const c=new Gt(new Gn(.044,.044,.029,12),e.foil);c.rotation.x=Math.PI/2,c.position.set(-.975,1.071,.929),this.root.add(c);const l=this.sign("ДОМОФОН",[],"#acae87","#383b31",208,164,(x,v,E)=>{x.clearRect(0,0,v,E),x.fillStyle="#d2ceb4",x.font="bold 22px Arial",x.textBaseline="middle";for(const[w,A]of[..."123456789*0#"].entries())x.fillText(A,(w%3+.5)*v/3,(Math.floor(w/3)+.5)*E/4)});l.material.transparent=!0,l.material.alphaTest=.11,l.position.set(-.975,1.284,.938),l.scale.set(.165,.216,1),this.root.add(l),this.led=new In({color:15223847}),r(this.led,-1.033,1.43,.931,.015,.012,.004),r(e.metal,-1.126,1.958,.847,.019,1.065,.026),r(e.trim,-1.126,2.636,.858,.026,.337,.019),r(e.metal,-1.084,2.795,1.202,.024,.022,.721,0,.137);for(const x of[1.719,2.227,2.607])r(e.foil,-1.126,x,.863,.075,.019,.034);const u=this.sign("ПОДЪЕЗД 1",["КВАРТИРЫ 1–40"],"#e4dbb5","#3a4a42",256,100);r(e.trimSteel,.21,2.574,.844,.93,.326,.052),u.position.set(.21,2.574,.876),u.scale.set(.891,.292,1),this.root.add(u);const d=this.sign("ОБЪЯВЛЕНИЕ",["Не оставляйте дверь","открытой"],"#34322b","#bcb59b",208,164);r(e.trimSteel,1.412,1.706,.855,.53,.698,.046),r(e.wood,1.412,1.706,.882,.488,.649,.018),r(e.pale,1.373,1.694,.897,.341,.411,.008,0,0,.107),r(e.notices[0],1.432,1.546,.906,.31,.213,.006,0,0,.038),r(e.can,1.408,1.958,.924,.018,.017,.013),d.position.set(1.408,1.808,.914),d.scale.set(.414,.346,1),d.rotation.z=-.071,this.root.add(d);const f=new L(-1.03,2.56,1.55);r(e.metal,f.x,2.774,f.z,.104,.112,.104);const g=new Gt(new Gn(.108,.085,.075,12),e.metal);g.position.copy(f).add(new L(0,.143,0)),this.root.add(g);const _=new Gt(new ms(1,16,12),e.amber);_.position.copy(f),_.scale.set(.093,.132,.091),this.root.add(_);for(let x=0;x<8;x++){const v=x/8*Math.PI*2;r(e.foil,f.x+Math.sin(v)*.112,f.y+.012,f.z+Math.cos(v)*.112,.009,.23,.01)}const m=new Gt(new Mr(.113,.008,6,22),e.foil);m.position.copy(f).add(new L(0,-.108,0)),m.rotation.x=Math.PI/2,this.root.add(m),this.lamp.position.copy(f),this.lamp.position.y-=.12,this.root.add(this.lamp),i.mount(this.root);const p=new uo;p.moveTo(0,0),p.quadraticCurveTo(.041,.014,.058,-.022),p.quadraticCurveTo(.035,-.046,.009,-.019),p.closePath();const M=new Ca(p);this.wingMaterial=new pe({color:10720106,roughness:.88,side:ke,emissive:2168843,emissiveIntensity:.55}),this.mothBodies=new hi(new ui(.012,.011,.045),e.trim,7),this.mothWings=new hi(M,this.wingMaterial,14);for(const x of[this.mothBodies,this.mothWings])x.instanceMatrix.setUsage(Gc),x.boundingSphere=new vr(f,.98),this.root.add(x);this.body.position.z=-.013,this.insect.add(this.body,this.wing),this.animate(0)}sign(t,e,n,i,r,o,a){const h=document.createElement("canvas");h.width=r,h.height=o;const c=h.getContext("2d");c.fillStyle=i,c.fillRect(0,0,r,o),c.lineWidth=2,c.strokeStyle=n,c.strokeRect(4,4,r-8,o-8),c.fillStyle=n,c.font=`bold ${Math.round(r*.115)}px Arial`,c.textAlign="center",c.fillText(t,r/2,o*.397,r*.9),c.font=`${Math.round(r*.08)}px Arial`,e.forEach((u,d)=>c.fillText(u,r/2,o*(.705+d*.131),r*.88)),a==null||a(c,r,o);const l=new ps(h);return l.colorSpace=Ce,new Gt(new Zn(1,1),new pe({map:l,roughness:.84}))}get passable(){return this.angle>1.4}get open(){return this.moving}openDoor(){return this.moving?!1:(this.moving=!0,this.lobby.visible=!0,this.led.color.set(7128667),!0)}animate(t){this.elapsed+=t,this.moving&&(this.angle=Math.min(Math.PI/2,this.angle+t*2.94),this.door.rotation.y=-this.angle,this.inside.intensity=Math.min(1,this.angle*1.8)*(15.5+.31*Math.sin(this.elapsed*16))),this.lamp.intensity=29+Math.sin(this.elapsed*5.1)*.83+Math.sin(this.elapsed*17.3)*.22;for(let e=0;e<this.mothBodies.count;e++){const n=2.37*e,i=1.25+.119*e,r=this.elapsed*i+n,o=.21+.061*e+Math.sin(r*1.71+n)*.065;this.insect.position.set(this.lamp.position.x+Math.cos(r)*o,this.lamp.position.y-.08+Math.sin(r*1.94)*.14,this.lamp.position.z+Math.sin(r)*o+.11),this.insect.scale.setScalar(.53+e*.053),this.insect.rotation.set(Math.sin(r*1.7)*.15,-r+.13,Math.sin(r*.83)*.23);const a=.87*Math.sin(this.elapsed*(60+i*8)+n);this.wing.rotation.set(-Math.PI/2,Math.PI,-a,"ZXY"),this.insect.updateMatrixWorld(!0),this.mothBodies.setMatrixAt(e,this.body.matrixWorld),this.mothWings.setMatrixAt(2*e,this.wing.matrixWorld),this.wing.rotation.set(-Math.PI/2,0,a,"ZXY"),this.wing.updateMatrixWorld(!0),this.mothWings.setMatrixAt(2*e+1,this.wing.matrixWorld)}this.mothBodies.instanceMatrix.needsUpdate=!0,this.mothWings.instanceMatrix.needsUpdate=!0}dispose(){var t;this.root.traverse(e=>{var n;e instanceof Gt&&e.material instanceof pe&&e.geometry.type==="PlaneGeometry"&&((n=e.material.map)==null||n.dispose(),e.material.dispose())});for(const e of Object.values(this.surfaces))(t=e.map)==null||t.dispose(),e.dispose();this.led.dispose(),this.wingMaterial.dispose()}}function uv(s){return s<.48?"plaster":s<.85?"mildew":"moss"}function zu(s,t,e,n,i,r,o){s.beginPath();for(let a=0;a<26;a++){const h=a/26*Math.PI*2,c=.76+r()*o,l=t+Math.cos(h)*n*c,u=e+Math.sin(h)*i*c;a===0?s.moveTo(l,u):s.lineTo(l,u)}s.closePath()}function fv(s,t){const e=[[119,83,88,48],[57,116,23,15],[198,45,26,15],[183,122,14,9]];for(const[n,i,r,o]of e){zu(s,n+1.5,i+1.8,r,o,t,.36),s.fillStyle="#302822aa",s.fill(),zu(s,n,i,r,o,t,.34),s.fillStyle="#858177",s.fill(),s.lineWidth=2.7,s.strokeStyle="#c0b39bd1",s.stroke(),s.save(),s.clip();for(let a=0;a<(r>50?2300:420);a++){const h=n+(t()*2-1)*r,c=i+(t()*2-1)*o;s.fillStyle=["#c2b3a1","#5f554b","#958475","#414039","#c3bfa6"][Math.floor(t()*5)],s.globalAlpha=.08+t()*.46,s.fillRect(h,c,1+t()*6,1+t()*2.4)}s.restore()}s.globalAlpha=1;for(let n=0;n<9;n++){const i=46+t()*159,r=43+t()*91;s.beginPath(),s.moveTo(i,r),s.lineTo(i+9+t()*24,r-2-t()*13),s.lineTo(i+20+t()*33,r-10-t()*13),s.lineWidth=.6+t()*1.27,s.strokeStyle=n%3?"#c3bfa67c":"#5d5348b4",s.stroke()}}function dv(s,t,e){const n=e?["#2a3025","#333c24","#526139","#566843","#748153","#85925d"]:["#161714","#22231e","#292924","#35342a","#474438"],i=e?[[70,120,52,27],[118,119,63,28],[158,130,53,19],[202,134,25,15]]:[[98,70,61,46],[137,88,74,46],[182,117,28,27],[67,119,30,20]];for(const[r,o,a,h]of i){s.save(),s.translate(r,o),s.scale(a/h,1);const c=s.createRadialGradient(0,0,0,0,0,h);c.addColorStop(0,e?"#24291eb0":"#29231f59"),c.addColorStop(.58,e?"#31392996":"#302d2354"),c.addColorStop(1,"#24291e00"),s.fillStyle=c,s.fillRect(-h,-h,2*h,2*h),s.restore();for(let l=0;l<(e?280:115);l++){const u=t()*Math.PI*2,d=Math.sqrt(t()),f=r+Math.cos(u)*a*d,g=o+Math.sin(u)*h*d,_=(e?3.4:2.4)*t()**1.4+.45;s.globalAlpha=(.17+t()*.65)*(1-d*.53),s.fillStyle=n[Math.floor(t()*n.length)],s.beginPath(),s.ellipse(f,g,_*(e?1.4:1),_,t(),0,Math.PI*2),s.fill(),e&&_>2&&(s.fillStyle="#8a9561",s.fillRect(f-_*.6,g-_*.65,_*.6,.8))}}s.globalAlpha=1}function pv(){return{plaster:[ks("plaster",182),ks("plaster",514)],mildew:[ks("mildew",81),ks("mildew",142)],moss:[ks("moss",264),ks("moss",297)]}}function ks(s,t){const e=document.createElement("canvas");e.width=256,e.height=160;const n=e.getContext("2d"),i=ye(t);s==="plaster"?fv(n,i):dv(n,i,s==="moss");const r=new ps(e);return r.colorSpace=Ce,r.anisotropy=2,new pe({map:r,transparent:!0,depthWrite:!1,alphaTest:.035,roughness:.97,polygonOffset:!0,polygonOffsetFactor:-1})}const Ei=6,Bu=.189;function mv(s){return s<Bu?"food":s<Bu+.235?"water":null}function va(s){return s==="food"?"Консервы":"Вода"}function X0(s,t,e,n){const i=s[t];return i?(s[t]=null,{hunger:Math.min(100,e+(i==="food"?41:0)),thirst:Math.min(100,n+(i==="water"?45:0))}):{hunger:e,thirst:n}}const vi=Pe/2,fn=3.55,ii=.16,xi=1.27,Hs=3.28,Rl=-1.65,yn=2.55,Ke=.21,gv=1.66;function cr(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"));const i=new ps(n);return i.colorSpace=Ce,i.magFilter=Ne,i}function Nn(s,t,e,n=1){const i=ye(e);return new pe({map:cr(128,128,r=>{r.fillStyle=s,r.fillRect(0,0,128,128);for(let o=0;o<4800;o++)r.fillStyle=i()>.58?t:i()>.5?"#151911":"#e4dbbf",r.globalAlpha=i()*.23,r.fillRect(i()*128,i()*128,1+i()*3,1+i()*n);r.fillStyle="#1f251c";for(let o=0;o<29;o++)r.globalAlpha=i()*.16,r.fillRect(i()*128,i()*128,1+i()*42,.9+i()*2.1)}),roughness:.93})}const dn=s=>new pe({color:s,roughness:.83}),Vs=s=>new In({color:s});function Wo(s,t,e){const n=ye(e),i=cr(192,280,r=>{r.fillStyle=s,r.fillRect(0,0,192,280);for(let o=0;o<14e3;o++)r.globalAlpha=.035+n()*.15,r.fillStyle=o%3===0?"#c9c6bd":"#171414",r.fillRect(n()*192,n()*280,1+n()*2.7,1+n()*2.2);for(let o=0;o<660;o++){const a=n()*280,h=n()*192;(Math.min(h,192-h)<13||a>258||n()<.04)&&(r.globalAlpha=.3+n()*.6,r.fillStyle=o%4?t:"#b3b6b3",r.fillRect(h,a,1+n()*3,1+n()*11))}r.globalAlpha=.33,r.strokeStyle="#101517",r.lineWidth=2,r.strokeRect(4,4,184,272),r.strokeRect(11,11,170,258),r.globalAlpha=1});return new pe({map:i,roughness:.73,metalness:.31})}function Xo(s,t,e,n,i=!1){return new pe({map:cr(256,192,r=>{const o=ye(n);r.fillStyle="#e3d9ae",r.fillRect(0,0,256,192),r.fillStyle="#ad9e78";for(let a=0;a<850;a++)r.globalAlpha=o()*.34,r.fillRect(o()*256,o()*192,1+o()*4,1+o()*2);r.globalAlpha=1,r.fillStyle=e,r.font="bold 25px Arial",r.fillText(s,16,43,224),r.font="18px Arial";for(let a=0;a<t.length;a++)r.fillText(t[a],16,77+a*23,224);if(i)for(let a=12;a<256;a+=26)r.fillRect(a,150,1,42),r.fillRect(a+4,155,4,19);r.fillStyle="#706b60",r.fillRect(103,0,54,14)}),roughness:.94})}function ku(s){const t=cr(256,256,e=>{if(e.fillStyle=s?"#74a3b8":"#ada993",e.fillRect(0,0,256,256),s){e.fillStyle="#244774",e.fillRect(0,0,256,25);for(const i of[63,74,198,208,218,228])e.fillStyle="#38556a",e.fillRect(0,i,256,4),e.fillStyle="#c1e6e9",e.fillRect(0,i+4,256,2)}const n=s?"#164d75":"#9d281b";e.fillStyle=n,e.fillRect(0,s?88:26,256,s?91:205),e.fillStyle=s?"#d5ddd7":"#efdcb0",e.fillRect(0,100,256,64),e.fillStyle=n,e.textAlign="center",e.font="bold "+(s?36:24)+"px Arial";for(const i of[64,192])e.fillText(s?"ВОДА":"ТУШЁНКА",i,143,115);if(!s){e.fillStyle="#ead3a3";for(const i of[44,56,205,217])e.fillRect(0,i,256,4)}});return new pe({map:t,roughness:s?.42:.67})}function Hu(s,t){const e=s==="water",n=e?[[0,0],[.042,0],[.05,.01],[.049,.053],[.046,.059],[.049,.065],[.05,.18],[.046,.185],[.049,.193],[.047,.21],[.022,.238],[.021,.251],[.025,.254],[.025,.279],[0,.28]]:[[0,0],[.066,0],[.068,.006],[.064,.01],[.064,.11],[.068,.114],[.068,.121],[.059,.121],[.057,.117],[0,.117]],i=new th(n.map(([a,h])=>new rt(a,h)),12),{position:r,uv:o}=i.attributes;for(let a=0;a<o.count;a++)o.setY(a,r.getY(a)/(e?.28:.121));return new Gt(i,e?t.bottle:t.tin)}function _v(){return{steel:[Wo("#454b4e","#795241",737),Wo("#543c40","#6c4c3a",1103),Wo("#434b40","#8a553b",1663)],trimSteel:Wo("#303335","#866b53",244),notices:[Xo("ПРОДАМ ГАРАЖ",["Сухой, с ямой","Спросить в кв. 18"],"#3b3432",174,!0),Xo("ОТКЛЮЧЕНИЕ ВОДЫ",["В четверг с 10:00","Управляющая компания"],"#263e3d",330),Xo("НАЙДЕНЫ КЛЮЧИ",["Связка у домофона","Кв. 12, после 19:00"],"#424032",623,!0)],...L_(cr),bottle:ku(!0),tin:ku(!1),numberPlate:Xo("КВАРТИРЫ",["Лестничная площадка","Не загромождать проход"],"#493f35",690),porcelain:dn(11710368),foil:dn(7701127),concrete:Nn("#696d65","#a6a39a",99),plaster:Nn("#96938a","#c7b898",21),green:Nn("#38594d","#9c9981",13,5),wood:Nn("#735442","#bc9370",54,16),darkWood:Nn("#483830","#a77e63",68,20),cloth:Nn("#50665d","#8f9a77",61,5),cushion:Nn("#978076","#b2a488",61,5),dirt:Nn("#333833","#787069",72,2),paving:Nn("#535958","#88847b",31,2),panel:Nn("#68695e","#b1b0a1",773),metal:dn(4279110),trim:dn(2765099),pale:dn(9274994),skin:dn(11381152),sleeve:dn(2632491),shadow:dn(1051405),can:dn(11576443),paper:dn(11696200),blue:dn(4813187),water:dn(6127494),night:Vs(2239801),litWindow:Vs(9401936),dimLamp:Vs(6976088),amber:Vs(16040839),lightBlue:Vs(12241878),red:Vs(8604215),refuge:I_(cr)}}const lh=new ui;class qo{constructor(){q(this,"batches",new Map);q(this,"dummy",new ge)}box(t,e,n,i,r,o,a,h=0){const c=this.batches.get(t)??[];this.dummy.position.set(e,n,i),this.dummy.rotation.y=h,this.dummy.scale.set(r,o,a),this.dummy.updateMatrix(),c.push(this.dummy.matrix.clone()),this.batches.set(t,c)}apply(t){for(const[e,n]of this.batches){const i=new hi(lh,e,n.length);n.forEach((r,o)=>i.setMatrixAt(o,r)),i.computeBoundingSphere(),t.add(i)}}}function re(s,t,e,n,i,r,o,a){const h=new Gt(lh,t);return h.position.set(e,n,i),h.scale.set(r,o,a),s.add(h),h}function Cn(s){return{x:s.x*Pe,z:s.z*Pe}}function nn(s,t,e,n){const[i,r]=Ai[t];return{x:s.x*Pe+r*e+i*n,z:s.z*Pe-i*e+r*n}}function Xi(s,t,e,n=0,i=0){const r=new Me,o=nn(t,e,n,i);r.position.set(o.x,0,o.z);const[a,h]=Ai[e];return r.rotation.y=Math.atan2(a,h),s.add(r),r}class vv{constructor(t){q(this,"materials",_v());q(this,"root",new Me);q(this,"wearMaterials",pv());q(this,"doors",new Map);q(this,"fixtures",[]);q(this,"searched",new Set);q(this,"walls",[]);q(this,"decor",[]);q(this,"decoratedCell",-1);q(this,"wallGrid",new Map);q(this,"stair");q(this,"entry");q(this,"bench");q(this,"highrise");q(this,"asphalt");q(this,"rats");q(this,"plan",null);t.add(this.root),this.rats=new P_(t)}clear(){var t,e,n,i;this.rats.clear(),(t=this.entry)==null||t.dispose(),this.entry=void 0,(e=this.bench)==null||e.dispose(),this.bench=void 0,(n=this.highrise)==null||n.dispose(),this.highrise=void 0,(i=this.asphalt)==null||i.dispose(),this.asphalt=void 0,this.root.traverse(r=>{r instanceof hi&&r.dispose(),r instanceof Gt&&r.geometry!==lh&&r.geometry.dispose()}),this.root.clear(),this.doors.clear(),this.searched.clear(),this.fixtures.length=0,this.walls=[],this.decor=[],this.decoratedCell=-1,this.wallGrid.clear(),this.stair=void 0,this.plan=null}street(t=!1){this.clear();const e=this.materials,n=new qo,i=ye(60832);if(t){n.box(e.paving,0,-.17,1,21,.33,19),n.box(e.panel,0,.47,-8.6,21,.94,.35);for(const r of[-10.5,10.5])n.box(e.panel,r,.48,1,.35,.96,19);for(const r of[-7,6,8])n.box(e.metal,r,.9,-3.2,.48,1.8,.42);for(let r=0;r<29;r++){const o=(i()-.5)*130,a=3+i()*14,h=-20-i()*65;n.box(e.trim,o,a/2-9,h,2+i()*5,a,4),r%4===0&&n.box(e.litWindow,o,a-10,h+2.02,.26,.3,.045)}}else this.highrise=new X_(this.root,n,e),this.asphalt=new G_(this.root),this.bench=new av(this.root),this.entry=new hv(this.root,e);n.apply(this.root)}floor(t,e,n,i=[]){var x;this.clear(),this.plan=t;const r=this.materials,o=new qo,a=ye(e^Math.imul(n,359987)),h=new Set(i),c=ye(e^Math.imul(n,6037312)),l=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start&&v.links.filter(E=>E>=0).length===2&&v.links[0]>=0==v.links[2]>=0&&v.links[1]>=0==v.links[3]>=0),u=new Map,d=new Set;for(;l.length&&u.size<12;){const[v]=l.splice(Math.floor(c()*l.length),1);u.size<4&&d.add(v.id),u.set(v.id,u.size%4)}const f=ye(e^Math.imul(n,193711093)),g=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start&&!u.has(v.id)&&v.links.includes(-1)),_=new Map,m=5+Math.floor(f()*3);for(;g.length&&_.size<m;){const[v]=g.splice(Math.floor(f()*g.length),1),E=v.links.flatMap((w,A)=>w<0?[A]:[]);_.set(v.id,E[Math.floor(f()*E.length)])}const p=[],M=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start);for(;M.length&&p.length<(n>=4?3:2);){const[v]=M.splice(Math.floor(a()*M.length),1);p.every(E=>Math.abs(E.x-v.x)+Math.abs(E.z-v.z)>5)&&p.push(v)}for(const v of t.cells){const{x:E,z:w}=Cn(v);o.box(r.concrete,E,-.105,w,Pe+.016,.19,Pe+.016);const A=v.kind==="stairs";o.box(r.plaster,E,A?fn+yn:fn,w,Pe+.03,.16,Pe+.03);const R=v.links.findIndex(y=>y>=0);for(let y=0;y<4;y++){const S=v.links[y];if(S<0){const[C,N]=Ai[y],z=Du(t.side,E+C*Pe,w+N*Pe);if(z<0||z>v.id){const H=A||((x=t.cells[z])==null?void 0:x.kind)==="stairs";this.wall(o,v,y,0,Pe+ii,H?fn+yn:fn)}}else if(S>v.id||v.kind==="safe"||v.kind==="apartment"){const C=v.kind==="safe"||v.kind==="apartment"?v:t.cells[S];if(C.kind==="safe"||C.kind==="apartment")C===v&&this.roomDoor(o,v,y);else{const z=(Pe-2.86)/2;for(const H of[-1,1])this.wall(o,v,y,H*(vi-z/2),z+ii,fn)}}}if(v.kind==="hall"){this.hallShape(o,v);const y=_.get(v.id);y!==void 0&&this.wallWear(v,y,f);const S=u.get(v.id),C=v.links.findIndex(N=>N<0);C>=0&&(S!==void 0||v.id===t.start)&&this.landmark(v,C,v.id===t.start?2:S),d.has(v.id)&&C>=0&&this.ratHoles(v,C,c())}if(v.kind==="stairs")this.staircase(o,v,$s(R),n);else if(v.kind==="safe")this.safeRoom(v,R,h);else if(v.kind==="apartment")this.apartment(v,R,a,h);else if(p.includes(v)){o.box(r.metal,E,fn-.13,w,1.08,.12,.26),o.box(r.dimLamp,E,fn-.2,w,.94,.048,.18);const y=new Ii(12634532,17,7,1.55);y.position.set(E,fn-.27,w),this.root.add(y)}else a()<.17&&o.box(r.metal,E,fn-.13,w,.79,.12,.22)}o.apply(this.root);for(const v of this.walls){const E=w=>Math.floor(w/Pe+.5);for(let w=E(v.x-v.hx-.36);w<=E(v.x+v.hx+.36);w++)for(let A=E(v.z-v.hz-.36);A<=E(v.z+v.hz+.36);A++){if(w<0||w>=t.side||A<0||A>=t.side)continue;const R=A*t.side+w,y=this.wallGrid.get(R)??[];y.push(v),this.wallGrid.set(R,y)}}}rect(t,e,n,i,r,o){return{...nn(t,e,n,i),hx:(e%2?o:r)/2,hz:(e%2?r:o)/2}}wall(t,e,n,i,r,o){const a=this.materials,h=nn(e,n,i,vi),c=n%2?Math.PI/2:0;t.box(a.green,h.x,.66,h.z,r,1.32,ii,c),t.box(a.plaster,h.x,(o+1.32)/2,h.z,r,o-1.32,ii,c),t.box(a.trim,h.x,.061,h.z,r,.122,ii+.04,c),this.walls.push(this.rect(e,n,i,vi,r,ii))}hallShape(t,e){const n=this.materials,i=vi-xi,r=xi+i/2,o=(a,h,c,l)=>{const u=nn(e,2,a,h);t.box(n.green,u.x,.65,u.z,c,1.3,l),t.box(n.plaster,u.x,(fn+1.3)/2,u.z,c,fn-1.3,l),t.box(n.trim,u.x,.063,u.z,c+.021,.126,l+.021),this.walls.push(this.rect(e,2,a,h,c,l))};for(const a of[-r,r])for(const h of[-r,r])o(a,h,i,i);for(let a=0;a<4;a++){if(e.links[a]>=0)continue;const[h,c]=Ai[a];o(h*r,c*r,h?i:2*xi,c?i:2*xi)}}wallWear(t,e,n){const i=uv(n()),r=this.wearMaterials[i],o=i==="moss"?.76+n()*.37:.74+n()*.69,a=o*(i==="moss"?.45:.6),h=Xi(this.root,t,e,(n()-.5)*(2*xi-o-.24),xi-.013),c=i==="moss"?.12+a*.5:i==="mildew"?.37+n()*1.79:.83+n()*1.33,l=new Gt(new Zn(o,a),r[Math.floor(n()*r.length)]);l.position.y=c,l.rotation.set(0,Math.PI,(n()-.5)*.37),h.add(l),this.decor.push(h)}landmark(t,e,n){const i=this.materials,r=Xi(this.root,t,e,0,xi-.017);this.decor.push(r);const o=(a,h,c,l,u,d=0,f=-.07)=>{const g=new Gt(new Zn(l,u),a);g.position.set(h,c,f),g.rotation.set(0,Math.PI,d),r.add(g)};if(n===0||n===3)re(r,i.darkWood,0,1.62,-.035,1.5,.91,.065),o(i.notices[0],-.35,1.65,.63,.51,-.055),o(i.notices[1],.33,1.72,.57,.45,.05),o(i.notices[2],.36,1.43,.36,.28,-.08,-.077);else if(n===2){for(const a of[0,1])for(let h=0;h<5;h++){const c=(h-2)*.29,l=1.31+a*.27;re(r,i.trimSteel,c,l,-.098,.271,.242,.181),re(r,i.shadow,c,l+.051,-.194,.158,.025,.012),re(r,i.pale,c+.059,l-.06,-.198,.058,.034,.016),re(r,i.metal,c-.066,l-.043,-.196,.023,.025,.014)}o(i.numberPlate,-.11,1.93,.53,.34,-.017)}else{for(let a=0;a<10;a++)re(r,i.porcelain,(a-4.5)*.108,.39,-.074,.087,.58,.137);for(const a of[.18,.61])re(r,i.foil,0,a,-.072,1.23,.057,.11);re(r,i.foil,.67,1.38,-.05,.062,2.76,.081),re(r,i.red,.63,.62,-.11,.13,.095,.16)}}ratHoles(t,e,n){const i=xi-.035,r=nn(t,e,-2.32,i),o=nn(t,e,2.32,i),[a,h]=Ai[e],c=Xi(this.root,t,e,0,i+.015),l=new uo;l.moveTo(-.16,.003),l.lineTo(-.169,.11),l.quadraticCurveTo(-.133,.231,-.01,.222),l.quadraticCurveTo(.152,.208,.165,.085),l.lineTo(.14,.003),l.closePath();const u=this.materials.shadow,d=new Ca(l);for(const f of[-2.32,2.32]){const g=new Gt(d,u);g.position.set(f,.004,-.023),g.rotation.y=Math.PI,c.add(g)}this.rats.add(r,o,{x:-.62*a,z:-.62*h},n)}roomDoor(t,e,n){const i=this.materials,r=1.56,o=(Pe-r)/2;for(const f of[-1,1])this.wall(t,e,n,f*(vi-o/2),o+.04,fn);const a=Xi(this.root,e,n,0,vi);re(a,i.plaster,0,2.93,0,r+.03,1.24,.18);const h=new Me;a.add(h);for(const f of[-.79,.79])re(h,i.trimSteel,f,1.16,0,.13,2.32,.26);re(h,i.trimSteel,0,2.27,0,1.7,.13,.28);const c=e.kind==="safe",l=new Me;l.position.set(-.72,0,-.025),a.add(l);const u=i.steel[(e.id+(c?1:0))%i.steel.length];re(l,u,.72,1.13,0,1.44,2.21,.11);for(const f of[.105,2.17])re(l,i.trimSteel,.72,f,.069,1.4,.061,.032);for(const f of[.3,1.96])re(l,i.metal,.052,f,.087,.114,.162,.077);re(l,i.foil,1.246,1.08,.067,.111,.34,.043),re(l,i.pale,1.17,1.125,.127,.23,.048,.12),re(l,i.shadow,1.246,.99,.112,.031,.034,.022),re(l,i.foil,.72,1.61,.063,.069,.069,.037),re(l,i.shadow,.72,1.61,.086,.027,.027,.012);let d;if(c){re(l,i.amber,.72,.016,.014,1.39,.035,.12);for(const g of[-.718,.718])re(h,i.amber,g,1.126,.047,.017,2.2,.024);re(h,i.amber,0,2.211,.046,1.425,.023,.029);const f=new Ii(16760696,10,4.1,1.54);f.position.set(0,.45,.71),h.add(f),d=new Me,a.add(d),re(d,i.green,0,.66,0,r+.03,1.32,ii),re(d,i.plaster,0,1.84,0,r+.03,1.06,ii),re(d,i.trim,0,.061,0,r+.03,.122,ii+.04),d.visible=!1}this.doors.set(e.id,{cell:e.id,open:!1,sealed:!1,pivot:l,casing:h,plug:d,angle:0,barrier:this.rect(e,n,0,vi,r,.23)})}staircase(t,e,n,i){this.stair={cell:e,dir:n};const r=this.materials,o=n%2?Math.PI/2:0;for(let c=0;c<13;c++){const l=nn(e,n,0,Rl+(c+.5)*Hs/13),u=(c+1)*yn/13;t.box(r.concrete,l.x,u-.145,l.z,2.45,.29,Hs/13+.012,o);for(const d of[-1,1]){const f=nn(e,n,d*1.26,Rl+(c+.5)*Hs/13);t.box(r.metal,f.x,u+.49,f.z,.08,.98,.08)}}for(const c of[-1.26,1.26])this.walls.push(this.rect(e,n,c,.04,.13,3.65));const a=Xi(this.root,e,n),h=-Math.atan2(yn,Hs);for(const c of[-1.26,1.26])re(a,r.wood,c,2.35,-.03,.115,.08,Math.hypot(yn,Hs)).rotation.x=h;if(re(a,r.concrete,0,yn-.12,1.88,2.46,.24,.55),re(a,r.metal,0,yn+1.22,1.99,1.59,2.44,.15),re(a,i===ga?r.lightBlue:r.dimLamp,0,yn+2.56,1.96,.47,.12,.045),i===ga){const c=new Ii(9679813,13,5,1.5);c.position.set(0,yn+2.2,1.68),a.add(c)}}safeRoom(t,e,n){const i=$s(e),r=Xi(this.root,t,i);r.visible=!1,this.doors.get(t.id).interior=r,U_({room:r,materials:this.materials,boxes:new qo,block:(o,a,h,c)=>this.walls.push(this.rect(t,i,o,a,h,c)),stock:(o,a,h,c)=>{const l="refuge:"+o;if(n.has(l)){this.searched.add(l);return}const u=new Me;u.position.set(a,h,c),u.rotation.y=Math.PI,u.scale.setScalar(1.33),u.add(Hu(o,this.materials)),r.add(u),this.fixtures.push({id:l,...nn(t,i,a,c),y:h+(o==="water"?.18:.08),kind:"loose",supply:o,display:u,label:o==="water"?"Взять воду":"Взять тушёнку"})}}),this.fixtures.push({id:"couch",...nn(t,i,0,1.547),y:.89,kind:"couch",label:"Сесть и сохраниться",supply:null})}apartment(t,e,n,i){const r=$s(e),o=Xi(this.root,t,r);o.visible=!1,this.doors.get(t.id).interior=o,N_({room:o,cell:t,materials:this.materials,boxes:new qo,draw:re,random:n,block:(a,h,c,l)=>this.walls.push(this.rect(t,r,a,h,c,l)),hide:(a,h)=>this.fixtures.push({id:t.id+":hide",...nn(t,r,a,h),y:1.22,kind:"hide",label:"Спрятаться в шкафу",supply:null}),container:(a,h,c,l,u,d)=>this.loot(t,r,h,c,l,d,"container",n,i,o,a,u),loose:(a,h,c,l)=>this.loot(t,r,h,c,l,"","loose",n,i,o,a)})}loot(t,e,n,i,r,o,a,h,c,l,u,d){const f=t.id+":"+(a==="container"?o:"loose")+":"+u,g=o==="аптечку"?h()<.45?"water":null:mv(h()),_=nn(t,e,n,r);if(c.has(f)&&this.searched.add(f),a==="loose"&&(!g||c.has(f)))return;let m;a==="loose"&&g&&(m=new Me,m.position.set(n,i,r),m.rotation.y=Math.PI/3,m.add(Hu(g,this.materials)),l.add(m)),this.fixtures.push({id:f,..._,y:i,label:g&&a==="loose"?"Взять "+va(g).toLowerCase():"Осмотреть "+o,kind:a,supply:g,display:m,lid:d}),c.has(f)&&d&&this.openFixture(d,o)}search(t){this.searched.add(t.id),t.display&&(t.display.visible=!1),t.lid&&this.openFixture(t.lid,t.id.split(":")[1])}openFixture(t,e){e==="аптечку"?t.rotation.y=1.29:t.translateX(.18)}openDoor(t){t.sealed||(t.open=!0,t.interior&&(t.interior.visible=!0))}sealDoor(t){const e=this.doors.get(t);e!=null&&e.plug&&(e.sealed=!0,e.open=!1,e.pivot.visible=!1,e.casing.visible=!1,e.plug.visible=!0,e.interior&&(e.interior.visible=!1))}animate(t,e){if(this.plan&&e>=0&&this.decoratedCell!==e){this.decoratedCell=e;const n=Cn(this.plan.cells[e]);for(const i of this.decor)i.visible=Math.hypot(i.position.x-n.x,i.position.z-n.z)<21;for(const{interior:i,open:r}of this.doors.values())i&&(i.visible=r&&Math.hypot(i.position.x-n.x,i.position.z-n.z)<21)}for(const n of this.doors.values()){if(n.sealed)continue;const i=n.plug?1.98:1.62;n.angle=Yt.damp(n.angle,n.open?i:0,8,t),n.pivot.rotation.y=n.angle}}at(t,e){return this.plan?Du(this.plan.side,t,e):-1}solid(t,e,n,i=-1){const r=a=>Math.abs(t-a.x)<a.hx+n&&Math.abs(e-a.z)<a.hz+n;if((n<=.36?this.wallGrid.get(this.at(t,e))??this.walls:this.walls).some(r))return!0;for(const a of this.doors.values())if(!a.open&&a.cell!==i&&r(a.barrier))return!0;return!1}yardClear(t,e){var n;return Math.abs(t-6.4)<1.12+Ke&&Math.abs(e-4.57)<.35+Ke||Math.abs(t-7.76)<.145+Ke&&Math.abs(e-4.33)<.145+Ke?!1:Math.abs(t)>2.1+Ke?e>.67+Ke:Math.abs(t)>1.7-Ke?e>2+Ke:e>1.04+Ke||((n=this.entry)==null?void 0:n.passable)&&t>Bs.left+Ke&&t<Bs.right-Ke}move(t,e,n,i=!1){var c;const r=t.x+e,o=t.z+n;if(!this.plan){this.yardClear(r,t.z)&&(t.x=Yt.clamp(r,-13,13)),this.yardClear(t.x,o)&&(t.z=Yt.clamp(o,Bs.threshold-.13,15.5));return}const a=i?(c=this.doors.get(this.plan.safe))==null?void 0:c.barrier:void 0,h=(l,u)=>!(a&&Math.abs(l-a.x)<a.hx+.58&&Math.abs(u-a.z)<a.hz+.58)&&!this.solid(l,u,Ke);h(r,t.z)&&(t.x=r),h(t.x,o)&&(t.z=o)}clearLine(t,e,n=-1,i=0,r=0){const o=Math.hypot(e.x-t.x,e.z-t.z),a=Math.ceil(o/.12);for(let h=1;h<a;h++){const c=h/a;if(c*o>=o-i)break;if(this.solid(Yt.lerp(t.x,e.x,c),Yt.lerp(t.z,e.z,c),r,n))return!1}return!0}apartmentEntry(t){var i;const e=(i=this.plan)==null?void 0:i.cells[t];if((e==null?void 0:e.kind)!=="apartment")return;const n=e.links.findIndex(r=>r>=0);return nn(e,n,0,vi-.48)}roomDetour(t,e,n){const i=this.plan.cells[t],r=this.apartmentEntry(t),o=this.at(n.x,n.z)===t?n:r,a=Cn(i),h=(f,g)=>this.clearLine(f,g,-1,0,.245);if(h(e,o))return o;const c=[e,o,r];for(let f=-.42;f<=.43;f+=.14)for(let g=-.42;g<=.43;g+=.14){const _={x:a.x+Pe*f,z:a.z+Pe*g};this.solid(_.x,_.z,.26)||c.push(_)}const l=[0],u=Array(c.length).fill(-1);u[0]=0;for(let f=0;f<l.length&&u[1]<0;f++){const g=l[f];for(let _=1;_<c.length;_++)u[_]>=0||!h(c[g],c[_])||(u[_]=g,l.push(_))}if(u[1]<0)return;let d=1;for(;u[d]!==0;)d=u[d];return c[d]}entered(t,e){var n;return!!((n=this.entry)!=null&&n.passable&&t>Bs.left+Ke&&t<Bs.right-Ke&&e<Bs.threshold+.18)}groundHeight(t,e){const{y:n}=this.stairPosition(t,e),i=yn/13;return Math.ceil(n/i)*i}stairPosition(t,e){if(!this.stair||this.at(t,e)!==this.stair.cell.id)return{y:0,complete:!1};const n=Cn(this.stair.cell),[i,r]=Ai[this.stair.dir],o=(t-n.x)*-r+(e-n.z)*i;if(Math.abs(o)>=1.23)return{y:0,complete:!1};const a=(t-n.x)*i+(e-n.z)*r;return{y:Yt.clamp((a-Rl)/Hs,0,1)*yn,complete:a>gv}}}function xv(s){const t=Math.floor(s*1.92),e=new Float32Array(t),n=[{f:720,q:4.6,gain:2.12},{f:1390,q:6.2,gain:1.56},{f:2780,q:8.1,gain:.86},{f:3670,q:8.4,gain:.52}].map(c=>{const l=2*Math.PI*c.f/s,u=Math.sin(l)/(2*c.q);return{a:-2*Math.cos(l)/(1+u),b:(1-u)/(1+u),gain:c.gain*u/(1+u),y1:0,y2:0}});let i=0,r=0,o=0,a=0,h=1201791761;for(let c=0;c<t;c++){const l=c/s,u=c/t;h=Math.imul(h,1664525)+1013904223>>>0;const d=h/2147483648-1;a+=(d-a)*.14;const f=Math.max(0,(u-.41)/.59),g=325+131*(1-Math.exp(-19*u))-256*f**1.08+Math.sin(l*68)*17+Math.sin(l*123.8)*9+a*39;o+=g/s;const _=o%1,m=_<.58?Math.sin(Math.PI*(_/.58)**.56)**1.28:0,p=Math.sin(o*Math.PI)*.33+Math.sin(o*2*Math.PI*.73)*.18,M=m*(.82+p)+d*(.08+.26*f)+a*.19;let x=.065*(M-i);for(const A of n){const R=(M-r)*A.gain-A.a*A.y1-A.b*A.y2;A.y2=A.y1,A.y1=R,x+=R}r=i,i=M;const v=Math.min(1,u*13)*(.87+.13*Math.sin(l*44)),E=(1-u)**.45*Math.min(1,(1-u)*6),w=1-Math.max(0,u-.54)*Math.max(0,Math.sin(l*38))*.62;e[c]=Math.tanh(x*2.5)*v*E*w*.84}return e}class Mv{constructor(){q(this,"context");q(this,"output");q(this,"master");q(this,"volume",1);q(this,"echo");q(this,"hum");q(this,"dread");q(this,"chase");q(this,"voice");q(this,"chaseFilter");q(this,"hunting",!1);q(this,"noise");q(this,"corridorFocus");q(this,"corridorField");q(this,"corridorBus");q(this,"corridorAudible",!1);q(this,"corridorSources",new Set);q(this,"takes",new Map);q(this,"breaths",new Set);q(this,"alarm")}setVolume(t){if(this.volume=t/100,!this.master||!this.context)return;const e=this.context.currentTime,n=this.master.gain;n.cancelScheduledValues(e),n.setValueAtTime(n.value,e),n.linearRampToValueAtTime(this.volume,e+.025)}async start(){if(!this.context){const t=new AudioContext;this.context=t,this.output=t.createGain(),this.output.gain.value=.58;const e=t.createDynamicsCompressor();e.threshold.value=-19,e.knee.value=15,e.ratio.value=4,e.attack.value=.012,e.release.value=.24,this.master=t.createGain(),this.master.gain.value=this.volume;const n=t.createGain();n.gain.value=.25;const i=t.createWaveShaper(),r=new Float32Array(4097);for(let l=0;l<r.length;l++){const u=8*l/(r.length-1)-4,d=Math.abs(u)-.8;r[l]=d<=0?u:Math.sign(u)*(.8+.18*Math.tanh(d/.18))}i.curve=r,this.output.connect(e).connect(this.master).connect(n).connect(i).connect(t.destination);const o=t.createBuffer(2,Math.floor(t.sampleRate*1.55),t.sampleRate);for(let l=0;l<2;l++){const u=o.getChannelData(l);for(let d=0;d<u.length;d++)u[d]=(Math.random()*2-1)*Math.pow(1-d/u.length,4)*.32}this.echo=t.createConvolver(),this.echo.buffer=o;const a=t.createGain();a.gain.value=.16,this.echo.connect(a).connect(this.output),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);const h=this.noise.getChannelData(0);for(let l=0;l<h.length;l++)h[l]=Math.random()*2-1;this.hum=t.createGain(),this.hum.gain.value=0,this.hum.connect(this.output);for(const l of[50,101,151]){const u=t.createOscillator();u.type=l===50?"sine":"triangle",u.frequency.value=l,u.connect(this.hum),u.start()}this.buildProximityScore(t),this.chase=t.createGain(),this.chase.gain.value=0,this.chase.connect(this.output),this.chase.connect(this.echo),this.chaseFilter=t.createBiquadFilter(),this.chaseFilter.type="lowpass",this.chaseFilter.frequency.value=520,this.chaseFilter.Q.value=.82,this.chaseFilter.connect(this.chase),this.buildChase(t),this.buildCorridor(t);const c=xv(t.sampleRate);this.voice=t.createBuffer(1,c.length,t.sampleRate),this.voice.copyToChannel(c,0);for(const l of["cry","cough","groan","breath"])this.loadTake(t,l)}await this.context.resume()}buildProximityScore(t){this.dread=t.createGain(),this.dread.gain.value=0,this.dread.connect(this.output);const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=285,e.Q.value=1.1,e.connect(this.dread);for(const i of[44.5,46.2,62.4,67.8]){const r=t.createOscillator(),o=t.createGain();r.type="triangle",r.frequency.value=i,o.gain.value=.27,r.connect(o).connect(e),r.start()}const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=1030,n.Q.value=.82,n.connect(this.dread);for(const[i,r,o]of[[224,.148,.13],[237,.117,.18],[334.5,.071,.23],[466,.05,.087]]){const a=t.createOscillator(),h=t.createGain();a.type="triangle",a.frequency.value=i,h.gain.value=r,a.connect(h).connect(n),this.modulate(t,o,2.45,a.frequency),this.modulate(t,o*.66,r*.23,h.gain),a.start()}}buildChase(t){for(const[n,i,r,o]of[[37.5,.2,.14,2.5],[53.6,.15,.22,3.8],[104.5,.085,.09,5.4],[112.8,.072,.31,6.8],[152.4,.057,.19,4.2],[181.3,.049,.24,8.7],[283,.094,.17,6.1],[302.5,.081,.125,4.7],[451,.054,.21,9.1]]){const a=t.createOscillator(),h=t.createGain();a.type=n<60?"triangle":"sawtooth",a.frequency.value=n,h.gain.value=i,a.connect(h).connect(this.chaseFilter),this.modulate(t,r,o,a.frequency),this.modulate(t,r*.57,i*.3,h.gain),a.start()}const e=t.createBufferSource();e.buffer=this.noise,e.loop=!0;for(const[n,i,r,o,a]of[[250,2.1,.54,.11,66],[690,5.6,.48,.18,149],[1280,4.8,.15,.27,301]]){const h=t.createBiquadFilter(),c=t.createGain();h.type="bandpass",h.frequency.value=n,h.Q.value=i,c.gain.value=r,e.connect(h).connect(c).connect(this.chaseFilter),this.modulate(t,o,a,h.frequency),this.modulate(t,o*1.71,r*.25,c.gain)}e.start()}buildCorridor(t){this.corridorBus=t.createGain(),this.corridorBus.gain.value=0,this.corridorBus.connect(this.output),this.corridorBus.connect(this.echo);const e=this.corridorField=t.createGain();e.connect(this.corridorBus);for(const[n,i,r,o]of[[.053,2350,.24,-.77],[.126,1280,.16,.64]]){const a=t.createDelay(.15);a.delayTime.value=n;const h=t.createBiquadFilter();h.frequency.value=i;const c=t.createGain();c.gain.value=r,e.connect(a).connect(h).connect(c).connect(this.stereo(o,this.corridorBus))}}modulate(t,e,n,i){const r=t.createOscillator(),o=t.createGain();r.frequency.value=e,o.gain.value=n,r.connect(o).connect(i),r.start()}ambience(t,e,n,i,r=!1){if(!this.context)return;const o=this.context.currentTime,a=t&&!i,h=a&&n,c=a?e**1.04:0;this.hum.gain.setTargetAtTime(a?.006+e*.009:0,o,.12),this.dread.gain.setTargetAtTime(c*(h?.22:.6),o,a?.35:.16),this.chase.gain.setTargetAtTime(h?.6+.39*e:0,o,h?.085:.41),this.chaseFilter.frequency.setTargetAtTime(560+e**1.6*940,o,.27),h&&!this.hunting&&this.chaseSurge(),this.hunting=h;const l=a&&r&&!h,u=1-.84*Math.min(1,c/.34);this.corridorBus.gain.setTargetAtTime(l?u:0,o,l?.13:.07),!l&&this.corridorAudible&&this.clearCorridorSounds(),this.corridorAudible=l}clearCorridorSounds(){this.corridorFocus=void 0;for(const t of this.corridorSources)t.stop();this.corridorSources.clear()}remember(t){this.corridorSources.add(t),t.onended=()=>{this.corridorSources.delete(t),this.corridorSources.size||(this.corridorFocus=void 0)}}stereo(t,e,n){const i=this.context;if(typeof i.createStereoPanner!="function")return e;const r=i.createStereoPanner();return r.pan.setValueAtTime(Math.max(-.89,Math.min(.89,t)),i.currentTime),r.connect(e),n&&(this.corridorFocus={point:n,pan:r.pan}),r}trackCorridor(t){const e=this.corridorFocus;e&&e.pan.setTargetAtTime(t(e.point)*.83,this.context.currentTime,.09)}corridorEvent(t,e,n){if(!this.context)return;const i=this.stereo(e,this.corridorField,n);switch(t){case"gust":this.gust(i);break;case"rustle":this.rustle(i);break;case"running":{const r=5+Math.floor(Math.random()*4),o=e<0?-1:1;for(let a=0,h=0;a<r;a++){const c=a/(r-1),l=.23+.77*Math.sin(Math.PI*c)**.72,u=this.stereo(.62*o*(c-.32),i);this.burst(410+620*(1-c)+Math.random()*90,.112*l,.13,h,u),this.tone(89+a%2*12,36,.054*l,.106,h,u),a%2===1&&this.burst(1440,.04*l,.12,h+.038,u),h+=.108+Math.random()*.087+c*.031}break}case"pipes":{const r=.29+Math.random()*.46;this.tone(357,332,.051,.38,0,i),this.tone(617,495,.024,.25,0,i),this.burst(640,.062,.21,r,i),this.tone(338,291,.031,.25,r,i);break}case"plaster":{this.burst(1650,.097,.18,0,i),this.burst(2380,.047,.23,.095,i),this.burst(2850,.066,.32,.22,i);break}}}gust(t){const e=this.context,n=e.currentTime,i=3.9+Math.random()*2.2,r=.26+Math.random()*.17,o=r+.19+Math.random()*.15,a=.32+Math.random()*.48,h=.85+Math.random()*.3,c=Math.random()<.5?1:-1,l=d=>Math.exp(-d*d),u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2180*h,u.Q.value=-.5,u.connect(t);for(const[d,f,g,_,m,p]of[[125,172,.85,.205,0,-.28],[300,235,21,.5,.06,.48],[521,452,49,.42,.14,.26],[1020,1470,1.7,.039,.04,-.58]]){const M=e.createBufferSource();M.buffer=this.noise,M.loop=!0;const x=e.createBiquadFilter();x.type="bandpass",x.Q.value=g;const v=e.createGain();M.connect(x).connect(v).connect(this.stereo(p*c,u));const E=new Float32Array(112),w=new Float32Array(E.length),A=Math.random()*Math.PI*2;for(let y=0;y<E.length;y++){const S=y/(E.length-1),C=l((S-r)/.16)+a*l((S-o)/.14),N=.055*Math.sin(31*S+A)+.025*Math.sin(63*S)+.018*(Math.random()-.5);E[y]=h*(d+f*(C+N)),w[y]=_*C*(1+N*2.8)*Math.sin(Math.PI*S)**.55}const R=n+m;x.frequency.setValueCurveAtTime(E,R,i),v.gain.setValueCurveAtTime(w,R,i),M.playbackRate.setValueAtTime(.77+Math.random()*.28,R),M.playbackRate.linearRampToValueAtTime(.84+Math.random()*.45,R+i),this.remember(M),M.start(R,Math.random()),M.stop(R+i)}}rustle(t){const e=Math.random()<.65?2:3;for(let n=0,i=0;n<e;n++){const r=.13+Math.random()*.24,o=n===0?.11:.068;for(let a=.01;a<r;a+=.014+Math.random()*.036){const h=o*Math.sin(Math.PI*a/r)*(.4+Math.random()*.6);this.burst(1800+Math.random()*3500,h,.057+Math.random()*.067,i+a,t)}i+=r+.04+Math.random()*.23}}plasterImpact(t,e){if(!this.context)return;const n=this.stereo(t,this.corridorField),i=e?1:.54;this.burst(790,.19*i,.18,0,n),this.tone(102,52,.071*i,.12,0,n),this.burst(2110,.075*i,.18,.085,n),this.burst(1320,.054*i,.14,.19,n),this.burst(1835,.036*i,.13,.31,n)}chaseSurge(){const t=this.context,e=t.currentTime;for(const[n,i,r,o]of[[89,47,.2,1.58],[121,58,.12,1.37],[310,167,.079,1.94]]){const a=t.createOscillator(),h=t.createGain();a.type="triangle",a.frequency.setValueAtTime(n,e),a.frequency.exponentialRampToValueAtTime(i,e+o),h.gain.setValueAtTime(.001,e),h.gain.exponentialRampToValueAtTime(r,e+.16),h.gain.exponentialRampToValueAtTime(.001,e+o),a.connect(h).connect(this.chase),a.start(e),a.stop(e+o)}}scream(){if(!this.context||!this.voice)return;const t=this.context.createBufferSource();this.alarm=t,t.buffer=this.voice,t.playbackRate.value=.96+Math.random()*.08;const e=this.context.createGain();e.gain.value=.93,t.connect(e).connect(this.output),e.connect(this.echo),t.start()}rat(){this.burst(1750,.089,.15),this.burst(1410,.052,.115,.17),this.burst(1350,.035,.12,.37),this.tone(1910,2640,.032,.086,.075),this.tone(3010,2190,.022,.1,.22)}burst(t,e,n,i=0,r){if(!this.context)return;const o=this.context,a=o.currentTime+i,h=o.createBufferSource();h.buffer=this.noise;const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=t;const l=o.createGain();l.gain.setValueAtTime(e,a),l.gain.exponentialRampToValueAtTime(.001,a+n),h.connect(c).connect(l).connect(r??this.output),r?this.remember(h):l.connect(this.echo),h.start(a,Math.random()*.3,n)}tone(t,e,n,i,r=0,o){if(!this.context)return;const a=this.context,h=a.currentTime+r,c=a.createOscillator();c.type="triangle",c.frequency.setValueAtTime(t,h),c.frequency.exponentialRampToValueAtTime(e,h+i);const l=a.createGain();l.gain.setValueAtTime(.001,h),l.gain.linearRampToValueAtTime(n,h+.016),l.gain.exponentialRampToValueAtTime(.001,h+i),c.connect(l).connect(o??this.output),o?this.remember(c):l.connect(this.echo),c.start(h),c.stop(h+i)}step(t,e){const n=t?.079:.041;this.burst((e?525:390)+Math.random()*170,n,t?.15:.12),this.tone(68+Math.random()*17,39,n*.42,.095)}grab(){this.burst(1890,.13,.21,.09),this.tone(73,45,.08,.19,.2)}entry(){this.tone(138,112,.056,.17),this.burst(1450,.091,.18,.1),this.burst(510,.05,.23,.16)}latch(){this.burst(1250,.13,.21),this.tone(145,73,.075,.32)}backpack(t){if(!this.context)return;const e=this.context,n=e.currentTime,i=t?.32:.24,r=e.createBufferSource();r.buffer=this.noise;const o=e.createBiquadFilter();o.type="bandpass",o.Q.value=1.3,o.frequency.setValueAtTime(t?870:2450,n),o.frequency.exponentialRampToValueAtTime(t?2450:870,n+i);const a=e.createGain(),h=new Float32Array(280);for(let c=0;c<h.length;c++){const l=c/(h.length-1),u=l*l*(3-2*l),d=Math.abs(Math.sin(Math.PI*25*u))**4;h[c]=(.029+d*.094)*Math.sin(Math.PI*l)**.5}a.gain.setValueCurveAtTime(h,n,i),r.connect(o).connect(a).connect(this.output),r.start(n,Math.random()*.5,i),this.burst(2950,.059,.063,t?0:i),this.burst(550,.068,.14,t?.071:i-.06)}found(){this.burst(1860,.095,.16)}safe(){this.tone(196,186,.046,.69),this.tone(294,280,.027,.85,.16)}async loadTake(t,e){try{const n=await fetch("./pack/"+e+".wav");n.ok&&this.takes.set(e,await t.decodeAudioData(await n.arrayBuffer()))}catch{}}take(t,e,n,i=0){const r=this.context;if(!r)return;const o=this.takes.get(t);if(!o&&(t==="breath"||t==="cough")){this.burst(1970,e*.34,.51,i),t==="cough"&&this.burst(940,e*.42,.3,i+.29);return}const a=r.createBufferSource(),h=r.createGain();a.buffer=o??this.voice,a.playbackRate.value=o?n:t==="cry"?1.27:.59;const c=r.currentTime+i;h.gain.value=e,a.connect(h).connect(this.output),(t==="cry"||t==="groan")&&h.connect(this.echo),this.breaths.add(a),a.onended=()=>this.breaths.delete(a),a.start(c),o||(h.gain.setTargetAtTime(0,c+.73,.1),a.stop(c+1.12))}stopBody(){var t;(t=this.alarm)==null||t.stop(),this.alarm=void 0;for(const e of this.breaths)e.stop();this.breaths.clear()}symptom(t){const e=this.context;if(!e)return;if(t==="thirst"){this.burst(3900,.046,.078),this.burst(1710,.064,.175,.057),this.burst(5100,.035,.038,.137),this.tone(910,1520,.013,.047,.124),this.take("cough",.39,.92+Math.random()*.086,.185);return}const n=e.createBufferSource();n.buffer=this.noise,n.loop=!0;const i=e.createBiquadFilter(),r=e.createGain();i.type="bandpass",i.Q.value=4.7;const o=e.currentTime;r.gain.setValueAtTime(0,o);for(let a=0;a<=14;a++){const h=o+a*.118;i.frequency.exponentialRampToValueAtTime(84+Math.random()*111,h),r.gain.linearRampToValueAtTime(Math.sin(Math.PI*a/14)*(.86+Math.random()*1.38),h)}n.connect(i).connect(r).connect(this.output),this.breaths.add(n),n.onended=()=>this.breaths.delete(n),n.start(),n.stop(o+1.67)}caught(){this.burst(970,.41,.32),this.tone(124,37,.26,.45),this.take("breath",.65,1.17)}cry(){this.take("cry",.97,.98),this.tone(137,54,.23,.95)}bite(){this.stopBody(),this.burst(2380,.65,.16),this.burst(633,.67,.38,.037),this.burst(1620,.4,.18,.11),this.tone(152,29,.46,.54),this.tone(76,31,.27,.39,.09)}lastBreath(){this.collapse(),this.burst(1750,.19,.19,.048),this.take("groan",.36,.63,.075),this.take("breath",.85,.58,.94),this.burst(1620,.057,.65,1.32)}collapse(){this.burst(670,.2,.44),this.tone(90,36,.117,.63)}}const{smoothstep:Qi}=Yt,yv=new L(0,-1,0),Sv=new L,Gs=new L,Yo=new L,Or=new L,Vu=new Ni,bv=new ce,Zo=new L,Jo=new L,Cl=new L;function Ev(s,t,e,n){const i=s.arms[t],r=s.forearms[t],{wrist:o,fingers:a}=s.hands[t],h=t?1:-1,c=Qi(e,.21,.53),l=Qi(e,.57,1.01),u=.43-.152*c-.145*l,d=Math.min(.44,.217*n)*(1-.41*c)+.065*l;Or.set(h*d,-.183+.134*c-.177*l,-u),s.chest.worldToLocal(Or),Gs.subVectors(Or,i.position);const f=Math.min(1.59,Gs.length());Gs.normalize(),Yo.set(h,-.52,-.1),Yo.addScaledVector(Gs,-Yo.dot(Gs)).normalize().multiplyScalar(Math.sqrt(.8**2-(f/2)**2)).addScaledVector(Gs,f/2),i.quaternion.setFromUnitVectors(Sv.copy(r.position).normalize(),Yo.normalize()),s.chest.localToWorld(Or),r.quaternion.setFromUnitVectors(yv,i.worldToLocal(Or).sub(r.position).normalize()),r.getWorldQuaternion(Vu).invert(),Zo.set(h*.13,-.64,-.75).normalize(),Jo.set(-h,-.47,.51),Cl.crossVectors(Zo,Jo).normalize(),Jo.crossVectors(Cl,Zo),o.quaternion.setFromRotationMatrix(bv.makeBasis(Cl,Zo,Jo)),o.quaternion.premultiply(Vu);for(const g of a)g.base.rotation.set(-.12-.72*c,0,g.spread*(1-.64*c)),g.tip.rotation.x=-.18-1.19*c}class wv{constructor(){q(this,"stage",new S0);q(this,"lens",new Xe(67,1,.008,8));q(this,"key",new au(16768956,1.65));q(this,"anchor",new L);q(this,"rig");q(this,"heading",0);this.key.position.set(-.9,.35,1);const t=new au(10209018,2.4);t.position.set(1,.8,-.65),this.stage.add(this.key,t,new F0(11848166,11554877,.62))}begin(t,e){this.rig=t,this.heading=e,this.stage.add(t.mesh),t.grip.visible=!1,t.mesh.rotation.set(0,0,0)}finish(t){const e=this.rig;e&&(t.add(e.mesh),e.grip.visible=!0,e.head.scale.set(1.16,1,1),e.mesh.visible=!1,this.rig=void 0)}render(t,e,n){if(!this.rig||n>=1.66)return;const i=this.rig,{mesh:r,upper:o,head:a,mouth:h,jaw:c}=i,l=Qi(n,0,.38),u=Qi(n,.33,.85),d=Qi(n,.66,1.27),f=Qi(n,1.18,1.62),g=Qi(n,1.36,1.59),_=(.052+.143*d+.01*Math.sin(32*n))*(1-g)-.049*g;o.rotation.set(.52-.33*u+.46*f,0,-.052*(1-u)),a.rotation.set(.09-.28*u-.44*f,.18*(1-u),-.245+.31*d-.11*f),a.scale.x=1.16+.26*d,c.position.y=-_,h.scale.y=1+_/.134,r.position.set(0,0,0),a.localToWorld(this.anchor.set(0,-.05-.101*d-_*.5,0));const m=.98-.26*l-.205*u+.069*d-.345*f;r.position.set(.056*(1-l)+.008*Math.sin(27*n)*(1-f),.55*(1-l)+.027*(1-u)+.009*Math.sin(21*n),-m).sub(this.anchor);for(const p of[0,1])Ev(i,p,n,e.aspect);this.key.intensity=1.39+.56*u+.15*Math.sin(n*35)-1.25*g,this.lens.aspect=e.aspect,this.lens.fov=e.fov,this.lens.updateProjectionMatrix(),this.lens.rotation.set(e.rotation.x-.23*l*(1-u),e.rotation.y-this.heading,e.rotation.z,"YXZ"),t.autoClear=!1,t.clearDepth(),t.render(this.stage,this.lens),t.autoClear=!0}}const{smoothstep:Ki,lerp:zr}=Yt,Gu=23,xa=12;class q0{constructor(){q(this,"empty",{hunger:0,thirst:0});q(this,"next",{hunger:0,thirst:0});q(this,"cough",0);q(this,"time",0);q(this,"strength",0)}recover(t){this.empty[t]=this.next[t]=0,t==="thirst"&&(this.cough=0)}update(t,e,n,i){this.time+=t,this.cough=Math.max(0,this.cough-t);const r={hunger:e,thirst:n};let o=0;for(const a of["thirst","hunger"]){const h=r[a];if(h>xa){this.recover(a);continue}if(this.empty[a]=h>0?0:this.empty[a]+t,this.empty[a]>=Gu)return a;const c=.51*(1-Ki(h,0,xa))+.49*this.empty[a]/Gu;if(o=Math.max(o,c),this.next[a]-=t,this.next[a]<=0){i(a),a==="thirst"&&(this.cough=.87),this.next[a]=13-c*8+Math.random()*2;const l=a==="hunger"?"thirst":"hunger";this.next[l]=Math.max(2.2,this.next[l])}}this.strength=Yt.damp(this.strength,o,3.8,t),this.strength<1e-4&&(this.strength=0)}sway(t){const e=this.time,n=this.strength,i=this.cough>0?Math.sin(this.cough*7.22)**4:0;return t.rotation.z+=n*(.088*Math.sin(e*1.85)+.043*Math.cos(e*3.1)),t.rotation.y+=n*.076*Math.cos(e*1.85),t.rotation.x+=n*(.05*Math.sin(e*2.9)-.046)-.048*i,t.position.y-=n*(.074+.059*Math.cos(e*2.3))+.024*i,n*(.76+.18*Math.sin(e*3.6))}}const Y0=1.56,Ma=1.53;class Tv{constructor(t,e,n,i){q(this,"time",0);q(this,"cause");q(this,"start");q(this,"eye");q(this,"turn");q(this,"ground");this.cause=t,this.start=e.rotation.clone(),this.eye=e.position.y,this.ground=n;const r=i-this.start.y;this.turn=Math.atan2(Math.sin(r),Math.cos(r))}pose(t){const e=this.time,{x:n,y:i,z:r}=this.start;if(this.cause==="caught"){const u=Ki(e,0,.35),d=Ki(e,.26,.85),f=Ki(e,1.18,1.58),g=.032*Math.sin(e*48)*(1-.68*d+f);return t.rotation.set(zr(n,.23*(1-d),u)+g,i+this.turn*u+.019*Math.sin(36*e)*(1-d),zr(r,-.17,u)+.22*d-.12*f+g,"YXZ"),t.position.y=zr(this.eye,this.ground+2.35,d)-.31*f+g,t.fov=67+11*u-17*d+9*f,t.updateProjectionMatrix(),Ki(e,Y0-.015,1.64)}const o=Ki(e,.28,1.01),a=Yt.clamp((e-.97)/(Ma-.97),0,1)**2,h=Math.max(0,e-Ma),c=Math.exp(-h*9)*Math.sin(h*28),l=this.cause==="thirst"?1:-1;return t.position.y=zr(this.eye,this.ground+.99,o)-.81*a+.095*c,t.rotation.set(zr(n,-.77,o)+.68*a-.11*c+.035*Math.sin(e*6)*(1-a),i+l*(.23*o+.17*a+.066*Math.sin(e*4)*(1-a)),r*(1-o)+l*(.28*o+1.17*a-.14*c+.12*Math.sin(e*5)*(1-a)),"YXZ"),Ki(e,2.26,3.58)}get done(){return this.time>=(this.cause==="caught"?2.36:3.96)}}const Br=15196106,Ko=6499634,Wu=15127725,Av=12821099;function Rv(s){s.cut(4476016,[[.338,.108,.104,.012,-.018,1.1,.013],[.321,.161,.144,.012,-.008,1.3,.011],[.279,.143,.127,.005,-.014,.77,.006],[.269,.141,.117,.003,-.019,.56]]),s.cut(2105908,[[.275,.142,.129,0,-.015],[.228,.137,.127,0,-.015,.48]]),s.cut(8942684,[[.248,.143,.131,0,-.014],[.241,.143,.131,0,-.014,.69]]);const t=[[-.136,.24,.046],[-.133,.239,.142],[-.088,.237,.199],[.083,.237,.196],[.132,.239,.144],[.137,.24,.046]],e=t.map(([n,i,r])=>[n,i-.012,r,.47]);s.cap(2763322,t),s.join(5724006,t,e),s.cap(1381403,e.reverse()),s.face(Av,[-.029,.285,.134],[0,.252,.138,.72],[.029,.285,.134],[0,.317,.143,1.3]),s.face(5126967,[-.013,.285,.14],[0,.27,.14],[.013,.285,.14],[0,.299,.146])}function Xu(s,t){const e=t?[.034,.042,.024,.029,.037,.023,.042,.036]:[.031,.05,.035,.041,.046,.026,.057,.032],n=t?1:-1;for(let i=0;i<e.length;i++){const r=(i-3.5)*.0195,o=(t?-.209:-.087)-n*Math.abs(r)*.16,a=.127-r*r*3.5-(t?.006:0),h=e[i],c=r-r*.095+Math.sin(i*2.6)*.006,l=[[r-.009,o,a,.48],[r+.009,o,a,.53],[r+.008,o,a-.013,.4],[r-.009,o,a-.013,.3]],u=[[r-.009,o+n*.012,a+.003],[r+.008,o+n*.012,a+.003],[r+.008,o+n*.012,a-.008],[r-.008,o+n*.012,a-.008]];s.join(Wu,l,u),s.join(Wu,u,u.map(([d,,f])=>[c+(d-r)*.18,o+n*h,f+.005,1.25]))}}function Cv(s,t){const e=new Ze;let n;function i(f,g,_,m,p){const M=v=>[0,.185,.36,.55,.75,.91,1].map((E,w)=>[v*E*g,f+v*E*.007,_[w],m[w]]),x=[...M(-1).reverse(),...M(1).slice(1),[g,f,p*.58,.64],[g*.56,f,p,.76],[-g*.59,f,p,.7],[-g,f,p*.59,.58]];n?e.join(Br,n,x):e.cap(Br,x),n=x}i(.257,.116,[.087,.086,.084,.078,.073,.043,-.004],[.64,.63,.61,.59,.56,.58,.52],-.133),i(.194,.133,[.111,.108,.107,.101,.095,.073,.024],[.84,.85,.82,.83,.76,.79,.64],-.139),i(.161,.131,[.116,.114,.118,.119,.105,.069,.021],[1,1,1.1,1.13,1.19,.9,.72],-.13),i(.127,.128,[.115,.11,.081,.068,.091,.063,.01],[.91,.8,.41,.26,.56,.71,.64],-.126),i(.097,.125,[.122,.107,.066,.049,.075,.061,.012],[1,.74,.28,.13,.34,.72,.69],-.119),i(.063,.124,[.132,.11,.079,.068,.089,.073,.022],[1,.71,.56,.39,.61,.79,.74],-.114),i(.036,.134,[.144,.112,.105,.112,.109,.094,.038],[1,.81,.81,.89,1,1.1,.86],-.111),i(-.012,.118,[.159,.131,.112,.102,.087,.07,.022],[1,1,.75,.73,.68,.77,.71],-.089),i(-.036,.112,[.134,.124,.119,.097,.083,.061,.014],[.66,.68,.78,.72,.59,.55,.49],-.08),i(-.065,.11,[.128,.126,.121,.113,.095,.07,.01],[.87,.88,.86,.81,.61,.46,.39],-.073),i(-.087,.112,[.122,.121,.116,.107,.091,.063,.006],[.47,.54,.48,.56,.53,.44,.38],-.067);const r=[[-.093,-.104,.089],[-.059,-.082,.121],[.007,-.077,.13],[.066,-.085,.118],[.09,-.101,.09]];e.join(Ko,r,r.map(([f,g,_])=>[f*.96,g-.015,_-.001,.52]),!1),Xu(e,!1),Rv(e),e.attach(s,t,"Впалые глазницы и фуражка");const o=new Ze,a=(f,g,_)=>[[-.089,f,.097,.55],[-.074,f,.081,_],[-.042,f,g,_],[.041,f,g,_],[.077,f,.083,_],[.09,f,.092,.59]];o.join(2232088,a(.006,.057,1),a(-.063,.025,.14),!1),o.join(2232088,a(-.063,.025,.14),a(-.135,.069,.88),!1);const h=(f,g,_)=>[[.089,f,.09,.48],[g,f,.044,.83],[g*.92,f,-.021,.76],[g*.63,f,_,.44],[-g*.58,f,_,.48],[-g*.94,f,-.021,.75],[-g,f,.045,.87],[-.089,f,.097,.56]];o.join(Br,h(.001,.112,-.067),h(-.08,.109,-.061),!1),o.join(Br,h(-.08,.109,-.061),h(-.125,.107,-.045),!1);for(const f of[-1,1]){const g=[[f*.074,-.005,.112],[f*.081,-.033,.101],[f*.075,-.061+f*.012,.102],[f*.087,-.084+f*.009,.098],[f*.071,-.116,.114],[f*.056,-.126,.123]],_=g.map(([m,p,M],x)=>[f*[.087,.097,.094,.1,.092,.084][x],p,M-.009,x%2?.82:.48]);o.join(Ko,g,_,!1)}const c=o.attach(s,t,"Зев");c.position.y=-.081;const l=new Ze;l.cut(Br,[[-.198,.109,.078,0,.033,.41],[-.215,.111,.084,0,.034,.82],[-.253,.091,.067,-.004,.047,1],[-.27,.064,.043,-.003,.055,.73]]),l.cut(Ko,[[-.196,.094,.049,0,.074,.81],[-.215,.098,.051,0,.072,.63]]);const u=[[-.094,-.192,.096],[-.057,-.204,.125],[-.019,-.2,.127],[.031,-.206,.127],[.061,-.199,.122],[.088,-.187,.098]];l.join(Ko,u,u.map(([f,g,_],m)=>[f,g-.012-m%3*.005,_-.001,.62]),!1),Xu(l,!0);const d=l.attach(s,t,"Нижняя челюсть");return{mouth:c,jaw:d}}const ya=5199225,oi=2698312,es=11572068,ca=14604230,qu=3487827,wc=2236457,Tc=8224893;function _n(s,t,e,n,i){const r=new Me;return r.name=t,r.position.set(e,n,i),s.add(r),r}function Pv(s,t){const e=new Ze;e.cut(ya,[[2.568,.087,.075,-.021,.028,1.3],[2.539,.208,.129,-.018,.034,1.24,.013],[2.466,.265,.16,-.016,.031,1.1,.008],[2.307,.223,.142,-.012,.045,1.04,-.011],[2.179,.185,.117,-.004,.037,.77,.023],[2.063,.149,.106,.005,.01,.64,-.016],[1.961,.157,.105,.006,.003,1.03,.024],[1.931,.151,.093,.003,.008,.54,.026],[1.865,.165,.11,0,0,.91,-.007],[1.825,.151,.103,0,0,.61],[1.743,.189,.119,.001,-.003,.98,.009],[1.71,.19,.12,.001,-.004,.58,.009]]),e.cut(ca,[[2.872,.068,.064,-.048,.214,.36],[2.77,.066,.059,-.048,.184,.71],[2.695,.056,.055,.013,.147,1.06],[2.631,.065,.063,.039,.096,.93],[2.573,.072,.077,.014,.049,.79],[2.506,.081,.074,-.005,.044,.46]]),e.cut(oi,[[2.613,.099,.098,.023,.086,1.2,.018],[2.522,.128,.112,-.007,.049,.78]]);const n=[[-.015,2.489,.197],[-.016,2.451,.199],[-.013,2.311,.192],[-.006,2.176,.162],[.006,2.067,.121],[.007,1.96,.115],[.004,1.929,.114],[0,1.86,.116],[0,1.721,.126]];e.strap(oi,.048,n),e.strap(Tc,.009,n.map(([i,r,o])=>[i,r,o+.003])),e.strap(es,.016,[[-.015,2.462,.206],[-.023,2.411,.212,.72]]);for(const i of[-1,1]){const r=o=>o*i-.014;e.face(13223351,[r(0),2.52,.184],[r(.113),2.587,.169],[r(.087),2.431,.211],[r(.022),2.493,.207]),e.face(oi,[r(.11),2.556,.168],[r(.183),2.461,.187],[r(.076),2.329,.204]),e.face(ya,[r(.09),2.504,.185],[r(.171),2.447,.197],[r(.076),2.329,.204,1.26]),e.face(oi,[r(.048),2.31,.195],[r(.15),2.314,.191],[r(.136),2.216,.178],[r(.046),2.204,.179]),e.face(6317705,[r(.044),2.313,.201],[r(.152),2.318,.194],[r(.142),2.292,.196],[r(.099),2.279,.2]),e.face(6317705,[r(.044),2.313,.201],[r(.099),2.279,.2],[r(.047),2.289,.2]),e.face(es,[r(.087),2.299,.204],[r(.096),2.288,.204],[r(.106),2.299,.204],[r(.096),2.308,.205]),e.face(oi,[r(.09),2.566,.127],[r(.236),2.535,.129],[r(.253),2.504,.096],[r(.1),2.558,.061]),e.strap(oi,.022,[[i*.122,2.108,.111],[i*.07,1.967,.117]]),e.strap(6843272,.009,[[i*.134,2.108,.112],[i*.082,1.967,.119]]),e.strap(oi,.011,[[i*.138,2.48,-.131],[i*.104,2.285,-.101],[i*.069,1.95,-.106]])}e.face(es,[.043,2.367,.203],[.117,2.36,.2],[.115,2.341,.2],[.041,2.349,.202]),e.cut(wc,[[1.879,.172,.12,0,0,1.2],[1.812,.17,.119,0,0,.7]]),e.face(es,[-.05,1.874,.124],[.043,1.877,.124],[.046,1.816,.124,.68],[-.047,1.813,.124,.68]),e.face(wc,[-.036,1.865,.126],[.03,1.868,.126],[.031,1.825,.126],[-.034,1.822,.126]),e.face(Tc,[-.005,1.852,.128],[.041,1.853,.128],[.041,1.843,.128],[-.005,1.842,.128]),e.attach(s,t,"Потёртый китель")}function Yu(s,t,e){const n=_n(s,"Бедро",.071*e,1.76,0);n.scale.x=.78;const i=new Ze;i.cut(qu,[[.036,.083,.086],[-.077,.087,.099,.003,-.006,.95,e*.009],[-.194,.091,.092,.008*e,-.013,.89,-e*.032],[-.447,.069,.073,.014*e,.011,.77,e*.02],[-.669,.057,.061,0,.013,.96,-e*.02],[-.712,.059,.054,.001,.005,.45,-e*.024],[-.773,.061,.072,0,.011,1.15],[-.812,.053,.058,0,.016,.68]]),i.strap(5658741,.009,[[0,-.116,.098],[e*.019,-.356,.09],[0,-.664,.077]]),i.attach(n,t,"Брюки");const r=_n(n,"Колено",0,-.785,0),o=new Ze;o.cut(qu,[[.044,.054,.061,0,.01,.98],[-.029,.064,.071,0,.006,.97,e*.013],[-.068,.057,.063,0,.002,.48,e*.012],[-.174,.062,.074,-e*.004,-.012,.95,-e*.019],[-.327,.057,.064,-e*.006,-.025,1.05],[-.564,.044,.041,0,-.015,.82],[-.639,.059,.054,0,-.009,1.13,e*.026],[-.671,.053,.047,0,-.014,.65,e*.02],[-.706,.062,.056,0,-.006,.94,-e*.017],[-.722,.065,.057,0,-.009,.61,-e*.017]]),o.cut(wc,[[-.659,.057,.047,0,-.009],[-.767,.071,.074,0,-.005,1.23],[-.792,.074,.135,.006*e,.055,1.39],[-.833,.081,.155,.009*e,.064,1.13],[-.852,.081,.155,.009*e,.064,.62]]),o.cut(3683381,[[-.848,.084,.158,.008*e,.065],[-.878,.085,.159,.008*e,.065,.58]]);for(let a=0;a<3;a++){const h=a*.033;o.face(6051666,[-.04,-.767-h*.24,.08+h],[.047,-.767-h*.24,.08+h],[.047,-.769-h*.24,.091+h],[-.04,-.769-h*.24,.091+h])}return o.attach(r,t,"Голень и ботинок"),{leg:n,shin:r}}function Lv(s,t,e){const n=_n(s,"Кисть",0,-.805,.008),i=new Ze;i.cut(ca,[[.012,.029,.026,0,0,.49],[-.039,.044,.03,0,.009,.78],[-.094,.056,.027,0,.016,1.06],[-.124,.053,.02,0,.02,.79,-e*.004]]);for(let a=0;a<4;a++){const h=(a-1.5)*.026;i.strap(12236200,.006,[[h*.44,-.047,.042],[h,-.093,.045],[h,-.119,.043]])}i.attach(n,t,"Ладонь");const r=[],o=[[-.69,1],[.69,1],[1,-.28],[0,-1],[-1,-.28]];for(let a=0;a<5;a++){const h=a===4,c=h?-.042*e:(a-1.5)*.026,l=[.121,.157,.143,.116,.107][a],u=_n(n,"Палец",c,h?-.061:-.119,.019),d=h?-.64*e:(a-1.5)*.135,f=new Ze;f.cut(ca,[[.014,.014,.016,0,0,.69],[0,.013,.014,0,0,1.13],[-l*.45,.009,.011,0,0,.73],[-l*.55,.011,.011]],o),f.attach(u,t,"Костяшка");const g=_n(u,"Сгиб",0,-l*.51,0),_=new Ze;_.cut(ca,[[.008,.011,.011],[-l*.24,.009,.009,0,.002,.78],[-l*.4,.008,.008,0,.008,1],[-l*.48,.006,.005,0,.014,.77]],o),_.face(11905929,[-.006,-l*.31,-.004],[.006,-l*.31,-.004],[.004,-l*.52,.009],[0,-l*.59,.021,.39]),_.attach(g,t,"Ноготь"),r.push({base:u,tip:g,spread:d})}return{wrist:n,fingers:r}}function Zu(s,t,e){const n=_n(s,"Плечо",.211*e-.016,2.465,.074),i=new Ze;i.cut(ya,[[.071,.065,.065,.03*e,0,1.21,-e*.014],[.027,.1,.097,.054*e,0,1.16,-e*.022],[-.083,.095,.093,.081*e,-.012,.96,-e*.027],[-.206,.081,.074,.134*e,-.031,.93,-e*.021],[-.39,.068,.063,.168*e,-.068,.85,e*.034],[-.583,.057,.055,.137*e,-.047,.77,-e*.019],[-.681,.057,.05,.106*e,-.033,1.04,e*.032],[-.727,.05,.048,.095*e,-.029,.55,e*.029],[-.796,.061,.056,.091*e,-.021,1.09],[-.824,.05,.051,.091*e,-.021,.82]]);const r=(h,c,l)=>[h*e,c,l];i.face(oi,r(.178,-.083,.02),r(.175,-.082,-.055),r(.22,-.196,-.072),r(.216,-.196,.006)),i.face(es,r(.194,-.115,.013),r(.19,-.115,-.054),r(.197,-.133,-.054),r(.2,-.133,.01)),i.face(es,r(.205,-.149,.006),r(.201,-.149,-.052),r(.208,-.166,-.05),r(.212,-.166,.002)),i.attach(n,t,"Рукав с нашивкой");const o=_n(n,"Локоть",.091*e,-.79,-.021),a=new Ze;return a.cut(ya,[[.039,.054,.05,0,0,.87],[-.029,.063,.059,-e*.004,.009,1.07,e*.008],[-.104,.056,.051,-e*.026,.037,.57,e*.022],[-.221,.065,.059,-e*.057,.084,1.02,-e*.034],[-.411,.059,.053,-e*.077,.091,.88,-e*.014],[-.655,.045,.045,-e*.027,.033,.69,e*.023],[-.699,.054,.049,-e*.016,.026,1.04,-e*.017],[-.756,.047,.045,0,.009,.8]]),a.cut(oi,[[-.733,.057,.049,-.003*e,.015,1.3],[-.821,.053,.046,0,.01,.88]]),a.cut(es,[[-.752,.058,.051,-.002*e,.014],[-.763,.058,.051,-.002*e,.014,.76]]),a.cut(12236460,[[-.818,.047,.041,0,.009],[-.836,.046,.039,0,.009,.71]]),a.attach(o,t,"Манжета"),{arm:n,forearm:o,hand:Lv(o,t,e)}}function Iv(s,t){const e=_n(s,"Рукоять",.015,-.857,.056);e.rotation.x=Math.PI/2;const n=_n(e,"Фонарь",0,-.056,0),i=new Ze;i.cut(3487543,[[.228,.065,.065],[.178,.064,.064],[.153,.045,.045],[.017,.043,.043]]);for(const o of[.224,.193,.162,.083,.063,.042])i.cut(Tc,[[o,.068,.068],[o-.01,.068,.068,0,0,.68]]);i.attach(n,t,"Корпус фонаря");const r=new Ze;return r.cut(14153215,[[.234,.053,.053],[.229,.057,.057]]),r.attach(n,new In({vertexColors:!0}),"Стекло"),e}function Dv(){const s=O_(),t=new Me;t.name="Контролёр",t.scale.y=1.105;const e=_n(t,"Спина",0,1.76,0),n=_n(e,"Торс",0,-1.76,0);n.scale.x=.69,Pv(n,s);const i=_n(n,"Голова",-.049,2.818,.223);i.scale.x=1.16;const{mouth:r,jaw:o}=Cv(i,s),a=Zu(n,s,-1),h=Zu(n,s,1),c=Iv(h.forearm,s),l=Yu(t,s,-1),u=Yu(t,s,1);return{mesh:t,upper:e,chest:n,head:i,mouth:r,jaw:o,grip:c,arms:[a.arm,h.arm],hands:[a.hand,h.hand],forearms:[a.forearm,h.forearm],legs:[l.leg,u.leg],shins:[l.shin,u.shin]}}const $o=.29,jo=.36,Qo=.49,Pl=.72,Uv=new L(0,1,0),Nv=new L(0,-1,0);function ta(s,t){return Math.atan2(Math.sin(t-s),Math.cos(t-s))}class Fv{constructor(t,e){q(this,"model",Dv());q(this,"aim",new L);q(this,"handPosition",new L);q(this,"reachRotation",new Ni);q(this,"grab");q(this,"nextGrab",0);q(this,"scan",0);q(this,"scanTime",0);q(this,"patrolSteps",0);q(this,"motion",0);q(this,"pursuit",0);q(this,"detour");q(this,"replan",0);q(this,"beam",new ih(11127256,18,12.5,.25,.62,1.7));q(this,"position",{x:0,z:0});q(this,"lastSeen",null);q(this,"route",[]);q(this,"direction",0);q(this,"nextPatrol",0);q(this,"memory",0);q(this,"turn",0);q(this,"stride",0);q(this,"protection",0);this.world=e,this.poseMouth(),t.add(this.model.mesh,this.beam,this.beam.target),this.hide()}hide(){this.model.mesh.visible=this.beam.visible=!1,this.lastSeen=null,this.memory=0,this.grab=void 0}spawn(){const t=this.world.plan;this.position=Cn(t.cells[t.stalker]),this.model.mesh.position.set(this.position.x,0,this.position.z),this.model.mesh.visible=this.beam.visible=!0,this.protection=13,this.lastSeen=null,this.route=[],this.nextPatrol=this.memory=this.turn=this.replan=0,this.detour=void 0,this.scan=1.25,this.scanTime=0,this.patrolSteps=0,this.motion=this.pursuit=0,this.stride=0,this.grab=void 0,this.nextGrab=0}giveSpace(){this.lastSeen=null,this.memory=0,this.protection=7,this.nextPatrol=0,this.route=[],this.grab=void 0,this.nextGrab=0}capture(t,e){const n=e.x-this.position.x,i=e.z-this.position.z,r=Math.hypot(n,i)<.05?this.direction:Math.atan2(n,i);return this.beam.visible=!1,t.begin(this.model,r),r}witnessedHiding(t){return this.memory>0&&Math.hypot(t.x-this.position.x,t.z-this.position.z)<4.4&&this.world.clearLine(this.position,t)}update(t,e){var w,A;const n=this.world.plan,i=Math.hypot(e.x-this.position.x,e.z-this.position.z),r=this.memory>0;this.protection=Math.max(0,this.protection-t),this.memory=Math.max(0,this.memory-t),this.turn-=t,this.replan-=t,this.nextGrab=Math.max(0,this.nextGrab-t),this.scan=Math.max(0,this.scan-t),this.scanTime+=t;const o=this.direction+this.model.head.rotation.y*.85,a=i<2.6||((e.x-this.position.x)*Math.sin(o)+(e.z-this.position.z)*Math.cos(o))/i>(e.torch?.28:.55),h=!e.safe&&!e.concealed&&this.protection<=0&&i<(e.torch?12:6.8)&&(a||r)&&this.world.clearLine(this.position,e),c=e.running&&!e.concealed&&!e.safe&&this.protection<=0&&i<8.5&&this.world.clearLine(this.position,e);(h||c)&&(this.scan=0,this.memory=h?7:Math.max(this.memory,3.8),this.lastSeen={x:e.x,z:e.z}),e.safe&&r&&this.giveSpace();const l=this.memory>0,u=this.world.at(this.position.x,this.position.z),d=R=>{var S;const y=n.cells[R].kind;return y==="hall"||y==="apartment"&&((S=this.world.doors.get(R))==null?void 0:S.open)===!0};let f;if(l&&this.lastSeen){const R=this.world.at(this.lastSeen.x,this.lastSeen.z);if(u>=0&&R>=0&&d(R)&&this.turn<=0){const y=this.world.apartmentEntry(u)??Cn(n.cells[u]),S=bc(n.cells,u,R,d);S.length&&this.route[0]===u&&Math.hypot(this.position.x-y.x,this.position.z-y.z)>.22&&S.unshift(u),this.route=S,this.turn=.24}h&&i<6.2&&this.world.clearLine(this.position,e,-1,0,.23)?f=e:this.route.length?f=this.world.apartmentEntry(this.route[0])??Cn(n.cells[this.route[0]]):u===R&&(f=this.lastSeen)}else{if(this.nextPatrol-=t,u>=0&&this.nextPatrol<=0&&!this.route.length){const R=n.cells.filter(S=>S.kind==="hall"&&S.id!==u&&Math.hypot(S.x-n.cells[u].x,S.z-n.cells[u].z)<5),y=R[Math.floor(Math.random()*R.length)];y&&(this.route=bc(n.cells,u,y.id,d)),this.nextPatrol=.65}this.route.length&&!this.scan&&(f=Cn(n.cells[this.route[0]]))}f&&((w=n.cells[u])==null?void 0:w.kind)==="apartment"&&!this.world.clearLine(this.position,f,-1,0,.25)?(this.replan<=0&&(this.detour=this.world.roomDetour(u,this.position,f),this.replan=.19),this.detour&&(f=this.detour)):this.detour=void 0;const g=Math.atan2(e.x-this.position.x,e.z-this.position.z);(!l||e.safe||e.concealed)&&(this.grab=void 0),this.grab&&(this.grab.age+=t,this.grab.age>Pl&&(this.grab=void 0,this.nextGrab=.52));const _=l&&!this.grab&&!this.nextGrab&&h&&i<1.92&&(i<.51||Math.abs(ta(this.direction,g))<.84);_&&(this.grab={age:0,heading:i<.08?this.direction:g});const m=((A=this.grab)==null?void 0:A.age)??0,p=!!(this.grab&&m>=$o&&m<=Qo);if(this.grab){const{heading:R}=this.grab;this.direction+=ta(this.direction,R)*Math.min(1,t*18),f=m<=Qo&&i>.47?{x:this.position.x+Math.sin(R),z:this.position.z+Math.cos(R)}:void 0}let M=0;if(f){const R=f.x-this.position.x,y=f.z-this.position.z,S=Math.hypot(R,y);if(S<.17)this.route.length&&f!==this.detour&&this.route.shift(),!l&&++this.patrolSteps%3===0&&(this.scan=1.75+Math.random()*1.45,this.scanTime=0);else{const C=Math.atan2(R,y);this.direction+=ta(this.direction,C)*Math.min(1,t*(l?9:5));const N=this.grab?p?4.1:2.15:l?3.12:1.61,z=Math.min(S,N*t),H=this.position.x,W=this.position.z;this.world.move(this.position,R/S*z,y/S*z,!0),M=Math.hypot(this.position.x-H,this.position.z-W),this.stride+=M*(l?2.69:3.79)}}this.motion=Yt.damp(this.motion,Math.min(1,M/Math.max(.001,t)/1.25),9,t),this.pursuit=Yt.damp(this.pursuit,l?1:0,l?9:4,t),this.pose(t,e,h,i,m),this.poseMouth(),this.model.mesh.updateMatrixWorld();const x=this.model.shins[0].localToWorld(this.aim.set(0,-.878,.066)).y,v=this.model.shins[1].localToWorld(this.aim.set(0,-.878,.066)).y,E=Math.min(x,v);return this.model.mesh.position.y-=Yt.clamp(E,-.15,.24),this.aimTorch(),{hunting:l,scream:l&&!r,grabStarted:_,caught:p&&m>=jo&&!e.safe&&!e.concealed&&this.touches(e),threat:e.safe?0:1-Math.min(1,i/17)}}aimTorch(){const t=this.direction+this.model.head.rotation.y*.59;this.beam.target.position.set(this.position.x+Math.sin(t)*7,1.39+.045*Math.sin(this.stride)*this.motion,this.position.z+Math.cos(t)*7);const{grip:e,forearms:n}=this.model;e.position.set(.015+this.pursuit*.068,-.857+this.pursuit*.037,.056),n[1].worldToLocal(this.aim.copy(this.beam.target.position)),e.quaternion.setFromUnitVectors(Uv,this.aim.sub(e.position).normalize()),e.localToWorld(this.beam.position.set(0,.194,0)),this.beam.intensity=(this.memory>0?23:15)+Math.sin(this.stride*5)*3.2}poseMouth(){const t=this.pursuit*(.078+Math.sin(this.scanTime*20)*.012);this.model.jaw.position.y=-t,this.model.mouth.scale.y=1+t/.134}pose(t,e,n,i,r){var M;const o=this.stride,a=Math.sin(o)*this.motion,h=this.pursuit,c=this.grab?Yt.smoothstep(r,$o,jo)*(1-Yt.smoothstep(r,Qo,Pl)):0,l=(1-Math.cos(o*2))*this.motion*(.02+.025*h);this.model.mesh.position.set(this.position.x,l,this.position.z),this.model.mesh.rotation.y=this.direction,this.model.upper.rotation.set(.14+.2*h+.16*c,-.07*a*(1-h*.72),.046*a*(1-h*.71)),this.model.head.rotation.z=-.133+Math.sin(this.scanTime*1.9)*.05*(1-h)-a*.019;const u=n?Yt.clamp(ta(this.direction,Math.atan2(e.x-this.position.x,e.z-this.position.z)),-.57,.57):Math.sin(this.scanTime*(this.scan?2.7:.74))*(this.scan?.93:.22);this.model.head.rotation.y=Yt.damp(this.model.head.rotation.y,u,5.8,t),this.model.head.rotation.x=-.09*h+.07*Math.sin(this.scanTime*2.3)*(this.scan?1:.1);const d=((M=this.grab)==null?void 0:M.heading)??this.direction,f=e.torsoY??1.55,g=this.grab?1.62:n?Math.max(1.7,Math.min(i,3.4)):2.65,_=this.grab?Yt.smoothstep(r,$o,jo):0,m=Yt.lerp(.28,.095,_),p=this.grab?Yt.smoothstep(r,$o+.015,jo+.035)*(1-Yt.smoothstep(r,Qo,Pl)):0;this.model.chest.updateWorldMatrix(!0,!1);for(let x=0;x<2;x++){const v=x===0?-1:1,E=(o/(Math.PI*2)+x*.5)%1,w=Yt.clamp((E-.54)/.46,0,1),A=E<.54?-.62+1.13*E/.54:.51-1.13*Yt.smoothstep(w,0,1),R=this.model.legs[x];R.rotation.x=this.motion*Yt.lerp(-v*Math.sin(o)*.32,A,h),this.model.shins[x].rotation.x=this.motion*Yt.lerp(Math.max(0,-v*a)*.36,.1+Math.sin(Math.PI*w)*1.08,h);const y=this.model.arms[x];y.rotation.set(x===0?-.17-a*.29:.035+a*.17,0,v*.048),this.aim.set(this.position.x+Math.sin(d)*g+Math.cos(d)*m*v,f+.12*(1-c),this.position.z+Math.cos(d)*g-Math.sin(d)*m*v),this.model.chest.worldToLocal(this.aim).sub(y.position).normalize(),this.reachRotation.setFromUnitVectors(Nv,this.aim),y.quaternion.slerp(this.reachRotation,h),this.model.forearms[x].rotation.set(Yt.lerp(-.24-v*a*.105,-.025,h),0,0);const{wrist:S,fingers:C}=this.model.hands[x];S.rotation.set(-.04*h,v*(.23+.33*h),0);for(const{base:N,tip:z,spread:H}of C)N.rotation.z=H*(.39+.61*h-.72*p),N.rotation.x=-.27*(1-h)-.9*p,z.rotation.x=-.18*(1-h)-1.05*p}}touches(t){const e=Math.hypot(t.x-this.position.x,t.z-this.position.z);if(e>2.02||!this.world.clearLine(this.position,t))return!1;if(e<.48)return!0;for(const{wrist:n}of this.model.hands)if(n.localToWorld(this.handPosition.set(0,-.16,.025)),Math.abs(this.handPosition.y-(t.torsoY??1.55))<.65&&Math.hypot(this.handPosition.x-t.x,this.handPosition.z-t.z)<.48&&this.world.clearLine(this.handPosition,t))return!0;return!1}}const Ov=["gust","rustle","running","pipes","plaster"];class zv{constructor(t=Math.random){q(this,"fear",0);q(this,"chargeTime",0);q(this,"remaining",[]);q(this,"lastSound",null);this.random=t,this.reset()}reset(){this.fear=0,this.chargeTime=15+this.random()*11,this.remaining=[],this.lastSound=null}update(t,e,n,i=!0,r=0){if(!e||t<=0)return null;if(r>=.45)return this.fear=Math.min(this.fear,.8),null;if(this.fear+=t*(n?1:.55)*(i?1:1.24)/this.chargeTime,this.fear<1)return null;const o=c=>c!==this.lastSound&&(n||c!=="plaster");this.remaining.some(o)||(this.remaining=[...Ov]);const a=this.remaining.filter(o),h=a[Math.floor(this.random()*a.length)];return this.remaining.splice(this.remaining.indexOf(h),1),this.fear=0,this.chargeTime=24+this.random()*19,this.lastSound=h,h}}const Ac=3.42,oo=13.3,Xs=Math.sqrt(2*(Ac-.065)/oo),Z0=oo*Xs*.18,Ju=2*Z0/oo;class Bv{constructor(t,e=Math.random){q(this,"chips",[]);q(this,"fragments");q(this,"dust");q(this,"matrix",new ge);q(this,"age",0);q(this,"impactPlayed",!1);q(this,"origin",{x:0,z:0});this.random=e;const n=new Ra(1,0);this.fragments=new hi(n,new pe({color:12037527,roughness:1,emissive:2630942,emissiveIntensity:.23}),10),this.dust=new hi(n,new In({color:12037527,transparent:!0,opacity:.14,depthWrite:!1}),14);for(const i of[this.fragments,this.dust])i.frustumCulled=!1,i.instanceMatrix.setUsage(Gc),t.add(i);for(let i=0;i<this.fragments.count;i++)this.fragments.setColorAt(i,new Zt(i%3?16777215:9932930));this.clear()}get active(){return this.fragments.visible}clear(){this.fragments.visible=!1,this.dust.visible=!1,this.chips.length=0}drop(t){this.clear(),this.origin={...t},this.age=0,this.impactPlayed=!1;for(let e=0;e<this.fragments.count;e++)this.chips.push({delay:e===0?0:this.random()*.22,size:e<2?.105+this.random()*.034:.028+this.random()*.068,x:(this.random()-.5)*.37,z:(this.random()-.5)*.31,dx:(this.random()-.5)*.88,dz:(this.random()-.5)*.81,spin:(this.random()-.5)*12});this.fragments.visible=this.dust.visible=!0,this.update(0)}update(t){if(!this.active)return;if(this.age+=t,this.age>=7){this.clear();return}const e=1-Yt.smoothstep(this.age,5.4,7);for(const[n,i]of this.chips.entries()){const r=Math.max(0,this.age-i.delay),o=Yt.clamp(r-Xs,0,Ju),a=r<Xs?Ac-oo*r*r/2:.065+Z0*o-oo*o*o/2,h=Math.min(r,Xs+Ju*.53);this.matrix.position.set(this.origin.x+i.x+i.dx*h,a,this.origin.z+i.z+i.dz*h),this.matrix.rotation.set(.19+h*i.spin,n+h*i.spin*.63,.81+h*i.spin*.86);const c=this.age<i.delay?0:i.size*e;this.matrix.scale.set(c*1.35,c*.49,c*.96),this.matrix.updateMatrix(),this.fragments.setMatrixAt(n,this.matrix.matrix)}if(this.fragments.instanceMatrix.needsUpdate=!0,this.dust.visible=this.age<1.46,this.dust.visible){this.dust.material.opacity=.16*(1-Yt.smoothstep(this.age,.42,1.46));for(let n=0;n<this.dust.count;n++){const i=n*2.399,r=Math.max(0,this.age-n*.016),o=n>=9,a=o?Math.max(0,r-Xs):r,h=.1+a*(.17+n%3*.11),c=o?.067+Math.sin(Math.min(a,.7)*Math.PI)*.18:Math.max(.11,Ac-r*(1.97+n%4*.31));this.matrix.position.set(this.origin.x+Math.cos(i)*h,c,this.origin.z+Math.sin(i)*h);const l=a>0?.024+n%4*.007+a*.052:0;this.matrix.scale.set(l*1.4,l,l*1.24),this.matrix.updateMatrix(),this.dust.setMatrixAt(n,this.matrix.matrix)}this.dust.instanceMatrix.needsUpdate=!0}if(!this.impactPlayed&&this.age>=Xs)return this.impactPlayed=!0,this.origin}}function Ri(s,t){let e=-1/0;s.addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&n.pointerType!=="pen"||s.matches(":disabled")||(n.preventDefault(),e=performance.now(),t())}),s.addEventListener("click",n=>{const i=n.pointerType;i==="touch"||i==="pen"||!i&&n.detail>0&&performance.now()-e<900||t()})}const Ku="podezd.preferences.1";function kv(s,t,e){const n={volume:100,mouse:100,touch:100,sprint:t?"toggle":"hold"},i={...n},r=document.getElementById("overlay"),o={volume:document.getElementById("volume"),mouse:document.getElementById("mouse"),touch:document.getElementById("touch-sensitivity")},a=Object.keys(o),h=Array.from(r.querySelectorAll("input[name=sprint-mode]"));try{const g=JSON.parse(localStorage.getItem(Ku)||"{}");for(const _ of a){const m=o[_];Number.isInteger(g[_])&&g[_]>=+m.min&&g[_]<=+m.max&&(i[_]=g[_])}(g.sprint==="toggle"||g.sprint==="hold")&&(i.sprint=g.sprint)}catch{}function c(){try{localStorage.setItem(Ku,JSON.stringify(i))}catch{}}function l(){for(const g of a){const _=o[g];_.value=String(i[g]),_.style.setProperty("--level",(i[g]-+_.min)/(+_.max-+_.min)*100+"%");const m=i[g]+"%";_.setAttribute("aria-valuetext",m),_.parentElement.querySelector("output").textContent=m}for(const g of h)g.checked=g.value===i.sprint;s.setVolume(i.volume)}l();let u=-1/0;for(const g of a)o[g].addEventListener("input",()=>{i[g]=+o[g].value,l(),c(),g==="volume"&&i.volume&&performance.now()-u>230&&(u=performance.now(),s.start().then(()=>s.latch()).catch(()=>{}))});for(const g of h)g.addEventListener("change",()=>{g.checked&&(e(),i.sprint=g.value==="hold"?"hold":"toggle",c())});document.getElementById("defaults").addEventListener("click",()=>{e(),Object.assign(i,n),l(),c()});let d="home";function f(g){var M;if(d===g)return;const _=(M=document.activeElement)==null?void 0:M.matches(":focus-visible"),m=d;d=g,r.dataset.page=g,document.getElementById(m).hidden=!0,document.getElementById(g).hidden=!1;const p=g==="home"?document.getElementById("open-"+m):document.getElementById(g).querySelector("input,button");_&&(p==null||p.focus({preventScroll:!0}))}document.getElementById("open-settings").onclick=()=>f("settings"),document.getElementById("open-help").onclick=()=>f("help");for(const g of Array.from(r.querySelectorAll(".back")))g.onclick=()=>f("home");return{options:i,get page(){return d},home:()=>f("home")}}const bn=s=>document.getElementById(s),Ws=bn("backpack"),ea=bn("bag-button"),Ll=bn("bag-close"),si=bn("bag-use"),Hv=bn("inventory"),kr=[];let Fn=0;function Vv(s,t,e){function n(h){Fn=h,a(),kr[Fn].focus({preventScroll:!0})}for(let h=0;h<Ei;h++){const c=document.createElement("button");c.type="button",c.innerHTML=`<span aria-hidden="true"></span><small>${h+1}</small>`,Ri(c,()=>n(h)),kr.push(c),Hv.append(c)}let i=[],r=100,o=100;function a(){kr.forEach((l,u)=>{const d=i[u];l.dataset.item=d??"",l.setAttribute("aria-label",`Ячейка ${u+1}, ${d?va(d):"пусто"}`),l.setAttribute("aria-pressed",String(u===Fn)),l.tabIndex=u===Fn?0:-1});for(const[l,u]of[[".food-level",r],[".water-level",o]]){const d=Ws.querySelector(l);d.querySelector("strong").textContent=Math.ceil(u)+"%",d.querySelector("i").style.width=u+"%"}const h=i[Fn],c=h==="food"?r>=100:o>=100;if(bn("bag-item").textContent=h?va(h):i.some(Boolean)?"Пустая ячейка":"Рюкзак пуст",h){const l=X0([...i],Fn,r,o),u=h==="food"?l.hunger-r:l.thirst-o;bn("bag-description").textContent=c?h==="food"?"Вы уже сыты.":"Вы не хотите пить.":(h==="food"?"Утоляет голод":"Утоляет жажду")+" на "+Math.ceil(u)+"%."}else bn("bag-description").textContent=i.some(Boolean)?"Выберите ячейку с припасами.":"Ищите припасы в шкафах и аптечках.";si.disabled=!h||c,si.querySelector("span").textContent=h==="food"?"Съесть":"Выпить",si.hidden=!h}return Ri(ea,()=>s()),Ri(Ll,t),Ws.addEventListener("click",h=>{h.target===Ws&&t()}),Ri(si,()=>{si.disabled||(e(Fn),kr[Fn].focus({preventScroll:!0}))}),{sync(h,c,l){i=h,r=c,o=l;const u=i.filter(Boolean).length;bn("bag-count").textContent=String(u),bn("bag-count").hidden=!u,ea.setAttribute("aria-label",`Открыть рюкзак. Занято ${u} из ${Ei}`),bn("bag-capacity").textContent=u+" / "+Ei,Ws.hidden||a()},show(h){Ws.hidden=!1,ea.setAttribute("aria-expanded","true"),n(h??Math.max(0,i.findIndex(Boolean)))},hide(){Ws.hidden=!0,ea.setAttribute("aria-expanded","false")},key(h){if(h.altKey||h.metaKey||h.ctrlKey||(h.preventDefault(),h.repeat))return;const c=h.code;if(["Escape","KeyI","KeyB"].includes(c))t();else if(/^Digit[1-6]$/.test(c))n(Number(c.at(-1))-1);else if(c==="KeyE")si.click();else if(c==="Enter"||c==="Space")document.activeElement===Ll?t():si.click();else if(c==="Tab"){const l=[kr[Fn],...si.disabled?[]:[si],Ll];l[(l.indexOf(document.activeElement)+(h.shiftKey?-1:1)+l.length)%l.length].focus()}else{const l={ArrowRight:1,ArrowLeft:-1,ArrowUp:-3,ArrowDown:3};c in l&&n((Fn+l[c]+Ei)%Ei)}}}}const J0="podezd.checkpoint.3",me=s=>document.getElementById(s),Da=me("world"),ch=me("tunnel"),Rc=me("overlay"),Ua=me("action"),hh=me("restore"),Sr=me("hud"),wi=me("prompt"),K0=me("notice"),Gv=me("blackout"),cs=me("sprint"),hr=me("hide-curtain"),$0=me("flashlight"),Wv=window.location.protocol==="podezd:"&&matchMedia("(any-pointer: fine)").matches,Fi=!Wv&&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(any-pointer: coarse)").matches),j0=matchMedia("(orientation: portrait)");document.body.classList.toggle("touch-ui",Fi);function Xv(){try{return new S_({antialias:!Fi,powerPreference:"high-performance"})}catch(s){throw Ua.hidden=hh.hidden=!0,me("subtitle").textContent="Не удалось запустить 3D. Проверьте поддержку WebGL 2 в браузере.",s}}const Pn=Xv();Pn.setPixelRatio(Math.min(devicePixelRatio,Fi?1.15:1.5));Pn.toneMapping=n0;Pn.toneMappingExposure=1.02;Da.append(Pn.domElement);const on=new S0,qv=new Zt(6518918),uh=new Zt(1383979),Yv=new Zt(526858);on.background=uh;const Cc=new qc(uh,.037);on.fog=Cc;const ve=new Xe(67,1,.07,185);ve.rotation.order="YXZ";const Q0=new F0(12898529,7828835,.67);on.add(Q0);const On=new ih(16772832,61,21,.56,.62,1.44);On.visible=!1;on.add(On,On.target);const ha=new Ii(10925239,.45,3.7,1.75);on.add(ha);const Vt=new vv(on),hs=new Fv(on,Vt),$t=new Mv,tf=new zv,ur=new Bv(on),Ft={x:0,z:10.65},Ci={x:0,z:0},En=new Set,ss=new rt,Jr=new L,qs=new L;let Di=Array(Ei).fill(null),fr=Zv(),ao=0,Pc=!1,Ue=0,Wn=100,Xn=100,Na=new q0;const fh=new wv;let sn,ne="menu",He=!1,Lc=!1,br=!1,Fa=!1,Kr=!1,Oa=!1,$e=!1,$r=!1,ns=!1,dr=null,pr=null,wn=null,an=0,mr=0,is=0,Ti=0,Gr=0,mn=0,rn=0,Il=0,gr=null,Sa=0,lo=0,ef=0,ba=!1,gn=!1,co=!1,za=0,$u=performance.now();function Zv(){try{const s=localStorage.getItem(J0),t=s??localStorage.getItem("podezd.checkpoint.2")??localStorage.getItem("podezd.checkpoint.1");if(!t)return null;const e=JSON.parse(t);return!s&&e&&(e.searched=[],e.doors=[]),!Number.isSafeInteger(e.seed)||!Number.isInteger(e.floor)||e.floor<2||e.floor>ga||!Number.isFinite(e.hunger)||!Number.isFinite(e.thirst)||!Array.isArray(e.inventory)||e.inventory.length!==Ei||e.inventory.some(n=>n!==null&&n!=="food"&&n!=="water")||!Array.isArray(e.searched)||!Array.isArray(e.doors)?null:e}catch{return null}}const rs=kv($t,Fi,()=>{gr=null,_s(!1)}),gs=rs.options;function Ba(){const s=Fi&&j0.matches;s!==He&&Kn(),He=s,me("rotate").hidden=!He;const{clientWidth:t,clientHeight:e}=Da;ve.aspect=t/Math.max(1,e),ve.updateProjectionMatrix(),Pn.setSize(t,e,!1),Lc=!0}window.addEventListener("resize",Ba);var Qu;(Qu=window.visualViewport)==null||Qu.addEventListener("resize",Ba);j0.addEventListener("change",Ba);const Jv=b_(Fi,Ba);function Kn(){En.clear(),gr=null,gs.sprint==="hold"&&_s(!1),ss.set(0,0),me("stick").firstElementChild.removeAttribute("style"),dr=pr=null,ns=!1,Fa=!1}function nf(){var t;if(Fi)return;const s=Pn.domElement;try{s.requestPointerLock?(t=s.requestPointerLock())==null||t.catch(()=>{Kr=!0}):Kr=!0}catch{Kr=!0}}function dh(s,t){ne=s,rs.home(),Rc.dataset.kind=s;const[e,n,i]={menu:["Подъезд","","Начать игру"],pause:["Пауза","","Продолжить"],dead:["Тишина",t??"Подъезд оставил вас у себя.","Новый забег"],complete:["Рассвет","Слышен город. Дверь на крышу тихо закрылась за вами.","Новый забег"]}[s];me("heading").textContent=e,me("subtitle").textContent=n,Ua.querySelector("span").textContent=i,hh.hidden=!fr||s!=="menu"&&!(s==="dead"&&fr.seed===ao),Rc.hidden=!1,Sr.hidden=!0,hr.hidden=!0}function li(s,t=4){K0.textContent=s,ef=lo+t}function us(s){Gv.classList.toggle("active",s)}function ph(){gn=ba=co=$e=$r=!1,hr.hidden=!0,za=0,document.body.classList.remove("hunting")}function sf(s,t){Kn(),us(!1),dh(s,t),ur.clear(),$t.clearCorridorSounds(),$t.stopBody(),ch.style.opacity="0",ph(),document.pointerLockElement&&document.exitPointerLock()}function ju(s,t){ne="dying",Kn(),Sr.hidden=hr.hidden=!0,wn=null,us(!1),ur.clear(),$t.clearCorridorSounds(),$t.stopBody(),document.pointerLockElement&&document.exitPointerLock();const e=s==="caught"?hs.capture(fh,Ft):an;sn=new Tv(s,ve,t,e),s==="caught"?$t.caught():$t.symptom(s)}function Kv(s){const t=sn,e=t.time;t.time+=s;const n=r=>e<r&&t.time>=r;t.cause==="caught"?(n(.31)&&$t.cry(),n(Y0)&&$t.bite()):n(Ma)&&$t.lastBreath();const i=t.pose(ve);if(ch.style.opacity=String(t.cause==="caught"?.35:.65+.2*Math.sin(t.time*4)),Da.style.opacity=String(1-i),t.done){fh.finish(on);const r={caught:"Контролёр схватил вас.",hunger:"Вы выбились из сил от голода.",thirst:"Вы выбились из сил от жажды."}[t.cause];sn=void 0,sf("dead",r)}}function ka(){ne==="play"&&($t.ambience(!1,0,!1,!1),Kn(),us(!1),$t.stopBody(),dh("pause"),document.pointerLockElement&&document.exitPointerLock())}function mh(s){br=s,$0.setAttribute("aria-pressed",String(s))}function _s(s){Oa=s,cs.setAttribute("aria-pressed",String(s))}function rf(){me("floor-label").textContent=Ue?"ЭТАЖ":"ДВОР",me("number").textContent=Ue?String(Ue).padStart(2,"0"):"—"}function gh(){me("hunger").value=Wn,me("thirst").value=Xn,me("hunger").parentElement.classList.toggle("critical",Wn<=xa),me("thirst").parentElement.classList.toggle("critical",Xn<=xa)}const Ha=Vv(of,$v,jv);function Va(){Ha.sync(Di,Wn,Xn)}function of(s){ne!=="play"||He||mn>0||rn>0||(ne="bag",Kn(),Sr.hidden=!0,document.pointerLockElement&&document.exitPointerLock(),Va(),Ha.show(s),$t.ambience(!1,0,!1,!1),$t.stopBody(),$t.backpack(!0))}function $v(){ne!=="bag"||He||(Ha.hide(),ne="play",Sr.hidden=!1,$t.backpack(!1),nf())}function jv(s){if(ne!=="bag"||He||!Di[s])return;const t=Di[s];({hunger:Wn,thirst:Xn}=X0(Di,s,Wn,Xn)),Na.recover(t==="food"?"hunger":"thirst"),gh(),Va(),$t.found(),li(t==="food"?"Вы поели.":"Вы выпили воду.",2)}function _h(s=null){ne==="dying"||He||rs.page!=="home"||(ve.fov=67,ve.updateProjectionMatrix(),ne!=="pause"&&(ao=(s==null?void 0:s.seed)??crypto.getRandomValues(new Uint32Array(1))[0],Wn=(s==null?void 0:s.hunger)??100,Xn=(s==null?void 0:s.thirst)??100,Di=s?[...s.inventory]:Array(Ei).fill(null),Da.style.removeProperty("opacity"),Na=new q0,lo=Gr=Sa=mn=rn=is=Ti=0,tf.reset(),ur.clear(),Ue=0,wi.hidden=!0,wn=null,ph(),Va(),gh(),mh(!1),_s(!1),s?Ic(s.floor,s):(ne!=="menu"&&Vt.street(),hs.hide(),Ft.x=0,Ft.z=10.65,an=0,mr=-.055,li("Войдите в подъезд.",4))),Kn(),ne="play",Rc.hidden=!0,Sr.hidden=!1,hr.hidden=!$e,rf(),us(mn>0||rn>0),$t.start().catch(()=>{}),Jv(),nf())}function Ic(s,t){ph(),ur.clear(),$t.clearCorridorSounds(),Ti=0,Ue=s,Pc=!!t&&t.layout!==2;const e=E_(ao,s,Pc);Vt.floor(e,ao,s,t==null?void 0:t.searched);const n=e.cells[t?e.safe:e.start],i=!t&&e.safe>=0?n.links.indexOf(e.safe):n.links.findIndex(a=>a>=0),[r,o]=Ai[i];if(Object.assign(Ft,Cn(n)),mr=0,an=Math.atan2(-r,-o),t){for(const h of t.doors){const c=Vt.doors.get(h);c&&Vt.openDoor(c)}const a=Vt.doors.get(e.safe);Vt.openDoor(a),ba=gn=!0,an+=Math.PI}hs.spawn(),mn=.43,us(!0),rf(),li(t?"Сохранение загружено.":s===1?"Фонарик поможет найти лестницу наверх.":"Этаж "+s,4.2)}function Qv(){is=1.4,Kn(),fr={layout:Pc?void 0:2,seed:ao,floor:Ue,hunger:Wn,thirst:Xn,inventory:[...Di],searched:[...Vt.searched],doors:[...Vt.doors.values()].filter(s=>s.open).map(s=>s.cell)};try{localStorage.setItem(J0,JSON.stringify(fr)),li("Вы отдохнули. Игра сохранена.")}catch{li("Вы отдохнули. Сохранение доступно до закрытия страницы.")}$t.safe()}function af(){var s;if(!(ne!=="play"||mn>0||rn>0||is>0||He)){if($e){$e=$r=!1,hr.hidden=!0,$t.latch();return}if(wn){if(wn.kind==="entrance")(s=Vt.entry)!=null&&s.openDoor()&&$t.entry();else if(wn.kind==="door")Vt.openDoor(wn.door),$t.latch();else{const t=wn.fixture;if(t.kind==="couch"){gn&&Qv();return}if(t.kind==="hide"){$e=!0,$r=hs.witnessedHiding(Ft),an+=Math.PI,mr=0,hr.hidden=!1,Kn(),$t.latch(),$r&&li("Контролёр видел, где вы спрятались.",2.1);return}if(t.supply){const e=Di.indexOf(null);if(e<0){li("Нет свободной ячейки.");return}Di[e]=t.supply,Va(),li(va(t.supply)+" в рюкзаке.",2.4),$t.found()}else $t.latch(),li("Пусто.",1.75);Vt.search(t)}wn=null,wi.hidden=!0}}}Ua.addEventListener("click",()=>_h());hh.addEventListener("click",()=>{fr&&_h(fr)});Ri(me("pause"),ka);Ri($0,()=>{ne==="play"&&!He&&mh(!br)});Ri(wi,af);Ri(cs,()=>{gs.sprint==="toggle"&&ne==="play"&&!He&&_s(!Oa)});cs.addEventListener("pointerdown",s=>{gs.sprint!=="hold"||ne!=="play"||He||gr!==null||(gr=s.pointerId,document.pointerLockElement||cs.setPointerCapture(s.pointerId),_s(!0))});function vh(s){s.pointerId===gr&&(gr=null,_s(!1))}cs.addEventListener("pointerup",vh);cs.addEventListener("pointercancel",vh);cs.addEventListener("lostpointercapture",vh);window.addEventListener("keydown",s=>{if(!(He||ne==="dying")){if(ne==="bag")return Ha.key(s);if(ne!=="play"){if(s.repeat||me("screen-guide").open)return;s.code==="Escape"?(s.preventDefault(),rs.page!=="home"?rs.home():ne==="pause"&&_h()):rs.page==="home"&&s.code==="Enter"&&!(s.target instanceof HTMLButtonElement)&&Ua.click();return}if(["KeyW","KeyA","KeyS","KeyD","KeyF","KeyE","Escape"].includes(s.code)&&s.preventDefault(),!s.repeat){if(s.code==="Escape"){ka();return}gs.sprint==="toggle"&&(s.code==="ShiftLeft"||s.code==="ShiftRight")&&!En.has("ShiftLeft")&&!En.has("ShiftRight")&&_s(!Oa),s.code==="KeyE"&&af(),s.code==="KeyF"&&mh(!br);const t=/^Digit([1-6])$/.exec(s.code);if(!s.metaKey&&!s.ctrlKey&&(t||s.code==="KeyI"||s.code==="KeyB")){s.preventDefault(),of(t?Number(t[1])-1:void 0);return}}En.add(s.code)}});window.addEventListener("keyup",s=>En.delete(s.code));document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!Fi?ka():document.pointerLockElement&&ne!=="play"&&document.exitPointerLock()});document.addEventListener("pointerlockerror",()=>{Kr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&ka()});window.addEventListener("blur",Kn);function lf(s,t,e){He||ne!=="play"||mn>0||rn>0||$e||(an-=s*e,mr=Yt.clamp(mr-t*e,-1.43,1.43))}Pn.domElement.addEventListener("pointerdown",()=>{Fa=!0});window.addEventListener("pointerup",()=>{Fa=!1});window.addEventListener("mousemove",s=>{(document.pointerLockElement===Pn.domElement||Kr&&Fa)&&lf(s.movementX,s.movementY,.00235*gs.mouse/100)});const fs=me("stick");function cf(s){const t=fs.getBoundingClientRect(),e=t.width*.4;ss.set((s.clientX-t.left-t.width/2)/e,(s.clientY-t.top-t.height/2)/e).clampLength(0,1);const n=t.width*.25;fs.firstElementChild.style.transform=`translate(${ss.x*n}px,${ss.y*n}px)`}fs.addEventListener("pointerdown",s=>{He||ne!=="play"||dr!==null||(dr=s.pointerId,document.pointerLockElement||fs.setPointerCapture(s.pointerId),cf(s))});fs.addEventListener("pointermove",s=>{s.pointerId===dr&&cf(s)});function tx(s){s.pointerId===dr&&(dr=null,ss.set(0,0),fs.firstElementChild.removeAttribute("style"))}for(const s of["pointerup","pointercancel","lostpointercapture"])fs.addEventListener(s,tx);const Ea=me("look");let Dc=0,Uc=0;Ea.addEventListener("pointerdown",s=>{He||ne!=="play"||s.pointerType==="mouse"||pr!==null||(pr=s.pointerId,document.pointerLockElement||Ea.setPointerCapture(s.pointerId),Dc=s.clientX,Uc=s.clientY)});Ea.addEventListener("pointermove",s=>{s.pointerId===pr&&(lf(s.clientX-Dc,s.clientY-Uc,.005*gs.touch/100),Dc=s.clientX,Uc=s.clientY)});for(const s of["pointerup","pointercancel","lostpointercapture"])Ea.addEventListener(s,t=>{t.pointerId===pr&&(pr=null)});function ex(){var n;if(wn=null,wi.hidden=!0,mn>0||rn>0)return;if($e){wi.hidden=!1,wi.querySelector("span").textContent="Выйти из укрытия";return}ve.getWorldDirection(Jr);let s=1/0,t="";function e(i,r,o,a,h,c=2.18){qs.set(r,o,a).sub(ve.position);const l=qs.length();if(l>c)return;i.kind==="fixture"&&i.fixture.kind==="couch"&&(qs.y=Math.min(0,qs.y+.57));const u=qs.normalize().dot(Jr);if(u<.63)return;const d=gn?(1-u)*12+l*.09:l+(1-u)*2.1;d>=s||(s=d,wn=i,t=h)}if(Ue){const i=Vt.at(Ft.x,Ft.z);for(const r of Vt.doors.values())!r.open&&!r.sealed&&Math.hypot(r.barrier.x-Ft.x,r.barrier.z-Ft.z)<2.4&&Vt.clearLine(Ft,r.barrier,r.cell)&&e({kind:"door",door:r},r.barrier.x,1.43,r.barrier.z,"Открыть дверь");for(const r of Vt.fixtures)!Vt.searched.has(r.id)&&Vt.at(r.x,r.z)===i&&Vt.clearLine(Ft,r,-1,r.kind==="loose"?.32:0)&&e({kind:"fixture",fixture:r},r.x,r.y,r.z,r.label,r.kind==="couch"?2.42:2.15)}else{if((n=Vt.entry)!=null&&n.open)return;e({kind:"entrance"},.16,1.31,.91,"Открыть дверь",2.45),e({kind:"entrance"},-.975,1.38,.94,"Нажать кнопку домофона",1.62)}wn&&(wi.querySelector("span").textContent=t,wi.hidden=!1)}function nx(s){const t=Ft.x,e=Ft.z,n=Number(En.has("KeyW"))-Number(En.has("KeyS"))-ss.y,i=Number(En.has("KeyD"))-Number(En.has("KeyA"))+ss.x,r=Vt.stairPosition(Ft.x,Ft.z),o=Oa||gs.sprint==="hold"&&(En.has("ShiftLeft")||En.has("ShiftRight")),a=(r.y>0?o?2.22:1.64:o?3.6:2.24)*s/Math.max(1,Math.hypot(n,i));Vt.move(Ft,(-Math.sin(an)*n+Math.cos(an)*i)*a,(-Math.cos(an)*n-Math.sin(an)*i)*a),s>0&&(Ci.x=(Ft.x-t)/s,Ci.z=(Ft.z-e)/s);const h=Math.hypot(Ft.x-t,Ft.z-e);ns=o&&h>.008;const c=r.y>.1?.82:ns?1.1:1.23;Gr+=h,Gr>=c&&(Gr-=c,$t.step(ns,r.y>.1)),Sa=Yt.damp(Sa,h>.001?Math.sin(Gr/c*Math.PI*2)*(ns?.045:.018):0,9,s)}function na(s){const t=s.x-Ft.x,e=s.z-Ft.z,n=Math.hypot(t,e);return n>.05?(Math.cos(an)*t-Math.sin(an)*e)/n:0}function ix(s,t){var a;$t.trackCorridor(na);const e=ur.update(s),n=Vt.plan,i=n.cells[t],r=(i==null?void 0:i.kind)==="hall"&&!$e&&!co;if(e&&r){const h=Math.hypot(Ft.x-e.x,Ft.z-e.z)<1.45;h&&(Ti=.23),$t.plasterImpact(na(e),h)}const o=tf.update(s,r,Math.hypot(Ci.x,Ci.z)>.45,br,za);if(o)if(o==="plaster"){let h={...Ft};for(const c of[.56,.33,.16]){const l={x:Ft.x+Ci.x*c,z:Ft.z+Ci.z*c};if(((a=n.cells[Vt.at(l.x,l.z)])==null?void 0:a.kind)==="hall"&&!Vt.solid(l.x,l.z,.39)&&Vt.clearLine(Ft,l)){h=l;break}}ur.drop(h),$t.corridorEvent(o,na(h))}else{const h=i.links.filter(u=>u>=0&&n.cells[u].kind==="hall"),c=h[Math.floor(Math.random()*h.length)],l=Cn(c!==void 0?n.cells[c]:i);$t.corridorEvent(o,na(l)*.83,l)}}function sx(s){const t=Vt.plan,e=Vt.at(Ft.x,Ft.z),n=Vt.doors.get(t.safe),i=e>=0&&e===t.safe;i&&!gn&&(ba=!0,$t.stopBody(),$t.safe()),!i&&ba&&(n!=null&&n.open)&&(n.barrier.hx<n.barrier.hz?Math.abs(Ft.x-n.barrier.x):Math.abs(Ft.z-n.barrier.z))>.39&&(Vt.sealDoor(n.cell),hs.giveSpace(),$t.latch()),gn=i,Vt.animate(s,e),!gn&&Vt.rats.update(lo,Ft,(h,c)=>Vt.clearLine(h,c))&&$t.rat();const r=Vt.stairPosition(Ft.x,Ft.z).y,o=hs.update(s,{...Ft,safe:gn||r>1.4,torch:br,running:ns,concealed:$e&&!$r,torsoY:r+($e?1.21:1.48)});if(co=o.hunting,za=o.threat,document.body.classList.toggle("hunting",co),o.scream&&$t.scream(),o.grabStarted&&$t.grab(),o.caught){ju("caught",r);return}if(ix(s,e),gn)return;Wn=Math.max(0,Wn-s*.205),Xn=Math.max(0,Xn-s*.268);const a=Na.update(s,Wn,Xn,h=>$t.symptom(h));a&&ju(a,Vt.groundHeight(Ft.x,Ft.z)),gh()}function rx(){Vt.street(!0),hs.hide(),ve.position.set(0,1.74,-4.66),ve.lookAt(-.42,1.44,-20),sf("complete")}function ox(s,t){Il=Yt.clamp(Il+(rs.page==="settings"?1:-1)*t/1.32,0,1);const e=Yt.smootherstep(Il,0,1),n=(o,a)=>Yt.lerp(o,a,e),i=Math.sin(s/7150),r=Math.atan(.44*ve.aspect*Math.tan(25*Math.PI/180));ve.fov=n(67,50),ve.position.set(n(-9.45,4.4),n(1.05,1.27),n(7.7,9.6)),ve.rotation.set(n(1.09,.071)+.002*i,n(.025,r-.38)-.17*Math.sin(e*Math.PI)+.005*i,0,"YXZ"),ve.updateProjectionMatrix()}Vt.street();dh("menu");function ua(s){var h,c,l,u;const t=Math.max(0,(s-$u)/1e3),e=Math.min(t,.05);if($u=s,He||ne==="dying"&&document.hidden){$t.ambience(!1,0,!1,!1),requestAnimationFrame(ua);return}if(ne==="bag"){Lc&&(Pn.render(on,ve),Lc=!1),requestAnimationFrame(ua);return}if((ne==="menu"||ne==="play")&&((h=Vt.entry)==null||h.animate(e),(c=Vt.bench)==null||c.animate(e)),ne==="menu")ox(s,Math.min(.18,t));else if(ne==="dying")Kv(Math.min(.1,t));else if(ne==="play"&&(lo+=e,rn>0?(rn=Math.max(0,rn-e),rn||Ic(1)):mn>0?(mn=Math.max(0,mn-e),mn||us(!1)):(ns=!1,Ci.x=Ci.z=0,Ti=Math.max(0,Ti-e),is>0?is=Math.max(0,is-e):$e||nx(e),Ue&&sx(e)),ne==="play")){const d=Vt.stairPosition(Ft.x,Ft.z);if(Ue&&d.complete?($t.latch(),Ue===ga?rx():Ic(Ue+1)):!Ue&&!rn&&Vt.entered(Ft.x,Ft.z)&&(rn=.47,Kn(),us(!0)),Sr.hidden===!1){const f=$e?.29:.49*Math.sin(Math.PI*is/1.4),g=!Ue&&Math.abs(Ft.x)<2.1?.12*(1-Yt.smoothstep(Ft.z,2.5,3)):0;ve.position.set(Ft.x,1.61+g+Vt.stairPosition(Ft.x,Ft.z).y+Sa-f,Ft.z);const _=Ti>0?Math.sin(Ti*47)*Ti*.12:0;ve.rotation.set(mr+_,an,_*.66,"YXZ"),ch.style.opacity=String(Ue&&!gn?Na.sway(ve):0),ex()}lo>ef&&(K0.textContent="")}const n=ne==="play"&&!mn&&!rn,i=Ue===0||ne==="complete";on.background=Ue?i?uh:Yv:qv,Cc.color.copy(on.background),Cc.density=Ue?i?.026:.072:.021,Q0.intensity=Ue?i?.96:gn?.53:.12:.74,ha.intensity=i?0:ne==="dying"?.16:.26,ha.position.copy(ve.position);const r=sn&&sn.cause!=="caught",o=r?Yt.smoothstep(sn.time,1.21,Ma):0;if(ha.intensity+=o*.28,On.intensity=61-53*o,On.visible=br&&(n||!!r)&&!$e,On.visible){if(ve.getWorldDirection(Jr),On.position.copy(ve.position),On.position.y-=.105-.053*o,o){const d=ve.rotation.y+((sn==null?void 0:sn.cause)==="hunger"?.42:-.42);Jr.lerp(qs.set(-Math.sin(d),-.045,-Math.cos(d)),o)}On.target.position.copy(On.position).add(Jr)}const a=!$e&&((u=(l=Vt.plan)==null?void 0:l.cells[Vt.at(Ft.x,Ft.z)])==null?void 0:u.kind)==="hall";$t.ambience(n&&!i,za,co,gn,a),Pn.render(on,ve),(sn==null?void 0:sn.cause)==="caught"&&fh.render(Pn,ve,sn.time),requestAnimationFrame(ua)}requestAnimationFrame(ua);
