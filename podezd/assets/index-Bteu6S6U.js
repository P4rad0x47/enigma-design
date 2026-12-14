var kf=Object.defineProperty;var Hf=(i,t,e)=>t in i?kf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Z=(i,t,e)=>Hf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _c="179",Gf=0,sh=1,Vf=2,Ru=1,Wf=2,Qn=3,Pi=0,qe=1,Xe=2,Ai=0,Bs=1,dl=2,rh=3,oh=4,Xf=5,Xi=100,qf=101,Yf=102,Zf=103,Kf=104,Jf=200,$f=201,jf=202,Qf=203,pl=204,ml=205,t0=206,e0=207,n0=208,i0=209,s0=210,r0=211,o0=212,a0=213,l0=214,gl=0,_l=1,vl=2,Xs=3,xl=4,Ml=5,yl=6,Sl=7,Cu=0,c0=1,h0=2,Ri=0,u0=1,f0=2,d0=3,Pu=4,p0=5,m0=6,g0=7,Lu=300,qs=301,Ys=302,El=303,bl=304,la=306,Zs=1e3,Yi=1001,wl=1002,Ue=1003,_0=1004,no=1005,Nn=1006,wa=1007,ni=1008,kn=1009,Du=1010,Iu=1011,zr=1012,vc=1013,ts=1014,Fn=1015,jr=1016,xc=1017,Mc=1018,kr=1020,Uu=35902,Nu=1021,Fu=1022,bn=1023,Hr=1026,Gr=1027,yc=1028,Sc=1029,Ou=1030,Ec=1031,bc=1033,Ho=33776,Go=33777,Vo=33778,Wo=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Ll=37492,Dl=37496,Il=37808,Ul=37809,Nl=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,kl=37815,Hl=37816,Gl=37817,Vl=37818,Wl=37819,Xl=37820,ql=37821,Xo=36492,Yl=36494,Zl=36495,Bu=36283,Kl=36284,Jl=36285,$l=36286,v0=3200,x0=3201,zu=0,M0=1,vi="",Ce="srgb",Ks="srgb-linear",Jo="linear",oe="srgb",fs=7680,ah=519,y0=512,S0=513,E0=514,ku=515,b0=516,w0=517,T0=518,A0=519,jl=35044,wc=35048,lh="300 es",On=2e3,$o=2001;class or{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ch=1234567;const Lr=Math.PI/180,Js=180/Math.PI;function zn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Tc(i,t){return(i%t+t)%t}function R0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function C0(i,t,e){return i!==t?(e-i)/(t-i):0}function Dr(i,t,e){return(1-e)*i+e*t}function P0(i,t,e,n){return Dr(i,t,1-Math.exp(-e*n))}function L0(i,t=1){return t-Math.abs(Tc(i,t*2)-t)}function D0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function I0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function U0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function N0(i,t){return i+Math.random()*(t-i)}function F0(i){return i*(.5-Math.random())}function O0(i){i!==void 0&&(ch=i);let t=ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function B0(i){return i*Lr}function z0(i){return i*Js}function k0(i){return(i&i-1)===0&&i!==0}function H0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function G0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function V0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Zt={DEG2RAD:Lr,RAD2DEG:Js,generateUUID:zn,clamp:qt,euclideanModulo:Tc,mapLinear:R0,inverseLerp:C0,lerp:Dr,damp:P0,pingpong:L0,smoothstep:D0,smootherstep:I0,randInt:U0,randFloat:N0,randFloatSpread:F0,seededRandom:O0,degToRad:B0,radToDeg:z0,isPowerOfTwo:k0,ceilPowerOfTwo:H0,floorPowerOfTwo:G0,setQuaternionFromProperEuler:V0,normalize:ie,denormalize:En};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const w=Math.sqrt(x),A=Math.atan2(w,p*M);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}const v=a*M;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new L,hh=new rs;class Ht{constructor(t,e,n,s,r,o,a,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],M=s[1],x=s[4],v=s[7],w=s[2],A=s[5],R=s[8];return r[0]=o*_+a*M+l*w,r[3]=o*g+a*x+l*A,r[6]=o*p+a*v+l*R,r[1]=c*_+h*M+u*w,r[4]=c*g+h*x+u*A,r[7]=c*p+h*v+u*R,r[2]=d*_+f*M+m*w,r[5]=d*g+f*x+m*A,r[8]=d*p+f*v+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Aa=new Ht;function Hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function W0(){const i=jo("canvas");return i.style.display="block",i}const uh={};function zs(i){i in uh||(uh[i]=!0,console.warn(i))}function X0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const fh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){const i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Jo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}const jt=q0();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ds;class Y0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=jo("canvas")),ds.width=t.width,ds.height=t.height;const s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Z0=0;class Ac{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ra(s[o].image)):r.push(Ra(s[o]))}else r=Ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Y0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let K0=0;const Ca=new L;class ze extends or{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Yi,s=Yi,r=Nn,o=ni,a=bn,l=kn,c=ze.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=zn(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Lu;ze.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,w=(p+1)/2,A=(h+d)/4,R=(u+_)/4,b=(m+g)/4;return x>v&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=R/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class J0 extends or{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ze(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ac(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends J0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gu extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $0 extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),so.subVectors(this.max,pr),ps.subVectors(t.a,pr),ms.subVectors(t.b,pr),gs.subVectors(t.c,pr),ui.subVectors(ms,ps),fi.subVectors(gs,ms),Ui.subVectors(ps,gs);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ui.z,Ui.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ui.z,0,-Ui.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ui.y,Ui.x,0];return!Pa(e,ps,ms,gs,so)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,ps,ms,gs,so))?!1:(ro.crossVectors(ui,fi),e=[ro.x,ro.y,ro.z],Pa(e,ps,ms,gs,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Xn=[new L,new L,new L,new L,new L,new L,new L,new L],_n=new L,io=new os,ps=new L,ms=new L,gs=new L,ui=new L,fi=new L,Ui=new L,pr=new L,so=new L,ro=new L,Ni=new L;function Pa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ni.fromArray(i,r);const a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const j0=new os,mr=new L,La=new L;class ar{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):j0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);const e=mr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(La)),this.expandByPoint(mr.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const qn=new L,Da=new L,oo=new L,di=new L,Ia=new L,ao=new L,Ua=new L;class Q0{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Da.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Da);const r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),a=di.dot(this.direction),l=-di.dot(oo),c=di.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Da).addScaledVector(oo,d),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){Ia.subVectors(e,t),ao.subVectors(n,t),Ua.crossVectors(Ia,ao);let o=this.direction.dot(Ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);const l=a*this.direction.dot(ao.crossVectors(di,ao));if(l<0)return null;const c=a*this.direction.dot(Ia.cross(di));if(c<0||l+c>o)return null;const h=-a*di.dot(Ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,g){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),pi.crossVectors(n,tn),pi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),pi.crossVectors(n,tn)),pi.normalize(),lo.crossVectors(tn,pi),s[0]=pi.x,s[4]=lo.x,s[8]=tn.x,s[1]=pi.y,s[5]=lo.y,s[9]=tn.y,s[2]=pi.z,s[6]=lo.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],x=n[7],v=n[11],w=n[15],A=s[0],R=s[4],b=s[8],y=s[12],S=s[1],C=s[5],z=s[9],k=s[13],V=s[2],K=s[6],D=s[10],N=s[14],U=s[3],$=s[7],X=s[11],Q=s[15];return r[0]=o*A+a*S+l*V+c*U,r[4]=o*R+a*C+l*K+c*$,r[8]=o*b+a*z+l*D+c*X,r[12]=o*y+a*k+l*N+c*Q,r[1]=h*A+u*S+d*V+f*U,r[5]=h*R+u*C+d*K+f*$,r[9]=h*b+u*z+d*D+f*X,r[13]=h*y+u*k+d*N+f*Q,r[2]=m*A+_*S+g*V+p*U,r[6]=m*R+_*C+g*K+p*$,r[10]=m*b+_*z+g*D+p*X,r[14]=m*y+_*k+g*N+p*Q,r[3]=M*A+x*S+v*V+w*U,r[7]=M*R+x*C+v*K+w*$,r[11]=M*b+x*z+v*D+w*X,r[15]=M*y+x*k+v*N+w*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,x=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,v=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,w=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,A=e*M+n*x+s*v+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=M*R,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*R,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*p+n*l*p)*R,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*R,t[4]=x*R,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*R,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*R,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*R,t[8]=v*R,t[9]=(m*u*r-h*_*r-m*n*f+e*_*f+h*n*p-e*u*p)*R,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*R,t[12]=w*R,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*R,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*g-e*a*g)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,M=l*c,x=l*h,v=l*u,w=n.x,A=n.y,R=n.z;return s[0]=(1-(_+p))*w,s[1]=(f+v)*w,s[2]=(m-x)*w,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(g+M)*A,s[7]=0,s[8]=(m+x)*R,s[9]=(g-M)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=_s.set(s[0],s[1],s[2]).length();const o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const c=1/r,h=1/o,u=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=On,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===On)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===$o)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===On)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===$o)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _s=new L,vn=new le,td=new L(0,0,0),ed=new L(1,1,1),pi=new L,lo=new L,tn=new L,ph=new le,mh=new rs;class wn{constructor(t=0,e=0,n=0,s=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class Vu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nd=0;const gh=new L,vs=new rs,Yn=new le,co=new L,gr=new L,id=new L,sd=new rs,_h=new L(1,0,0),vh=new L(0,1,0),xh=new L(0,0,1),Mh={type:"added"},rd={type:"removed"},xs={type:"childadded",child:null},Na={type:"childremoved",child:null};class de extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new L,e=new wn,n=new rs,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Ht}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(gr,co,this.up):Yn.lookAt(co,gr,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(Yn),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rd),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}de.DEFAULT_UP=new L(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new L,Zn=new L,Fa=new L,Kn=new L,Ms=new L,ys=new L,yh=new L,Oa=new L,Ba=new L,za=new L,ka=new ae,Ha=new ae,Ga=new ae;class un{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Zn.subVectors(n,e),Fa.subVectors(t,e);const o=xn.dot(xn),a=xn.dot(Zn),l=xn.dot(Fa),c=Zn.dot(Zn),h=Zn.dot(Fa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ka.setScalar(0),Ha.setScalar(0),Ga.setScalar(0),ka.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),Ga.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(Ha,r.y),o.addScaledVector(Ga,r.z),o}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Zn.subVectors(t,e),xn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),xn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ms.subVectors(s,n),ys.subVectors(r,n),Oa.subVectors(t,n);const l=Ms.dot(Oa),c=ys.dot(Oa);if(l<=0&&c<=0)return e.copy(n);Ba.subVectors(t,s);const h=Ms.dot(Ba),u=ys.dot(Ba);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ms,o);za.subVectors(t,r);const f=Ms.dot(za),m=ys.dot(za);if(m>=0&&f<=m)return e.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ys,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return yh.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(yh,a);const p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ms,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Tc(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Va(o,r,t+1/3),this.g=Va(o,r,t),this.b=Va(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=Wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return jt.workingToColorSpace(Oe.copy(this),t),Math.round(qt(Oe.r*255,0,255))*65536+Math.round(qt(Oe.g*255,0,255))*256+Math.round(qt(Oe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ce){jt.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(ho);const n=Dr(mi.h,ho.h,e),s=Dr(mi.s,ho.s,e),r=Dr(mi.l,ho.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new zt;zt.NAMES=Wu;let od=0;class lr extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Bs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pl&&(n.blendSrc=this.blendSrc),this.blendDst!==ml&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Tn extends lr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new L,uo=new ct;let ad=0;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jl&&(t.usage=this.usage),t}}class Xu extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qu extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ld=0;const on=new le,Wa=new de,Ss=new L,en=new os,_r=new os,Ie=new L;class Ae extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?qu:Xu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(en.min,_r.min),en.expandByPoint(Ie),Ie.addVectors(en.max,_r.max),en.expandByPoint(Ie)):(en.expandByPoint(_r.min),en.expandByPoint(_r.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(t,c),Ie.add(Ss)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<n.count;b++)a[b]=new L,l[b]=new L;const c=new L,h=new L,u=new L,d=new ct,f=new ct,m=new ct,_=new L,g=new L;function p(b,y,S){c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,b),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[b].add(_),a[y].add(_),a[S].add(_),l[b].add(g),l[y].add(g),l[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let b=0,y=M.length;b<y;++b){const S=M[b],C=S.start,z=S.count;for(let k=C,V=C+z;k<V;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new L,v=new L,w=new L,A=new L;function R(b){w.fromBufferAttribute(s,b),A.copy(w);const y=a[b];x.copy(y),x.sub(w.multiplyScalar(w.dot(y))).normalize(),v.crossVectors(A,y);const C=v.dot(l[b])<0?-1:1;o.setXYZW(b,x.x,x.y,x.z,C)}for(let b=0,y=M.length;b<y;++b){const S=M[b],C=S.start,z=S.count;for(let k=C,V=C+z;k<V;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new le,Fi=new Q0,fo=new ar,Eh=new L,po=new L,mo=new L,go=new L,Xa=new L,_o=new L,bh=new L,vo=new L;class Vt extends de{constructor(t=new Ae,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Xa.fromBufferAttribute(u,t),o?_o.addScaledVector(Xa,h):_o.addScaledVector(Xa.sub(e),h))}e.add(_o)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(fo.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(fo,Eh)===null||Fi.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,w=x;v<w;v+=3){const A=a.getX(v),R=a.getX(v+1),b=a.getX(v+2);s=xo(this,p,t,n,c,h,u,A,R,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);s=xo(this,o,t,n,c,h,u,M,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,w=x;v<w;v+=3){const A=v,R=v+1,b=v+2;s=xo(this,p,t,n,c,h,u,A,R,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=g,x=g+1,v=g+2;s=xo(this,o,t,n,c,h,u,M,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function cd(i,t,e,n,s,r,o,a){let l;if(t.side===qe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Pi,a),l===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:i}}function xo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,po),i.getVertexPosition(l,mo),i.getVertexPosition(c,go);const h=cd(i,t,e,n,po,mo,go,bh);if(h){const u=new L;un.getBarycoord(bh,po,mo,go,u),s&&(h.uv=un.getInterpolatedAttribute(s,a,l,c,u,new ct)),r&&(h.uv1=un.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=un.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};un.getNormal(po,mo,go,d.normal),h.face=d,h.barycoord=u}return h}class ci extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function m(_,g,p,M,x,v,w,A,R,b,y){const S=v/R,C=w/b,z=v/2,k=w/2,V=A/2,K=R+1,D=b+1;let N=0,U=0;const $=new L;for(let X=0;X<D;X++){const Q=X*C-k;for(let nt=0;nt<K;nt++){const Dt=nt*S-z;$[_]=Dt*M,$[g]=Q*x,$[p]=V,c.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[p]=A>0?1:-1,h.push($.x,$.y,$.z),u.push(nt/R),u.push(1-X/b),N+=1}}for(let X=0;X<b;X++)for(let Q=0;Q<R;Q++){const nt=d+Q+K*X,Dt=d+Q+K*(X+1),bt=d+(Q+1)+K*(X+1),Y=d+(Q+1)+K*X;l.push(nt,Dt,Y),l.push(Dt,bt,Y),U+=6}a.addGroup(f,U,y),f+=U,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $s(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=$s(i[e]);for(const s in n)t[s]=n[s]}return t}function hd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const ud={clone:$s,merge:We};var fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends lr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zu extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new L,wh=new ct,Th=new ct;class Je extends Zu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,wh,Th),e.subVectors(Th,wh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Es=-90,bs=1;class pd extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(Es,bs,t,e);s.layers=this.layers,this.add(s);const r=new Je(Es,bs,t,e);r.layers=this.layers,this.add(r);const o=new Je(Es,bs,t,e);o.layers=this.layers,this.add(o);const a=new Je(Es,bs,t,e);a.layers=this.layers,this.add(a);const l=new Je(Es,bs,t,e);l.layers=this.layers,this.add(l);const c=new Je(Es,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ku extends ze{constructor(t=[],e=qs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class md extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ku(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Ai});r.uniforms.tEquirect.value=e;const o=new Vt(s,r),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=Nn),new pd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class me extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gd={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Rc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new Rc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _d extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new L;class Qo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ju extends lr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ws;const vr=new L,Ts=new L,As=new L,Rs=new ct,xr=new ct,$u=new le,Mo=new L,Mr=new L,yo=new L,Ah=new ct,Ya=new ct,Rh=new ct;class ju extends de{constructor(t=new Ju){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vd(e,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Qo(n,3,0,!1)),ws.setAttribute("uv",new Qo(n,2,3,!1))}this.geometry=ws,this.material=t,this.center=new ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),$u.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-As.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;So(Mo.set(-.5,-.5,0),As,o,Ts,s,r),So(Mr.set(.5,-.5,0),As,o,Ts,s,r),So(yo.set(.5,.5,0),As,o,Ts,s,r),Ah.set(0,0),Ya.set(1,0),Rh.set(1,1);let a=t.ray.intersectTriangle(Mo,Mr,yo,!1,vr);if(a===null&&(So(Mr.set(-.5,.5,0),As,o,Ts,s,r),Ya.set(0,1),a=t.ray.intersectTriangle(Mo,yo,Mr,!1,vr),a===null))return;const l=t.ray.origin.distanceTo(vr);l<t.near||l>t.far||e.push({distance:l,point:vr.clone(),uv:un.getInterpolation(vr,Mo,Mr,yo,Ah,Ya,Rh,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function So(i,t,e,n,s,r){Rs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Rs.x-s*Rs.y,xr.y=s*Rs.x+r*Rs.y):xr.copy(Rs),i.copy(t),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4($u)}class Cc extends ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ue,h=Ue,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ch extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cs=new le,Ph=new le,Eo=[],Lh=new os,xd=new le,yr=new Vt,Sr=new ar;class li extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ch(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),Lh.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Lh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),Sr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Ph.multiplyMatrices(n,Cs),yr.matrixWorld=Ph,yr.raycast(t,Eo);for(let o=0,a=Eo.length;o<a;o++){const l=Eo[o];l.instanceId=r,l.object=this,e.push(l)}Eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ch(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(s*this.count),s,this.count,yc,Fn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Za=new L,Md=new L,yd=new Ht;class Hi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Za.subVectors(n,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yd.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new ar,Sd=new ct(.5,.5),bo=new L;class Pc{constructor(t=new Hi,e=new Hi,n=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],M=r[12],x=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,p-m,w-M).normalize(),s[1].setComponents(c+o,f+h,p+m,w+M).normalize(),s[2].setComponents(c+a,f+u,p+_,w+x).normalize(),s[3].setComponents(c-a,f-u,p-_,w-x).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,p-g,w-v).normalize();else if(s[4].setComponents(c-l,f-d,p-g,w-v).normalize(),e===On)s[5].setComponents(c+l,f+d,p+g,w+v).normalize();else if(e===$o)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);const e=Sd.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class as extends ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qu extends ze{constructor(t,e,n=ts,s,r,o,a=Ue,l=Ue,c,h=Hr,u=1){if(h!==Hr&&h!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ac(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ca extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ri extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function M(){const v=new L,w=new L;let A=0;const R=(e-t)/n;for(let b=0;b<=r;b++){const y=[],S=b/r,C=S*(e-t)+t;for(let z=0;z<=s;z++){const k=z/s,V=k*l+a,K=Math.sin(V),D=Math.cos(V);w.x=C*K,w.y=-S*n+g,w.z=C*D,u.push(w.x,w.y,w.z),v.set(K,R,D).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-S),y.push(m++)}_.push(y)}for(let b=0;b<s;b++)for(let y=0;y<r;y++){const S=_[y][b],C=_[y+1][b],z=_[y+1][b+1],k=_[y][b+1];(t>0||y!==0)&&(h.push(S,C,k),A+=3),(e>0||y!==r-1)&&(h.push(C,z,k),A+=3)}c.addGroup(p,A,0),p+=A}function x(v){const w=m,A=new ct,R=new L;let b=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;const C=m;for(let z=0;z<=s;z++){const V=z/s*l+a,K=Math.cos(V),D=Math.sin(V);R.x=y*D,R.y=g*S,R.z=y*K,u.push(R.x,R.y,R.z),d.push(0,S,0),A.x=K*.5+.5,A.y=D*.5*S+.5,f.push(A.x,A.y),m++}for(let z=0;z<s;z++){const k=w+z,V=C+z;v===!0?h.push(V,V+1,k):h.push(V+1,V,k),b+=3}c.addGroup(p,b,v===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ha extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new L,v=new L,w=new L;for(let A=0;A<e.length;A+=3)f(e[A+0],x),f(e[A+1],v),f(e[A+2],w),l(x,v,w,M)}function l(M,x,v,w){const A=w+1,R=[];for(let b=0;b<=A;b++){R[b]=[];const y=M.clone().lerp(v,b/A),S=x.clone().lerp(v,b/A),C=A-b;for(let z=0;z<=C;z++)z===0&&b===A?R[b][z]=y:R[b][z]=y.clone().lerp(S,z/C)}for(let b=0;b<A;b++)for(let y=0;y<2*(A-b)-1;y++){const S=Math.floor(y/2);y%2===0?(d(R[b][S+1]),d(R[b+1][S]),d(R[b][S])):(d(R[b][S+1]),d(R[b+1][S+1]),d(R[b+1][S]))}}function c(M){const x=new L;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const M=new L;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=g(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;o.push(v,1-w)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){const x=o[M+0],v=o[M+2],w=o[M+4],A=Math.max(x,v,w),R=Math.min(x,v,w);A>.9&&R<.1&&(x<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function m(){const M=new L,x=new L,v=new L,w=new L,A=new ct,R=new ct,b=new ct;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),b.set(o[S+4],o[S+5]),w.copy(M).add(x).add(v).divideScalar(3);const C=g(w);_(A,S+0,M,C),_(R,S+2,x,C),_(b,S+4,v,C)}}function _(M,x,v,w){w<0&&M.x===1&&(o[x]=M.x-1),v.x===0&&v.z===0&&(o[x]=w/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ha(t.vertices,t.indices,t.radius,t.details)}}class Lc extends ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lc(t.radius,t.detail)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,l=new le;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dc extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ed extends Dc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ic(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const wo=new L,Ka=new Ic,Ja=new Ic,$a=new Ic;class Uc extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wo.subVectors(s[0],s[1]).add(s[0]),c=wo);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Ka.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),Ja.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),$a.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ja.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),$a.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ka.calc(l),Ja.calc(l),$a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function bd(i,t){const e=1-i;return e*e*t}function wd(i,t){return 2*(1-i)*i*t}function Td(i,t){return i*i*t}function Ir(i,t,e,n){return bd(i,t)+wd(i,e)+Td(i,n)}function Ad(i,t){const e=1-i;return e*e*e*t}function Rd(i,t){const e=1-i;return 3*e*e*i*t}function Cd(i,t){return 3*(1-i)*i*i*t}function Pd(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return Ad(i,t)+Rd(i,e)+Cd(i,n)+Pd(i,s)}class tf extends Vn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ld extends Vn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y),Ur(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ef extends Vn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dd extends Vn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nf extends Vn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,s.x,r.x,o.x),Ir(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sf extends Vn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,s.x,r.x,o.x),Ir(t,s.y,r.y,o.y),Ir(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rf extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dh(a,l.x,c.x,h.x,u.x),Dh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Ql=Object.freeze({__proto__:null,ArcCurve:Ed,CatmullRomCurve3:Uc,CubicBezierCurve:tf,CubicBezierCurve3:Ld,EllipseCurve:Dc,LineCurve:ef,LineCurve3:Dd,QuadraticBezierCurve:nf,QuadraticBezierCurve3:sf,SplineCurve:rf});class Id extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ql[s.type]().fromJSON(s))}return this}}class Ih extends Id{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ef(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new nf(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new tf(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Dc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nc extends Ih{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ih().fromJSON(s))}return this}}function Ud(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=of(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=zd(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Vr(r,o,e,a,l,c,0),o}function of(i,t,e,n,s){let r;if(s===Jd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Uh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Uh(o/n|0,i[o],i[o+1],r);return r&&js(r,r.next)&&(Xr(r),r=r.next),r}function ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(js(e,e.next)||xe(e.prev,e,e.next)===0)){if(Xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Wd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Fd(i,n,s,r):Nd(i)){t.push(l.i,i.i,c.i),Xr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Od(ns(i),t),Vr(i,t,e,n,s,r,2)):o===2&&Bd(i,t,e,n,s,r):Vr(ns(i),t,e,n,s,r,1);break}}}function Nd(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Rr(s,a,r,l,o,c,m.x,m.y)&&xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),_=Math.max(a,l,c),g=Math.max(h,u,d),p=tc(f,m,t,e,n),M=tc(_,g,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Rr(a,h,l,u,c,d,x.x,x.y)&&xe(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Rr(a,h,l,u,c,d,v.x,v.y)&&xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Rr(a,h,l,u,c,d,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Rr(a,h,l,u,c,d,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Od(i,t){let e=i;do{const n=e.prev,s=e.next.next;!js(n,s)&&lf(n,e,e.next,s)&&Wr(n,s)&&Wr(s,n)&&(t.push(n.i,e.i,s.i),Xr(e),Xr(e.next),e=i=s),e=e.next}while(e!==i);return ns(e)}function Bd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yd(o,a)){let l=cf(o,a);o=ns(o,o.next),l=ns(l,l.next),Vr(o,t,e,n,s,r,0),Vr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=of(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(qd(c))}s.sort(kd);for(let r=0;r<s.length;r++)e=Hd(s[r],e);return e}function kd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hd(i,t){const e=Gd(i,t);if(!e)return t;const n=cf(e,i);return ns(n,n.next),ns(e,e.next)}function Gd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(js(i,e))return e;do{if(js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&af(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Wr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Vd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Vd(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function Wd(i,t,e,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xd(s)}function Xd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function af(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Rr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&af(i,t,e,n,s,r,o,a)}function Yd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zd(i,t)&&(Wr(i,t)&&Wr(t,i)&&Kd(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||js(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function js(i,t){return i.x===t.x&&i.y===t.y}function lf(i,t,e,n){const s=Ao(xe(i,t,e)),r=Ao(xe(i,t,n)),o=Ao(xe(e,n,i)),a=Ao(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&To(i,e,t)||r===0&&To(i,n,t)||o===0&&To(e,i,n)||a===0&&To(e,t,n))}function To(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ao(i){return i>0?1:i<0?-1:0}function Zd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wr(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Kd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cf(i,t){const e=ec(i.i,i.x,i.y),n=ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uh(i,t,e,n){const s=ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class $d{static triangulate(t,e,n=2){return Ud(t,e,n)}}class Hs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Hs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Nh(t),Fh(n,t);let o=t.length;e.forEach(Nh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Fh(n,e[l]);const a=$d.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Nh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ua extends ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ua(t.radius,t.detail)}}class Fc extends Ae{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,d=new ct,f=new L,m=new L,_=new L;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let M=0;M<=e;M++){const x=n+M*h*s,v=Math.sin(x),w=Math.cos(x);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*v,u.y=t[A].y,u.z=t[A].x*w,o.push(u.x,u.y,u.z),d.x=M/e,d.y=A/(t.length-1),a.push(d.x,d.y);const R=l[3*A+0]*v,b=l[3*A+1],y=l[3*A+0]*w;c.push(R,b,y)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const v=x+M*t.length,w=v,A=v+t.length,R=v+t.length+1,b=v+1;r.push(w,A,b),r.push(R,b,A)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.points,t.segments,t.phiStart,t.phiLength)}}class oi extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const M=p*d-o;for(let x=0;x<c;x++){const v=x*u-r;m.push(v,-M,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const x=M+c*p,v=M+c*(p+1),w=M+1+c*(p+1),A=M+1+c*p;f.push(x,v,A),f.push(v,w,A)}this.setIndex(f),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.widthSegments,t.heightSegments)}}class fa extends Ae{constructor(t=new Nc([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function c(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const m=d.holes;Hs.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];Hs.isClockWise(M)===!0&&(m[g]=M.reverse())}const _=Hs.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];f=f.concat(M)}for(let g=0,p=f.length;g<p;g++){const M=f[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,p=_.length;g<p;g++){const M=_[g],x=M[0]+u,v=M[1]+u,w=M[2]+u;n.push(x,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return jd(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new fa(n,t.curveSegments)}}function jd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ls extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const A=w/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(A+v,1-x),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=h[p][M+1],v=h[p][M],w=h[p+1][M],A=h[p+1][M+1];(p!==0||o>0)&&f.push(x,v,A),(p!==n-1||l<Math.PI)&&f.push(v,w,A)}this.setIndex(f),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cr extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;o.push(_,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class da extends Ae{constructor(t=new sf(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new ct;let h=new L;const u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function _(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),M(),p()}function g(x){h=t.getPointAt(x/e,h);const v=o.normals[x],w=o.binormals[x];for(let A=0;A<=s;A++){const R=A/s*Math.PI*2,b=Math.sin(R),y=-Math.cos(R);l.x=y*v.x+b*w.x,l.y=y*v.y+b*w.y,l.z=y*v.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const w=(s+1)*(x-1)+(v-1),A=(s+1)*x+(v-1),R=(s+1)*x+v,b=(s+1)*(x-1)+v;m.push(w,A,b),m.push(A,R,b)}}function M(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)c.x=x/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new da(new Ql[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ye extends lr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zu,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qd extends lr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tp extends lr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Oc extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ep extends Oc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ja=new le,Oh=new L,Bh=new L;class hf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pc,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),Bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bh),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class np extends hf{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Bc extends Oc{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new np}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const zh=new le,Er=new L,Qa=new L;class ip extends hf{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(t.matrixWorld),n.position.copy(Er),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),s.makeTranslation(-Er.x,-Er.y,-Er.z),zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh,n.coordinateSystem,n.reversedDepth)}}class Zi extends Oc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ip}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sp extends Zu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rp extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function kh(i,t,e,n){const s=op(n);switch(e){case Nu:return i*t;case yc:return i*t/s.components*s.byteLength;case Sc:return i*t/s.components*s.byteLength;case Ou:return i*t*2/s.components*s.byteLength;case Ec:return i*t*2/s.components*s.byteLength;case Fu:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case bc:return i*t*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xo:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bu:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function op(i){switch(i){case kn:case Du:return{byteLength:1,components:1};case zr:case Iu:case jr:return{byteLength:2,components:1};case xc:case Mc:return{byteLength:2,components:4};case ts:case vc:case Fn:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ap(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Sp=`#ifdef USE_BUMPMAP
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lp=`#define PI 3.141592653589793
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
} // validated`,Dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,Jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,om=`struct PhysicalMaterial {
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
}`,am=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,E1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,D1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,U1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:fp,alphatest_pars_fragment:dp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:_p,begin_vertex:vp,beginnormal_vertex:xp,bsdfs:Mp,iridescence_fragment:yp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Tp,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Pp,common:Lp,cube_uv_reflection_fragment:Dp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Up,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:zp,envmap_fragment:kp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Gp,envmap_pars_vertex:Vp,envmap_physical_pars_fragment:tm,envmap_vertex:Wp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:Jp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:jp,lights_pars_begin:Qp,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:om,lights_fragment_begin:am,lights_fragment_maps:lm,lights_fragment_end:cm,logdepthbuf_fragment:hm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:dm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:_m,metalnessmap_fragment:vm,metalnessmap_pars_fragment:xm,morphinstance_vertex:Mm,morphcolor_vertex:ym,morphnormal_vertex:Sm,morphtarget_pars_vertex:Em,morphtarget_vertex:bm,normal_fragment_begin:wm,normal_fragment_maps:Tm,normal_pars_fragment:Am,normal_pars_vertex:Rm,normal_vertex:Cm,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Um,opaque_fragment:Nm,packing:Fm,premultiplied_alpha_fragment:Om,project_vertex:Bm,dithering_fragment:zm,dithering_pars_fragment:km,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Wm,shadowmap_vertex:Xm,shadowmask_pars_fragment:qm,skinbase_vertex:Ym,skinning_pars_vertex:Zm,skinning_vertex:Km,skinnormal_vertex:Jm,specularmap_fragment:$m,specularmap_pars_fragment:jm,tonemapping_fragment:Qm,tonemapping_pars_fragment:t1,transmission_fragment:e1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:o1,background_vert:a1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distanceRGBA_vert:m1,distanceRGBA_frag:g1,equirect_vert:_1,equirect_frag:v1,linedashed_vert:x1,linedashed_frag:M1,meshbasic_vert:y1,meshbasic_frag:S1,meshlambert_vert:E1,meshlambert_frag:b1,meshmatcap_vert:w1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:P1,meshphysical_vert:L1,meshphysical_frag:D1,meshtoon_vert:I1,meshtoon_frag:U1,points_vert:N1,points_frag:F1,shadow_vert:O1,shadow_frag:B1,sprite_vert:z1,sprite_frag:k1},ut={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Dn={basic:{uniforms:We([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:We([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new zt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:We([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:We([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:We([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new zt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:We([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:We([ut.points,ut.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:We([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:We([ut.common,ut.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:We([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:We([ut.sprite,ut.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:We([ut.common,ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:We([ut.lights,ut.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Dn.physical={uniforms:We([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const Ro={r:0,b:0,g:0},Bi=new wn,H1=new le;function G1(i,t,e,n,s,r,o){const a=new zt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const w=m(x);w===null?p(a,l):w&&w.isColor&&(p(w,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,v){const w=m(v);w&&(w.isCubeTexture||w.mapping===la)?(h===void 0&&(h=new Vt(new ci(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:$s(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bi.copy(v.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(Bi)),h.material.toneMapped=jt.getTransfer(w.colorSpace)!==oe,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Vt(new oi(2,2),new Hn({name:"BackgroundMaterial",uniforms:$s(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=jt.getTransfer(w.colorSpace)!==oe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(Ro,Yu(i)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:g,dispose:M}}function V1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(S,C,z,k,V){let K=!1;const D=u(k,z,C);r!==D&&(r=D,c(r.object)),K=f(S,k,z,V),K&&m(S,k,z,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(S,C,z,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,C,z){const k=z.wireframe===!0;let V=n[S.id];V===void 0&&(V={},n[S.id]=V);let K=V[C.id];K===void 0&&(K={},V[C.id]=K);let D=K[k];return D===void 0&&(D=d(l()),K[k]=D),D}function d(S){const C=[],z=[],k=[];for(let V=0;V<e;V++)C[V]=0,z[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,C,z,k){const V=r.attributes,K=C.attributes;let D=0;const N=z.getAttributes();for(const U in N)if(N[U].location>=0){const X=V[U];let Q=K[U];if(Q===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;D++}return r.attributesNum!==D||r.index!==k}function m(S,C,z,k){const V={},K=C.attributes;let D=0;const N=z.getAttributes();for(const U in N)if(N[U].location>=0){let X=K[U];X===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(X=S.instanceColor));const Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),V[U]=Q,D++}r.attributes=V,r.attributesNum=D,r.index=k}function _(){const S=r.newAttributes;for(let C=0,z=S.length;C<z;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const z=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;z[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),V[S]!==C&&(i.vertexAttribDivisor(S,C),V[S]=C)}function M(){const S=r.newAttributes,C=r.enabledAttributes;for(let z=0,k=C.length;z<k;z++)C[z]!==S[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function x(S,C,z,k,V,K,D){D===!0?i.vertexAttribIPointer(S,C,z,V,K):i.vertexAttribPointer(S,C,z,k,V,K)}function v(S,C,z,k){_();const V=k.attributes,K=z.getAttributes(),D=C.defaultAttributeValues;for(const N in K){const U=K[N];if(U.location>=0){let $=V[N];if($===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const X=$.normalized,Q=$.itemSize,nt=t.get($);if(nt===void 0)continue;const Dt=nt.buffer,bt=nt.type,Y=nt.bytesPerElement,ht=bt===i.INT||bt===i.UNSIGNED_INT||$.gpuType===vc;if($.isInterleavedBufferAttribute){const ot=$.data,Tt=ot.stride,At=$.offset;if(ot.isInstancedInterleavedBuffer){for(let Ft=0;Ft<U.locationSize;Ft++)p(U.location+Ft,ot.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<U.locationSize;Ft++)g(U.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Ft=0;Ft<U.locationSize;Ft++)x(U.location+Ft,Q/U.locationSize,bt,X,Tt*Y,(At+Q/U.locationSize*Ft)*Y,ht)}else{if($.isInstancedBufferAttribute){for(let ot=0;ot<U.locationSize;ot++)p(U.location+ot,$.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ot=0;ot<U.locationSize;ot++)g(U.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let ot=0;ot<U.locationSize;ot++)x(U.location+ot,Q/U.locationSize,bt,X,Q*Y,Q/U.locationSize*ot*Y,ht)}}else if(D!==void 0){const X=D[N];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}M()}function w(){b();for(const S in n){const C=n[S];for(const z in C){const k=C[z];for(const V in k)h(k[V].object),delete k[V];delete C[z]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const z in C){const k=C[z];for(const V in k)h(k[V].object),delete k[V];delete C[z]}delete n[S.id]}function R(S){for(const C in n){const z=n[C];if(z[S.id]===void 0)continue;const k=z[S.id];for(const V in k)h(k[V].object),delete k[V];delete z[S.id]}}function b(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function W1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function X1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const b=R===jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==kn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Fn&&!b)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function q1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Hi,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,x=M*4;let v=p.clippingState||null;l.value=v,v=h(m,d,x,f);for(let w=0;w!==x;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Y1(i){let t=new WeakMap;function e(o,a){return a===El?o.mapping=qs:a===bl&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===El||a===bl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new md(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Os=4,Hh=[.125,.215,.35,.446,.526,.582],qi=20,tl=new sp,Gh=new zt;let el=null,nl=0,il=0,sl=!1;const Gi=(1+Math.sqrt(5))/2,Ps=1/Gi,Vh=[new L(-Gi,Ps,0),new L(Gi,Ps,0),new L(-Ps,0,Gi),new L(Ps,0,Gi),new L(0,Gi,-Ps),new L(0,Gi,Ps),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Z1=new L;class Wh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Z1}=r;el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,Co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:jr,format:bn,colorSpace:Ks,depthBuffer:!1},s=Xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K1(r)),this._blurMaterial=J1(r,t,e)}return s}_compileMaterial(t){const e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,n,s,r){const l=new Je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Gh),u.toneMapping=Ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Tn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new Vt(new ci,_);let p=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(Gh),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const w=this._cubeSize;Co(s,v*w,x>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Co(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,tl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vh[(s-r-1)%Vh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Vt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):qi;g>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qi}`);const p=[];let M=0;for(let R=0;R<qi;++R){const b=R/_,y=Math.exp(-b*b/2);p.push(y),R===0?M+=y:R<g&&(M+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const v=this._sizeLods[s],w=3*v*(s>x-Os?s-x+Os:0),A=4*(this._cubeSize-v);Co(e,w,A,3*v,2*v),l.setRenderTarget(e),l.render(u,tl)}}function K1(i){const t=[],e=[],n=[];let s=i;const r=i-Os+1+Hh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Os?l=Hh[o-i+Os-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,b=A>2?0:-1,y=[R,b,0,R+2/3,b,0,R+2/3,b+1,0,R,b,0,R+2/3,b+1,0,R,b+1,0];M.set(y,_*m*A),x.set(d,g*m*A);const S=[A,A,A,A,A,A];v.set(S,p*m*A)}const w=new Ae;w.setAttribute("position",new Ye(M,_)),w.setAttribute("uv",new Ye(x,g)),w.setAttribute("faceIndex",new Ye(v,p)),t.push(w),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xh(i,t,e){const n=new es(i,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Co(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function J1(i,t,e){const n=new Float32Array(qi),s=new L(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function qh(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Yh(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function $1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===El||l===bl,h=l===qs||l===Ys;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Wh(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Wh(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function j1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Q1(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){const w=M[x+0],A=M[x+1],R=M[x+2];d.push(w,A,A,R,R,w)}}else if(m!==void 0){const M=m.array;_=m.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const w=x+0,A=x+1,R=x+2;d.push(w,A,A,R,R,w)}}else return;const g=new(Hu(d)?qu:Xu)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function tg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function eg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ng(i,t,e){const n=new WeakMap,s=new ae;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let w=a.attributes.position.count*v,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const R=new Float32Array(w*A*4*u),b=new Gu(R,w,A,u);b.type=Fn,b.needsUpdate=!0;const y=v*4;for(let C=0;C<u;C++){const z=p[C],k=M[C],V=x[C],K=w*A*4*C;for(let D=0;D<z.count;D++){const N=D*y;m===!0&&(s.fromBufferAttribute(z,D),R[K+N+0]=s.x,R[K+N+1]=s.y,R[K+N+2]=s.z,R[K+N+3]=0),_===!0&&(s.fromBufferAttribute(k,D),R[K+N+4]=s.x,R[K+N+5]=s.y,R[K+N+6]=s.z,R[K+N+7]=0),g===!0&&(s.fromBufferAttribute(V,D),R[K+N+8]=s.x,R[K+N+9]=s.y,R[K+N+10]=s.z,R[K+N+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new ct(w,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ig(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const ff=new ze,Zh=new Qu(1,1),df=new Gu,pf=new $0,mf=new Ku,Kh=[],Jh=[],$h=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function hr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Kh[s];if(r===void 0&&(r=new Float32Array(s),Kh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pa(i,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function lg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Le(e,n)}}function cg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),Le(e,n)}}function hg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),Le(e,n)}}function ug(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function xg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=ku,r=Zh):r=ff,e.setTexture2D(t||r,s)}function Mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pf,s)}function yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mf,s)}function Sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||df,s)}function Eg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return _g;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Sg}}function bg(i,t){i.uniform1fv(this.addr,t)}function wg(i,t){const e=hr(t,this.size,2);i.uniform2fv(this.addr,e)}function Tg(i,t){const e=hr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ag(i,t){const e=hr(t,this.size,4);i.uniform4fv(this.addr,e)}function Rg(i,t){const e=hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cg(i,t){const e=hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pg(i,t){const e=hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lg(i,t){i.uniform1iv(this.addr,t)}function Dg(i,t){i.uniform2iv(this.addr,t)}function Ig(i,t){i.uniform3iv(this.addr,t)}function Ug(i,t){i.uniform4iv(this.addr,t)}function Ng(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function Og(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function zg(i,t,e){const n=this.cache,s=t.length,r=pa(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ff,r[o])}function kg(i,t,e){const n=this.cache,s=t.length,r=pa(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pf,r[o])}function Hg(i,t,e){const n=this.cache,s=t.length,r=pa(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mf,r[o])}function Gg(i,t,e){const n=this.cache,s=t.length,r=pa(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||df,r[o])}function Vg(i){switch(i){case 5126:return bg;case 35664:return wg;case 35665:return Tg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ig;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}class Wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Eg(e.type)}}class Xg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}}class qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const rl=/(\w+)(\])?(\[|\.)?/g;function tu(i,t){i.seq.push(t),i.map[t.id]=t}function Yg(i,t,e){const n=i.name,s=n.length;for(rl.lastIndex=0;;){const r=rl.exec(n),o=rl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tu(e,c===void 0?new Wg(a,i,t):new Xg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new qg(a),tu(e,u)),e=u}}}class qo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Yg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function eu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Zg=37297;let Kg=0;function Jg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const nu=new Ht;function $g(i){jt._getMatrix(nu,jt.workingColorSpace,i);const t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function iu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jg(i.getShaderSource(t),a)}else return r}function jg(i,t){const e=$g(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qg(i,t){let e;switch(t){case u0:e="Linear";break;case f0:e="Reinhard";break;case d0:e="Cineon";break;case Pu:e="ACESFilmic";break;case m0:e="AgX";break;case g0:e="Neutral";break;case p0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Po=new L;function t_(){jt.getLuminanceCoefficients(Po);const i=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function n_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Cr(i){return i!==""}function su(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(i){return i.replace(s_,o_)}const r_=new Map;function o_(i,t){let e=Gt[t];if(e===void 0){const n=r_.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nc(e)}const a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(a_,l_)}function l_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function c_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function h_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function u_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ys:t="ENVMAP_MODE_REFRACTION";break}return t}function f_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cu:t="ENVMAP_BLENDING_MULTIPLY";break;case c0:t="ENVMAP_BLENDING_MIX";break;case h0:t="ENVMAP_BLENDING_ADD";break}return t}function d_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function p_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=c_(e),c=h_(e),h=u_(e),u=f_(e),d=d_(e),f=e_(e),m=n_(r),_=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Cr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(g=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),t_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),o=nc(o),o=su(o,e),o=ru(o,e),a=nc(a),a=su(a,e),a=ru(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+g+o,v=M+p+a,w=eu(s,s.VERTEX_SHADER,x),A=eu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(C){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(w)||"",V=s.getShaderInfoLog(A)||"",K=z.trim(),D=k.trim(),N=V.trim();let U=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,A);else{const X=iu(s,w,"vertex"),Q=iu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+K+`
`+X+`
`+Q)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(D===""||N==="")&&($=!1);$&&(C.diagnostics={runnable:U,programLog:K,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(w),s.deleteShader(A),b=new qo(s,_),y=i_(s,_)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Zg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let m_=0;class g_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new __(t),e.set(t,n)),n}}class __{constructor(t){this.id=m_++,this.code=t,this.usedTimes=0}}function v_(i,t,e,n,s,r,o){const a=new Vu,l=new g_,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,C,z,k){const V=z.fog,K=k.geometry,D=y.isMeshStandardMaterial?z.environment:null,N=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),U=N&&N.mapping===la?N.image.height:null,$=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const X=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Q=X!==void 0?X.length:0;let nt=0;K.morphAttributes.position!==void 0&&(nt=1),K.morphAttributes.normal!==void 0&&(nt=2),K.morphAttributes.color!==void 0&&(nt=3);let Dt,bt,Y,ht;if($){const ee=Dn[$];Dt=ee.vertexShader,bt=ee.fragmentShader}else Dt=y.vertexShader,bt=y.fragmentShader,l.update(y),Y=l.getVertexShaderID(y),ht=l.getFragmentShaderID(y);const ot=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),At=k.isInstancedMesh===!0,Ft=k.isBatchedMesh===!0,Ee=!!y.map,Jt=!!y.matcap,I=!!N,he=!!y.aoMap,Ct=!!y.lightMap,Qt=!!y.bumpMap,wt=!!y.normalMap,pe=!!y.displacementMap,_t=!!y.emissiveMap,Wt=!!y.metalnessMap,De=!!y.roughnessMap,be=y.anisotropy>0,P=y.clearcoat>0,E=y.dispersion>0,H=y.iridescence>0,J=y.sheen>0,tt=y.transmission>0,q=be&&!!y.anisotropyMap,Et=P&&!!y.clearcoatMap,at=P&&!!y.clearcoatNormalMap,Mt=P&&!!y.clearcoatRoughnessMap,yt=H&&!!y.iridescenceMap,st=H&&!!y.iridescenceThicknessMap,pt=J&&!!y.sheenColorMap,It=J&&!!y.sheenRoughnessMap,St=!!y.specularMap,ft=!!y.specularColorMap,kt=!!y.specularIntensityMap,F=tt&&!!y.transmissionMap,rt=tt&&!!y.thicknessMap,lt=!!y.gradientMap,gt=!!y.alphaMap,et=y.alphaTest>0,j=!!y.alphaHash,xt=!!y.extensions;let Ot=Ri;y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const ue={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Dt,fragmentShader:bt,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:ht,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&k._colorsTexture!==null,instancing:At,instancingColor:At&&k.instanceColor!==null,instancingMorph:At&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ks,alphaToCoverage:!!y.alphaToCoverage,map:Ee,matcap:Jt,envMap:I,envMapMode:I&&N.mapping,envMapCubeUVHeight:U,aoMap:he,lightMap:Ct,bumpMap:Qt,normalMap:wt,displacementMap:d&&pe,emissiveMap:_t,normalMapObjectSpace:wt&&y.normalMapType===M0,normalMapTangentSpace:wt&&y.normalMapType===zu,metalnessMap:Wt,roughnessMap:De,anisotropy:be,anisotropyMap:q,clearcoat:P,clearcoatMap:Et,clearcoatNormalMap:at,clearcoatRoughnessMap:Mt,dispersion:E,iridescence:H,iridescenceMap:yt,iridescenceThicknessMap:st,sheen:J,sheenColorMap:pt,sheenRoughnessMap:It,specularMap:St,specularColorMap:ft,specularIntensityMap:kt,transmission:tt,transmissionMap:F,thicknessMap:rt,gradientMap:lt,opaque:y.transparent===!1&&y.blending===Bs&&y.alphaToCoverage===!1,alphaMap:gt,alphaTest:et,alphaHash:j,combine:y.combine,mapUv:Ee&&_(y.map.channel),aoMapUv:he&&_(y.aoMap.channel),lightMapUv:Ct&&_(y.lightMap.channel),bumpMapUv:Qt&&_(y.bumpMap.channel),normalMapUv:wt&&_(y.normalMap.channel),displacementMapUv:pe&&_(y.displacementMap.channel),emissiveMapUv:_t&&_(y.emissiveMap.channel),metalnessMapUv:Wt&&_(y.metalnessMap.channel),roughnessMapUv:De&&_(y.roughnessMap.channel),anisotropyMapUv:q&&_(y.anisotropyMap.channel),clearcoatMapUv:Et&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:st&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(y.sheenRoughnessMap.channel),specularMapUv:St&&_(y.specularMap.channel),specularColorMapUv:ft&&_(y.specularColorMap.channel),specularIntensityMapUv:kt&&_(y.specularIntensityMap.channel),transmissionMapUv:F&&_(y.transmissionMap.channel),thicknessMapUv:rt&&_(y.thicknessMap.channel),alphaMapUv:gt&&_(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(wt||be),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&(Ee||gt),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:k.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&jt.getTransfer(y.map.colorSpace)===oe,decodeVideoTextureEmissive:_t&&y.emissiveMap.isVideoTexture===!0&&jt.getTransfer(y.emissiveMap.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xe,flipSided:y.side===qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&y.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(M(S,y),x(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=m[y.type];let C;if(S){const z=Dn[S];C=ud.clone(z.uniforms)}else C=y.uniforms;return C}function w(y,S){let C;for(let z=0,k=h.length;z<k;z++){const V=h[z];if(V.cacheKey===S){C=V,++C.usedTimes;break}}return C===void 0&&(C=new p_(i,S,y,r),h.push(C)),C}function A(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function R(y){l.remove(y)}function b(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:b}}function x_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||M_),n.length>1&&n.sort(d||lu),s.length>1&&s.sort(d||lu)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function y_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new cu,i.set(n,[o])):s>=r.length?(o=new cu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function S_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new zt};break;case"SpotLight":e={position:new L,direction:new L,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function E_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let b_=0;function w_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T_(i){const t=new S_,e=E_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new le,o=new le;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,x=0,v=0,w=0,A=0,R=0;c.sort(w_);for(let y=0,S=c.length;y<S;y++){const C=c[y],z=C.color,k=C.intensity,V=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*k,u+=z.g*k,d+=z.b*k;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],k);R++}else if(C.isDirectionalLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const N=C.shadow,U=e.get(C);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=D,f++}else if(C.isSpotLight){const D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(z).multiplyScalar(k),D.distance=V,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[_]=D;const N=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,N.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=N.matrix,C.castShadow){const U=e.get(C);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=K,v++}_++}else if(C.isRectAreaLight){const D=t.get(C);D.color.copy(z).multiplyScalar(k),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=D,g++}else if(C.isPointLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const N=C.shadow,U=e.get(C);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,U.shadowCameraNear=N.camera.near,U.shadowCameraFar=N.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=C.shadow.matrix,x++}n.point[m]=D,m++}else if(C.isHemisphereLight){const D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(k),D.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[p]=D,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const b=n.hash;(b.directionalLength!==f||b.pointLength!==m||b.spotLength!==_||b.rectAreaLength!==g||b.hemiLength!==p||b.numDirectionalShadows!==M||b.numPointShadows!==x||b.numSpotShadows!==v||b.numSpotMaps!==w||b.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,b.directionalLength=f,b.pointLength=m,b.spotLength=_,b.rectAreaLength=g,b.hemiLength=p,b.numDirectionalShadows=M,b.numPointShadows=x,b.numSpotShadows=v,b.numSpotMaps=w,b.numLightProbes=R,n.version=b_++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function hu(i){const t=new T_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function A_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new hu(i),t.set(s,[a])):r>=o.length?(a=new hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function P_(i,t,e){let n=new Pc;const s=new ct,r=new ct,o=new ae,a=new Qd({depthPacking:x0}),l=new tp,c={},h=e.maxTextureSize,u={[Pi]:qe,[qe]:Pi,[Xe]:Xe},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ae;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Vt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let p=this.type;this.render=function(A,R,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ai),z.buffers.depth.getReversed()?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=p!==Qn&&this.type===Qn,V=p===Qn&&this.type!==Qn;for(let K=0,D=A.length;K<D;K++){const N=A[K],U=N.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const $=U.getFrameExtents();if(s.multiply($),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,U.mapSize.y=r.y)),U.map===null||k===!0||V===!0){const Q=this.type!==Qn?{minFilter:Ue,magFilter:Ue}:{};U.map!==null&&U.map.dispose(),U.map=new es(s.x,s.y,Q),U.map.texture.name=N.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const X=U.getViewportCount();for(let Q=0;Q<X;Q++){const nt=U.getViewport(Q);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),z.viewport(o),U.updateMatrices(N,Q),n=U.getFrustum(),v(R,b,U.camera,N,this.type)}U.isPointLightShadow!==!0&&this.type===Qn&&M(U,b),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,S,C)};function M(A,R){const b=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new es(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,b,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,b,f,_,null)}function x(A,R,b,y){let S=null;const C=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)S=C;else if(S=b.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const z=S.uuid,k=R.uuid;let V=c[z];V===void 0&&(V={},c[z]=V);let K=V[k];K===void 0&&(K=S.clone(),V[k]=K,R.addEventListener("dispose",w)),S=K}if(S.visible=R.visible,S.wireframe=R.wireframe,y===Qn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=i.properties.get(S);z.light=b}return S}function v(A,R,b,y,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const k=t.update(A),V=A.material;if(Array.isArray(V)){const K=k.groups;for(let D=0,N=K.length;D<N;D++){const U=K[D],$=V[U.materialIndex];if($&&$.visible){const X=x(A,$,y,S);A.onBeforeShadow(i,A,R,b,k,X,U),i.renderBufferDirect(b,null,k,X,A,U),A.onAfterShadow(i,A,R,b,k,X,U)}}}else if(V.visible){const K=x(A,V,y,S);A.onBeforeShadow(i,A,R,b,k,K,null),i.renderBufferDirect(b,null,k,K,A,null),A.onAfterShadow(i,A,R,b,k,K,null)}}const z=A.children;for(let k=0,V=z.length;k<V;k++)v(z[k],R,b,y,S)}function w(A){A.target.removeEventListener("dispose",w);for(const b in c){const y=c[b],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const L_={[gl]:_l,[vl]:yl,[xl]:Sl,[Xs]:Ml,[_l]:gl,[yl]:vl,[Sl]:xl,[Ml]:Xs};function D_(i,t){function e(){let F=!1;const rt=new ae;let lt=null;const gt=new ae(0,0,0,0);return{setMask:function(et){lt!==et&&!F&&(i.colorMask(et,et,et,et),lt=et)},setLocked:function(et){F=et},setClear:function(et,j,xt,Ot,ue){ue===!0&&(et*=Ot,j*=Ot,xt*=Ot),rt.set(et,j,xt,Ot),gt.equals(rt)===!1&&(i.clearColor(et,j,xt,Ot),gt.copy(rt))},reset:function(){F=!1,lt=null,gt.set(-1,0,0,0)}}}function n(){let F=!1,rt=!1,lt=null,gt=null,et=null;return{setReversed:function(j){if(rt!==j){const xt=t.get("EXT_clip_control");j?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),rt=j;const Ot=et;et=null,this.setClear(Ot)}},getReversed:function(){return rt},setTest:function(j){j?ot(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(j){lt!==j&&!F&&(i.depthMask(j),lt=j)},setFunc:function(j){if(rt&&(j=L_[j]),gt!==j){switch(j){case gl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case yl:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=j}},setLocked:function(j){F=j},setClear:function(j){et!==j&&(rt&&(j=1-j),i.clearDepth(j),et=j)},reset:function(){F=!1,lt=null,gt=null,et=null,rt=!1}}}function s(){let F=!1,rt=null,lt=null,gt=null,et=null,j=null,xt=null,Ot=null,ue=null;return{setTest:function(ee){F||(ee?ot(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(ee){rt!==ee&&!F&&(i.stencilMask(ee),rt=ee)},setFunc:function(ee,Wn,An){(lt!==ee||gt!==Wn||et!==An)&&(i.stencilFunc(ee,Wn,An),lt=ee,gt=Wn,et=An)},setOp:function(ee,Wn,An){(j!==ee||xt!==Wn||Ot!==An)&&(i.stencilOp(ee,Wn,An),j=ee,xt=Wn,Ot=An)},setLocked:function(ee){F=ee},setClear:function(ee){ue!==ee&&(i.clearStencil(ee),ue=ee)},reset:function(){F=!1,rt=null,lt=null,gt=null,et=null,j=null,xt=null,Ot=null,ue=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,x=null,v=null,w=null,A=null,R=new zt(0,0,0),b=0,y=!1,S=null,C=null,z=null,k=null,V=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,N=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=N>=2);let $=null,X={};const Q=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),Dt=new ae().fromArray(Q),bt=new ae().fromArray(nt);function Y(F,rt,lt,gt){const et=new Uint8Array(4),j=i.createTexture();i.bindTexture(F,j),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<lt;xt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(rt+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return j}const ht={};ht[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Xs),Qt(!1),wt(sh),ot(i.CULL_FACE),he(Ai);function ot(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Tt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function At(F,rt){return u[F]!==rt?(i.bindFramebuffer(F,rt),u[F]=rt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ft(F,rt){let lt=f,gt=!1;if(F){lt=d.get(rt),lt===void 0&&(lt=[],d.set(rt,lt));const et=F.textures;if(lt.length!==et.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let j=0,xt=et.length;j<xt;j++)lt[j]=i.COLOR_ATTACHMENT0+j;lt.length=et.length,gt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(lt)}function Ee(F){return m!==F?(i.useProgram(F),m=F,!0):!1}const Jt={[Xi]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};Jt[Zf]=i.MIN,Jt[Kf]=i.MAX;const I={[Jf]:i.ZERO,[$f]:i.ONE,[jf]:i.SRC_COLOR,[pl]:i.SRC_ALPHA,[s0]:i.SRC_ALPHA_SATURATE,[n0]:i.DST_COLOR,[t0]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[ml]:i.ONE_MINUS_SRC_ALPHA,[i0]:i.ONE_MINUS_DST_COLOR,[e0]:i.ONE_MINUS_DST_ALPHA,[r0]:i.CONSTANT_COLOR,[o0]:i.ONE_MINUS_CONSTANT_COLOR,[a0]:i.CONSTANT_ALPHA,[l0]:i.ONE_MINUS_CONSTANT_ALPHA};function he(F,rt,lt,gt,et,j,xt,Ot,ue,ee){if(F===Ai){_===!0&&(Tt(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),F!==Xf){if(F!==g||ee!==y){if((p!==Xi||v!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,v=Xi),ee)switch(F){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,x=null,w=null,A=null,R.set(0,0,0),b=0,g=F,y=ee}return}et=et||rt,j=j||lt,xt=xt||gt,(rt!==p||et!==v)&&(i.blendEquationSeparate(Jt[rt],Jt[et]),p=rt,v=et),(lt!==M||gt!==x||j!==w||xt!==A)&&(i.blendFuncSeparate(I[lt],I[gt],I[j],I[xt]),M=lt,x=gt,w=j,A=xt),(Ot.equals(R)===!1||ue!==b)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ue),R.copy(Ot),b=ue),g=F,y=!1}function Ct(F,rt){F.side===Xe?Tt(i.CULL_FACE):ot(i.CULL_FACE);let lt=F.side===qe;rt&&(lt=!lt),Qt(lt),F.blending===Bs&&F.transparent===!1?he(Ai):he(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const gt=F.stencilWrite;a.setTest(gt),gt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function wt(F){F!==Gf?(ot(i.CULL_FACE),F!==C&&(F===sh?i.cullFace(i.BACK):F===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),C=F}function pe(F){F!==z&&(D&&i.lineWidth(F),z=F)}function _t(F,rt,lt){F?(ot(i.POLYGON_OFFSET_FILL),(k!==rt||V!==lt)&&(i.polygonOffset(rt,lt),k=rt,V=lt)):Tt(i.POLYGON_OFFSET_FILL)}function Wt(F){F?ot(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function De(F){F===void 0&&(F=i.TEXTURE0+K-1),$!==F&&(i.activeTexture(F),$=F)}function be(F,rt,lt){lt===void 0&&($===null?lt=i.TEXTURE0+K-1:lt=$);let gt=X[lt];gt===void 0&&(gt={type:void 0,texture:void 0},X[lt]=gt),(gt.type!==F||gt.texture!==rt)&&($!==lt&&(i.activeTexture(lt),$=lt),i.bindTexture(F,rt||ht[F]),gt.type=F,gt.texture=rt)}function P(){const F=X[$];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(F){Dt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Dt.copy(F))}function It(F){bt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),bt.copy(F))}function St(F,rt){let lt=c.get(rt);lt===void 0&&(lt=new WeakMap,c.set(rt,lt));let gt=lt.get(F);gt===void 0&&(gt=i.getUniformBlockIndex(rt,F.name),lt.set(F,gt))}function ft(F,rt){const gt=c.get(rt).get(F);l.get(rt)!==gt&&(i.uniformBlockBinding(rt,gt,F.__bindingPointIndex),l.set(rt,gt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,X={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,x=null,v=null,w=null,A=null,R=new zt(0,0,0),b=0,y=!1,S=null,C=null,z=null,k=null,V=null,Dt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Tt,bindFramebuffer:At,drawBuffers:Ft,useProgram:Ee,setBlending:he,setMaterial:Ct,setFlipSided:Qt,setCullFace:wt,setLineWidth:pe,setPolygonOffset:_t,setScissorTest:Wt,activeTexture:De,bindTexture:be,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:H,texImage2D:yt,texImage3D:st,updateUBOMapping:St,uniformBlockBinding:ft,texStorage2D:at,texStorage3D:Mt,texSubImage2D:J,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:Et,scissor:pt,viewport:It,reset:kt}}function I_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return f?new OffscreenCanvas(P,E):jo("canvas")}function _(P,E,H){let J=1;const tt=be(P);if((tt.width>H||tt.height>H)&&(J=H/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(J*tt.width),Et=Math.floor(J*tt.height);u===void 0&&(u=m(q,Et));const at=E?m(q,Et):u;return at.width=q,at.height=Et,at.getContext("2d").drawImage(P,0,0,q,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+Et+")."),at}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,E,H,J,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=E;if(E===i.RED&&(H===i.FLOAT&&(q=i.R32F),H===i.HALF_FLOAT&&(q=i.R16F),H===i.UNSIGNED_BYTE&&(q=i.R8)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.R8UI),H===i.UNSIGNED_SHORT&&(q=i.R16UI),H===i.UNSIGNED_INT&&(q=i.R32UI),H===i.BYTE&&(q=i.R8I),H===i.SHORT&&(q=i.R16I),H===i.INT&&(q=i.R32I)),E===i.RG&&(H===i.FLOAT&&(q=i.RG32F),H===i.HALF_FLOAT&&(q=i.RG16F),H===i.UNSIGNED_BYTE&&(q=i.RG8)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RG8UI),H===i.UNSIGNED_SHORT&&(q=i.RG16UI),H===i.UNSIGNED_INT&&(q=i.RG32UI),H===i.BYTE&&(q=i.RG8I),H===i.SHORT&&(q=i.RG16I),H===i.INT&&(q=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(q=i.RGB16UI),H===i.UNSIGNED_INT&&(q=i.RGB32UI),H===i.BYTE&&(q=i.RGB8I),H===i.SHORT&&(q=i.RGB16I),H===i.INT&&(q=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),H===i.UNSIGNED_INT&&(q=i.RGBA32UI),H===i.BYTE&&(q=i.RGBA8I),H===i.SHORT&&(q=i.RGBA16I),H===i.INT&&(q=i.RGBA32I)),E===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),E===i.RGBA){const Et=tt?Jo:jt.getTransfer(J);H===i.FLOAT&&(q=i.RGBA32F),H===i.HALF_FLOAT&&(q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(q=Et===oe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(P,E){let H;return P?E===null||E===ts||E===kr?H=i.DEPTH24_STENCIL8:E===Fn?H=i.DEPTH32F_STENCIL8:E===zr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ts||E===kr?H=i.DEPTH_COMPONENT24:E===Fn?H=i.DEPTH_COMPONENT32F:E===zr&&(H=i.DEPTH_COMPONENT16),H}function w(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ue&&P.minFilter!==Nn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=P.target;E.removeEventListener("dispose",A),b(E),E.isVideoTexture&&h.delete(E)}function R(P){const E=P.target;E.removeEventListener("dispose",R),S(E)}function b(P){const E=n.get(P);if(E.__webglInit===void 0)return;const H=P.source,J=d.get(H);if(J){const tt=J[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(P),Object.keys(J).length===0&&d.delete(H)}n.remove(P)}function y(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const H=P.source,J=d.get(H);delete J[E.__cacheKey],o.memory.textures--}function S(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let tt=0;tt<E.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)i.deleteFramebuffer(E.__webglFramebuffer[J]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=P.textures;for(let J=0,tt=H.length;J<tt;J++){const q=n.get(H[J]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(P)}let C=0;function z(){C=0}function k(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function V(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function K(P,E){const H=n.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(H,P,E);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function D(P,E){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ht(H,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function N(P,E){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ht(H,P,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function U(P,E){const H=n.get(P);if(P.version>0&&H.__version!==P.version){ot(H,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}const $={[Zs]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},X={[Ue]:i.NEAREST,[_0]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},Q={[y0]:i.NEVER,[A0]:i.ALWAYS,[S0]:i.LESS,[ku]:i.LEQUAL,[E0]:i.EQUAL,[T0]:i.GEQUAL,[b0]:i.GREATER,[w0]:i.NOTEQUAL};function nt(P,E){if(E.type===Fn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Nn||E.magFilter===wa||E.magFilter===no||E.magFilter===ni||E.minFilter===Nn||E.minFilter===wa||E.minFilter===no||E.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,$[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,X[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Q[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ue||E.minFilter!==no&&E.minFilter!==ni||E.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(P,E){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));const J=E.source;let tt=d.get(J);tt===void 0&&(tt={},d.set(J,tt));const q=V(E);if(q!==P.__cacheKey){tt[q]===void 0&&(tt[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),tt[q].usedTimes++;const Et=tt[P.__cacheKey];Et!==void 0&&(tt[P.__cacheKey].usedTimes--,Et.usedTimes===0&&y(E)),P.__cacheKey=q,P.__webglTexture=tt[q].texture}return H}function bt(P,E,H){return Math.floor(Math.floor(P/H)/E)}function Y(P,E,H,J){const q=P.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,J,E.data);else{q.sort((st,pt)=>st.start-pt.start);let Et=0;for(let st=1;st<q.length;st++){const pt=q[Et],It=q[st],St=pt.start+pt.count,ft=bt(It.start,E.width,4),kt=bt(pt.start,E.width,4);It.start<=St+1&&ft===kt&&bt(It.start+It.count-1,E.width,4)===ft?pt.count=Math.max(pt.count,It.start+It.count-pt.start):(++Et,q[Et]=It)}q.length=Et+1;const at=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let st=0,pt=q.length;st<pt;st++){const It=q[st],St=Math.floor(It.start/4),ft=Math.ceil(It.count/4),kt=St%E.width,F=Math.floor(St/E.width),rt=ft,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,kt,F,rt,lt,H,J,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function ht(P,E,H){let J=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=i.TEXTURE_3D);const tt=Dt(P,E),q=E.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+H);const Et=n.get(q);if(q.version!==Et.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);const at=jt.getPrimaries(jt.workingColorSpace),Mt=E.colorSpace===vi?null:jt.getPrimaries(E.colorSpace),yt=E.colorSpace===vi||at===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let st=_(E.image,!1,s.maxTextureSize);st=De(E,st);const pt=r.convert(E.format,E.colorSpace),It=r.convert(E.type);let St=x(E.internalFormat,pt,It,E.colorSpace,E.isVideoTexture);nt(J,E);let ft;const kt=E.mipmaps,F=E.isVideoTexture!==!0,rt=Et.__version===void 0||tt===!0,lt=q.dataReady,gt=w(E,st);if(E.isDepthTexture)St=v(E.format===Gr,E.type),rt&&(F?e.texStorage2D(i.TEXTURE_2D,1,St,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,St,st.width,st.height,0,pt,It,null));else if(E.isDataTexture)if(kt.length>0){F&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,St,kt[0].width,kt[0].height);for(let et=0,j=kt.length;et<j;et++)ft=kt[et],F?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,It,ft.data):e.texImage2D(i.TEXTURE_2D,et,St,ft.width,ft.height,0,pt,It,ft.data);E.generateMipmaps=!1}else F?(rt&&e.texStorage2D(i.TEXTURE_2D,gt,St,st.width,st.height),lt&&Y(E,st,pt,It)):e.texImage2D(i.TEXTURE_2D,0,St,st.width,st.height,0,pt,It,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,St,kt[0].width,kt[0].height,st.depth);for(let et=0,j=kt.length;et<j;et++)if(ft=kt[et],E.format!==bn)if(pt!==null)if(F){if(lt)if(E.layerUpdates.size>0){const xt=kh(ft.width,ft.height,E.format,E.type);for(const Ot of E.layerUpdates){const ue=ft.data.subarray(Ot*xt/ft.data.BYTES_PER_ELEMENT,(Ot+1)*xt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Ot,ft.width,ft.height,1,pt,ue)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ft.width,ft.height,st.depth,pt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,St,ft.width,ft.height,st.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ft.width,ft.height,st.depth,pt,It,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,St,ft.width,ft.height,st.depth,0,pt,It,ft.data)}else{F&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,St,kt[0].width,kt[0].height);for(let et=0,j=kt.length;et<j;et++)ft=kt[et],E.format!==bn?pt!==null?F?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,et,St,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,It,ft.data):e.texImage2D(i.TEXTURE_2D,et,St,ft.width,ft.height,0,pt,It,ft.data)}else if(E.isDataArrayTexture)if(F){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,St,st.width,st.height,st.depth),lt)if(E.layerUpdates.size>0){const et=kh(st.width,st.height,E.format,E.type);for(const j of E.layerUpdates){const xt=st.data.subarray(j*et/st.data.BYTES_PER_ELEMENT,(j+1)*et/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,pt,It,xt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,It,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,st.width,st.height,st.depth,0,pt,It,st.data);else if(E.isData3DTexture)F?(rt&&e.texStorage3D(i.TEXTURE_3D,gt,St,st.width,st.height,st.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,It,st.data)):e.texImage3D(i.TEXTURE_3D,0,St,st.width,st.height,st.depth,0,pt,It,st.data);else if(E.isFramebufferTexture){if(rt)if(F)e.texStorage2D(i.TEXTURE_2D,gt,St,st.width,st.height);else{let et=st.width,j=st.height;for(let xt=0;xt<gt;xt++)e.texImage2D(i.TEXTURE_2D,xt,St,et,j,0,pt,It,null),et>>=1,j>>=1}}else if(kt.length>0){if(F&&rt){const et=be(kt[0]);e.texStorage2D(i.TEXTURE_2D,gt,St,et.width,et.height)}for(let et=0,j=kt.length;et<j;et++)ft=kt[et],F?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,pt,It,ft):e.texImage2D(i.TEXTURE_2D,et,St,pt,It,ft);E.generateMipmaps=!1}else if(F){if(rt){const et=be(st);e.texStorage2D(i.TEXTURE_2D,gt,St,et.width,et.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,It,st)}else e.texImage2D(i.TEXTURE_2D,0,St,pt,It,st);g(E)&&p(J),Et.__version=q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ot(P,E,H){if(E.image.length!==6)return;const J=Dt(P,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);const q=n.get(tt);if(tt.version!==q.__version||J===!0){e.activeTexture(i.TEXTURE0+H);const Et=jt.getPrimaries(jt.workingColorSpace),at=E.colorSpace===vi?null:jt.getPrimaries(E.colorSpace),Mt=E.colorSpace===vi||Et===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const yt=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,pt=[];for(let j=0;j<6;j++)!yt&&!st?pt[j]=_(E.image[j],!0,s.maxCubemapSize):pt[j]=st?E.image[j].image:E.image[j],pt[j]=De(E,pt[j]);const It=pt[0],St=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),kt=x(E.internalFormat,St,ft,E.colorSpace),F=E.isVideoTexture!==!0,rt=q.__version===void 0||J===!0,lt=tt.dataReady;let gt=w(E,It);nt(i.TEXTURE_CUBE_MAP,E);let et;if(yt){F&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,kt,It.width,It.height);for(let j=0;j<6;j++){et=pt[j].mipmaps;for(let xt=0;xt<et.length;xt++){const Ot=et[xt];E.format!==bn?St!==null?F?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,0,0,Ot.width,Ot.height,St,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,kt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,0,0,Ot.width,Ot.height,St,ft,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,kt,Ot.width,Ot.height,0,St,ft,Ot.data)}}}else{if(et=E.mipmaps,F&&rt){et.length>0&&gt++;const j=be(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,kt,j.width,j.height)}for(let j=0;j<6;j++)if(st){F?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pt[j].width,pt[j].height,St,ft,pt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,kt,pt[j].width,pt[j].height,0,St,ft,pt[j].data);for(let xt=0;xt<et.length;xt++){const ue=et[xt].image[j].image;F?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,0,0,ue.width,ue.height,St,ft,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,kt,ue.width,ue.height,0,St,ft,ue.data)}}else{F?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,St,ft,pt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,kt,St,ft,pt[j]);for(let xt=0;xt<et.length;xt++){const Ot=et[xt];F?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,0,0,St,ft,Ot.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,kt,St,ft,Ot.image[j])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),q.__version=tt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Tt(P,E,H,J,tt,q){const Et=r.convert(H.format,H.colorSpace),at=r.convert(H.type),Mt=x(H.internalFormat,Et,at,H.colorSpace),yt=n.get(E),st=n.get(H);if(st.__renderTarget=E,!yt.__hasExternalTextures){const pt=Math.max(1,E.width>>q),It=Math.max(1,E.height>>q);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,Mt,pt,It,E.depth,0,Et,at,null):e.texImage2D(tt,q,Mt,pt,It,0,Et,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,st.__webglTexture,0,pe(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,st.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(P,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const J=E.depthTexture,tt=J&&J.isDepthTexture?J.type:null,q=v(E.stencilBuffer,tt),Et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=pe(E);_t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,q,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,P)}else{const J=E.textures;for(let tt=0;tt<J.length;tt++){const q=J[tt],Et=r.convert(q.format,q.colorSpace),at=r.convert(q.type),Mt=x(q.internalFormat,Et,at,q.colorSpace),yt=pe(E);H&&_t(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Mt,E.width,E.height):_t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,Mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),K(E.depthTexture,0);const tt=J.__webglTexture,q=pe(E);if(E.depthTexture.format===Hr)_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(E.depthTexture.format===Gr)_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ee(P){const E=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=J}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const J=P.texture.mipmaps;J&&J.length>0?Ft(E.__webglFramebuffer[0],P):Ft(E.__webglFramebuffer,P)}else if(H){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=i.createRenderbuffer(),At(E.__webglDepthbuffer[J],P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}else{const J=P.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),At(E.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(P,E,H){const J=n.get(P);E!==void 0&&Tt(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ee(P)}function I(P){const E=P.texture,H=n.get(P),J=n.get(E);P.addEventListener("dispose",R);const tt=P.textures,q=P.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=E.version,o.memory.textures++),q){H.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[at]=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)H.__webglFramebuffer[at][Mt]=i.createFramebuffer()}else H.__webglFramebuffer[at]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)H.__webglFramebuffer[at]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Et)for(let at=0,Mt=tt.length;at<Mt;at++){const yt=n.get(tt[at]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&_t(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let at=0;at<tt.length;at++){const Mt=tt[at];H.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[at]);const yt=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),pt=x(Mt.internalFormat,yt,st,Mt.colorSpace,P.isXRRenderTarget===!0),It=pe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,pt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,H.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),At(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),nt(i.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)Tt(H.__webglFramebuffer[at][Mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt);else Tt(H.__webglFramebuffer[at],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let at=0,Mt=tt.length;at<Mt;at++){const yt=tt[at],st=n.get(yt);let pt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,st.__webglTexture),nt(pt,yt),Tt(H.__webglFramebuffer,P,yt,i.COLOR_ATTACHMENT0+at,pt,0),g(yt)&&p(pt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,J.__webglTexture),nt(at,E),E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)Tt(H.__webglFramebuffer[Mt],P,E,i.COLOR_ATTACHMENT0,at,Mt);else Tt(H.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,at,0);g(E)&&p(at),e.unbindTexture()}P.depthBuffer&&Ee(P)}function he(P){const E=P.textures;for(let H=0,J=E.length;H<J;H++){const tt=E[H];if(g(tt)){const q=M(P),Et=n.get(tt).__webglTexture;e.bindTexture(q,Et),p(q),e.unbindTexture()}}}const Ct=[],Qt=[];function wt(P){if(P.samples>0){if(_t(P)===!1){const E=P.textures,H=P.width,J=P.height;let tt=i.COLOR_BUFFER_BIT;const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(P),at=E.length>1;if(at)for(let yt=0;yt<E.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const Mt=P.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let yt=0;yt<E.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const st=n.get(E[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,tt,i.NEAREST),l===!0&&(Ct.length=0,Qt.length=0,Ct.push(i.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ct.push(q),Qt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Qt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let yt=0;yt<E.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const st=n.get(E[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function pe(P){return Math.min(s.maxSamples,P.samples)}function _t(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function De(P,E){const H=P.colorSpace,J=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Ks&&H!==vi&&(jt.getTransfer(H)===oe?(J!==bn||tt!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=D,this.setTexture3D=N,this.setTextureCube=U,this.rebindTextures=Jt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=_t}function U_(i,t){function e(n,s=vi){let r;const o=jt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.BYTE;if(n===Iu)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===jr)return i.HALF_FLOAT;if(n===Nu)return i.ALPHA;if(n===Fu)return i.RGB;if(n===bn)return i.RGBA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===Gr)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===Ou)return i.RG;if(n===Ec)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===Ho||n===Go||n===Vo||n===Wo)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===Yl||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bu||n===Kl||n===Jl||n===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class gf extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`;class O_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new gf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hn({vertexShader:N_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B_ extends or{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new O_,g={},p=e.getContextAttributes();let M=null,x=null;const v=[],w=[],A=new ct;let R=null;const b=new Je;b.viewport=new ae;const y=new Je;y.viewport=new ae;const S=[b,y],C=new rp;let z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ht=v[Y];return ht===void 0&&(ht=new qa,v[Y]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Y){let ht=v[Y];return ht===void 0&&(ht=new qa,v[Y]=ht),ht.getGripSpace()},this.getHand=function(Y){let ht=v[Y];return ht===void 0&&(ht=new qa,v[Y]=ht),ht.getHandSpace()};function V(Y){const ht=w.indexOf(Y.inputSource);if(ht===-1)return;const ot=v[ht];ot!==void 0&&(ot.update(Y.inputSource,Y.frame,c||o),ot.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",D);for(let Y=0;Y<v.length;Y++){const ht=w[Y];ht!==null&&(w[Y]=null,v[Y].disconnect(ht))}z=null,k=null,_.reset();for(const Y in g)delete g[Y];t.setRenderTarget(M),f=null,d=null,u=null,s=null,x=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",K),s.addEventListener("inputsourceschange",D),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,e)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Tt=null,At=null;p.depth&&(At=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=p.stencil?Gr:Hr,Tt=p.stencil?kr:ts);const Ft={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new es(d.textureWidth,d.textureHeight,{format:bn,type:kn,depthTexture:new Qu(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ot={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new es(f.framebufferWidth,f.framebufferHeight,{format:bn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function D(Y){for(let ht=0;ht<Y.removed.length;ht++){const ot=Y.removed[ht],Tt=w.indexOf(ot);Tt>=0&&(w[Tt]=null,v[Tt].disconnect(ot))}for(let ht=0;ht<Y.added.length;ht++){const ot=Y.added[ht];let Tt=w.indexOf(ot);if(Tt===-1){for(let Ft=0;Ft<v.length;Ft++)if(Ft>=w.length){w.push(ot),Tt=Ft;break}else if(w[Ft]===null){w[Ft]=ot,Tt=Ft;break}if(Tt===-1)break}const At=v[Tt];At&&At.connect(ot)}}const N=new L,U=new L;function $(Y,ht,ot){N.setFromMatrixPosition(ht.matrixWorld),U.setFromMatrixPosition(ot.matrixWorld);const Tt=N.distanceTo(U),At=ht.projectionMatrix.elements,Ft=ot.projectionMatrix.elements,Ee=At[14]/(At[10]-1),Jt=At[14]/(At[10]+1),I=(At[9]+1)/At[5],he=(At[9]-1)/At[5],Ct=(At[8]-1)/At[0],Qt=(Ft[8]+1)/Ft[0],wt=Ee*Ct,pe=Ee*Qt,_t=Tt/(-Ct+Qt),Wt=_t*-Ct;if(ht.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Wt),Y.translateZ(_t),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const De=Ee+_t,be=Jt+_t,P=wt-Wt,E=pe+(Tt-Wt),H=I*Jt/be*De,J=he*Jt/be*De;Y.projectionMatrix.makePerspective(P,E,H,J,De,be),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function X(Y,ht){ht===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ht.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ht=Y.near,ot=Y.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),C.near=y.near=b.near=ht,C.far=y.far=b.far=ot,(z!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,k=C.far),C.layers.mask=Y.layers.mask|6,b.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;const Tt=Y.parent,At=C.cameras;X(C,Tt);for(let Ft=0;Ft<At.length;Ft++)X(At[Ft],Tt);At.length===2?$(C,b,y):C.projectionMatrix.copy(b.projectionMatrix),Q(Y,C,Tt)};function Q(Y,ht,ot){ot===null?Y.matrix.copy(ht.matrixWorld):(Y.matrix.copy(ot.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ht.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Js*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(Y){return g[Y]};let nt=null;function Dt(Y,ht){if(h=ht.getViewerPose(c||o),m=ht,h!==null){const ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Tt=!1;ot.length!==C.cameras.length&&(C.cameras.length=0,Tt=!0);for(let Jt=0;Jt<ot.length;Jt++){const I=ot[Jt];let he=null;if(f!==null)he=f.getViewport(I);else{const Qt=u.getViewSubImage(d,I);he=Qt.viewport,Jt===0&&(t.setRenderTargetTextures(x,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(x))}let Ct=S[Jt];Ct===void 0&&(Ct=new Je,Ct.layers.enable(Jt),Ct.viewport=new ae,S[Jt]=Ct),Ct.matrix.fromArray(I.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(I.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(he.x,he.y,he.width,he.height),Jt===0&&(C.matrix.copy(Ct.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Tt===!0&&C.cameras.push(Ct)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Jt=u.getDepthInformation(ot[0]);Jt&&Jt.isValid&&Jt.texture&&_.init(Jt,s.renderState)}if(At&&At.includes("camera-access")&&(t.state.unbindTexture(),u))for(let Jt=0;Jt<ot.length;Jt++){const I=ot[Jt].camera;if(I){let he=g[I];he||(he=new gf,g[I]=he);const Ct=u.getCameraImage(I);he.sourceTexture=Ct}}}for(let ot=0;ot<v.length;ot++){const Tt=w[ot],At=v[ot];Tt!==null&&At!==void 0&&At.update(Tt,ht,c||o)}nt&&nt(Y,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}const bt=new uf;bt.setAnimationLoop(Dt),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}}const zi=new wn,z_=new le;function k_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Yu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,v=M.envMapRotation;x&&(g.envMap.value=x,zi.copy(v),zi.x*=-1,zi.y*=-1,zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),g.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(zi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function c(M,x){let v=s[M.id];v===void 0&&(m(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",g));const w=x.program;n.updateUBOMapping(M,w);const A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const x=u();M.__bindingPointIndex=x;const v=i.createBuffer(),w=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=s[M.id],v=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=v.length;A<R;A++){const b=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,S=b.length;y<S;y++){const C=b[y];if(f(C,A,y,w)===!0){const z=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let K=0;K<k.length;K++){const D=k[K],N=_(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,z+V,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,V),V+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,v,w){const A=M.value,R=x+"_"+v;if(w[R]===void 0)return typeof A=="number"||typeof A=="boolean"?w[R]=A:w[R]=A.clone(),!0;{const b=w[R];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return w[R]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function m(M){const x=M.uniforms;let v=0;const w=16;for(let R=0,b=x.length;R<b;R++){const y=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,C=y.length;S<C;S++){const z=y[S],k=Array.isArray(z.value)?z.value:[z.value];for(let V=0,K=k.length;V<K;V++){const D=k[V],N=_(D),U=v%w,$=U%N.boundary,X=U+$;v+=$,X!==0&&w-X<N.storage&&(v+=w-X),z.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=N.storage}}}const A=v%w;return A>0&&(v+=w-A),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class G_{constructor(t={}){const{canvas:e=W0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=Ce;let A=0,R=0,b=null,y=-1,S=null;const C=new ae,z=new ae;let k=null;const V=new zt(0);let K=0,D=e.width,N=e.height,U=1,$=null,X=null;const Q=new ae(0,0,D,N),nt=new ae(0,0,D,N);let Dt=!1;const bt=new Pc;let Y=!1,ht=!1;const ot=new le,Tt=new L,At=new ae,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function Jt(){return b===null?U:1}let I=n;function he(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_c}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",et,!1),I===null){const O="webgl2";if(I=he(O,T),I===null)throw he(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ct,Qt,wt,pe,_t,Wt,De,be,P,E,H,J,tt,q,Et,at,Mt,yt,st,pt,It,St,ft,kt;function F(){Ct=new j1(I),Ct.init(),St=new U_(I,Ct),Qt=new X1(I,Ct,t,St),wt=new D_(I,Ct),Qt.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),pe=new eg(I),_t=new x_,Wt=new I_(I,Ct,wt,_t,Qt,St,pe),De=new Y1(v),be=new $1(v),P=new ap(I),ft=new V1(I,P),E=new Q1(I,P,pe,ft),H=new ig(I,E,P,pe),st=new ng(I,Qt,Wt),at=new q1(_t),J=new v_(v,De,be,Ct,Qt,ft,at),tt=new k_(v,_t),q=new y_,Et=new A_(Ct),yt=new G1(v,De,be,wt,H,f,l),Mt=new P_(v,H,Qt),kt=new H_(I,pe,Qt,wt),pt=new W1(I,Ct,pe),It=new tg(I,Ct,pe),pe.programs=J.programs,v.capabilities=Qt,v.extensions=Ct,v.properties=_t,v.renderLists=q,v.shadowMap=Mt,v.state=wt,v.info=pe}F();const rt=new B_(v,I);this.xr=rt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=Ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(T){T!==void 0&&(U=T,this.setSize(D,N,!1))},this.getSize=function(T){return T.set(D,N)},this.setSize=function(T,O,G=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,N=O,e.width=Math.floor(T*U),e.height=Math.floor(O*U),G===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(D*U,N*U).floor()},this.setDrawingBufferSize=function(T,O,G){D=T,N=O,U=G,e.width=Math.floor(T*G),e.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(Q)},this.setViewport=function(T,O,G,W){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,O,G,W),wt.viewport(C.copy(Q).multiplyScalar(U).round())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,O,G,W){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,O,G,W),wt.scissor(z.copy(nt).multiplyScalar(U).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(T){wt.setScissorTest(Dt=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){X=T},this.getClearColor=function(T){return T.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,G=!0){let W=0;if(T){let B=!1;if(b!==null){const it=b.texture.format;B=it===bc||it===Ec||it===Sc}if(B){const it=b.texture.type,dt=it===kn||it===ts||it===zr||it===kr||it===xc||it===Mc,vt=yt.getClearColor(),mt=yt.getClearAlpha(),Lt=vt.r,Ut=vt.g,Rt=vt.b;dt?(m[0]=Lt,m[1]=Ut,m[2]=Rt,m[3]=mt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Lt,_[1]=Ut,_[2]=Rt,_[3]=mt,I.clearBufferiv(I.COLOR,0,_))}else W|=I.COLOR_BUFFER_BIT}O&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),yt.dispose(),q.dispose(),Et.dispose(),_t.dispose(),De.dispose(),be.dispose(),H.dispose(),ft.dispose(),kt.dispose(),J.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",An),rt.removeEventListener("sessionend",jc),Di.stop()};function lt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=pe.autoReset,O=Mt.enabled,G=Mt.autoUpdate,W=Mt.needsUpdate,B=Mt.type;F(),pe.autoReset=T,Mt.enabled=O,Mt.autoUpdate=G,Mt.needsUpdate=W,Mt.type=B}function et(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){const O=T.target;O.removeEventListener("dispose",j),xt(O)}function xt(T){Ot(T),_t.remove(T)}function Ot(T){const O=_t.get(T).programs;O!==void 0&&(O.forEach(function(G){J.releaseProgram(G)}),T.isShaderMaterial&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,W,B,it){O===null&&(O=Ft);const dt=B.isMesh&&B.matrixWorld.determinant()<0,vt=Uf(T,O,G,W,B);wt.setMaterial(W,dt);let mt=G.index,Lt=1;if(W.wireframe===!0){if(mt=E.getWireframeAttribute(G),mt===void 0)return;Lt=2}const Ut=G.drawRange,Rt=G.attributes.position;let Kt=Ut.start*Lt,re=(Ut.start+Ut.count)*Lt;it!==null&&(Kt=Math.max(Kt,it.start*Lt),re=Math.min(re,(it.start+it.count)*Lt)),mt!==null?(Kt=Math.max(Kt,0),re=Math.min(re,mt.count)):Rt!=null&&(Kt=Math.max(Kt,0),re=Math.min(re,Rt.count));const Se=re-Kt;if(Se<0||Se===1/0)return;ft.setup(B,W,vt,G,mt);let fe,ce=pt;if(mt!==null&&(fe=P.get(mt),ce=It,ce.setIndex(fe)),B.isMesh)W.wireframe===!0?(wt.setLineWidth(W.wireframeLinewidth*Jt()),ce.setMode(I.LINES)):ce.setMode(I.TRIANGLES);else if(B.isLine){let Pt=W.linewidth;Pt===void 0&&(Pt=1),wt.setLineWidth(Pt*Jt()),B.isLineSegments?ce.setMode(I.LINES):B.isLineLoop?ce.setMode(I.LINE_LOOP):ce.setMode(I.LINE_STRIP)}else B.isPoints?ce.setMode(I.POINTS):B.isSprite&&ce.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))ce.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Pt=B._multiDrawStarts,_e=B._multiDrawCounts,$t=B._multiDrawCount,je=mt?P.get(mt).bytesPerElement:1,us=_t.get(W).currentProgram.getUniforms();for(let Qe=0;Qe<$t;Qe++)us.setValue(I,"_gl_DrawID",Qe),ce.render(Pt[Qe]/je,_e[Qe])}else if(B.isInstancedMesh)ce.renderInstances(Kt,Se,B.count);else if(G.isInstancedBufferGeometry){const Pt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,_e=Math.min(G.instanceCount,Pt);ce.renderInstances(Kt,Se,_e)}else ce.render(Kt,Se)};function ue(T,O,G){T.transparent===!0&&T.side===Xe&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,eo(T,O,G),T.side=Pi,T.needsUpdate=!0,eo(T,O,G),T.side=Xe):eo(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),p=Et.get(G),p.init(O),x.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const W=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const it=B.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){const vt=it[dt];ue(vt,G,B),W.add(vt)}else ue(it,G,B),W.add(it)}),p=x.pop(),W},this.compileAsync=function(T,O,G=null){const W=this.compile(T,O,G);return new Promise(B=>{function it(){if(W.forEach(function(dt){_t.get(dt).currentProgram.isReady()&&W.delete(dt)}),W.size===0){B(T);return}setTimeout(it,10)}Ct.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ee=null;function Wn(T){ee&&ee(T)}function An(){Di.stop()}function jc(){Di.start()}const Di=new uf;Di.setAnimationLoop(Wn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(T){ee=T,rt.setAnimationLoop(T),T===null?Di.stop():Di.start()},rt.addEventListener("sessionstart",An),rt.addEventListener("sessionend",jc),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,O,b),p=Et.get(T,x.length),p.init(O),x.push(p),ot.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),bt.setFromProjectionMatrix(ot,On,O.reversedDepth),ht=this.localClippingEnabled,Y=at.init(this.clippingPlanes,ht),g=q.get(T,M.length),g.init(),M.push(g),rt.enabled===!0&&rt.isPresenting===!0){const it=v.xr.getDepthSensingMesh();it!==null&&Ea(it,O,-1/0,v.sortObjects)}Ea(T,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort($,X),Ee=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ee&&yt.addToRenderList(g,T),this.info.render.frame++,Y===!0&&at.beginShadows();const G=p.state.shadowsArray;Mt.render(G,T,O),Y===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){const it=O.cameras;if(B.length>0)for(let dt=0,vt=it.length;dt<vt;dt++){const mt=it[dt];th(W,B,T,mt)}Ee&&yt.render(T);for(let dt=0,vt=it.length;dt<vt;dt++){const mt=it[dt];Qc(g,T,mt,mt.viewport)}}else B.length>0&&th(W,B,T,O),Ee&&yt.render(T),Qc(g,T,O);b!==null&&R===0&&(Wt.updateMultisampleRenderTarget(b),Wt.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(v,T,O),ft.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],Y===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ea(T,O,G,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||bt.intersectsSprite(T)){W&&At.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ot);const dt=H.update(T),vt=T.material;vt.visible&&g.push(T,dt,vt,G,At.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||bt.intersectsObject(T))){const dt=H.update(T),vt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),At.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),At.copy(dt.boundingSphere.center)),At.applyMatrix4(T.matrixWorld).applyMatrix4(ot)),Array.isArray(vt)){const mt=dt.groups;for(let Lt=0,Ut=mt.length;Lt<Ut;Lt++){const Rt=mt[Lt],Kt=vt[Rt.materialIndex];Kt&&Kt.visible&&g.push(T,dt,Kt,G,At.z,Rt)}}else vt.visible&&g.push(T,dt,vt,G,At.z,null)}}const it=T.children;for(let dt=0,vt=it.length;dt<vt;dt++)Ea(it[dt],O,G,W)}function Qc(T,O,G,W){const B=T.opaque,it=T.transmissive,dt=T.transparent;p.setupLightsView(G),Y===!0&&at.setGlobalState(v.clippingPlanes,G),W&&wt.viewport(C.copy(W)),B.length>0&&to(B,O,G),it.length>0&&to(it,O,G),dt.length>0&&to(dt,O,G),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function th(T,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new es(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?jr:kn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const it=p.state.transmissionRenderTarget[W.id],dt=W.viewport||C;it.setSize(dt.z*v.transmissionResolutionScale,dt.w*v.transmissionResolutionScale);const vt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Lt=v.getActiveMipmapLevel();v.setRenderTarget(it),v.getClearColor(V),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),Ee&&yt.render(G);const Ut=v.toneMapping;v.toneMapping=Ri;const Rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Y===!0&&at.setGlobalState(v.clippingPlanes,W),to(T,G,W),Wt.updateMultisampleRenderTarget(it),Wt.updateRenderTargetMipmap(it),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let re=0,Se=O.length;re<Se;re++){const fe=O[re],ce=fe.object,Pt=fe.geometry,_e=fe.material,$t=fe.group;if(_e.side===Xe&&ce.layers.test(W.layers)){const je=_e.side;_e.side=qe,_e.needsUpdate=!0,eh(ce,G,W,Pt,_e,$t),_e.side=je,_e.needsUpdate=!0,Kt=!0}}Kt===!0&&(Wt.updateMultisampleRenderTarget(it),Wt.updateRenderTargetMipmap(it))}v.setRenderTarget(vt,mt,Lt),v.setClearColor(V,K),Rt!==void 0&&(W.viewport=Rt),v.toneMapping=Ut}function to(T,O,G){const W=O.isScene===!0?O.overrideMaterial:null;for(let B=0,it=T.length;B<it;B++){const dt=T[B],vt=dt.object,mt=dt.geometry,Lt=dt.group;let Ut=dt.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),vt.layers.test(G.layers)&&eh(vt,O,G,mt,Ut,Lt)}}function eh(T,O,G,W,B,it){T.onBeforeRender(v,O,G,W,B,it),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(v,O,G,W,T,it),B.transparent===!0&&B.side===Xe&&B.forceSinglePass===!1?(B.side=qe,B.needsUpdate=!0,v.renderBufferDirect(G,O,W,B,T,it),B.side=Pi,B.needsUpdate=!0,v.renderBufferDirect(G,O,W,B,T,it),B.side=Xe):v.renderBufferDirect(G,O,W,B,T,it),T.onAfterRender(v,O,G,W,B,it)}function eo(T,O,G){O.isScene!==!0&&(O=Ft);const W=_t.get(T),B=p.state.lights,it=p.state.shadowsArray,dt=B.state.version,vt=J.getParameters(T,B.state,it,O,G),mt=J.getProgramCacheKey(vt);let Lt=W.programs;W.environment=T.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(T.isMeshStandardMaterial?be:De).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",j),Lt=new Map,W.programs=Lt);let Ut=Lt.get(mt);if(Ut!==void 0){if(W.currentProgram===Ut&&W.lightsStateVersion===dt)return ih(T,vt),Ut}else vt.uniforms=J.getUniforms(T),T.onBeforeCompile(vt,v),Ut=J.acquireProgram(vt,mt),Lt.set(mt,Ut),W.uniforms=vt.uniforms;const Rt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=at.uniform),ih(T,vt),W.needsLights=Ff(T),W.lightsStateVersion=dt,W.needsLights&&(Rt.ambientLightColor.value=B.state.ambient,Rt.lightProbe.value=B.state.probe,Rt.directionalLights.value=B.state.directional,Rt.directionalLightShadows.value=B.state.directionalShadow,Rt.spotLights.value=B.state.spot,Rt.spotLightShadows.value=B.state.spotShadow,Rt.rectAreaLights.value=B.state.rectArea,Rt.ltc_1.value=B.state.rectAreaLTC1,Rt.ltc_2.value=B.state.rectAreaLTC2,Rt.pointLights.value=B.state.point,Rt.pointLightShadows.value=B.state.pointShadow,Rt.hemisphereLights.value=B.state.hemi,Rt.directionalShadowMap.value=B.state.directionalShadowMap,Rt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Rt.spotShadowMap.value=B.state.spotShadowMap,Rt.spotLightMatrix.value=B.state.spotLightMatrix,Rt.spotLightMap.value=B.state.spotLightMap,Rt.pointShadowMap.value=B.state.pointShadowMap,Rt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Ut,W.uniformsList=null,Ut}function nh(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=qo.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function ih(T,O){const G=_t.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Uf(T,O,G,W,B){O.isScene!==!0&&(O=Ft),Wt.resetTextureUnits();const it=O.fog,dt=W.isMeshStandardMaterial?O.environment:null,vt=b===null?v.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ks,mt=(W.isMeshStandardMaterial?be:De).get(W.envMap||dt),Lt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ut=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,re=!!G.morphAttributes.color;let Se=Ri;W.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Se=v.toneMapping);const fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=fe!==void 0?fe.length:0,Pt=_t.get(W),_e=p.state.lights;if(Y===!0&&(ht===!0||T!==S)){const He=T===S&&W.id===y;at.setState(W,T,He)}let $t=!1;W.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==_e.state.version||Pt.outputColorSpace!==vt||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==mt||W.fog===!0&&Pt.fog!==it||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==Lt||Pt.vertexTangents!==Ut||Pt.morphTargets!==Rt||Pt.morphNormals!==Kt||Pt.morphColors!==re||Pt.toneMapping!==Se||Pt.morphTargetsCount!==ce)&&($t=!0):($t=!0,Pt.__version=W.version);let je=Pt.currentProgram;$t===!0&&(je=eo(W,O,B));let us=!1,Qe=!1,dr=!1;const ve=je.getUniforms(),sn=Pt.uniforms;if(wt.useProgram(je.program)&&(us=!0,Qe=!0,dr=!0),W.id!==y&&(y=W.id,Qe=!0),us||S!==T){wt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(I,"projectionMatrix",T.projectionMatrix),ve.setValue(I,"viewMatrix",T.matrixWorldInverse);const Ke=ve.map.cameraPosition;Ke!==void 0&&Ke.setValue(I,Tt.setFromMatrixPosition(T.matrixWorld)),Qt.logarithmicDepthBuffer&&ve.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Qe=!0,dr=!0)}if(B.isSkinnedMesh){ve.setOptional(I,B,"bindMatrix"),ve.setOptional(I,B,"bindMatrixInverse");const He=B.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ve.setValue(I,"boneTexture",He.boneTexture,Wt))}B.isBatchedMesh&&(ve.setOptional(I,B,"batchingTexture"),ve.setValue(I,"batchingTexture",B._matricesTexture,Wt),ve.setOptional(I,B,"batchingIdTexture"),ve.setValue(I,"batchingIdTexture",B._indirectTexture,Wt),ve.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&ve.setValue(I,"batchingColorTexture",B._colorsTexture,Wt));const rn=G.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&st.update(B,G,je),(Qe||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,ve.setValue(I,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(sn.envMap.value=mt,sn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(sn.envMapIntensity.value=O.environmentIntensity),Qe&&(ve.setValue(I,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&Nf(sn,dr),it&&W.fog===!0&&tt.refreshFogUniforms(sn,it),tt.refreshMaterialUniforms(sn,W,U,N,p.state.transmissionRenderTarget[T.id]),qo.upload(I,nh(Pt),sn,Wt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qo.upload(I,nh(Pt),sn,Wt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(I,"center",B.center),ve.setValue(I,"modelViewMatrix",B.modelViewMatrix),ve.setValue(I,"normalMatrix",B.normalMatrix),ve.setValue(I,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const He=W.uniformsGroups;for(let Ke=0,ba=He.length;Ke<ba;Ke++){const Ii=He[Ke];kt.update(Ii,je),kt.bind(Ii,je)}}return je}function Nf(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ff(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,O,G){const W=_t.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),_t.get(T.texture).__webglTexture=O,_t.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const G=_t.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const Of=I.createFramebuffer();this.setRenderTarget=function(T,O=0,G=0){b=T,A=O,R=G;let W=!0,B=null,it=!1,dt=!1;if(T){const mt=_t.get(T);if(mt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(mt.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(mt.__hasExternalTextures)Wt.rebindTextures(T,_t.get(T.texture).__webglTexture,_t.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Rt=T.depthTexture;if(mt.__boundDepthTexture!==Rt){if(Rt!==null&&_t.has(Rt)&&(T.width!==Rt.image.width||T.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}const Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(dt=!0);const Ut=_t.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[O])?B=Ut[O][G]:B=Ut[O],it=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?B=_t.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?B=Ut[G]:B=Ut,C.copy(T.viewport),z.copy(T.scissor),k=T.scissorTest}else C.copy(Q).multiplyScalar(U).floor(),z.copy(nt).multiplyScalar(U).floor(),k=Dt;if(G!==0&&(B=Of),wt.bindFramebuffer(I.FRAMEBUFFER,B)&&W&&wt.drawBuffers(T,B),wt.viewport(C),wt.scissor(z),wt.setScissorTest(k),it){const mt=_t.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,mt.__webglTexture,G)}else if(dt){const mt=O;for(let Lt=0;Lt<T.textures.length;Lt++){const Ut=_t.get(T.textures[Lt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Lt,Ut.__webglTexture,G,mt)}}else if(T!==null&&G!==0){const mt=_t.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mt.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(T,O,G,W,B,it,dt,vt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=_t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt){wt.bindFramebuffer(I.FRAMEBUFFER,mt);try{const Lt=T.textures[vt],Ut=Lt.format,Rt=Lt.type;if(!Qt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&G>=0&&G<=T.height-B&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+vt),I.readPixels(O,G,W,B,St.convert(Ut),St.convert(Rt),it))}finally{const Lt=b!==null?_t.get(b).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,O,G,W,B,it,dt,vt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=_t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt)if(O>=0&&O<=T.width-W&&G>=0&&G<=T.height-B){wt.bindFramebuffer(I.FRAMEBUFFER,mt);const Lt=T.textures[vt],Ut=Lt.format,Rt=Lt.type;if(!Qt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.bufferData(I.PIXEL_PACK_BUFFER,it.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+vt),I.readPixels(O,G,W,B,St.convert(Ut),St.convert(Rt),0);const re=b!==null?_t.get(b).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,re);const Se=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await X0(I,Se,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,it),I.deleteBuffer(Kt),I.deleteSync(Se),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,G=0){const W=Math.pow(2,-G),B=Math.floor(T.image.width*W),it=Math.floor(T.image.height*W),dt=O!==null?O.x:0,vt=O!==null?O.y:0;Wt.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,dt,vt,B,it),wt.unbindTexture()};const Bf=I.createFramebuffer(),zf=I.createFramebuffer();this.copyTextureToTexture=function(T,O,G=null,W=null,B=0,it=null){it===null&&(B!==0?(zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=B,B=0):it=0);let dt,vt,mt,Lt,Ut,Rt,Kt,re,Se;const fe=T.isCompressedTexture?T.mipmaps[it]:T.image;if(G!==null)dt=G.max.x-G.min.x,vt=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,Lt=G.min.x,Ut=G.min.y,Rt=G.isBox3?G.min.z:0;else{const rn=Math.pow(2,-B);dt=Math.floor(fe.width*rn),vt=Math.floor(fe.height*rn),T.isDataArrayTexture?mt=fe.depth:T.isData3DTexture?mt=Math.floor(fe.depth*rn):mt=1,Lt=0,Ut=0,Rt=0}W!==null?(Kt=W.x,re=W.y,Se=W.z):(Kt=0,re=0,Se=0);const ce=St.convert(O.format),Pt=St.convert(O.type);let _e;O.isData3DTexture?(Wt.setTexture3D(O,0),_e=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Wt.setTexture2DArray(O,0),_e=I.TEXTURE_2D_ARRAY):(Wt.setTexture2D(O,0),_e=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const $t=I.getParameter(I.UNPACK_ROW_LENGTH),je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),us=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),dr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,fe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Rt);const ve=T.isDataArrayTexture||T.isData3DTexture,sn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const rn=_t.get(T),He=_t.get(O),Ke=_t.get(rn.__renderTarget),ba=_t.get(He.__renderTarget);wt.bindFramebuffer(I.READ_FRAMEBUFFER,Ke.__webglFramebuffer),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let Ii=0;Ii<mt;Ii++)ve&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.get(T).__webglTexture,B,Rt+Ii),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.get(O).__webglTexture,it,Se+Ii)),I.blitFramebuffer(Lt,Ut,dt,vt,Kt,re,dt,vt,I.DEPTH_BUFFER_BIT,I.NEAREST);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||_t.has(T)){const rn=_t.get(T),He=_t.get(O);wt.bindFramebuffer(I.READ_FRAMEBUFFER,Bf),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,zf);for(let Ke=0;Ke<mt;Ke++)ve?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rn.__webglTexture,B,Rt+Ke):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rn.__webglTexture,B),sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.__webglTexture,it,Se+Ke):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,He.__webglTexture,it),B!==0?I.blitFramebuffer(Lt,Ut,dt,vt,Kt,re,dt,vt,I.COLOR_BUFFER_BIT,I.NEAREST):sn?I.copyTexSubImage3D(_e,it,Kt,re,Se+Ke,Lt,Ut,dt,vt):I.copyTexSubImage2D(_e,it,Kt,re,Lt,Ut,dt,vt);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else sn?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(_e,it,Kt,re,Se,dt,vt,mt,ce,Pt,fe.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(_e,it,Kt,re,Se,dt,vt,mt,ce,fe.data):I.texSubImage3D(_e,it,Kt,re,Se,dt,vt,mt,ce,Pt,fe):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,it,Kt,re,dt,vt,ce,Pt,fe.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,it,Kt,re,fe.width,fe.height,ce,fe.data):I.texSubImage2D(I.TEXTURE_2D,it,Kt,re,dt,vt,ce,Pt,fe);I.pixelStorei(I.UNPACK_ROW_LENGTH,$t),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,us),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,dr),it===0&&O.generateMipmaps&&I.generateMipmap(_e),wt.unbindTexture()},this.copyTextureToTexture3D=function(T,O,G=null,W=null,B=0){return zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,G,W,B)},this.initRenderTarget=function(T){_t.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){A=0,R=0,b=null,wt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}function V_(i,t){const e=document.documentElement,n=document,s=document.getElementById("screen-mode"),r=document.getElementById("rotate-screen-mode"),o=document.getElementById("screen-guide"),a=document.getElementById("screen-guide-text"),l=document.getElementById("screen-guide-close"),c=matchMedia("(display-mode: standalone)"),h=matchMedia("(display-mode: fullscreen)"),u=navigator.standalone,d=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let f=!1,m=!1,_=null;const g=()=>n.fullscreenElement??n.webkitFullscreenElement,p=()=>typeof e.requestFullscreen=="function"&&n.fullscreenEnabled!==!1||typeof e.webkitRequestFullscreen=="function"&&n.webkitFullscreenEnabled!==!1;function M(){const w=!!g(),A=!!(u||c.matches||h.matches),R=w?"Выйти из полноэкранного режима":"На весь экран";s.hidden=r.hidden=!w&&(A||!i&&!p()),s.title=r.textContent=R,s.setAttribute("aria-label",R),s.setAttribute("aria-pressed",String(w)),t()}function x(w){_=w,a.textContent=d?"Откройте игру в Safari, нажмите «Поделиться» → «На экран „Домой“». Если есть переключатель «Открывать как веб‑приложение», включите его. Затем запустите «Подъезд» с домашнего экрана.":i?"Откройте игру в обычной вкладке браузера. Для запуска без адресной строки выберите в меню браузера «Установить приложение» или «Добавить на главный экран», затем откройте «Подъезд» со значка.":"Откройте игру в отдельной вкладке. Если полноэкранный режим недоступен, используйте команду полноэкранного просмотра в меню браузера.",typeof o.showModal=="function"?o.showModal():o.setAttribute("open",""),l.focus()}l.addEventListener("click",()=>{typeof o.close=="function"?o.close():(o.removeAttribute("open"),_==null||_.focus())}),o.addEventListener("close",()=>_==null?void 0:_.focus());async function v(w){var A,R;if(!m){m=!0;try{g()?typeof n.exitFullscreen=="function"?await n.exitFullscreen():await((A=n.webkitExitFullscreen)==null?void 0:A.call(n)):p()?typeof e.requestFullscreen=="function"&&n.fullscreenEnabled!==!1?await e.requestFullscreen({navigationUI:"hide"}):await((R=e.webkitRequestFullscreen)==null?void 0:R.call(e)):w&&x(w)}catch{w&&x(w)}finally{m=!1,M()}}}for(const w of[s,r])w.addEventListener("click",()=>{f=!0,v(w)});return document.addEventListener("fullscreenchange",M),document.addEventListener("webkitfullscreenchange",M),c.addEventListener("change",M),h.addEventListener("change",M),M(),()=>{f||!i||(f=!0,!g()&&!u&&!c.matches&&!h.matches&&p()&&v())}}const we=5.6,_f=[9,10,10,11,11],ta=_f.length,wi=[[0,-1],[1,0],[0,1],[-1,0]],Gs=i=>(i+2)%4;function Me(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ol(i,t){for(let e=i.length-1;e>0;e--){const n=Math.floor(t()*(e+1)),s=i[e];i[e]=i[n],i[n]=s}return i}function ic(i,t,e=n=>!0){const n=[t],s=Array(i.length).fill(-1),r=Array(i.length).fill(-1);r[t]=0;for(let o=0;o<n.length;o++){const a=n[o];for(const l of i[a].links)l<0||r[l]>=0||!e(l)||(s[l]=a,r[l]=r[a]+1,n.push(l))}return{queue:n,parent:s,distance:r}}function sc(i,t,e,n){const{parent:s,distance:r}=ic(i,t,n);if(r[e]<0)return[];const o=[];for(let a=e;a!==t;a=s[a])o.unshift(a);return o}function W_(i,t){const e=_f[t-1],n=Me(i^Math.imul(t,95127411));for(;;){const s=Array.from({length:e*e},(b,y)=>({id:y,x:y%e,z:Math.floor(y/e),links:[-1,-1,-1,-1],kind:"hall"})),r=(b,y)=>{const[S,C]=wi[y],z=b.x+S,k=b.z+C;return z>=0&&z<e&&k>=0&&k<e?k*e+z:-1},o=(b,y,S)=>{s[b].links[S]=y,s[y].links[Gs(S)]=b},a=Math.floor(n()*e)+(n()<.5?0:e*(e-1)),l=[a],c=new Set(l);for(;l.length;){const b=l[l.length-1],y=l[l.length-2],S=y===void 0?-1:Gs(s[b].links.indexOf(y)),C=ol([0,1,2,3],n);S>=0&&n()<.66&&C.unshift(S);const z=C.find(k=>{const V=r(s[b],k);return V>=0&&!c.has(V)});if(z===void 0)l.pop();else{const k=r(s[b],z);o(b,k,z),c.add(k),l.push(k)}}const h=s.filter(b=>b.id!==a&&b.links.filter(y=>y>=0).length===1);if(h.length<7)continue;const u=new Set([...h.map(b=>b.id),a]),d=ol(s.flatMap(b=>[1,2].flatMap(y=>{const S=r(b,y);return S>=0&&b.links[y]<0&&!u.has(b.id)&&!u.has(S)?[[b.id,S,y]]:[]})),n),f=17+(t>2?4:0);for(const[b,y,S]of d.slice(0,f))o(b,y,S);const{distance:m}=ic(s,a);h.sort((b,y)=>m[y.id]-m[b.id]);const _=h[0];if(m[_.id]<14)continue;const g=[a,...sc(s,a,_.id,()=>!0)];let p=0;for(let b=1;b<g.length;b++){const y=g[b-1],S=g[b],C=s[y].links.indexOf(S);s[y].links[C]=s[S].links[Gs(C)]=-1,ic(s,y).distance[S]>=0&&p++,o(y,S,C)}if(p<g.length*.63)continue;_.kind="stairs";const M=h.slice(1).reverse();let x=-1;if(t>1){const b=M.find(y=>m[y.id]>=3&&m[y.id]<=9)??M[0];b.kind="safe",x=b.id}const w=ol(M.filter(b=>b.id!==x),n).slice(0,5+Math.floor(n()*3)),A=Me(i^Math.imul(t,180113));for(const b of w)b.kind="apartment",b.rooms=1+Math.floor(n()*3),b.bathroom=A()<.62;w.some(b=>b.bathroom)||(w[0].bathroom=!0);const R=s.filter(b=>b.kind==="hall"&&m[b.id]>=9&&m[b.id]<=17);return{cells:s,side:e,start:a,stairs:_.id,safe:x,stalker:R[Math.floor(n()*R.length)].id}}}function uu(i,t,e){const n=Math.floor(t/we+.5),s=Math.floor(e/we+.5);return n>=0&&n<i&&s>=0&&s<i?s*i+n:-1}const fu=new ye({color:4602674,roughness:.95}),X_=new ye({color:7627352,roughness:.95}),Lo=new ye({color:7951179,roughness:.91}),q_=new ye({color:1445647,roughness:.58}),Y_=new ls(1,12,8),Z_=new ri(.011,.015,.058,7);function K_(i){return i<.25}class J_{constructor(t){Z(this,"model",new me);Z(this,"feet",[]);Z(this,"tail",[]);Z(this,"runs",[]);Z(this,"current");const e=(n,s,r,o,a,l,c)=>{const h=new Vt(Y_,n);return h.position.set(s,r,o),h.scale.set(a,l,c),this.model.add(h),h};e(fu,0,.095,-.039,.103,.076,.152),e(X_,0,.071,.036,.086,.054,.123),e(fu,0,.114,.109,.07,.061,.083),e(Lo,0,.1,.178,.029,.021,.033);for(const n of[-1,1]){e(Lo,n*.057,.155,.084,.033,.042,.017),e(q_,n*.058,.127,.14,.014,.014,.012);for(const s of[-.1,.08])this.feet.push(e(Lo,n*.076,.033,s,.026,.02,.04))}for(let n=0;n<7;n++){const s=new Vt(Z_,Lo);s.rotation.x=Math.PI/2,s.position.set(0,.037,-.16-n*.045),s.scale.x=s.scale.z=1-n*.1,this.model.add(s),this.tail.push(s)}t.add(this.model),this.clear()}clear(){this.model.visible=!1,this.runs=[],this.current=void 0}add(t,e,n,s){this.runs.push({from:t,to:e,drift:n,ready:K_(s),triggered:!1,started:0})}update(t,e,n){let s=!1;if(!this.current){const h=this.runs.find(u=>!u.triggered&&Math.hypot(e.x-u.from.x,e.z-u.from.z)<4.3&&n(e,u.from));h&&(h.triggered=!0,h.ready&&(h.started=t,this.current=h,s=!0))}const r=this.current;if(!r)return s;const o=Math.hypot(r.to.x-r.from.x,r.to.z-r.from.z),a=(t-r.started)*4.25/o;if(a>1)return this.current=void 0,this.model.visible=!1,s;const l=Math.sin(Math.PI*a)**.67;this.model.visible=!0,this.model.position.set(Zt.lerp(r.from.x,r.to.x,a)+r.drift.x*l,Math.abs(Math.sin(t*43))*.025,Zt.lerp(r.from.z,r.to.z,a)+r.drift.z*l);const c=Math.sin(Math.PI*Math.min(1,a+.018))**.67;this.model.rotation.y=Math.atan2(r.to.x-r.from.x+(c-l)*r.drift.x*55,r.to.z-r.from.z+(c-l)*r.drift.z*55);for(let h=0;h<this.feet.length;h++){const u=Math.sin(t*46+(h===0||h===3?0:Math.PI));this.feet[h].rotation.x=.57*u,this.feet[h].position.y=.024+.024*Math.max(0,u)}for(let h=0;h<this.tail.length;h++)this.tail[h].position.x=Math.sin(t*19-h*.4)*h*.007,this.tail[h].rotation.y=Math.sin(t*19-h*.4)*.4;return s}}function $_(i){const t=Me(1982);function e(c,h=.91){const u=i(256,256,d=>{c(d);for(let f=0;f<16600;f++)d.fillStyle=f%2?"#f3eacc":"#1e120a",d.globalAlpha=t()*.14,d.fillRect(t()*256,t()*256,1+t()*2,1);d.globalAlpha=1});return new ye({map:u,roughness:h})}const n=e(c=>{c.fillStyle="#565b52",c.fillRect(0,0,256,256);for(let h=0;h<256;h+=32)for(let u=0;u<256;u+=32)c.fillStyle=h===32?"#437171":["#7eaaa6","#81a8a0","#8baea0"][Math.floor(t()*3)],c.fillRect(u+1,h+1,31,31),c.fillStyle="#c9dcc4",c.fillRect(u+2,h+2,28,1),h===32?(c.beginPath(),c.moveTo(u,h+16),c.lineTo(u+16,h+6),c.lineTo(u+32,h+16),c.lineTo(u+16,h+26),c.closePath(),c.fill(),c.fillStyle="#588181",c.fillRect(u+13,h+13,6,6)):t()<.1&&(c.strokeStyle="#496463",c.beginPath(),c.moveTo(u,h+16),c.lineTo(u+8,h+10),c.lineTo(u+12,h+12),c.lineTo(u+18,h),c.stroke())},.49),s=e(c=>{c.fillStyle="#ac9978",c.fillRect(0,0,256,256);for(let h=0;h<256;h+=16){c.fillStyle="#84694e",c.fillRect(h,0,1,256),c.fillStyle="#c4ae88",c.fillRect(h+1,0,1,256);for(let u=h%32-16;u<256;u+=32){c.fillStyle="#896e55",c.fillRect(h+8,u+9,1,15);for(const d of[-1,1])for(const f of[10,17])c.beginPath(),c.ellipse(h+8.5+d*2.8,u+f,3.9,1.65,d*-.9,0,2*Math.PI),c.fill()}}}),r=e(c=>{c.fillStyle="#342720",c.fillRect(0,0,256,256);for(let h=0;h<256;h+=32)for(let u=0;u<256;u+=32){c.save(),c.translate(u+16,h+16),(u+h)%64&&c.rotate(Math.PI/2);for(let d=-16;d<16;d+=8){c.fillStyle=["#785340","#76523c","#76553c","#825e44","#6c4938"][Math.floor(t()*5)],c.fillRect(-15.4,d+.5,31.4,7.5);for(let f=0;f<5;f++)c.fillStyle=t()>.5?"#38271e53":"#d1b48048",c.fillRect(-15+t()*14,d+t()*6+1,t()*16,.6)}c.restore()}},.74),o=e(c=>{c.fillStyle="#868a81",c.fillRect(0,0,256,256),c.fillStyle="#d7bc91",c.beginPath(),c.arc(62,81,31,0,2*Math.PI),c.fill();for(let h=0;h<95;h++){const u=t()*256;c.fillStyle="#4c5349",c.fillRect(u,98+18*Math.sin(u/50)-t()*28,16,110)}c.fillStyle="#798781",c.fillRect(0,135,256,130);for(let h=0;h<250;h++)c.fillStyle=h%2?"#505e58":"#a9ac9c",c.fillRect(t()*256,135+t()*121,t()*30,2);for(const[h,u]of[[32,99],[208,171],[234,117],[169,102]]){c.fillStyle="#403728",c.fillRect(h-4,231-u,8,u);for(let d=0;d<15;d++){const f=218-u+d*u/20;c.fillStyle=d%2?"#293a2b":"#334032",c.beginPath(),c.moveTo(h,f),c.lineTo(h+d*2.5,f+31),c.lineTo(h-d*2.5,f+31),c.fill()}}c.fillStyle="#48493a",c.fillRect(0,224,256,32)}),a=e(c=>{c.fillStyle="#c9c4a8",c.fillRect(0,0,256,256),c.strokeStyle="#777261",c.lineWidth=3,c.strokeRect(8,8,240,240),c.fillStyle="#9b3024",c.fillRect(63,81,130,44),c.fillRect(106,38,44,130),c.font="bold 32px Arial",c.textAlign="center",c.fillText("АПТЕЧКА",128,214);for(let h=0;h<380;h++){const u=t()*256,d=t()*256;Math.min(u,d,256-u,256-d)>10||(c.fillStyle="#734f32",c.fillRect(u,d,1+t()*7,t()*5))}},.57),l=new Tn({map:i(256,256,c=>{c.fillStyle="#263445",c.fillRect(0,0,256,256);for(let h=-17;h<256;h+=73){const u=69+t()*109;c.fillStyle="#151c25",c.fillRect(h,u,68,256);for(let d=u+7;d<256;d+=15)for(let f=0;f<5;f++)c.fillStyle=t()<.12?"#977a51":"#202a34",c.fillRect(h+6+f*12,d,7,9)}c.fillStyle="#96a6a722";for(let h=0;h<730;h++)c.fillRect(t()*256,t()*256,1,t()**3*28+1)})});return{wallPaper:s,parquet:r,ceramic:n,landscape:o,medicine:a,windowPane:l}}function j_({room:i,cell:t,materials:e,boxes:n,draw:s,random:r,block:o,container:a,loose:l,hide:c}){const h=n.box.bind(n),u=t.rooms??1,d=t.bathroom,f=.64,m=-.96,_=Math.PI,g=t.id%2?e.cloth:e.cushion,p=t.id%2?e.cushion:e.cloth,M=3.47;function x(D,N,U,$,X,Q){h(D,N,X*.5,U,$,X,Q),o(N,U,$,Q)}function v(D,N,U,$,X,Q,nt,Dt=1){const bt=new Vt(new ri(.5,Dt*.5,1,12),D);return bt.position.set(N,U,$),bt.scale.set(X,Q,nt),i.add(bt),bt}function w(D,N,U,$,X){const Q=(Dt,bt,Y=0)=>{if(bt<=Dt)return;const ht=D?(Dt+bt)/2:N,ot=D?N:(Dt+bt)/2,Tt=D?bt-Dt:.12,At=D?.12:bt-Dt;h(e.wallPaper,ht,(M+Y)/2,ot,Tt,M-Y,At),Y||(h(e.darkWood,ht,.065,ot,Tt+.028,.13,At+.028),o(ht,ot,Tt,At))};if(X===void 0)return Q(U,$);const nt=.56;Q(U,X-nt),Q(X+nt,$),Q(X-nt,X+nt,2.22);for(const Dt of[-1,1]){const bt=X+Dt*nt;h(e.wood,D?bt:N,1.12,D?N:bt,D?.085:.185,2.24,D?.185:.085)}h(e.wood,D?X:N,2.22,D?N:X,D?1.22:.19,.1,D?.19:1.22),h(e.darkWood,D?X:N,.02,D?N:X,D?1.15:.15,.034,D?.15:1.15)}h(e.parquet,0,-.003,0,5.44,.022,5.44);for(const D of[-1,1])h(e.wallPaper,D*2.703,1.72,0,.029,3.44,5.42),h(e.darkWood,D*2.68,.067,0,.041,.134,5.36),h(e.wallPaper,D*1.767,1.72,-2.703,1.868,3.44,.029),h(e.darkWood,D*1.767,.067,-2.68,1.869,.134,.041),h(e.pale,D*2.656,3.38,0,.085,.14,5.36),h(e.pale,0,3.38,D*2.656,5.36,.14,.085);h(e.wallPaper,0,1.72,2.703,5.4,3.44,.029),h(e.darkWood,0,.067,2.68,5.36,.134,.041),(u>1||d)&&(d&&(w(!1,m,-2.7,0,-1.31),w(!0,0,-2.7,m)),u===2&&w(!0,0,d?m:-2.7,2.7,0),u===3&&(w(!0,0,d?m:-2.7,f,0),w(!0,0,f,2.7,1.36),w(!1,f,.06,2.7)));function A(D,N){h(e.trim,D,3.42,N,.19,.09,.19),h(e.shadow,D,3.18,N,.022,.51,.022),v(e.porcelain,D,2.88,N,.21,.22,.21,2.08),v(e.pale,D,2.76,N,.45,.029,.45),v(e.porcelain,D,2.73,N,.1,.086,.1,.61)}function R(D,N,U,$){h(g,D,.016,N,U,.015,$);for(const X of[-1,1]){for(const Q of[.065,.135])h(e.pale,D,.025,N+X*($/2-Q),U,.002,.025),h(e.pale,D+X*(U/2-Q),.025,N,.025,.002,$);for(let Q=0;Q<17;Q++)h(e.pale,D-U/2+U*(Q+.5)/17,.013,N+X*($/2+.025),.023,.009,.072)}}function b(D,N){const U=Math.sign(D);h(e.darkWood,D,1.83,N,.074,.79,1.03),h(e.can,D-.04*U,1.83,N,.02,.71,.95),h(e.landscape,D-.052*U,1.83,N,.015,.66,.9)}function y(D){h(e.trim,D,1.96,2.64,1.83,1.62,.096),h(e.windowPane,D,1.96,2.575,1.68,1.49,.038),h(e.pale,D-.18,1.96,2.54,.062,1.52,.072),h(e.pale,D,2.35,2.54,1.72,.063,.061),h(e.pale,D,1.14,2.55,1.97,.078,.22),h(e.darkWood,D,2.9,2.44,2.17,.045,.048);for(const N of[-1,1])for(let U=0;U<7;U++){const $=D+N*(.63+U*.06);h(g,$,1.92,2.427+U%2*.044,.079,1.93-U%3*.013,.055,N*(U%2?.54:-.54)),h(e.metal,$,2.89,2.44,.015,.079,.02)}}function S(D,N,U){const $=[e.cloth,e.paper,e.darkWood,e.blue,e.wood];for(let X=0;X<$.length;X++){const Q=.21+X%3*.027,nt=D+X*.052;h($[X],nt,N+Q/2,U,.049,Q,.16),h(e.can,nt,N+Q*.72,U-.081,.046,.014,.005)}}function C(D,N,U,$=!1){const X=$?_/2:_;x(e.darkWood,N,U,$?.6:.48,.72,$?.48:.6),h(e.wood,N,.739,U,.524,.056,.64,X);const Q=new me;Q.position.set(N,0,U),Q.rotation.y=X,i.add(Q),s(Q,e.wood,.25,.495,0,.036,.37,.555),s(Q,e.can,.29,.55,0,.065,.034,.185);const nt=Math.cos(X),Dt=-Math.sin(X);for(const bt of[-1,1])s(Q,e.darkWood,.13,.45,bt*.255,.24,.26,.029);h(e.wood,N+nt*.245,.177,U+Dt*.245,.035,.2,.545,X),h(e.pale,N+nt*.28,.193,U+Dt*.28,.058,.026,.126,X),a(D,N+nt*.33,.54,U+Dt*.33,Q,"тумбу")}function z(){const D=e.steel[t.id%e.steel.length];x(D,2.34,-1.33,.63,.85,.96),h(e.ceramic,2.66,1.44,-1.71,.037,1.29,1.86),h(e.foil,2.34,.87,-1.33,.67,.06,.99),h(e.shadow,2.34,.906,-1.38,.39,.012,.54),h(e.metal,2.34,.914,-1.38,.34,.009,.49),h(e.foil,2.57,1.055,-1.38,.038,.33,.037),h(e.foil,2.45,1.2,-1.38,.27,.036,.041),h(e.foil,2.33,1.17,-1.38,.032,.077,.035);for(const N of[-1,1])h(D,2.016,.446,-1.33+.23*N,.042,.71,.445),h(e.can,1.974,.617,-1.33+.085*N,.055,.19,.03),h(e.wood,2.47,1.99,-1.33+.25*N,.4,.62,.49),h(e.can,2.243,1.855,-1.33+.071*N,.057,.128,.028);x(e.porcelain,2.34,-2.174,.623,.88,.68),h(e.metal,2.014,.386,-2.174,.033,.472,.55),h(e.shadow,1.99,.386,-2.174,.024,.376,.441),h(e.foil,1.962,.642,-2.174,.084,.046,.559);for(let N=0;N<4;N++)v(e.trim,2.34+(N%2?.134:-.134),.893,-2.174+(N>1?.16:-.16),.218,.022,.218),h(e.metal,2,.755,-2.377+N*.135,.068,.06,.059);if(v(e.blue,2.47,.984,-2.01,.219,.161,.219,.93),v(e.foil,2.47,1.073,-2.01,.233,.021,.233),h(e.trim,2.47,1.105,-2.01,.058,.047,.058),h(e.metal,2.47,1.03,-2.215,.035,.033,.211),!d){x(e.pale,-2.22,-2.25,.77,1.87,.78);for(const[N,U]of[[.674,1.196],[1.587,.53]])h(e.porcelain,-2.22,N,-1.837,.753,U,.07),h(e.foil,-1.939,N+U*.25,-1.788,.05,.194,.064);h(e.paper,-2.23,.96,-1.795,.21,.265,.01,-.007),h(e.blue,-2.22,1.082,-1.78,.061,.041,.027),h(e.wood,-2.2,.777,-.71,.84,.072,.81),o(-2.2,-.71,.84,.81);for(const N of[-.32,.32])for(const U of[-.31,.31])h(e.darkWood,-2.2+N,.39,-.71+U,.062,.78,.062);v(e.porcelain,-2.36,.833,-.59,.25,.036,.25,.71),v(e.blue,-2.37,.876,-.94,.104,.13,.104,.91)}if(u>1)C(0,2.4,-.48),h(e.paper,2.41,.794,-.54,.234,.038,.167,.15),r()<.4?l(0,d?2.18:-1.95,d?.91:.82,d?-.945:-.71):r()<.25&&l(0,.36,.027,-.67),A(.53,-1.32);else{h(e.wood,2.357,.861,-.537,.659,.079,.637),o(2.357,-.537,.659,.637);for(const N of[2.089,2.596])for(const U of[-.754,-.302])h(e.darkWood,N,.41,U,.055,.821,.055);v(e.porcelain,2.285,.924,-.492,.239,.042,.239,.762),v(e.porcelain,2.464,.97,-.702,.111,.14,.111,.88),h(e.pale,2.443,1.786,-.493,.331,.058,.497);for(let N=0;N<3;N++)v([e.can,e.paper,e.porcelain][N],2.388,1.898,-.663+.146*N,.107,.167,.107),v(e.trim,2.388,1.994,-.663+.146*N,.113,.026,.113)}}function k(D){x(e.darkWood,-2.214,1.32,.8,.343,1.98),h(g,-2.504,.714,1.32,.245,.83,1.98);for(const N of[-1,1])h(g,-2.118,.454,1.32+N*.393,.657,.219,.772),h(g,-2.21,.61,1.32+N*.904,.89,.554,.201),h(p,-2.27,.765,1.32+N*.444,.202,.415,.48,N*.15);b(-2.636,1.36),y(-.7),R(-.767,1.05,1.69,1.36),x(e.wood,-.68,2.357,1.16,.619,.53),h(e.darkWood,-.68,.902,2.34,.858,.56,.486),h(e.trim,-.745,.909,2.08,.641,.477,.062),h(e.metal,-.745,.909,2.04,.573,.416,.037);for(const N of[.975,1.084])v(e.pale,-.33,N,2.07,.079,.065,.079).rotation.x=_/2;for(let N=0;N<6;N++)h(e.shadow,-.332,.724+N*.027,2.085,.103,.013,.026);S(-.89,.098,2.066),C(D,.237,2.36,!0),r()<.4?l(D,-1.182,.625,2.21):r()<.25&&l(D,-.721,.031,1.26),A(-.97,1.37)}function V(D){const N=u===3;x(e.darkWood,1.698,2.268,1.45,2.26,.72);for(const U of[-1,1]){const $=1.698+.353*U;h(e.wood,$,1.114,1.887,.684,2.072,.061),h(e.darkWood,$,1.299,1.85,.549,1.343,.021),h(e.wood,$,1.299,1.834,.473,1.272,.015),h(e.can,1.698+U*.094,1.156,1.802,.038,.202,.083)}h(e.wood,1.698,2.26,2.252,1.53,.113,.804),h(e.darkWood,1.611,2.461,2.255,.876,.288,.54);for(const U of[-1,1])h(e.metal,1.611+U*.272,2.467,2.255,.048,.3,.551);if(h(e.pale,1.611,2.467,1.965,.15,.044,.07),c(1.698,1.75),C(D,2.404,.862),h(e.darkWood,2.416,.8,.7,.29,.052,.179,.06),h(e.paper,2.416,.851,.7,.244,.047,.16,-.09),v(e.porcelain,2.425,.864,1,.104,.194,.104,1.22),N){b(2.626,.897),h(e.wood,.845,1.733,1.168,.301,.048,1.32);for(let U=0;U<12;U++){const $=.202+U%4*.028;h([e.wood,e.blue,e.can,e.cloth][U%4],.84,1.757+$/2,.774+U*.063,.224,$,.061)}R(1.48,.925,1.03,1.44),A(1.565,1.35)}else{y(-.407),b(-2.628,1.37),x(e.darkWood,-2.035,1.486,1.084,.372,2.082),h(e.wood,-2.035,.569,2.538,1.126,1.104,.078),h(e.porcelain,-2.035,.476,1.47,1.047,.228,2.013),h(g,-2.033,.601,1.133,1.081,.131,1.43),h(g,-1.496,.487,1.133,.05,.334,1.431);for(const U of[1.546,1.619,1.73])h(p,-2.033,.674,U,1.084,.017,.037);h(e.porcelain,-2.06,.697,2.204,.748,.209,.433,.094),x(e.wood,-1.095,2.307,.618,.626,.532),h(e.pale,-1.095,.736,2.307,.041,.261,.041),v(p,-1.095,.94,2.307,.212,.25,.212,1.6),R(-.232,1.131,2.097,1.526),A(-.27,1.164)}r()<.4?l(D,N?2.241:-1.28,N?.774:.637,N?.948:2.159):r()<.25&&l(D,N?1.28:.13,.031,.72)}function K(){h(e.ceramic,-1.86,.016,-1.38,1.65,.015,2.64);for(const nt of[-2.663,-.084])h(e.ceramic,-1.86,1.29,nt,1.646,2.544,.037);h(e.ceramic,-2.656,1.29,-1.373,.036,2.544,2.603);for(const[nt,Dt]of[[-2.27,.786],[-.409,.674]])h(e.ceramic,-1.035,1.29,nt,.028,2.544,Dt);h(e.pale,-2.103,2.94,-.126,.674,.36,.12);for(let nt=0;nt<7;nt++)h(e.trim,-2.103,2.818+nt*.041,-.196,.6,.019,.026);h(e.foil,-1.455,2.223,-2.573,.58,.137,.109),h(e.dimLamp,-1.455,2.222,-2.5,.492,.077,.05);for(const nt of[-2.534,-2.423]){v(e.foil,nt,1.752,-.231,.052,3.4,.052);for(const Dt of[.365,1.716,2.638])v(e.trim,nt,Dt,-.231,.072,.077,.072)}const D=-2.281,N=-1.788;x(e.pale,D,N,.723,.19,1.604),h(e.porcelain,D,.193,N,.62,.025,1.471);for(const nt of[-1,1])h(e.porcelain,D+nt*.325,.359,N,.073,.431,1.608),h(e.porcelain,D,.359,N+nt*.766,.637,.429,.078),h(e.porcelain,D+nt*.325,.59,N,.103,.052,1.63),h(e.porcelain,D,.59,N+nt*.786,.56,.052,.099);v(e.metal,D,.211,-2.359,.075,.013,.075),h(e.foil,D,.92,-2.553,.363,.057,.082),h(e.foil,D,.909,-2.436,.047,.041,.225),h(e.foil,D,.885,-2.327,.051,.067,.055);for(const nt of[-1,1])v(e.foil,D+nt*.145,.976,-2.552,.078,.077,.078),v(nt===1?e.blue:e.paper,D+nt*.145,1.019,-2.552,.042,.01,.042);v(e.foil,D,1.556,-2.584,.034,1.263,.034),h(e.foil,D,2.172,-2.432,.033,.035,.335),v(e.foil,D,2.124,-2.27,.072,.084,.072,2.27),v(e.trim,D,2.079,-2.27,.151,.014,.151),h(e.foil,-2.55,1.492,-1.637,.132,.038,.575),h(g,-2.493,1.284,-1.635,.042,.473,.407),h(p,-2.463,1.122,-1.635,.02,.036,.405);const U=-1.918;o(U,-.498,.49,.797),v(e.porcelain,U,.167,-.476,.258,.277,.293,1.27),v(e.porcelain,U,.358,-.551,.426,.24,.541,.5),v(e.trim,U,.482,-.551,.35,.013,.451),v(e.blue,U,.49,-.551,.237,.007,.315);const $=new Vt(new cr(.178,.035,6,16),e.pale);$.rotation.x=_/2,$.position.set(U,.495,-.551),$.scale.y=1.235,i.add($),h(e.porcelain,U,.667,-.228,.465,.519,.212),h(e.porcelain,U,.945,-.228,.506,.055,.246),v(e.foil,U,.982,-.228,.076,.021,.076),h(e.foil,-1.396,.881,-.171,.241,.029,.104),v(e.porcelain,-1.385,.843,-.241,.121,.098,.121).rotation.z=_/2;const X=-1.431;o(X,-2.434,.644,.445),v(e.porcelain,X,.423,-2.461,.194,.808,.152,1.36),v(e.porcelain,X,.805,-2.428,.673,.226,.426,.51),v(e.foil,X,.922,-2.398,.496,.011,.276),v(e.metal,X,.93,-2.398,.051,.009,.048),v(e.foil,X,.977,-2.573,.032,.185,.031),h(e.foil,X,1.055,-2.511,.034,.032,.144),h(e.pale,X,1.575,-2.595,.606,.642,.062);for(const nt of[-1,1])h(e.porcelain,X+nt*.288,1.575,-2.548,.038,.632,.149);for(const nt of[1.275,1.575,1.874])h(e.porcelain,X,nt,-2.548,.58,.036,.149);for(const[nt,Dt,bt]of[[-.17,1.362,e.paper],[-.06,1.362,e.blue],[.164,1.662,e.cloth]])v(bt,X+nt,Dt,-2.517,.074,.132,.071),v(e.porcelain,X+nt,Dt+.076,-2.517,.06,.026,.06);const Q=new me;Q.position.set(X+.302,1.575,-2.451),i.add(Q),s(Q,e.medicine,-.302,0,0,.604,.643,.043),s(Q,e.foil,-.547,0,.039,.035,.094,.061),a(0,X,1.575,-2.14,Q,"аптечку")}h(e.pale,1.009,1.318,-2.66,.102,.149,.074),h(e.porcelain,1.008,1.316,-2.612,.066,.094,.028),h(e.wood,1.557,1.787,-2.628,.749,.15,.076);for(const D of[1.32,1.56,1.8])h(e.foil,D,1.792,-2.555,.031,.031,.098),h(e.foil,D,1.818,-2.507,.03,.061,.031);h(g,1.538,1.389,-2.555,.14,.804,.046),h(g,1.589,1.476,-2.494,.123,.67,.044),h(p,1.538,1.046,-2.522,.14,.027,.026),h(e.dirt,0,.017,-2.217,1.233,.017,.645);for(let D=0;D<8;D++)h(e.trim,0,.03,-2.481+.076*D,1.19,.013,.028);z(),u===3&&k(1),V(u-1),d&&K(),n.apply(i)}const Q_=[[-.61,1],[.61,1],[1,.52],[1,-.55],[.62,-1],[-.62,-1],[-1,-.55],[-1,.52]];function t2(){const t=new Uint8Array(65536),e=Me(7921),n=Array.from({length:256},()=>e());for(let r=0;r<128;r++)for(let o=0;o<128;o++){const a=n[(o>>3)+(r>>3)*16],l=e()<.02?46:0,c=(o+r*2)%4===0?13:0,h=Math.floor(207+e()*27+a*19-c-l);t.set([h,h,h+2,255],(o+128*r)*4)}const s=new Cc(t,128,128);return s.wrapS=s.wrapT=Zs,s.magFilter=Ue,s.minFilter=ni,s.generateMipmaps=s.needsUpdate=!0,new ye({map:s,vertexColors:!0,flatShading:!0,side:Xe,roughness:.88})}class Ze{constructor(){Z(this,"positions",[]);Z(this,"colors",[]);Z(this,"uv",[]);Z(this,"paint",new zt)}face(t,e,n,s,r){this.paint.setHex(t);const o=new L(n[0]-e[0],n[1]-e[1],n[2]-e[2]),a=new L(s[0]-e[0],s[1]-e[1],s[2]-e[2]),l=o.cross(a),c=Math.abs(l.y)>Math.max(Math.abs(l.x),Math.abs(l.z)),h=!c&&Math.abs(l.x)>Math.abs(l.z);for(const[u,d,f,m=1]of r?[e,n,s,e,s,r]:[e,n,s])this.positions.push(u,d,f),this.colors.push(this.paint.r*m,this.paint.g*m,this.paint.b*m),this.uv.push((h?f:u)*2.6,(c?f:d)*2.6)}join(t,e,n,s=!0){for(let r=0;r<e.length-(s?0:1);r++){const o=(r+1)%e.length;this.face(t,e[r],n[r],n[o],e[o])}}cap(t,e){for(let n=2;n<e.length;n++)this.face(t,e[0],e[n-1],e[n])}cut(t,e,n=Q_){let s;for(const[r,o,a,l=0,c=0,h=1,u=0]of e){const d=n.map(([f,m])=>[l+o*f,r+u*(f+m*.34),c+a*m,h]);s?this.join(t,s,d):this.cap(t,d),s=d}this.cap(t,s.reverse())}strap(t,e,n){const s=r=>n.map(([o,a,l,c])=>[o+r*e/2,a,l,c]);this.join(t,s(-1),s(1),!1)}attach(t,e,n){const s=new Ae;s.setAttribute("position",new Yt(this.positions,3)),s.setAttribute("color",new Yt(this.colors,3)),s.setAttribute("uv",new Yt(this.uv,2)),s.computeVertexNormals();const r=new Vt(s,e);return r.name=n,t.add(r),r}}const xi=Math.PI*2,kc=[[-55.8,-2.25],[2.28,4.12],[8.4,55.8]],ea=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]];function e2(){const i=Me(6944);return[[-.42,6.93,.77,.57,-.67,.043],[5.36,7.68,.99,.58,-.86,.034],[6.27,8.03,.26,.17,-.44,.016],[4.67,8.59,.23,.13,-1.14,-.081],[1.01,4.3,.46,.33,.38,-.123],[-.91,4.32,.39,.69,.14,.022],[.32,5.94,.17,.14,.83,-.061],[-1.6,7.5,.26,.16,1,-.076],[.69,8.68,.69,.42,-.14,-.098],[-1.57,9.34,.68,.4,-.63,.042],[-3.61,5.01,.37,.82,-.87,.044],[3.36,3.74,.6,.31,.9,.046],[-6.31,10.1,1.12,.43,-.17,-.14],[6.8,12.77,.95,.53,.42,.048],[-4.02,12.67,.76,.52,.9,.028],[2.91,11.55,.48,.57,1,-.123],[-9.7,3.1,.61,.48,.41,-.107],[11.11,5.98,1.28,.53,-.13,.052]].map(([t,e,n,s,r,o])=>{const a=Math.round(14+(n+s)*13),l=Array.from({length:a},(c,h)=>{const u=(h+i()*.57)*xi/a,d=.82+i()*.28+.102*Math.sin(3*u)+.073*Math.cos(7*u),f=n*d*Math.cos(u),m=s*d*Math.sin(u);return[t+f*Math.cos(r)-m*Math.sin(r),e+f*Math.sin(r)+m*Math.cos(r)]});return{center:[t,e],rim:l,wet:o>0,depth:Math.abs(o)}})}function n2(i){const t=document.createElement("canvas"),e=48;t.width=32*e,t.height=16*e;const n=t.getContext("2d"),s=Me(51710),{width:r,height:o}=t,a=n.createImageData(r,o),l=a.data,c=Float32Array.from({length:256*128},()=>s()-.5);for(let _=0,g=0;_<o;_++){const p=_>8.85*e,M=_<1.18*e;for(let x=0;x<r;x++,g+=4){const v=s(),w=c[(x>>1&255)+(_>>1&127)*256],A=c[(x>>3&255)+(_>>3)*256],R=(p?84:M?107:99)+w*27+A*10+(v>.936?43:v<.1?-39:(v-.5)*43);l[g]=R,l[g+1]=R+2,l[g+2]=R+(p?3:-1),l[g+3]=255}}n.putImageData(a,0,0),n.setTransform(e,0,0,e,r/2,0);const h=(_,g=!0)=>{n.beginPath();for(const[p,M]of _)n.lineTo(p,M);g&&n.closePath()},u=(_,g)=>{n.strokeStyle=_,n.lineWidth=g,n.stroke()},d=_=>{n.fillStyle=_,n.fill()};n.lineJoin="round";for(const _ of[10.02,11.55,12.85,14.37])for(let g=0;g<22;g++){const p=s()*38-23;n.fillStyle="#0c111516",n.fillRect(p,_+s()*.25,s()*10,.02+s()*.13)}for(let _=0;_<166;_++){const g=s()*30-15,p=s()*15.6,M=.1+s()*1.25,x=.07+s()*.64;h(Array.from({length:22},(v,w)=>{const A=w*xi/22,R=.4+s()*.76;return[g+Math.sin(A)*M*R,p+Math.cos(A)*x*R]})),d(_%5?"#09121923":"#9a856721")}for(const[_,g,p,M,x]of[[-.05,8.98,2.45,1.24,.061],[-1.21,4.8,1.31,2.3,-.075],[3.51,11.67,2.98,1.21,.041],[-6.46,11.22,3.8,2.44,-.074],[4.9,7.52,1.34,1.9,.18],[9.18,3.66,2.33,1.7,.07]]){n.save(),n.translate(_,g),n.rotate(x);const v=ea(-p/2,-M/2,p/2,M/2),w=[];v.forEach(([A,R],b)=>{const[y,S]=v[(b+1)%4];for(let C=0;C<17;C++)w.push([A+(y-A)*C/17+s()*.07,R+(S-R)*C/17+s()*.07])}),h(w),d("#22232964"),u("#16191c66",.082),u("#14161682",.028),n.restore()}function f(_,g,p,M,x){const v=[[_,g]];for(let w=0;w<M;w+=.109){const A=p+(s()-.5)*1.81;_+=Math.cos(A)*.14,g+=Math.sin(A)*.14,v.push([_,g]),x>.018&&s()<.18&&f(_,g,A+(s()<.5?1:-1)*.8,.26+s()*.68,x*.54)}h(v,!1),u("#23221e50",x*3),u("#111317c9",x)}for(let _=0;_<42;_++)f(s()*28-14,s()*15.6,s()*xi,.57+s()*2.2,.016+s()*.026);for(const{rim:_,center:[g,p],wet:M}of i){h(_),u(M?"#10151dc2":"#211f1a9a",.163),u("#121412ba",.086),u("#b7997245",.04);for(let x=1;x<_.length;x+=5+Math.floor(s()*5)){const[v,w]=_[x];f(v,w,Math.atan2(w-p,v-g),.17+s()*1.14,.017+s()*.037)}}n.fillStyle="#171a1990";for(let _=-16;_<16;_+=2)n.fillRect(_,.3,.025,.885);n.fillRect(-16,1.15,32,.032);for(let _=1;_<=5;_++){n.fillStyle="#0e121434",n.fillRect(-16,0,32,.27+_*.12),n.fillRect(-2.16,2.77,4.32,.055*_),n.fillRect(-16,15.48-.12*_,32,.12*_);for(const[g,p]of kc)h(ea(g,6.65,p,8.78)),u("#090b0a32",.14+_*.11)}for(const[_,g]of[[-2.91,9.21],[3.6,9.2],[8.93,9.21],[-5.5,15]]){n.fillStyle="#211f1d",n.fillRect(_-.36,g-.23,.72,.46);for(let p=0;p<13;p++)n.fillStyle=p%3?"#605443":"#50493d",n.fillRect(_-.344+p*.055,g-.198,.029,.396);n.fillStyle="#9b8261",n.fillRect(_-.355,g-.222,.71,.023)}n.save(),n.translate(1.48,7.53),n.rotate(.23),n.beginPath(),n.arc(0,0,.395,0,xi),d("#252525");for(const _ of[.389,.331,.285,.128])n.beginPath(),n.arc(0,0,_,0,xi),u("#695742",.032);for(let _=0;_<22;_++)n.fillStyle=_%2?"#645545":"#504738",n.fillRect(-.023,.133,.046,.16),n.rotate(xi/22);n.fillStyle="#978977",n.font="bold .11px sans-serif",n.textAlign="center",n.fillText("ГТС",0,.035),n.restore();const m=new as(t);return m.wrapS=Zs,m.colorSpace=Ce,m.magFilter=Ue,m.anisotropy=2,m}function i2(i){return new Hn({uniforms:{grain:{value:i}},side:Xe,vertexShader:`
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
      }`})}function s2(i){const t=o=>o.map(([a,l])=>new ct(a,l)),e=t(ea(-56,0,56,15.51)),n=[...i.map(o=>t(o.rim)),...kc.map(([o,a])=>t(ea(o,6.65,a,8.78)))],s=[...e,...n.flat()],r=new Ae().setFromPoints(s.map(o=>new L(o.x,0,o.y)));return r.setAttribute("uv",new Yt(s.flatMap(o=>[o.x/32+.5,1-o.y/16]),2)),r.setIndex(Hs.triangulateShape(e,n).flat().reverse()),r.computeVertexNormals(),r}function r2(i,t,e){const n=Me(12653);function s(l,c,h,u=0){const d=[l,u+h*.74,c],f=[l-h,u,c+h*.49],m=[l+h*.85,u,c+h*.59],_=[l+h*.17,u,c-h];i.face(6906192,f,m,d),i.face(4537906,m,_,d),i.face(10063482,_,f,d)}for(const{center:[l,c],rim:h,depth:u,wet:d}of e){const f=(p,M,x)=>h.map(([v,w])=>{const A=p+n()*M;return[l+(v-l)*A,x,c+(w-c)*A,.52+n()*.59]}),m=f(1,0,0),_=f(.93,.064,-Math.min(.016,u*.44)),g=f(d?.79:.61,.14,-u);i.join(9798510,m,_),i.join(4339241,_,g);for(let p=0;p<g.length;p++){const M=g[p],x=g[(p+1)%g.length];if(d?t.face(16777215,[l,-u,c],M,x):i.face(3353635,[l,-u*1.14,c],M,x),n()>.47){const[v,w]=h[p],A=1.03+n()*.37;s(l+(v-l)*A,c+(w-c)*A,.007+n()*.041)}}}function r(l,c,h,u=0){const d=4+Math.floor(n()*5);for(let f=0;f<d;f++){const m=n()*xi,_=Math.sin(m),g=Math.cos(m),p=l+_*h*.3,M=c+g*h*.3,x=h*(.35+n()*.93),v=.007+x*.047,w=n()>.73?10324562:n()<.5?5462323:7502149,A=[p-g*v,u,M+_*v,.31];i.face(w,A,[p+g*v,u,M-_*v,.53],[p+_*h*.42,u+x,M+g*h*.43,1.3])}}function o(l,c,h,u=!1){const d=Math.ceil(h/1.03),f=h/d,m=(_,g,p)=>u?[l+p,g,c+_]:[l+_,g,c+p];for(let _=0;_<d;_++){const g=_*f+.008,p=g+f-.019,M=n()<.06?.034:.083+n()*.036,x=R=>[m(R,0,-.071),m(R,M-.021,-.071),m(R,M,-.051),m(R,M,.051),m(R,M-.016,.071),m(R,0,.071)],v=x(g),w=x(p),A=n()<.56?9472888:10722955;i.join(A,v,w,!1),i.cap(5525566,v),i.cap(5525566,w),n()<.8&&r(u?l-.1:l+g,u?c+g:c+.1,.06+.16*n())}}const a=(l,c,h,u)=>i.face(3619879,[l,0,c],[l,0,u],[h,0,u],[h,0,c]);for(const[l,c]of kc){a(l,6.65,c,8.78);const h=Math.max(l,-23),u=Math.min(c,23);for(const d of[6.65,8.78])o(h,d,u-h);for(const d of[l,c])Math.abs(d)<20&&o(d,6.722,1.984,!0);for(let d=0;d<(u-h)*7;d++)r(h+.14+n()*(u-h-.28),6.79+n()*1.85,.064+n()*.28)}a(-56,15.51,56,56),o(-23,15.51,46);for(let l=0;l<126;l++)r(n()*36-18,15.65+n()*4,.08+n()*.31);for(let l=0;l<51;l++)r((n()>.5?-1:1)*(2.24+n()*12),.41+n()*.26,.08+n()*.17);for(let l=0;l<235;l++){const c=n()*26-13,h=(l%2?9.02:6.43)+(n()-.5)*.8;if(Math.abs(c)<2||c>4.18&&c<8.39)continue;const u=.024+n()*.055,d=n()*xi,f=Math.sin(d)*u,m=Math.cos(d)*u,_=[c-f,.005,h-m],g=[c+f,.015,h+m];i.face(9466170,_,[c-.53*m,.022,h+.53*f],g),i.face(5653800,_,[c+.57*m,.016,h-.57*f],g),n()<.44&&s(c+.09,h-.05,.008+n()*.02)}for(const[l,c]of[[-2.66,6.31],[3.22,8.98],[-1.95,3.47],[8.93,5.4],[-8.75,9.3]])i.face(11182475,[l,.005,c],[l+.154,.009,c+.066],[l+.108,.021,c+.19],[l-.025,.003,c+.154]),i.face(7694160,[l-.025,.003,c+.154],[l+.108,.021,c+.19],[l+.094,.04,c+.217])}class o2{constructor(t){Z(this,"root",new me);Z(this,"map");Z(this,"noise");const e=e2();this.map=n2(e);const n=new Vt(s2(e),new ye({map:this.map,roughness:.64}));n.name="Асфальт",this.root.add(n);const s=Me(1479),r=new Uint8Array(16384*4);for(let c=0;c<r.length;c+=4){const h=148+s()*107;r[c]=r[c+1]=r[c+2]=h,r[c+3]=255}const o=this.noise=new Cc(r,128,128);o.wrapS=o.wrapT=Zs,o.minFilter=ni,o.magFilter=Ue,o.generateMipmaps=o.needsUpdate=!0;const a=new Ze,l=new Ze;r2(a,l,e),a.attach(this.root,new ye({map:o,vertexColors:!0,roughness:.93,side:Xe}),"Обочина"),l.attach(this.root,i2(o),"Лужи"),t.add(this.root)}dispose(){this.root.removeFromParent();for(const t of this.root.children)t instanceof Vt&&(t.geometry.dispose(),t.material.dispose());this.map.dispose(),this.noise.dispose()}}const Rn=192,Mi=6;function a2(){const i=Me(407),t=document.createElement("canvas");t.width=t.height=Rn*Mi;const e=t.getContext("2d");function n(o,a,l,c,h){e.fillStyle=h,e.fillRect(o,a,l,c)}for(let o=0;o<36;o++){e.save(),e.translate(o%Mi*Rn,Math.floor(o/Mi)*Rn),e.beginPath(),e.rect(0,0,Rn,Rn),e.clip();const a=o>=24,l=o>=16&&o<24,c=["#495259","#3b4448","#475055","#505651","#39464b"][o%5];n(0,0,Rn,Rn,c);const h=e.createLinearGradient(0,0,0,192);h.addColorStop(0,"#00060b99"),h.addColorStop(.18,"#030e1512"),h.addColorStop(.92,"#10131823"),h.addColorStop(1,"#1114145c"),n(0,0,Rn,Rn,h);for(let u=0;u<150;u++)n(i()*192,i()*192,1+i()*12,2+i()*43,i()<.4?"#04081017":"#d7e2db08");for(let u=0;u<72;u++)n(i()*192,0,1+i()*8,i()**3*105,"#03080919");for(const u of[0,190])n(u,0,2,192,"#101419");for(const u of[0,190])n(0,u,192,2,"#141a20");if(n(3,3,186,1,"#939b985e"),n(2,2,1,187,"#737d7a80"),o<4)o===1&&n(3,3,186,186,"#16171c73");else if(l){const u=["#303a3e","#576365","#293337","#494a42","#343a3d","#294145","#333636","#40464a"][o-16];n(2,2,188,188,u);for(let d=3;d<190;d+=7)n(d,2,1,188,"#b3c0bc54"),n(d+1,2,3,188,"#03090957");for(let d=0;d<60;d++)n(i()*192,1,i()*4,i()*110,"#35271db0");n(0,2,192,11,"#172024"),n(0,4,192,2,"#849191"),n(0,169,192,6,"#1a1f22")}else{const u=o%3===0?123:98,d=(Rn-u)/2,f=41,m=93;for(let M=0;M<36;M++)n(d+i()*u,f+m,i()*3,i()*54,"#040c1066");const _=["#edba7e","#ffd490","#ed9558","#e0aa63","#b7c8b3","#e89d5e","#ecd394","#ffbe65","#eb9554","#c3b994","#eabe86","#c9a989"][o-24];if(a){const M=e.createRadialGradient(96,90,29,96,90,110);M.addColorStop(0,_+"bc"),M.addColorStop(.55,_+"3f"),M.addColorStop(1,_+"00"),n(0,0,192,192,M)}n(d-5,f-5,u+10,m+10,"#161c20"),n(d-3,f-3,u+6,m+6,o%3===1?"#737977":"#43494b"),n(d,f,u,m,"#101416");const g=e.createLinearGradient(0,f,0,f+m);g.addColorStop(0,a?_:"#202d35"),g.addColorStop(.4,a?_:"#142028"),g.addColorStop(1,a?"#875337":"#060c12"),n(d+3,f+3,u-6,m-6,g);for(let M=0;M<2;M++){const x=i()*u*.42,v=M?d+u-3-x:d+3;n(v,f+3,x,m-6,a?"#311a1088":"#02060882");for(let w=0;w<x;w+=5)n(v+w,f+3,1+i()*2,m-6,"#03030347")}if(o%4===0){const M=i()*55+8;n(d+3,f+3,u-6,M,"#192229ba");for(let x=5;x<M;x+=4)n(d+3,f+x,u-6,2,"#88857862")}for(let M=0;M<6;M++){const x=i()**3*23;n(d+6+i()*(u-20),f+m-2-x,2+i()*11,x,a?"#301907bb":"#04090a9e")}const p=a?"#322821":"#394349";for(let M=1;M<(u>100?3:2);M++)n(d+u*M/(u>100?3:2)-2,f,4.6,m,p);o%3!==2&&n(d,f+24,u,4,p),n(d-6,f+m+3,u+12,3,a?"#927455":"#7b8380"),n(d-6,f+m+6,u+12,6,"#0e1114bd")}e.restore()}const s=e.getImageData(0,0,t.width,t.height);for(let o=0;o<s.data.length;o+=4){const a=(i()-.5)*18;for(let l=0;l<3;l++)s.data[o+l]+=a}e.putImageData(s,0,0);const r=new as(t);return r.colorSpace=Ce,r.anisotropy=4,r}const du=`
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
`;class l2{constructor(t,e,n){Z(this,"atlas",a2());Z(this,"wall",new Tn({map:this.atlas,vertexColors:!0,side:Xe,toneMapped:!1}));Z(this,"sky",new Hn({side:qe,depthWrite:!1,vertexShader:`
    varying vec3 ray;
    void main() {
      ray = position;
      gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position,1.);
    }`,fragmentShader:`
    varying vec3 ray;
    ${du}
    void main() {
      gl_FragColor=vec4(mistColor(normalize(ray)),1.);
    }`}));const s=Me(4807),r=[],o=[],a=[],l=[],c=-4.95,h=.3,u=3.3,d=3.02;function f(p,M,x,v,w,A){const R=r.length/3,b=w%Mi/Mi,y=1-(Math.floor(w/Mi)+1)/Mi,S=.001,C=1/Mi-S;r.push(...p,...M,...x,...v);for(let z=0;z<4;z++)o.push(A,A,A);a.push(b+S,y+S,b+C,y+S,b+C,y+C,b+S,y+C),l.push(R,R+1,R+2,R+2,R+3,R)}function m(p,M,x,v,w,A,R){function b(y,S,C=0){return w?[p-C,S,M-y]:[p+y,S,M+C]}for(let y=0;y<x;y++){const S=R&&(y%6===0||y%6===3||y%6===4),C=w&&(y<1||y%4===2),z=A*(.77+s()*.32);for(let k=0;k<v;k++){const V=y*u,K=V+u,D=3.45+k*d,N=C?y%3:s()<.157?24+Math.floor(s()*12):4+Math.floor(s()*12),U=N>=24?1.65:z*(.81+s()*.24);if(f(b(V,D),b(K,D),b(K,D+d),b(V,D+d),N,U),!(C||!R||k>18)){if(S){const X=D+1.06,Q=V+.075,nt=K-.075,Dt=16+Math.floor(s()*8);f(b(Q,D,1.09),b(nt,D,1.09),b(nt,X,1.09),b(Q,X,1.09),Dt,z);for(const bt of[Q,nt])f(b(bt,D),b(bt,D,1.09),b(bt,X,1.09),b(bt,X),Dt,z*.55);if(f(b(Q,D-.015),b(nt,D-.015),b(nt,D-.015,1.09),b(Q,D-.015,1.09),1,.25),s()<.38){f(b(Q,X,1.09),b(nt,X,1.09),b(nt,D+d,1.09),b(Q,D+d,1.09),N,U*.77);for(const bt of[Q,nt])f(b(bt,X),b(bt,X,1.09),b(bt,D+d,1.09),b(bt,D+d),4,z*.48)}}else if(k<10){const $=V+.53,X=K-.53;f(b($,D+.805),b(X,D+.805),b(X,D+.805,.18),b($,D+.805,.18),1,.38),s()<.25&&!w&&(e.box(n.pale,p+K-.43,D+.53,M+.17,.66,.42,.35),e.box(n.trim,p+K-.51,D+.52,M+.36,.37,.31,.05))}}}}}m(c,h,22,36,!1,.72,!0),m(c,h,9,36,!0,.36,!0),m(c-16*u,-20,16,27,!1,.42,!1),m(-32,36,15,20,!0,.56,!1),m(-32,36,22,18,!1,.53,!1),m(37,36,11,22,!0,.53,!1);const _=new Ae;_.setAttribute("position",new Yt(r,3)),_.setAttribute("color",new Yt(o,3)),_.setAttribute("uv",new Yt(a,2)),_.setIndex(l),this.wall.onBeforeCompile=p=>{p.vertexShader=`varying vec3 skyRay;
`+p.vertexShader.replace("#include <fog_vertex>",`
        #include <fog_vertex>
        skyRay = position - cameraPosition;
        vFogDepth += max(position.y-8.,0.)*.83;
      `),p.fragmentShader=`varying vec3 skyRay;
`+du+p.fragmentShader.replace("#include <fog_fragment>",`
        float amount = 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
        vec3 haze = fogColor;
        if (amount > .42) haze = mix(haze, mistColor(normalize(skyRay)), smoothstep(.42,.99,amount));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, amount);
      `)};const g=new Vt(new ls(139,24,16),this.sky);g.frustumCulled=!1,g.renderOrder=1,t.add(g,new Vt(_,this.wall));for(const p of[-1,1]){for(let M=0;M<17;M++){const x=p*(2+(M+.5)*u);e.box(n.panel,x,1.695,.04,u,3.51,.52)}e.box(n.trim,p*29,.29,.32,54,.59,.08),e.box(n.concrete,p*29,.62,.34,54,.09,.16);for(let M=0;M<15;M++){const x=p*(3.46+M*u);e.box(n.trim,p*(2.03+M*u),2,.307,.022,2.77,.018),e.box(n.metal,x,1.925,.38,1.78,1.82,.18),e.box(n.shadow,x,1.93,.48,1.63,1.68,.041),e.box(s()<.11?n.litWindow:n.night,x,1.93,.505,1.53,1.54,.02),e.box(n.trim,x,1.93,.526,.082,1.58,.045),e.box(n.trim,x,2.303,.528,1.57,.074,.04),e.box(n.concrete,x,1.015,.46,1.93,.085,.42);for(let v=-4;v<=4;v++)e.box(n.metal,x+v*.166,1.96,.586,.022,1.68,.027);for(const v of[1.37,2.5])e.box(n.metal,x,v,.58,1.57,.032,.037)}}e.box(n.concrete,0,3.4,.285,110,.127,.31),e.box(n.trim,c-25,3.36,-10,50,.18,21);for(const p of[-32,37])e.box(n.trim,p,1.6,15,.34,3.8,43);e.box(n.trim,2,1.6,36,70,3.8,.34);for(const p of[c+.035,4.92,14.82]){e.box(n.metal,p,22,.58,.114,44,.12);for(let M=0;M<10;M++)e.box(n.trimSteel,p,1.13+3.02*M,.58,.175,.1,.18)}for(const[p,M,x,v]of[[4.8,13.4,28,2.1],[4.8,13.58,28,2.22],[-4.8,22,17,3.7],[-4.8,22.17,17,3.9],[14.5,8,27,3.1]]){const w=[];for(let A=0;A<=12;A++){const R=A/12;w.push(new L(p-32*R,M-v*4*R*(1-R),.5+x*R))}t.add(new Vt(new da(new Uc(w),24,.018,4),n.shadow))}}dispose(){this.atlas.dispose(),this.wall.dispose(),this.sky.dispose()}}const br=new L;function an(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;br.copy(t),br[n]=0,br.normalize();const c=.5*o/(o+a),h=1-br.angleTo(i)/l;return Math.sign(br[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Nr extends ci{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new L,g=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[M+0]=an(_,c,"z","y",r,n),f[M+1]=1-an(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-an(_,c,"z","y",r,n),f[M+1]=1-an(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-an(_,c,"x","z",r,t),f[M+1]=an(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-an(_,c,"x","z",r,t),f[M+1]=1-an(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-an(_,c,"x","y",r,t),f[M+1]=1-an(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=an(_,c,"x","y",r,t),f[M+1]=1-an(_,c,"y","x",r,e);break}}static fromJSON(t){return new Nr(t.width,t.height,t.depth,t.segments,t.radius)}}function c2(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=pu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const m=pu(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function pu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ye(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){const _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const h2=new L(0,1,0);class Hc{constructor(){Z(this,"pieces",[])}add(t,e,n,s){s&&t.applyMatrix4(new le().makeRotationFromEuler(new wn(...s))),t.translate(...n);const r=new zt(e);if(!t.hasAttribute("color")){const o=new Float32Array(t.attributes.position.count*3);for(let a=0;a<o.length;a+=3)r.toArray(o,a);t.setAttribute("color",new Ye(o,3))}this.pieces.push(t.index?t.toNonIndexed():t)}oval(t,e,n,s=0,r=10){const o=new ls(1,r,Math.max(3,r*.5));this.add(o.scale(...n),t,e,[0,0,s])}rod(t,e,n,s,r=s,o=7){const a=new L(...n).sub(new L(...e)),l=new ri(r,s,a.length(),o);l.applyQuaternion(new rs().setFromUnitVectors(h2,a.normalize())),this.add(l,t,[(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2])}mesh(t,e,n){const s=new Vt(c2(this.pieces),e);return s.name=n,t.add(s),this.pieces.length=0,s}}const u2=8885935,f2=3622231,mu=1778994;function d2(i){i.oval(9477553,[-.014,0,0],[.145,.091,.088],-.22,14),i.oval(11845065,[-.036,-.018,0],[.111,.086,.084],-.18,12);for(let t=-2;t<=2;t++){const e=.19-.008*Math.abs(t);i.oval(f2,[e,-.049,t*.021],[.115,.014,.026],-.27,8),i.oval(6648970,[e+.077,-.064,t*.021],[.023,.009,.023],-.28,8),i.oval(mu,[e+.094,-.074,t*.021],[.021,.009,.018],-.26,8)}for(const t of[-1,1]){const e=(n,s,r)=>[n,s,r*t];i.oval(6912401,e(.055,.007,.063),[.145,.077,.039],-.26,14);for(let n=0;n<5;n++){const s=.147-n*.012,r=.017-n*.016,o=.065+n*.004;i.oval(n%2?3753561:4740714,e(s,r,o),[.112,.014,.016],-.34,8),i.oval(mu,e(s+.061,r-.025,o),[.053,.009,.016],-.34,8)}i.oval(u2,e(.014,.019,.082),[.104,.064,.03],-.24,14);for(let n=0;n<5;n++){const s=.068-n*.022;i.oval(n%2?10267326:9675448,e(s,.043-n*.006,.096),[.043,.022,.015],-.48,8)}for(const n of[.051,.095]){const s=n>.08?.103:.111;i.oval(2437960,e(n,.013,s-.009),[.013,.057,.013],-.37,9)}}}function p2(i){for(const t of[-1,1]){const e=.021*t,n=.036*t;i.oval(8226716,[e,.098,n],[.033,.052,.028],-.24),i.rod(9977673,[e+.01,.092,n],[e+.014,.049,n],.011,.008,6),i.rod(13328994,[e+.014,.049,n],[e-.009,.014,n],.008,.006,6);for(const[s,r]of[[-.065,.002],[-.045,.031],[-.043,-.021],[.031,0]])i.rod(13461345,[e-.009,.015,n],[e+s,.009,n+t*r],.006,.004,5),i.rod(3417386,[e+s,.009,n+t*r],[e+s*1.14,.005,n+t*r],.0037,.001,4)}}function m2(i){i.oval(4741230,[0,.005,0],[.065,.059,.054],-.09,16),i.oval(4215397,[-.006,-.013,0],[.055,.046,.054],0,12),i.rod(3158334,[-.039,-.012,0],[-.109,-.026,0],.021,.004,8),i.rod(1515307,[-.047,-.021,0],[-.108,-.029,0],.014,.003,8);for(const t of[-1,1])i.oval(14998989,[-.064,-.007,.008*t],[.019,.011,.01],.48),i.oval(3290181,[-.073,-.006,.015*t],[.006,.0025,.0025],.53,8)}function g2(i){const t=[[.147,.034,4215397],[.118,.052,4215397],[.097,.056,3693673],[.084,.061,3444358],[.069,.065,2583914],[.056,.068,4473447],[.041,.071,6442357],[.017,.069,4280168],[-.046,.044,5662073]],e=new ri(1,1,1,14,t.length-1,!0),n=e.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){const[o,a,l]=t[Math.floor(r/15)],c=n.getX(r),h=n.getZ(r);n.setXYZ(r,c*a,o+.011*c,a*h),new zt(l).multiplyScalar(1-.13*c).toArray(s,r*3)}e.setAttribute("color",new Ye(s,3)),e.computeVertexNormals(),i.add(e,16777215,[0,0,0])}function _2(i){for(const t of[-1,1]){const e=(n,s,r)=>i.add(new ca(s,12),n,[-.021,.012,(r+.004)*t],[0,t>0?-.21:Math.PI+.21,0]);e(1647409,.015,.048),e(14590563,.013,.051),e(15037227,.01,.052),e(724502,.0078,.054),i.oval(16776170,[-.024,.016,.059*t],[.0029,.003,.0019],0,8)}}const wr=[[0,0,.53,.2],[.76,0,.53,.2],[.92,0,-.25,.04],[1.3,0,-.25,.04],[1.52,.46,0,.02],[1.68,1,0,0],[1.76,1,0,0],[1.98,.49,.07,0],[2.26,.49,.07,0],[2.43,1,0,0],[2.5,1,0,0],[2.74,.06,.12,.19],[3.43,0,.09,.16],[3.57,0,.91,.29],[4.14,0,.91,.29],[4.31,0,.17,.1],[4.72,.1,.17,.04],[4.93,.62,-.09,0],[5.16,.62,-.09,0],[5.29,1,0,0],[5.36,1,0,0],[5.63,.32,-.18,.08],[6.02,.32,-.18,.08],[6.16,1,0,0],[6.23,1,0,0],[6.4,.51,.04,0],[6.61,1,0,0],[6.69,1,0,0],[6.94,0,-.03,.22],[7.24,0,-.03,.22],[7.44,0,-.69,.13],[7.91,0,-.69,.13],[8.14,0,.53,.2],[8.49,0,.53,.2]];class v2{constructor(t){Z(this,"body",new me);Z(this,"neck",new me);Z(this,"skull",new me);Z(this,"eyes");Z(this,"morsel");Z(this,"elapsed",0);const e=new me;e.name="Голубь",e.position.set(5.95,0,5.65),e.rotation.y=-.09,e.scale.setScalar(1.16),t.add(e),e.add(this.body),this.body.add(this.neck),this.neck.position.set(-.084,.038,0),this.neck.add(this.skull),this.skull.position.y=.138;const n=new ye({vertexColors:!0,roughness:.74});n.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.32,.268,.216);
      `)};const s=new Hc;p2(s),s.mesh(e,n,"Лапки"),d2(s),s.mesh(this.body,n,"Крылья и хвост"),g2(s),s.mesh(this.neck,n,"Сизая шея"),m2(s),s.mesh(this.skull,n,"Голова"),_2(s),this.eyes=s.mesh(this.skull,n,"Глаза"),this.eyes.geometry.translate(0,-.012,0),this.eyes.position.y=.012;const r=Me(719);for(let o=0;o<27;o++){const a=o===0?0:.05+r()**2*.34,l=r()*Math.PI*2,c=-.3+Math.cos(l)*a,h=Math.sin(l)*a,u=o<4?.019+r()*.007:.005+r()*.009;s.add(new ua(u).scale(1.23,.7,.95),o%3?15187840:11958332,[c,u*.64+.006,h],[r()*.4,o*.38,r()*.5]),s.add(new ca(1,7).scale(u*1.6,u*1.1,1),4339241,[c+.005,.005,h-.005],[-Math.PI/2,0,0])}s.mesh(e,n,"Хлебные крошки"),s.add(new Lc(.012),15780238,[-.109,-.029,0]),this.morsel=s.mesh(this.skull,n,"Крошка"),this.animate(0)}animate(t){const e=this.elapsed=(this.elapsed+t)%wr[wr.length-1][0];let n=1;for(;wr[n][0]<e;)n++;const s=wr[n-1],r=wr[n],o=Zt.smoothstep(e,s[0],r[0]),a=Zt.lerp(s[1],r[1],o),l=Zt.lerp(s[2],r[2],o),c=Zt.lerp(s[3],r[3],o),h=Math.sin(e*5.18)*(1-a);this.body.position.y=.157+.003*h,this.body.rotation.z=-.045+.676*a+.013*h,this.neck.rotation.z=.51+.903*a-c*.41,this.skull.rotation.order="YZX",this.skull.rotation.set(-.11*l,l,.315*a-this.body.rotation.z-this.neck.rotation.z-.29*c),this.eyes.scale.y=1-.92*Math.pow(Math.max(0,Math.cos(2.22*e+2.35)),330),this.morsel.visible=e>=2.46&&e<2.87||e>=6.65&&e<7.08}}const Mn=6.4,te=4.6,Vi=7.76,Wi=4.33,Vs=new L(6.85,3.38,4.75),Be=3556165,yi=6647915,Fr=7754042;function Gc(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new as(n);return s.colorSpace=Ce,s}function x2(){const i=Me(278);return Gc(768,448,t=>{for(let e=0;e<7;e++){t.save(),t.translate(0,e*64);const n=t.createLinearGradient(0,0,0,64);n.addColorStop(0,"#9d9771"),n.addColorStop(.075,"#598078"),n.addColorStop(.34,e%2?"#3d7873":"#44716a"),n.addColorStop(.88,"#355650"),n.addColorStop(1,"#282b26"),t.fillStyle=n,t.fillRect(0,0,768,64);for(let s=0;s<165;s++){const r=i()*768,o=s<70?11+42*i():i()<.5?2:61,a=2+i()**3*44,l=1+i()**3*6;for(const[c,h]of["#272622","#aa8660","#715339"].entries()){t.fillStyle=h,t.globalAlpha=.72;for(let u=0;u<9;u++)t.fillRect(r+a*i(),Zt.clamp(o+l*(i()-.5)+c,1,62),a*i()*.45,1.3)}}for(let s=0;s<1200;s++)t.fillStyle=i()<.57?"#262521":"#ccbe87",t.globalAlpha=i()*.28,t.fillRect(i()*768,i()*63,1+i()**4*93,.4+i()**3*1.6);for(const s of[88,680]){const r=t.createRadialGradient(s,32,1,s,32,18);r.addColorStop(0,"#1f1512"),r.addColorStop(.42,"#513023cc"),r.addColorStop(1,"#67432500"),t.globalAlpha=.9,t.fillStyle=r,t.fillRect(s-18,14,36,36)}t.restore()}})}function Ws(i,t,e,n,s=14){const r=new Uc(e.map(o=>new L(...o)));i.add(new da(r,s,n,6,!1),t,[0,0,0])}function M2(i,t){const e=new Hc,n=x2(),s=new ye({map:n,roughnessMap:n,roughness:.92,vertexColors:!0}),r=o=>o<4?te-.187+o*.136:te-.23-(o-4)*.029;for(let o=0;o<7;o++){const a=o>=4,l=a?.688+(o-4)*.149:.488+o*.003,c=r(o),h=new Nr(2.2,a?.13:.062,a?.056:.12,1,.009),u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,(6-o+.016+.968*u.getY(d))/7);e.add(h,16777215,[Mn,l,c],[a?-.19:-.022,0,o===6?-.005:.001]);for(const d of[Mn-.846,Mn+.846])t.rod(Fr,[d,l,c],a?[d,l+.006,c+.035]:[d,l+.038,c],.017),t.rod(yi,[d,l,c],a?[d,l+.007,c+.04]:[d,l+.042,c],.012,.011,6)}e.mesh(i,s,"Доски с облупившейся краской");for(const o of[Mn-.846,Mn+.846]){Ws(t,Be,[[o,.046,te-.235],[o,.25,te-.154],[o,.437,te-.18],[o,.593,te-.256],[o,1.045,te-.345]],.034),Ws(t,Be,[[o,.046,te+.26],[o,.25,te+.157],[o,.418,te+.188],[o,.452,te+.213]],.035),t.add(new Nr(.078,.055,.59,1,.007),Be,[o,.431,te]),t.add(new cr(.137,.017,6,24),Be,[o,.254,te],[0,Math.PI/2,0]);for(const l of[te-.235,te+.26]){t.add(new Nr(.14,.038,.151,1,.01),Be,[o,.021,l]),t.rod(Fr,[o,.025,l],[o,.09,l],.05,.037);for(const c of[-.052,.052])t.rod(yi,[o+c,.04,l],[o+c,.053,l],.01,.01,6)}const a=o+Math.sign(o-Mn)*.086;Ws(t,Be,[[o,.577,te-.247],[a,.71,te-.16],[a,.743,te-.025],[a,.727,te+.174],[a,.651,te+.231],[a,.557,te+.199],[a,.524,te+.114]],.022),t.rod(Be,[a,.706,te],[a,.518,te-.09],.015),t.rod(yi,[o,.431,te-.153],[o,.432,te+.155],.031)}t.rod(Be,[Mn-.85,.351,te-.169],[Mn+.85,.351,te-.169],.027)}function y2(i,t){const e=(u,d,f,m,_=m)=>t.rod(u,[Vi,d,Wi],[Vi,f,Wi],m,_,14);e(Be,0,.098,.146),e(Fr,.074,.113,.148,.142),e(Be,.108,.54,.129,.114),e(Be,.54,.62,.114,.071),e(5332572,.614,3.257,.072,.054);for(const u of[.137,.48,.539])e(yi,u,u+.019,.131);for(const u of[.626,1.92,3.14,3.22])e(Be,u,u+.032,u<2?.081:.069);const n=Me(324);for(let u=0;u<38;u++){const d=.19+n()*.305,f=n()*Math.PI*2,m=Vi+Math.cos(f)*(.133-.035*d),_=Wi+Math.sin(f)*(.133-.035*d);t.rod(Fr,[m,d,_],[m,d+n()*.041,_],.004,.0025,4)}const{x:s,y:r,z:o}=Vs;Ws(t,Be,[[Vi,3.16,Wi],[Vi,3.41,Wi],[7.62,3.675,4.41],[7.31,3.788,4.55],[6.991,3.764,4.69],[s,3.657,o],[s,3.547,o]],.039,21),Ws(t,Be,[[Vi,3.097,Wi],[7.556,3.446,4.43],[7.103,3.795,4.635]],.017);for(const[u,d,f,m,_]of[[.135,.236,.105,.069,Be],[.082,.139,.166,.096,yi],[.023,.093,.299,.154,Be],[0,.03,.309,.302,yi],[-.008,.003,.302,.309,Fr]])t.rod(_,[s,r+u,o],[s,r+d,o],f,m,22);const a=new Vt(new ls(1,22,10),new Tn({color:16770734,toneMapped:!1}));a.scale.set(.246,.149,.246),a.position.set(s,r+.008,o),i.add(a);for(let u=0;u<8;u++){const d=Math.PI*u/4,f=Math.cos(d),m=Math.sin(d);Ws(t,yi,[[s+.261*f,r,o+.261*m],[s+.223*f,r-.096,o+.223*m],[s+.132*f,r-.135,o+.132*m],[s,r-.152,o]],.0048,6)}t.add(new cr(.196,.005,5,24),yi,[s,r-.117,o],[Math.PI/2,0,0]);const l=Gc(128,128,u=>{const d=u.createRadialGradient(64,64,0,64,64,64);for(const[f,m]of[[0,"#fff6b8eb"],[.11,"#ffca69a8"],[.28,"#ffb34e68"],[.54,"#ffac4921"],[1,"#ff984000"]])d.addColorStop(f,m);u.fillStyle=d,u.fillRect(0,0,128,128)}),c=new ju(new Ju({map:l,transparent:!0,opacity:.73,depthWrite:!1,blending:dl,toneMapped:!1}));c.position.copy(Vs),c.position.y-=.107,c.scale.setScalar(1.77);const h=new Bc(16764040,64,7.1,.704,.67,1.64);return h.position.copy(Vs),h.position.y-=.159,h.target.position.set(6.26,0,5.1),i.add(c,h,h.target),h}function S2(i){const t=Gc(512,384,n=>{n.scale(128,128),n.translate(-4.3,-3.18);function s(r,o,a,l,c){n.save(),n.translate(r,o),n.scale(a,l);const h=n.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,"rgba(9,8,7,"+c+")"),h.addColorStop(.58,"rgba(9,8,7,"+c*.5+")"),h.addColorStop(1,"rgba(9,8,7,0)"),n.fillStyle=h,n.fillRect(-1,-1,2,2),n.restore()}s(Mn,te,1.62,.67,.67);for(const r of[Mn-.846,Mn+.846])for(const o of[te-.235,te+.26])s(r,o,.205,.168,.96);s(Vi,Wi,.28,.28,.95),s(5.915,5.697,.365,.168,.72),s(5.958,5.647,.163,.098,.68),n.fillStyle="rgba(12,11,13,.44)",n.shadowColor="rgba(10,9,13,.55)",n.shadowBlur=6;for(let r=0;r<4;r++)n.fillRect(5.04,4.265+r*.16,2.597,.142);n.fillRect(4.66,4.025,3.07,.168),n.fillRect(4.876,4.203,2.82,.11)}),e=new Vt(new oi(4,3),new Tn({map:t,transparent:!0,depthWrite:!1}));e.position.set(6.3,.004,4.68),e.rotation.x=-Math.PI*.5,i.add(e)}function E2(i){const t=new Ae;t.setAttribute("position",new Yt([0,0,0,.031,0,-.017,.043,0,.005,0,0,0,.043,0,.005,.021,0,.017],3));const e=new li(t,new Tn({color:16769453,side:Xe,toneMapped:!1}),26);for(let n=0;n<e.count;n++)e.setColorAt(n,new zt(Math.floor(n/2)%4?15851438:10321745));return e.frustumCulled=!1,e.instanceMatrix.setUsage(wc),i.add(e),e}class b2{constructor(t){Z(this,"root",new me);Z(this,"light");Z(this,"pigeon");Z(this,"cloud");Z(this,"wing",new de);Z(this,"time",0);const e=new Hc;this.root.name="Дворовая скамейка",t.add(this.root),M2(this.root,e),this.light=y2(this.root,e),e.mesh(this.root,new ye({vertexColors:!0,metalness:.37,roughness:.35}),"Чугун"),S2(this.root),this.pigeon=new v2(this.root),this.cloud=E2(this.root),this.animate(0)}animate(t){this.pigeon.animate(t);const e=this.time+=t;this.light.intensity=63+Math.sin(e*7.28)*.88+Math.sin(e*21.13)*.38;for(let n=0;n<this.cloud.count/2;n++){const s=n*2.39+e*(1.71+n*.134),r=.243+n*.027+.052*Math.sin(s*1.92);this.wing.position.set(Vs.x+r*Math.cos(s),Vs.y-.228+.184*Math.sin(s*1.3)+.076*Math.cos(n*13+e*6),Vs.z+r*Math.sin(s));const o=.92*Math.cos(e*(44+n*.512)+n*4.74),a=.51+n*.034;for(let l=0;l<2;l++)this.wing.rotation.set(.26*Math.cos(s),-s+(l?Math.PI:0),o,"YXZ"),this.wing.scale.setScalar(a),this.wing.updateMatrix(),this.cloud.setMatrixAt(n*2+l,this.wing.matrix)}this.cloud.instanceMatrix.needsUpdate=!0}dispose(){var e;this.root.removeFromParent();const t=new Set;this.root.traverse(n=>{n instanceof Vt&&(n.geometry.dispose(),n instanceof li&&n.dispose()),(n instanceof Vt||n instanceof ju)&&t.add(n.material)});for(const n of t)(e=n.map)==null||e.dispose(),n.dispose()}}class rc{constructor(){Z(this,"parts",new Map);Z(this,"part",new de);Z(this,"box",(t,e,n,s,r,o,a,l=0,c=0,h=0)=>{this.part.position.set(e,n,s),this.part.rotation.set(l,c,h),this.part.scale.set(r,o,a),this.part.updateMatrix(),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(this.part.matrix.clone())})}mount(t){for(const[e,n]of this.parts){const s=new li(new ci,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.computeBoundingSphere(),t.add(s)}this.parts.clear()}}function w2(){const i=Me(19870814);function t(e,n){const s=document.createElement("canvas");s.width=s.height=256;const r=s.getContext("2d");if(r.fillStyle=e,r.fillRect(0,0,256,256),n==="floor"){r.fillStyle="#3e4137",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=16)for(let l=0;l<256;l+=16)r.fillStyle=(a+l)%32?"#837967":"#65635a",r.fillRect(a,l,15,15),r.fillStyle="#bdb8a167",r.fillRect(a+1,l+1,13,1),!(i()>.13)&&(r.fillStyle="#333a31aa",r.fillRect(a+15-i()*5,l+12,4,3))}for(let a=0;a<18e3;a++)r.fillStyle=i()>.55?"#fff1c8":"#131710",r.globalAlpha=i()*.165,r.fillRect(i()*256,i()*256,1+i()*2,1+i()*1.6);for(let a=0;a<180;a++){r.fillStyle="#140e05",r.globalAlpha=i()*.08;const l=i()*256,c=i()*256;r.fillRect(l,c,i()*22,i()*19),r.fillRect(l,c,i()*2,i()*78)}r.globalAlpha=1;for(let a=0;a<44;a++){const l=i()*256,c=i()*256,h=i()*(n==="canopy"?22:14);if(!(n==="steel"&&Math.min(l,256-l,c,256-c)>25))for(let u=0;u<48;u++){const d=l+(i()-.5)*h,f=c+(i()-.5)*h,m=1+i()*3,_=.65+i()*3;r.fillStyle="#27261e77",r.fillRect(d,f-.75,m,_+1),r.fillStyle=n==="steel"?"#9a6246aa":n==="paint"?"#ad9f79bd":"#605e5499",r.fillRect(d,f,m,_)}}if(n==="steel"){r.strokeStyle="#191b17ac",r.lineWidth=2,r.strokeRect(4,4,248,248);for(let a=0;a<170;a++){const l=i()*256,c=i()*363;r.strokeStyle=a%2?"#a4866644":"#1b170d55",r.lineWidth=.55+i()*.71,r.beginPath(),r.moveTo(l,c),r.lineTo(l+i()*28,c-i()*9),r.stroke()}}for(let a=0;a<28;a++)r.fillStyle="#100f0d",r.globalAlpha=.033*(1-a/30),r.fillRect(0,0,256,a),r.fillRect(0,256-a,256,a),r.fillRect(0,0,a/2,256),r.fillRect(256-a/2,0,a/2,256);const o=new as(s);return o.colorSpace=Ce,o.magFilter=Ue,new ye({map:o,roughness:n==="steel"?.65:n==="paint"?.76:.94,metalness:n==="steel"?.24:0})}return{render:t("#ada797","render"),paint:t("#487060","paint"),door:t("#36494b","steel"),floor:t("#8e816b","floor"),canopy:t("#757267","canopy")}}function T2(i,t){const e=new me,n=new rc,s=n.box;s(t.floor,0,.031,-1.345,3.75,.146,3.74),s(i.trim,0,3.33,-1.344,3.85,.17,3.54),s(i.plaster,0,3.267,-1.344,3.61,.081,3.54),s(i.plaster,0,4.708,-5.23,3.86,.16,4.61),s(i.plaster,0,3.934,-3.015,3.82,1.44,.17),s(t.render,0,2.317,-7.371,3.92,4.688,.236),s(t.paint,0,2.26,-7.223,3.68,1.56,.064),s(i.trim,0,3.053,-7.185,3.68,.029,.025);for(const f of[-1,1]){const m=1.871*f;s(t.render,m,1.667,-1.342,.19,3.388,3.462),s(t.render,m,2.324,-5.2,.19,4.69,4.43),s(t.paint,1.76*f,.787,-1.231,.041,1.495,3.129),s(i.trim,1.735*f,1.549,-1.231,.021,.031,3.129),s(i.trimSteel,1.73*f,.166,-1.231,.055,.135,3.129),s(t.paint,1.76*f,2.287,-6.397,.041,1.496,1.81),s(i.trim,1.736*f,3.05,-6.397,.022,.03,1.81)}const r=-2.769,o=.306,a=.166,l=9,c=Math.atan2(a,o),h=Math.hypot(o,a)*l,u=r-o*l/2,d=.104+a*l/2;for(let f=0;f<l;f++){const m=r-o*(f+.5),_=.104+(f+1)*a;s(i.concrete,-.379,_/2-.02,m,2.82,_,o+.005),s(t.canopy,-.379,_,m+.017,2.82,.044,o+.028),s(i.pale,-.379,_+.021,m+.126,2.8,.007,.045),s(i.trim,-.379,_-.033,m+.152,2.8,.017,.014);for(const g of[-.076,.075])s(i.metal,.839,_+.437,m+g,.031,.902,.03)}s(t.paint,-1.766,d+.186,u,.047,2.182,h+1.02,c),s(i.trim,-1.724,d+1.433,u,.039,.035,h,c),s(i.metal,.839,d+.246,u,.045,.052,h,c);for(const f of[-1.6,.839])s(i.metal,f,d+.971,u,.065,.065,h+.13,c),s(i.wood,f,d+1.019,u,.102,.058,h+.22,c);for(const f of[r-.092,u,r-l*o+.092])s(i.metal,-1.674,.979+(r-f)*a/o,f,.184,.045,.043),s(i.metal,-1.601,1.023+(r-f)*a/o,f,.042,.118,.042);s(i.metal,.839,.636,-2.774,.085,1.064,.074),s(i.concrete,0,.761,-6.42,3.721,1.631,1.89),s(t.floor,0,1.591,-6.42,3.61,.055,1.89),s(i.trimSteel,-.498,2.731,-7.13,1.428,2.265,.16),s(i.steel[1],-.498,2.709,-7.027,1.286,2.164,.071),s(i.foil,-.07,2.692,-6.97,.076,.244,.066),s(i.can,-.145,2.743,-6.935,.168,.041,.054),s(i.metal,-.488,3.154,-6.981,.042,.042,.035),s(i.pale,-.488,3.406,-6.98,.212,.088,.045),s(i.metal,-.498,4.136,-7.089,.68,.216,.206),s(i.amber,-.498,4.113,-6.961,.589,.124,.053),s(t.render,1.385,1.628,-4.053,.849,3.255,2.479),s(t.paint,1.376,.825,-2.793,.795,1.487,.066),s(i.trimSteel,1.36,1.38,-2.687,.777,1.371,.198);for(let f=0;f<6;f++)for(let m=0;m<2;m++){const _=1.181+m*.356,g=.856+f*.208,p=f===3&&m===0;s(i.steel[f===2?2:0],_,g,p?-2.523:-2.57,.342,.197,.038,p?.48:0),s(i.shadow,_,g+.049,p?-2.466:-2.544,.253,.021,.013),s(i.can,_+.113,g-.043,p?-2.507:-2.532,.025,.032,.046),s(i.pale,_-.078,g-.04,p?-2.505:-2.54,.093,.045,.023),(f+2*m)%5===0&&s(i.porcelain,_,g+.078,-2.502,.194,.008,.127,-.56,.09)}s(i.wood,-1.689,1.684,-1.394,.087,1.005,1.375),s(i.trim,-1.639,1.684,-1.394,.025,.921,1.306);for(const[f,m,_,g]of[[0,1.847,-1.085,-.05],[1,1.47,-1.552,.078],[2,1.908,-1.694,.025]])s(i.notices[f],-1.619,m,_,.496,.366,.017,g,Math.PI/2);for(const f of[-1.635,-1.539]){s(i.metal,f,2.871,-3.591,.064,.064,7.151);for(const m of[-.205,-2.035,-4.132,-6.004])s(i.foil,f,2.87,m,.082,.084,.046)}s(i.trim,1.655,2.514,-1.632,.117,.283,.268),s(i.metal,1.67,2.514,-1.14,.044,.044,2.736),s(i.trim,1.691,1.283,-2.508,.057,2.563,.053),s(i.metal,0,3.182,-1.836,3.545,.043,.041),s(i.trimSteel,0,3.107,-1.836,1.116,.121,.344);for(const f of[-1.903,-1.769])s(i.amber,0,3.027,f,.992,.042,.058);return n.mount(e),e}const Ls={left:-.6,right:.94,threshold:-1.5};class A2{constructor(t,e){Z(this,"root",new me);Z(this,"door",new me);Z(this,"lobby");Z(this,"surfaces",w2());Z(this,"inside",new Zi(16772533,0,7.5,1.57));Z(this,"lamp",new Zi(16763005,30,8,1.52));Z(this,"moving",!1);Z(this,"angle",0);Z(this,"elapsed",0);Z(this,"led");Z(this,"wingMaterial");Z(this,"mothBodies");Z(this,"mothWings");Z(this,"insect",new de);Z(this,"body",new de);Z(this,"wing",new de);t.add(this.root);const n=this.surfaces,s=new rc,r=s.box,o=new rc,a=o.box;r(n.render,0,3.125,.275,4.08,.74,.294),r(n.canopy,0,2.946,1.315,4.46,.28,2.767),r(e.trim,0,3.093,1.467,4.491,.047,2.515),r(e.metal,0,3.036,2.708,4.484,.096,.035),r(e.trim,0,2.801,2.57,4.32,.048,.1),r(n.render,0,2.564,.429,4.04,.5,.784),r(e.trim,0,2.773,.856,3.68,.065,.117);for(const x of[-1,1]){const v=x*1.903;r(n.render,v,1.388,1.105,.351,2.85,1.79),r(n.paint,v-x*.01,.654,1.112,.37,1.26,1.794),r(e.trim,v-x*.009,1.274,1.117,.378,.031,1.794),r(n.canopy,v,.165,1.12,.397,.373,1.793),r(e.metal,v+x*.004,2.743,1.582,.389,.128,.967)}for(const[x,v]of[[-1.355,1.397],[1.563,1.03]])r(n.paint,x,.596,.436,v,1.286,.808),r(e.trim,x,1.247,.433,v,.031,.827),r(n.render,x,1.788,.435,v,1.073,.81),r(e.trimSteel,x,.168,.438,v,.156,.834);r(n.canopy,0,.027,1.39,4.18,.185,2.21),r(n.canopy,0,.015,2.61,4.278,.092,.44),r(e.trim,0,.117,2.352,4.12,.014,.035),r(e.shadow,.19,.121,1.51,1.66,.023,.4);for(let x=0;x<17;x++)r(e.metal,-.59+x*.097,.132,1.51,.025,.012,.385);for(const x of[1.364,1.64])r(e.trimSteel,.19,.134,x,1.649,.015,.016);this.lobby=T2(e,n),this.lobby.visible=!1,this.inside.position.set(-.19,2.844,-2.482),this.root.add(this.lobby,this.inside);for(const x of[-.657,1.062])r(e.trimSteel,x,1.184,.828,.111,2.358,.142),r(e.metal,x,1.198,.916,.057,2.322,.046);r(e.trimSteel,.2,2.335,.826,1.837,.127,.158),r(e.metal,.2,.121,.827,1.724,.034,.176),this.root.add(this.door),this.door.position.set(1.015,.11,.863),a(n.door,-.813,1.096,0,1.626,2.179,.096),a(e.trimSteel,-.813,.129,.056,1.575,.217,.028);for(const x of[.24,1.026,2.115])a(e.trimSteel,-.813,x,.056,1.564,.037,.025);for(const x of[-1.57,-.058]){a(e.trimSteel,x,1.105,.053,.026,2.07,.018);for(const v of[.085,.261,1.026,2.095])a(e.foil,x,v,.074,.023,.022,.013)}for(const x of[.43,1.78])a(e.metal,-.047,x,.075,.093,.12,.089);for(const x of[-1.139,-.815,-.491])a(e.trimSteel,x,1.575,.051,.071,.84,.016),a(n.door,x+.012,1.584,.065,.052,.833,.013);a(e.metal,-1.345,1.09,.065,.127,.455,.035);for(const x of[.95,1.23])a(e.foil,-1.346,x,.109,.041,.048,.092),a(e.can,-1.346,x,.162,.033,.031,.019);const l=new Vt(new ri(.019,.019,.28,10),e.foil);l.position.set(-1.346,1.09,.153),this.door.add(l),a(e.shadow,-1.349,.886,.09,.031,.036,.014),a(e.pale,-1.263,1.707,.052,.122,.078,.006,0,0,.054),a(e.paper,-1.242,1.712,.057,.082,.046,.005,0,0,-.177),a(e.trim,-.224,2.026,-.068,.348,.083,.046),o.mount(this.door),r(e.shadow,-.975,1.38,.868,.269,.521,.05),r(e.foil,-.975,1.38,.904,.241,.488,.027),r(e.shadow,-.975,1.534,.921,.178,.105,.009);for(let x=0;x<5;x++)r(e.pale,-.975,1.497+x*.018,.928,.126,.004,.006);r(e.shadow,-.975,1.428,.922,.168,.039,.009);for(let x=0;x<4;x++)for(let v=0;v<3;v++){const w=-1.031+v*.055,A=1.365-x*.054;r(e.trim,w,A,.925,.044,.041,.018)}for(const x of[-1.076,-.874])for(const v of[1.597,1.159])r(e.metal,x,v,.921,.013,.014,.009);r(e.trimSteel,-.975,1.071,.882,.127,.114,.087);const c=new Vt(new ri(.044,.044,.029,12),e.foil);c.rotation.x=Math.PI/2,c.position.set(-.975,1.071,.929),this.root.add(c);const h=this.sign("ДОМОФОН",[],"#acae87","#383b31",208,164,(x,v,w)=>{x.clearRect(0,0,v,w),x.fillStyle="#d2ceb4",x.font="bold 22px Arial",x.textBaseline="middle";for(const[A,R]of[..."123456789*0#"].entries())x.fillText(R,(A%3+.5)*v/3,(Math.floor(A/3)+.5)*w/4)});h.material.transparent=!0,h.material.alphaTest=.11,h.position.set(-.975,1.284,.938),h.scale.set(.165,.216,1),this.root.add(h),this.led=new Tn({color:15223847}),r(this.led,-1.033,1.43,.931,.015,.012,.004),r(e.metal,-1.126,1.958,.847,.019,1.065,.026),r(e.trim,-1.126,2.636,.858,.026,.337,.019),r(e.metal,-1.084,2.795,1.202,.024,.022,.721,0,.137);for(const x of[1.719,2.227,2.607])r(e.foil,-1.126,x,.863,.075,.019,.034);const u=this.sign("ПОДЪЕЗД 1",["КВАРТИРЫ 1–40"],"#e4dbb5","#3a4a42",256,100);r(e.trimSteel,.21,2.574,.844,.93,.326,.052),u.position.set(.21,2.574,.876),u.scale.set(.891,.292,1),this.root.add(u);const d=this.sign("ОБЪЯВЛЕНИЕ",["Не оставляйте дверь","открытой"],"#34322b","#bcb59b",208,164);r(e.trimSteel,1.412,1.706,.855,.53,.698,.046),r(e.wood,1.412,1.706,.882,.488,.649,.018),r(e.pale,1.373,1.694,.897,.341,.411,.008,0,0,.107),r(e.notices[0],1.432,1.546,.906,.31,.213,.006,0,0,.038),r(e.can,1.408,1.958,.924,.018,.017,.013),d.position.set(1.408,1.808,.914),d.scale.set(.414,.346,1),d.rotation.z=-.071,this.root.add(d);const f=new L(-1.03,2.56,1.55);r(e.metal,f.x,2.774,f.z,.104,.112,.104);const m=new Vt(new ri(.108,.085,.075,12),e.metal);m.position.copy(f).add(new L(0,.143,0)),this.root.add(m);const _=new Vt(new ls(1,16,12),e.amber);_.position.copy(f),_.scale.set(.093,.132,.091),this.root.add(_);for(let x=0;x<8;x++){const v=x/8*Math.PI*2;r(e.foil,f.x+Math.sin(v)*.112,f.y+.012,f.z+Math.cos(v)*.112,.009,.23,.01)}const g=new Vt(new cr(.113,.008,6,22),e.foil);g.position.copy(f).add(new L(0,-.108,0)),g.rotation.x=Math.PI/2,this.root.add(g),this.lamp.position.copy(f),this.lamp.position.y-=.12,this.root.add(this.lamp),s.mount(this.root);const p=new Nc;p.moveTo(0,0),p.quadraticCurveTo(.041,.014,.058,-.022),p.quadraticCurveTo(.035,-.046,.009,-.019),p.closePath();const M=new fa(p);this.wingMaterial=new ye({color:10720106,roughness:.88,side:Xe,emissive:2168843,emissiveIntensity:.55}),this.mothBodies=new li(new ci(.012,.011,.045),e.trim,7),this.mothWings=new li(M,this.wingMaterial,14);for(const x of[this.mothBodies,this.mothWings])x.instanceMatrix.setUsage(wc),x.boundingSphere=new ar(f,.98),this.root.add(x);this.body.position.z=-.013,this.insect.add(this.body,this.wing),this.animate(0)}sign(t,e,n,s,r,o,a){const l=document.createElement("canvas");l.width=r,l.height=o;const c=l.getContext("2d");c.fillStyle=s,c.fillRect(0,0,r,o),c.lineWidth=2,c.strokeStyle=n,c.strokeRect(4,4,r-8,o-8),c.fillStyle=n,c.font=`bold ${Math.round(r*.115)}px Arial`,c.textAlign="center",c.fillText(t,r/2,o*.397,r*.9),c.font=`${Math.round(r*.08)}px Arial`,e.forEach((u,d)=>c.fillText(u,r/2,o*(.705+d*.131),r*.88)),a==null||a(c,r,o);const h=new as(l);return h.colorSpace=Ce,new Vt(new oi(1,1),new ye({map:h,roughness:.84}))}get passable(){return this.angle>1.4}get open(){return this.moving}openDoor(){return this.moving?!1:(this.moving=!0,this.lobby.visible=!0,this.led.color.set(7128667),!0)}animate(t){this.elapsed+=t,this.moving&&(this.angle=Math.min(Math.PI/2,this.angle+t*2.94),this.door.rotation.y=-this.angle,this.inside.intensity=Math.min(1,this.angle*1.8)*(15.5+.31*Math.sin(this.elapsed*16))),this.lamp.intensity=29+Math.sin(this.elapsed*5.1)*.83+Math.sin(this.elapsed*17.3)*.22;for(let e=0;e<this.mothBodies.count;e++){const n=2.37*e,s=1.25+.119*e,r=this.elapsed*s+n,o=.21+.061*e+Math.sin(r*1.71+n)*.065;this.insect.position.set(this.lamp.position.x+Math.cos(r)*o,this.lamp.position.y-.08+Math.sin(r*1.94)*.14,this.lamp.position.z+Math.sin(r)*o+.11),this.insect.scale.setScalar(.53+e*.053),this.insect.rotation.set(Math.sin(r*1.7)*.15,-r+.13,Math.sin(r*.83)*.23);const a=.87*Math.sin(this.elapsed*(60+s*8)+n);this.wing.rotation.set(-Math.PI/2,Math.PI,-a,"ZXY"),this.insect.updateMatrixWorld(!0),this.mothBodies.setMatrixAt(e,this.body.matrixWorld),this.mothWings.setMatrixAt(2*e,this.wing.matrixWorld),this.wing.rotation.set(-Math.PI/2,0,a,"ZXY"),this.wing.updateMatrixWorld(!0),this.mothWings.setMatrixAt(2*e+1,this.wing.matrixWorld)}this.mothBodies.instanceMatrix.needsUpdate=!0,this.mothWings.instanceMatrix.needsUpdate=!0}dispose(){var t;this.root.traverse(e=>{var n;e instanceof Vt&&e.material instanceof ye&&e.geometry.type==="PlaneGeometry"&&((n=e.material.map)==null||n.dispose(),e.material.dispose())});for(const e of Object.values(this.surfaces))(t=e.map)==null||t.dispose(),e.dispose();this.led.dispose(),this.wingMaterial.dispose()}}function R2(i){return i<.48?"plaster":i<.85?"mildew":"moss"}function gu(i,t,e,n,s,r,o){i.beginPath();for(let a=0;a<26;a++){const l=a/26*Math.PI*2,c=.76+r()*o,h=t+Math.cos(l)*n*c,u=e+Math.sin(l)*s*c;a===0?i.moveTo(h,u):i.lineTo(h,u)}i.closePath()}function C2(i,t){const e=[[119,83,88,48],[57,116,23,15],[198,45,26,15],[183,122,14,9]];for(const[n,s,r,o]of e){gu(i,n+1.5,s+1.8,r,o,t,.36),i.fillStyle="#302822aa",i.fill(),gu(i,n,s,r,o,t,.34),i.fillStyle="#858177",i.fill(),i.lineWidth=2.7,i.strokeStyle="#c0b39bd1",i.stroke(),i.save(),i.clip();for(let a=0;a<(r>50?2300:420);a++){const l=n+(t()*2-1)*r,c=s+(t()*2-1)*o;i.fillStyle=["#c2b3a1","#5f554b","#958475","#414039","#c3bfa6"][Math.floor(t()*5)],i.globalAlpha=.08+t()*.46,i.fillRect(l,c,1+t()*6,1+t()*2.4)}i.restore()}i.globalAlpha=1;for(let n=0;n<9;n++){const s=46+t()*159,r=43+t()*91;i.beginPath(),i.moveTo(s,r),i.lineTo(s+9+t()*24,r-2-t()*13),i.lineTo(s+20+t()*33,r-10-t()*13),i.lineWidth=.6+t()*1.27,i.strokeStyle=n%3?"#c3bfa67c":"#5d5348b4",i.stroke()}}function P2(i,t,e){const n=e?["#2a3025","#333c24","#526139","#566843","#748153","#85925d"]:["#161714","#22231e","#292924","#35342a","#474438"],s=e?[[70,120,52,27],[118,119,63,28],[158,130,53,19],[202,134,25,15]]:[[98,70,61,46],[137,88,74,46],[182,117,28,27],[67,119,30,20]];for(const[r,o,a,l]of s){i.save(),i.translate(r,o),i.scale(a/l,1);const c=i.createRadialGradient(0,0,0,0,0,l);c.addColorStop(0,e?"#24291eb0":"#29231f59"),c.addColorStop(.58,e?"#31392996":"#302d2354"),c.addColorStop(1,"#24291e00"),i.fillStyle=c,i.fillRect(-l,-l,2*l,2*l),i.restore();for(let h=0;h<(e?280:115);h++){const u=t()*Math.PI*2,d=Math.sqrt(t()),f=r+Math.cos(u)*a*d,m=o+Math.sin(u)*l*d,_=(e?3.4:2.4)*t()**1.4+.45;i.globalAlpha=(.17+t()*.65)*(1-d*.53),i.fillStyle=n[Math.floor(t()*n.length)],i.beginPath(),i.ellipse(f,m,_*(e?1.4:1),_,t(),0,Math.PI*2),i.fill(),e&&_>2&&(i.fillStyle="#8a9561",i.fillRect(f-_*.6,m-_*.65,_*.6,.8))}}i.globalAlpha=1}function L2(){return{plaster:[Ds("plaster",182),Ds("plaster",514)],mildew:[Ds("mildew",81),Ds("mildew",142)],moss:[Ds("moss",264),Ds("moss",297)]}}function Ds(i,t){const e=document.createElement("canvas");e.width=256,e.height=160;const n=e.getContext("2d"),s=Me(t);i==="plaster"?C2(n,s):P2(n,s,i==="moss");const r=new as(e);return r.colorSpace=Ce,r.anisotropy=2,new ye({map:r,transparent:!0,depthWrite:!1,alphaTest:.035,roughness:.97,polygonOffset:!0,polygonOffsetFactor:-1})}const Si=6,_u=.189;function D2(i){return i<_u?"food":i<_u+.235?"water":null}function na(i){return i==="food"?"Консервы":"Вода"}function vf(i,t,e,n){const s=i[t];return s?(i[t]=null,{hunger:Math.min(100,e+(s==="food"?41:0)),thirst:Math.min(100,n+(s==="water"?45:0))}):{hunger:e,thirst:n}}const Jn=we/2,ln=3.55,$n=.16,_i=1.27,Is=3.28,al=-1.65,Cn=2.55,Ve=.21,I2=1.66;function ur(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new as(n);return s.colorSpace=Ce,s.magFilter=Ue,s}function Pn(i,t,e,n=1){const s=Me(e);return new ye({map:ur(128,128,r=>{r.fillStyle=i,r.fillRect(0,0,128,128);for(let o=0;o<4800;o++)r.fillStyle=s()>.58?t:s()>.5?"#151911":"#e4dbbf",r.globalAlpha=s()*.23,r.fillRect(s()*128,s()*128,1+s()*3,1+s()*n);r.fillStyle="#1f251c";for(let o=0;o<29;o++)r.globalAlpha=s()*.16,r.fillRect(s()*128,s()*128,1+s()*42,.9+s()*2.1)}),roughness:.93})}function U2(){return ur(448,608,i=>{i.fillStyle="#5d171e",i.fillRect(0,0,448,608);for(const[o,a,l]of[[5,"#482023",8],[15,"#c59558",3],[29,"#291c27",22],[45,"#bd8451",4],[51,"#c6a376",2]])i.strokeStyle=a,i.lineWidth=l,i.strokeRect(o,o,448-o*2,608-o*2);function n(o,a,l,c){i.save(),i.translate(o,a),i.scale(l,l);for(let h=0;h<8;h++)i.rotate(Math.PI/4),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(16,-12,30,0),i.quadraticCurveTo(16,12,0,0),i.fillStyle=h%2?c:"#d1a36c",i.fill(),i.fillStyle="#40202a",i.fillRect(14,-1,9,2);i.fillStyle="#d0a267",i.fillRect(-3,-3,6,6),i.restore()}const s=(o,a)=>{i.beginPath();for(let l=0;l<24;l++){const c=l*Math.PI/12,h=o*(l%2?.86:1);i.lineTo(448/2+Math.cos(c)*h,608/2+Math.sin(c)*h*1.26)}i.closePath(),i.fillStyle=a,i.fill()};s(129,"#ddae72"),s(124,"#322331"),s(109,"#b88253"),s(103,"#913440"),s(72,"#3e242a"),s(63,"#ca9966"),s(58,"#492632"),n(448/2,608/2,1.55,"#a05358");for(let o=77;o<=538;o+=46)for(let a=76;a<=386;a+=42){const l=Math.hypot(a-224,(o-304)/1.23);(l>144||l>83&&l<99)&&n(a,o,.43+.13*(a%3),o%3?"#a56b54":"#758071")}for(let o=28;o<=424;o+=23)for(const a of[29,579])n(o,a,.27,"#a84f54");for(let o=52;o<=566;o+=23)for(const a of[29,419])n(a,o,.27,"#a84f54");const r=Me(149);for(let o=0;o<31e3;o++)i.fillStyle=o%2?"#170f18":"#edcb97",i.globalAlpha=.08+r()*.2,i.fillRect(r()*448,r()*608,1,1+r()*3);i.globalAlpha=1;for(let o=6;o<448;o+=3)i.fillStyle=o%2?"#a67b52":"#d0ac77",i.fillRect(o,601,1.4,4+r()*4)})}const cn=i=>new ye({color:i,roughness:.83}),Us=i=>new Tn({color:i});function Do(i,t,e){const n=Me(e),s=ur(192,280,r=>{r.fillStyle=i,r.fillRect(0,0,192,280);for(let o=0;o<14e3;o++)r.globalAlpha=.035+n()*.15,r.fillStyle=o%3===0?"#c9c6bd":"#171414",r.fillRect(n()*192,n()*280,1+n()*2.7,1+n()*2.2);for(let o=0;o<660;o++){const a=n()*280,l=n()*192;(Math.min(l,192-l)<13||a>258||n()<.04)&&(r.globalAlpha=.3+n()*.6,r.fillStyle=o%4?t:"#b3b6b3",r.fillRect(l,a,1+n()*3,1+n()*11))}r.globalAlpha=.33,r.strokeStyle="#101517",r.lineWidth=2,r.strokeRect(4,4,184,272),r.strokeRect(11,11,170,258),r.globalAlpha=1});return new ye({map:s,roughness:.73,metalness:.31})}function Io(i,t,e,n,s=!1){return new ye({map:ur(256,192,r=>{const o=Me(n);r.fillStyle="#e3d9ae",r.fillRect(0,0,256,192),r.fillStyle="#ad9e78";for(let a=0;a<850;a++)r.globalAlpha=o()*.34,r.fillRect(o()*256,o()*192,1+o()*4,1+o()*2);r.globalAlpha=1,r.fillStyle=e,r.font="bold 25px Arial",r.fillText(i,16,43,224),r.font="18px Arial";for(let a=0;a<t.length;a++)r.fillText(t[a],16,77+a*23,224);if(s)for(let a=12;a<256;a+=26)r.fillRect(a,150,1,42),r.fillRect(a+4,155,4,19);r.fillStyle="#706b60",r.fillRect(103,0,54,14)}),roughness:.94})}function vu(i){const t=ur(256,256,e=>{if(e.fillStyle=i?"#74a3b8":"#ada993",e.fillRect(0,0,256,256),i){e.fillStyle="#244774",e.fillRect(0,0,256,25);for(const s of[63,74,198,208,218,228])e.fillStyle="#38556a",e.fillRect(0,s,256,4),e.fillStyle="#c1e6e9",e.fillRect(0,s+4,256,2)}const n=i?"#164d75":"#9d281b";e.fillStyle=n,e.fillRect(0,i?88:26,256,i?91:205),e.fillStyle=i?"#d5ddd7":"#efdcb0",e.fillRect(0,100,256,64),e.fillStyle=n,e.textAlign="center",e.font="bold "+(i?36:24)+"px Arial";for(const s of[64,192])e.fillText(i?"ВОДА":"ТУШЁНКА",s,143,115);if(!i){e.fillStyle="#ead3a3";for(const s of[44,56,205,217])e.fillRect(0,s,256,4)}});return new ye({map:t,roughness:i?.42:.67})}function N2(i,t){const e=i==="water",n=e?[[0,0],[.042,0],[.05,.01],[.049,.053],[.046,.059],[.049,.065],[.05,.18],[.046,.185],[.049,.193],[.047,.21],[.022,.238],[.021,.251],[.025,.254],[.025,.279],[0,.28]]:[[0,0],[.066,0],[.068,.006],[.064,.01],[.064,.11],[.068,.114],[.068,.121],[.059,.121],[.057,.117],[0,.117]],s=new Fc(n.map(([a,l])=>new ct(a,l)),12),{position:r,uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setY(a,r.getY(a)/(e?.28:.121));return new Vt(s,e?t.bottle:t.tin)}function F2(){return{steel:[Do("#454b4e","#795241",737),Do("#543c40","#6c4c3a",1103),Do("#434b40","#8a553b",1663)],trimSteel:Do("#303335","#866b53",244),notices:[Io("ПРОДАМ ГАРАЖ",["Сухой, с ямой","Спросить в кв. 18"],"#3b3432",174,!0),Io("ОТКЛЮЧЕНИЕ ВОДЫ",["В четверг с 10:00","Управляющая компания"],"#263e3d",330),Io("НАЙДЕНЫ КЛЮЧИ",["Связка у домофона","Кв. 12, после 19:00"],"#424032",623,!0)],...$_(ur),bottle:vu(!0),tin:vu(!1),numberPlate:Io("КВАРТИРЫ",["Лестничная площадка","Не загромождать проход"],"#493f35",690),porcelain:cn(11710368),foil:cn(7701127),concrete:Pn("#696d65","#a6a39a",99),plaster:Pn("#96938a","#c7b898",21),green:Pn("#38594d","#9c9981",13,5),wood:Pn("#735442","#bc9370",54,16),darkWood:Pn("#483830","#a77e63",68,20),cloth:Pn("#50665d","#8f9a77",61,5),cushion:Pn("#978076","#b2a488",61,5),dirt:Pn("#333833","#787069",72,2),paving:Pn("#535958","#88847b",31,2),panel:Pn("#68695e","#b1b0a1",773),metal:cn(4279110),trim:cn(2765099),pale:cn(9274994),skin:cn(11381152),sleeve:cn(2632491),shadow:cn(1051405),can:cn(11576443),paper:cn(11696200),blue:cn(4813187),water:cn(6127494),night:Us(2239801),litWindow:Us(9401936),dimLamp:Us(6976088),amber:Us(16040839),lightBlue:Us(12241878),red:Us(8604215),rug:new ye({map:U2(),roughness:1})}}const Vc=new ci;class ll{constructor(){Z(this,"batches",new Map);Z(this,"dummy",new de)}box(t,e,n,s,r,o,a,l=0){const c=this.batches.get(t)??[];this.dummy.position.set(e,n,s),this.dummy.rotation.y=l,this.dummy.scale.set(r,o,a),this.dummy.updateMatrix(),c.push(this.dummy.matrix.clone()),this.batches.set(t,c)}apply(t){for(const[e,n]of this.batches){const s=new li(Vc,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.computeBoundingSphere(),t.add(s)}}}function Xt(i,t,e,n,s,r,o,a){const l=new Vt(Vc,t);return l.position.set(e,n,s),l.scale.set(r,o,a),i.add(l),l}function fn(i){return{x:i.x*we,z:i.z*we}}function hn(i,t,e,n){const[s,r]=wi[t];return{x:i.x*we+r*e+s*n,z:i.z*we-s*e+r*n}}function ki(i,t,e,n=0,s=0){const r=new me,o=hn(t,e,n,s);r.position.set(o.x,0,o.z);const[a,l]=wi[e];return r.rotation.y=Math.atan2(a,l),i.add(r),r}class O2{constructor(t){Z(this,"materials",F2());Z(this,"root",new me);Z(this,"wearMaterials",L2());Z(this,"doors",new Map);Z(this,"fixtures",[]);Z(this,"searched",new Set);Z(this,"walls",[]);Z(this,"decor",[]);Z(this,"decoratedCell",-1);Z(this,"wallGrid",new Map);Z(this,"stair");Z(this,"safeLight");Z(this,"entry");Z(this,"bench");Z(this,"highrise");Z(this,"asphalt");Z(this,"rats");Z(this,"plan",null);t.add(this.root),this.rats=new J_(t)}clear(){var t,e,n,s;this.rats.clear(),(t=this.entry)==null||t.dispose(),this.entry=void 0,(e=this.bench)==null||e.dispose(),this.bench=void 0,(n=this.highrise)==null||n.dispose(),this.highrise=void 0,(s=this.asphalt)==null||s.dispose(),this.asphalt=void 0,this.root.traverse(r=>{r instanceof li&&r.dispose(),r instanceof Vt&&r.geometry!==Vc&&r.geometry.dispose()}),this.root.clear(),this.doors.clear(),this.searched.clear(),this.fixtures.length=0,this.walls=[],this.decor=[],this.decoratedCell=-1,this.wallGrid.clear(),this.stair=void 0,this.safeLight=void 0,this.plan=null}street(t=!1){this.clear();const e=this.materials,n=new ll,s=Me(60832);if(t){n.box(e.paving,0,-.17,1,21,.33,19),n.box(e.panel,0,.47,-8.6,21,.94,.35);for(const r of[-10.5,10.5])n.box(e.panel,r,.48,1,.35,.96,19);for(const r of[-7,6,8])n.box(e.metal,r,.9,-3.2,.48,1.8,.42);for(let r=0;r<29;r++){const o=(s()-.5)*130,a=3+s()*14,l=-20-s()*65;n.box(e.trim,o,a/2-9,l,2+s()*5,a,4),r%4===0&&n.box(e.litWindow,o,a-10,l+2.02,.26,.3,.045)}}else this.highrise=new l2(this.root,n,e),this.asphalt=new o2(this.root),this.bench=new b2(this.root),this.entry=new A2(this.root,e);n.apply(this.root)}floor(t,e,n,s=[]){var x;this.clear(),this.plan=t;const r=this.materials,o=new ll,a=Me(e^Math.imul(n,359987)),l=new Set(s),c=Me(e^Math.imul(n,6037312)),h=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start&&v.links.filter(w=>w>=0).length===2&&v.links[0]>=0==v.links[2]>=0&&v.links[1]>=0==v.links[3]>=0),u=new Map,d=new Set;for(;h.length&&u.size<12;){const[v]=h.splice(Math.floor(c()*h.length),1);u.size<4&&d.add(v.id),u.set(v.id,u.size%4)}const f=Me(e^Math.imul(n,193711093)),m=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start&&!u.has(v.id)&&v.links.includes(-1)),_=new Map,g=5+Math.floor(f()*3);for(;m.length&&_.size<g;){const[v]=m.splice(Math.floor(f()*m.length),1),w=v.links.flatMap((A,R)=>A<0?[R]:[]);_.set(v.id,w[Math.floor(f()*w.length)])}const p=[],M=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start);for(;M.length&&p.length<(n>=4?3:2);){const[v]=M.splice(Math.floor(a()*M.length),1);p.every(w=>Math.abs(w.x-v.x)+Math.abs(w.z-v.z)>5)&&p.push(v)}for(const v of t.cells){const{x:w,z:A}=fn(v);o.box(r.concrete,w,-.105,A,we+.016,.19,we+.016);const R=v.kind==="stairs";o.box(r.plaster,w,R?ln+Cn:ln,A,we+.03,.16,we+.03);const b=v.links.findIndex(y=>y>=0);for(let y=0;y<4;y++){const S=v.links[y];if(S<0){const[C,z]=wi[y],k=uu(t.side,w+C*we,A+z*we);if(k<0||k>v.id){const V=R||((x=t.cells[k])==null?void 0:x.kind)==="stairs";this.wall(o,v,y,0,we+$n,V?ln+Cn:ln)}}else if(S>v.id||v.kind==="safe"||v.kind==="apartment"){const C=v.kind==="safe"||v.kind==="apartment"?v:t.cells[S];if(C.kind==="safe"||C.kind==="apartment")C===v&&this.roomDoor(o,v,y);else{const k=(we-2.86)/2;for(const V of[-1,1])this.wall(o,v,y,V*(Jn-k/2),k+$n,ln)}}}if(v.kind==="hall"){this.hallShape(o,v);const y=_.get(v.id);y!==void 0&&this.wallWear(v,y,f);const S=u.get(v.id),C=v.links.findIndex(z=>z<0);C>=0&&(S!==void 0||v.id===t.start)&&this.landmark(v,C,v.id===t.start?2:S),d.has(v.id)&&C>=0&&this.ratHoles(v,C,c())}if(v.kind==="stairs")this.staircase(o,v,Gs(b),n);else if(v.kind==="safe")this.safeRoom(o,v,b);else if(v.kind==="apartment")this.apartment(v,b,a,l);else if(p.includes(v)){o.box(r.metal,w,ln-.13,A,1.08,.12,.26),o.box(r.dimLamp,w,ln-.2,A,.94,.048,.18);const y=new Zi(12634532,17,7,1.55);y.position.set(w,ln-.27,A),this.root.add(y)}else a()<.17&&o.box(r.metal,w,ln-.13,A,.79,.12,.22)}o.apply(this.root);for(const v of this.walls){const w=A=>Math.floor(A/we+.5);for(let A=w(v.x-v.hx-.36);A<=w(v.x+v.hx+.36);A++)for(let R=w(v.z-v.hz-.36);R<=w(v.z+v.hz+.36);R++){if(A<0||A>=t.side||R<0||R>=t.side)continue;const b=R*t.side+A,y=this.wallGrid.get(b)??[];y.push(v),this.wallGrid.set(b,y)}}}rect(t,e,n,s,r,o){return{...hn(t,e,n,s),hx:(e%2?o:r)/2,hz:(e%2?r:o)/2}}wall(t,e,n,s,r,o){const a=this.materials,l=hn(e,n,s,Jn),c=n%2?Math.PI/2:0;t.box(a.green,l.x,.66,l.z,r,1.32,$n,c),t.box(a.plaster,l.x,(o+1.32)/2,l.z,r,o-1.32,$n,c),t.box(a.trim,l.x,.061,l.z,r,.122,$n+.04,c),this.walls.push(this.rect(e,n,s,Jn,r,$n))}hallShape(t,e){const n=this.materials,s=Jn-_i,r=_i+s/2,o=(a,l,c,h)=>{const u=hn(e,2,a,l);t.box(n.green,u.x,.65,u.z,c,1.3,h),t.box(n.plaster,u.x,(ln+1.3)/2,u.z,c,ln-1.3,h),t.box(n.trim,u.x,.063,u.z,c+.021,.126,h+.021),this.walls.push(this.rect(e,2,a,l,c,h))};for(const a of[-r,r])for(const l of[-r,r])o(a,l,s,s);for(let a=0;a<4;a++){if(e.links[a]>=0)continue;const[l,c]=wi[a];o(l*r,c*r,l?s:2*_i,c?s:2*_i)}}wallWear(t,e,n){const s=R2(n()),r=this.wearMaterials[s],o=s==="moss"?.76+n()*.37:.74+n()*.69,a=o*(s==="moss"?.45:.6),l=ki(this.root,t,e,(n()-.5)*(2*_i-o-.24),_i-.013),c=s==="moss"?.12+a*.5:s==="mildew"?.37+n()*1.79:.83+n()*1.33,h=new Vt(new oi(o,a),r[Math.floor(n()*r.length)]);h.position.y=c,h.rotation.set(0,Math.PI,(n()-.5)*.37),l.add(h),this.decor.push(l)}landmark(t,e,n){const s=this.materials,r=ki(this.root,t,e,0,_i-.017);this.decor.push(r);const o=(a,l,c,h,u,d=0,f=-.07)=>{const m=new Vt(new oi(h,u),a);m.position.set(l,c,f),m.rotation.set(0,Math.PI,d),r.add(m)};if(n===0||n===3)Xt(r,s.darkWood,0,1.62,-.035,1.5,.91,.065),o(s.notices[0],-.35,1.65,.63,.51,-.055),o(s.notices[1],.33,1.72,.57,.45,.05),o(s.notices[2],.36,1.43,.36,.28,-.08,-.077);else if(n===2){for(const a of[0,1])for(let l=0;l<5;l++){const c=(l-2)*.29,h=1.31+a*.27;Xt(r,s.trimSteel,c,h,-.098,.271,.242,.181),Xt(r,s.shadow,c,h+.051,-.194,.158,.025,.012),Xt(r,s.pale,c+.059,h-.06,-.198,.058,.034,.016),Xt(r,s.metal,c-.066,h-.043,-.196,.023,.025,.014)}o(s.numberPlate,-.11,1.93,.53,.34,-.017)}else{for(let a=0;a<10;a++)Xt(r,s.porcelain,(a-4.5)*.108,.39,-.074,.087,.58,.137);for(const a of[.18,.61])Xt(r,s.foil,0,a,-.072,1.23,.057,.11);Xt(r,s.foil,.67,1.38,-.05,.062,2.76,.081),Xt(r,s.red,.63,.62,-.11,.13,.095,.16)}}ratHoles(t,e,n){const s=_i-.035,r=hn(t,e,-2.32,s),o=hn(t,e,2.32,s),[a,l]=wi[e],c=ki(this.root,t,e,0,s+.015),h=new Nc;h.moveTo(-.16,.003),h.lineTo(-.169,.11),h.quadraticCurveTo(-.133,.231,-.01,.222),h.quadraticCurveTo(.152,.208,.165,.085),h.lineTo(.14,.003),h.closePath();const u=this.materials.shadow,d=new fa(h);for(const f of[-2.32,2.32]){const m=new Vt(d,u);m.position.set(f,.004,-.023),m.rotation.y=Math.PI,c.add(m)}this.rats.add(r,o,{x:-.62*a,z:-.62*l},n)}roomDoor(t,e,n){const s=this.materials,r=1.56,o=(we-r)/2;for(const f of[-1,1])this.wall(t,e,n,f*(Jn-o/2),o+.04,ln);const a=ki(this.root,e,n,0,Jn);Xt(a,s.plaster,0,2.96,0,r+.03,1.18,.18);const l=new me;a.add(l);for(const f of[-.79,.79])Xt(l,s.trimSteel,f,1.16,0,.13,2.32,.26);Xt(l,s.trimSteel,0,2.27,0,1.7,.13,.28);const c=e.kind==="safe",h=new me;h.position.set(-.72,0,-.025),a.add(h);const u=s.steel[(e.id+(c?1:0))%s.steel.length];Xt(h,u,.72,1.13,0,1.44,2.21,.11);for(const f of[.105,2.17])Xt(h,s.trimSteel,.72,f,.069,1.4,.061,.032);for(const f of[.3,1.96])Xt(h,s.metal,.052,f,.087,.114,.162,.077);Xt(h,s.foil,1.246,1.08,.067,.111,.34,.043),Xt(h,s.pale,1.17,1.125,.127,.23,.048,.12),Xt(h,s.shadow,1.246,.99,.112,.031,.034,.022),Xt(h,s.foil,.72,1.61,.063,.069,.069,.037),Xt(h,s.shadow,.72,1.61,.086,.027,.027,.012);let d;if(c){Xt(h,s.amber,.72,.016,.014,1.39,.035,.12);const f=new Zi(16763025,7,3.1,1.6);f.position.set(0,.19,.52),l.add(f),d=new me,a.add(d),Xt(d,s.green,0,.66,0,r+.03,1.32,$n),Xt(d,s.plaster,0,1.84,0,r+.03,1.06,$n),Xt(d,s.trim,0,.061,0,r+.03,.122,$n+.04),d.visible=!1}this.doors.set(e.id,{cell:e.id,open:!1,sealed:!1,pivot:h,casing:l,plug:d,angle:0,barrier:this.rect(e,n,0,Jn,r,.23)})}staircase(t,e,n,s){this.stair={cell:e,dir:n};const r=this.materials,o=n%2?Math.PI/2:0;for(let c=0;c<13;c++){const h=hn(e,n,0,al+(c+.5)*Is/13),u=(c+1)*Cn/13;t.box(r.concrete,h.x,u-.145,h.z,2.45,.29,Is/13+.012,o);for(const d of[-1,1]){const f=hn(e,n,d*1.26,al+(c+.5)*Is/13);t.box(r.metal,f.x,u+.49,f.z,.08,.98,.08)}}for(const c of[-1.26,1.26])this.walls.push(this.rect(e,n,c,.04,.13,3.65));const a=ki(this.root,e,n),l=-Math.atan2(Cn,Is);for(const c of[-1.26,1.26])Xt(a,r.wood,c,2.35,-.03,.115,.08,Math.hypot(Cn,Is)).rotation.x=l;if(Xt(a,r.concrete,0,Cn-.12,1.88,2.46,.24,.55),Xt(a,r.metal,0,Cn+1.22,1.99,1.59,2.44,.15),Xt(a,s===ta?r.lightBlue:r.dimLamp,0,Cn+2.56,1.96,.47,.12,.045),s===ta){const c=new Zi(9679813,13,5,1.5);c.position.set(0,Cn+2.2,1.68),a.add(c)}}safeRoom(t,e,n){const s=Gs(n),r=this.materials,o=Jn-2.125,a=ki(this.root,e,s,0,o);Xt(a,r.darkWood,0,.3,1.43,2.49,.56,.84),Xt(a,r.cloth,0,.57,1.45,2.49,.26,.79),Xt(a,r.cloth,0,.98,1.82,2.53,.77,.26);for(const u of[-1.15,1.15])Xt(a,r.cloth,u,.77,1.45,.3,.37,.72);for(const u of[-.71,0,.71])Xt(a,r.cushion,u,.95,1.62,.56,.49,.15);Xt(a,r.wood,-.02,2.88,2.014,2.48,.046,.061);const l=new Vt(new oi(2.39,1.49),r.rug);l.position.set(-.02,2.1,2.016),l.rotation.y=Math.PI,a.add(l),Xt(a,r.wood,-1.66,.39,1.18,.56,.78,.57),Xt(a,r.metal,-1.66,.94,1.18,.062,.36,.06),Xt(a,r.amber,-1.66,1.12,1.18,.33,.24,.3),Xt(a,r.darkWood,1.58,1.16,1.7,.5,2.27,.52),this.walls.push(this.rect(e,s,0,1.43+o,2.53,.85),this.rect(e,s,-1.66,1.18+o,.57,.58));const c=new Zi(16764314,22,5,1.55);c.position.set(-1.49,1.3,1.02),a.add(c),this.safeLight=c,this.fixtures.push({id:"couch",...hn(e,s,0,.95+o),y:.72,kind:"couch",label:"Сесть и сохраниться",supply:null});const h=fn(e);t.box(r.darkWood,h.x,-.004,h.z,we-.2,.018,we-.2)}apartment(t,e,n,s){const r=Gs(e),o=ki(this.root,t,r);o.visible=!1,this.doors.get(t.id).interior=o,j_({room:o,cell:t,materials:this.materials,boxes:new ll,draw:Xt,random:n,block:(a,l,c,h)=>this.walls.push(this.rect(t,r,a,l,c,h)),hide:(a,l)=>this.fixtures.push({id:t.id+":hide",...hn(t,r,a,l),y:1.22,kind:"hide",label:"Спрятаться в шкафу",supply:null}),container:(a,l,c,h,u,d)=>this.loot(t,r,l,c,h,d,"container",n,s,o,a,u),loose:(a,l,c,h)=>this.loot(t,r,l,c,h,"","loose",n,s,o,a)})}loot(t,e,n,s,r,o,a,l,c,h,u,d){const f=t.id+":"+(a==="container"?o:"loose")+":"+u,m=o==="аптечку"?l()<.45?"water":null:D2(l()),_=hn(t,e,n,r);if(c.has(f)&&this.searched.add(f),a==="loose"&&(!m||c.has(f)))return;let g;a==="loose"&&m&&(g=new me,g.position.set(n,s,r),g.rotation.y=Math.PI/3,g.add(N2(m,this.materials)),h.add(g)),this.fixtures.push({id:f,..._,y:s,label:m&&a==="loose"?"Взять "+na(m).toLowerCase():"Осмотреть "+o,kind:a,supply:m,display:g,lid:d}),c.has(f)&&d&&this.openFixture(d,o)}search(t){this.searched.add(t.id),t.display&&(t.display.visible=!1),t.lid&&this.openFixture(t.lid,t.id.split(":")[1])}openFixture(t,e){e==="аптечку"?t.rotation.y=1.29:t.translateX(.18)}openDoor(t){t.sealed||(t.open=!0,t.interior&&(t.interior.visible=!0))}sealDoor(t){const e=this.doors.get(t);e!=null&&e.plug&&(e.sealed=!0,e.open=!1,e.pivot.visible=!1,e.casing.visible=!1,e.plug.visible=!0)}animate(t,e){var n;if(this.plan&&e>=0&&this.decoratedCell!==e){this.decoratedCell=e;const s=fn(this.plan.cells[e]);for(const r of this.decor)r.visible=Math.hypot(r.position.x-s.x,r.position.z-s.z)<21;for(const{interior:r,open:o}of this.doors.values())r&&(r.visible=o&&Math.hypot(r.position.x-s.x,r.position.z-s.z)<21)}for(const s of this.doors.values())s.sealed||(s.angle=Zt.damp(s.angle,s.open?1.62:0,8,t),s.pivot.rotation.y=s.angle);this.safeLight&&(this.safeLight.intensity=e===((n=this.plan)==null?void 0:n.safe)?25:2.8)}at(t,e){return this.plan?uu(this.plan.side,t,e):-1}solid(t,e,n,s=-1){const r=a=>Math.abs(t-a.x)<a.hx+n&&Math.abs(e-a.z)<a.hz+n;if((n<=.36?this.wallGrid.get(this.at(t,e))??this.walls:this.walls).some(r))return!0;for(const a of this.doors.values())if(!a.open&&a.cell!==s&&r(a.barrier))return!0;return!1}yardClear(t,e){var n;return Math.abs(t-6.4)<1.12+Ve&&Math.abs(e-4.57)<.35+Ve||Math.abs(t-7.76)<.145+Ve&&Math.abs(e-4.33)<.145+Ve?!1:Math.abs(t)>2.1+Ve?e>.67+Ve:Math.abs(t)>1.7-Ve?e>2+Ve:e>1.04+Ve||((n=this.entry)==null?void 0:n.passable)&&t>Ls.left+Ve&&t<Ls.right-Ve}move(t,e,n){const s=t.x+e,r=t.z+n;if(!this.plan){this.yardClear(s,t.z)&&(t.x=Zt.clamp(s,-13,13)),this.yardClear(t.x,r)&&(t.z=Zt.clamp(r,Ls.threshold-.13,15.5));return}this.solid(s,t.z,Ve)||(t.x=s),this.solid(t.x,r,Ve)||(t.z=r)}clearLine(t,e,n=-1,s=0,r=0){const o=Math.hypot(e.x-t.x,e.z-t.z),a=Math.ceil(o/.12);for(let l=1;l<a;l++){const c=l/a;if(c*o>=o-s)break;if(this.solid(Zt.lerp(t.x,e.x,c),Zt.lerp(t.z,e.z,c),r,n))return!1}return!0}apartmentEntry(t){var s;const e=(s=this.plan)==null?void 0:s.cells[t];if((e==null?void 0:e.kind)!=="apartment")return;const n=e.links.findIndex(r=>r>=0);return hn(e,n,0,Jn-.48)}roomDetour(t,e,n){const s=this.plan.cells[t],r=this.apartmentEntry(t),o=this.at(n.x,n.z)===t?n:r,a=fn(s),l=(f,m)=>this.clearLine(f,m,-1,0,.245);if(l(e,o))return o;const c=[e,o,r];for(let f=-.42;f<=.43;f+=.14)for(let m=-.42;m<=.43;m+=.14){const _={x:a.x+we*f,z:a.z+we*m};this.solid(_.x,_.z,.26)||c.push(_)}const h=[0],u=Array(c.length).fill(-1);u[0]=0;for(let f=0;f<h.length&&u[1]<0;f++){const m=h[f];for(let _=1;_<c.length;_++)u[_]>=0||!l(c[m],c[_])||(u[_]=m,h.push(_))}if(u[1]<0)return;let d=1;for(;u[d]!==0;)d=u[d];return c[d]}entered(t,e){var n;return!!((n=this.entry)!=null&&n.passable&&t>Ls.left+Ve&&t<Ls.right-Ve&&e<Ls.threshold+.18)}stairPosition(t,e){if(!this.stair||this.at(t,e)!==this.stair.cell.id)return{y:0,complete:!1};const n=fn(this.stair.cell),[s,r]=wi[this.stair.dir],o=(t-n.x)*-r+(e-n.z)*s;if(Math.abs(o)>=1.23)return{y:0,complete:!1};const a=(t-n.x)*s+(e-n.z)*r;return{y:Zt.clamp((a-al)/Is,0,1)*Cn,complete:a>I2}}}function B2(i){const t=Math.floor(i*1.92),e=new Float32Array(t),n=[{f:720,q:4.6,gain:2.12},{f:1390,q:6.2,gain:1.56},{f:2780,q:8.1,gain:.86},{f:3670,q:8.4,gain:.52}].map(c=>{const h=2*Math.PI*c.f/i,u=Math.sin(h)/(2*c.q);return{a:-2*Math.cos(h)/(1+u),b:(1-u)/(1+u),gain:c.gain*u/(1+u),y1:0,y2:0}});let s=0,r=0,o=0,a=0,l=1201791761;for(let c=0;c<t;c++){const h=c/i,u=c/t;l=Math.imul(l,1664525)+1013904223>>>0;const d=l/2147483648-1;a+=(d-a)*.14;const f=Math.max(0,(u-.41)/.59),m=325+131*(1-Math.exp(-19*u))-256*f**1.08+Math.sin(h*68)*17+Math.sin(h*123.8)*9+a*39;o+=m/i;const _=o%1,g=_<.58?Math.sin(Math.PI*(_/.58)**.56)**1.28:0,p=Math.sin(o*Math.PI)*.33+Math.sin(o*2*Math.PI*.73)*.18,M=g*(.82+p)+d*(.08+.26*f)+a*.19;let x=.065*(M-s);for(const R of n){const b=(M-r)*R.gain-R.a*R.y1-R.b*R.y2;R.y2=R.y1,R.y1=b,x+=b}r=s,s=M;const v=Math.min(1,u*13)*(.87+.13*Math.sin(h*44)),w=(1-u)**.45*Math.min(1,(1-u)*6),A=1-Math.max(0,u-.54)*Math.max(0,Math.sin(h*38))*.62;e[c]=Math.tanh(x*2.5)*v*w*A*.84}return e}class z2{constructor(){Z(this,"context");Z(this,"output");Z(this,"master");Z(this,"volume",1);Z(this,"echo");Z(this,"hum");Z(this,"dread");Z(this,"chase");Z(this,"voice");Z(this,"chaseFilter");Z(this,"hunting",!1);Z(this,"noise");Z(this,"corridorFocus");Z(this,"corridorField");Z(this,"corridorBus");Z(this,"corridorAudible",!1);Z(this,"corridorSources",new Set)}setVolume(t){if(this.volume=t/100,!this.master||!this.context)return;const e=this.context.currentTime,n=this.master.gain;n.cancelScheduledValues(e),n.setValueAtTime(n.value,e),n.linearRampToValueAtTime(this.volume,e+.025)}async start(){if(!this.context){const t=new AudioContext;this.context=t,this.output=t.createGain(),this.output.gain.value=.58;const e=t.createDynamicsCompressor();e.threshold.value=-19,e.knee.value=15,e.ratio.value=4,e.attack.value=.012,e.release.value=.24,this.master=t.createGain(),this.master.gain.value=this.volume;const n=t.createGain();n.gain.value=.25;const s=t.createWaveShaper(),r=new Float32Array(4097);for(let h=0;h<r.length;h++){const u=8*h/(r.length-1)-4,d=Math.abs(u)-.8;r[h]=d<=0?u:Math.sign(u)*(.8+.18*Math.tanh(d/.18))}s.curve=r,this.output.connect(e).connect(this.master).connect(n).connect(s).connect(t.destination);const o=t.createBuffer(2,Math.floor(t.sampleRate*1.55),t.sampleRate);for(let h=0;h<2;h++){const u=o.getChannelData(h);for(let d=0;d<u.length;d++)u[d]=(Math.random()*2-1)*Math.pow(1-d/u.length,4)*.32}this.echo=t.createConvolver(),this.echo.buffer=o;const a=t.createGain();a.gain.value=.16,this.echo.connect(a).connect(this.output),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);const l=this.noise.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=Math.random()*2-1;this.hum=t.createGain(),this.hum.gain.value=0,this.hum.connect(this.output);for(const h of[50,101,151]){const u=t.createOscillator();u.type=h===50?"sine":"triangle",u.frequency.value=h,u.connect(this.hum),u.start()}this.buildProximityScore(t),this.chase=t.createGain(),this.chase.gain.value=0,this.chase.connect(this.output),this.chase.connect(this.echo),this.chaseFilter=t.createBiquadFilter(),this.chaseFilter.type="lowpass",this.chaseFilter.frequency.value=520,this.chaseFilter.Q.value=.82,this.chaseFilter.connect(this.chase),this.buildChase(t),this.buildCorridor(t);const c=B2(t.sampleRate);this.voice=t.createBuffer(1,c.length,t.sampleRate),this.voice.copyToChannel(c,0)}await this.context.resume()}buildProximityScore(t){this.dread=t.createGain(),this.dread.gain.value=0,this.dread.connect(this.output);const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=285,e.Q.value=1.1,e.connect(this.dread);for(const s of[44.5,46.2,62.4,67.8]){const r=t.createOscillator(),o=t.createGain();r.type="triangle",r.frequency.value=s,o.gain.value=.27,r.connect(o).connect(e),r.start()}const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=1030,n.Q.value=.82,n.connect(this.dread);for(const[s,r,o]of[[224,.148,.13],[237,.117,.18],[334.5,.071,.23],[466,.05,.087]]){const a=t.createOscillator(),l=t.createGain();a.type="triangle",a.frequency.value=s,l.gain.value=r,a.connect(l).connect(n),this.modulate(t,o,2.45,a.frequency),this.modulate(t,o*.66,r*.23,l.gain),a.start()}}buildChase(t){for(const[n,s,r,o]of[[37.5,.2,.14,2.5],[53.6,.15,.22,3.8],[104.5,.085,.09,5.4],[112.8,.072,.31,6.8],[152.4,.057,.19,4.2],[181.3,.049,.24,8.7],[283,.094,.17,6.1],[302.5,.081,.125,4.7],[451,.054,.21,9.1]]){const a=t.createOscillator(),l=t.createGain();a.type=n<60?"triangle":"sawtooth",a.frequency.value=n,l.gain.value=s,a.connect(l).connect(this.chaseFilter),this.modulate(t,r,o,a.frequency),this.modulate(t,r*.57,s*.3,l.gain),a.start()}const e=t.createBufferSource();e.buffer=this.noise,e.loop=!0;for(const[n,s,r,o,a]of[[250,2.1,.54,.11,66],[690,5.6,.48,.18,149],[1280,4.8,.15,.27,301]]){const l=t.createBiquadFilter(),c=t.createGain();l.type="bandpass",l.frequency.value=n,l.Q.value=s,c.gain.value=r,e.connect(l).connect(c).connect(this.chaseFilter),this.modulate(t,o,a,l.frequency),this.modulate(t,o*1.71,r*.25,c.gain)}e.start()}buildCorridor(t){this.corridorBus=t.createGain(),this.corridorBus.gain.value=0,this.corridorBus.connect(this.output),this.corridorBus.connect(this.echo);const e=this.corridorField=t.createGain();e.connect(this.corridorBus);for(const[n,s,r,o]of[[.053,2350,.24,-.77],[.126,1280,.16,.64]]){const a=t.createDelay(.15);a.delayTime.value=n;const l=t.createBiquadFilter();l.frequency.value=s;const c=t.createGain();c.gain.value=r,e.connect(a).connect(l).connect(c).connect(this.stereo(o,this.corridorBus))}}modulate(t,e,n,s){const r=t.createOscillator(),o=t.createGain();r.frequency.value=e,o.gain.value=n,r.connect(o).connect(s),r.start()}ambience(t,e,n,s,r=!1){if(!this.context)return;const o=this.context.currentTime,a=t&&!s,l=a&&n,c=a?e**1.04:0;this.hum.gain.setTargetAtTime(a?.006+e*.009:0,o,.12),this.dread.gain.setTargetAtTime(c*(l?.22:.6),o,a?.35:.16),this.chase.gain.setTargetAtTime(l?.6+.39*e:0,o,l?.085:.41),this.chaseFilter.frequency.setTargetAtTime(560+e**1.6*940,o,.27),l&&!this.hunting&&this.chaseSurge(),this.hunting=l;const h=a&&r&&!l,u=1-.84*Math.min(1,c/.34);this.corridorBus.gain.setTargetAtTime(h?u:0,o,h?.13:.07),!h&&this.corridorAudible&&this.clearCorridorSounds(),this.corridorAudible=h}clearCorridorSounds(){this.corridorFocus=void 0;for(const t of this.corridorSources)t.stop();this.corridorSources.clear()}remember(t){this.corridorSources.add(t),t.onended=()=>{this.corridorSources.delete(t),this.corridorSources.size||(this.corridorFocus=void 0)}}stereo(t,e,n){const s=this.context;if(typeof s.createStereoPanner!="function")return e;const r=s.createStereoPanner();return r.pan.setValueAtTime(Math.max(-.89,Math.min(.89,t)),s.currentTime),r.connect(e),n&&(this.corridorFocus={point:n,pan:r.pan}),r}trackCorridor(t){const e=this.corridorFocus;e&&e.pan.setTargetAtTime(t(e.point)*.83,this.context.currentTime,.09)}corridorEvent(t,e,n){if(!this.context)return;const s=this.stereo(e,this.corridorField,n);switch(t){case"gust":this.gust(s);break;case"rustle":this.rustle(s);break;case"running":{const r=5+Math.floor(Math.random()*4),o=e<0?-1:1;for(let a=0,l=0;a<r;a++){const c=a/(r-1),h=.23+.77*Math.sin(Math.PI*c)**.72,u=this.stereo(.62*o*(c-.32),s);this.burst(410+620*(1-c)+Math.random()*90,.112*h,.13,l,u),this.tone(89+a%2*12,36,.054*h,.106,l,u),a%2===1&&this.burst(1440,.04*h,.12,l+.038,u),l+=.108+Math.random()*.087+c*.031}break}case"pipes":{const r=.29+Math.random()*.46;this.tone(357,332,.051,.38,0,s),this.tone(617,495,.024,.25,0,s),this.burst(640,.062,.21,r,s),this.tone(338,291,.031,.25,r,s);break}case"plaster":{this.burst(1650,.097,.18,0,s),this.burst(2380,.047,.23,.095,s),this.burst(2850,.066,.32,.22,s);break}}}gust(t){const e=this.context,n=e.currentTime,s=3.9+Math.random()*2.2,r=.26+Math.random()*.17,o=r+.19+Math.random()*.15,a=.32+Math.random()*.48,l=.85+Math.random()*.3,c=Math.random()<.5?1:-1,h=d=>Math.exp(-d*d),u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2180*l,u.Q.value=-.5,u.connect(t);for(const[d,f,m,_,g,p]of[[125,172,.85,.205,0,-.28],[300,235,21,.5,.06,.48],[521,452,49,.42,.14,.26],[1020,1470,1.7,.039,.04,-.58]]){const M=e.createBufferSource();M.buffer=this.noise,M.loop=!0;const x=e.createBiquadFilter();x.type="bandpass",x.Q.value=m;const v=e.createGain();M.connect(x).connect(v).connect(this.stereo(p*c,u));const w=new Float32Array(112),A=new Float32Array(w.length),R=Math.random()*Math.PI*2;for(let y=0;y<w.length;y++){const S=y/(w.length-1),C=h((S-r)/.16)+a*h((S-o)/.14),z=.055*Math.sin(31*S+R)+.025*Math.sin(63*S)+.018*(Math.random()-.5);w[y]=l*(d+f*(C+z)),A[y]=_*C*(1+z*2.8)*Math.sin(Math.PI*S)**.55}const b=n+g;x.frequency.setValueCurveAtTime(w,b,s),v.gain.setValueCurveAtTime(A,b,s),M.playbackRate.setValueAtTime(.77+Math.random()*.28,b),M.playbackRate.linearRampToValueAtTime(.84+Math.random()*.45,b+s),this.remember(M),M.start(b,Math.random()),M.stop(b+s)}}rustle(t){const e=Math.random()<.65?2:3;for(let n=0,s=0;n<e;n++){const r=.13+Math.random()*.24,o=n===0?.11:.068;for(let a=.01;a<r;a+=.014+Math.random()*.036){const l=o*Math.sin(Math.PI*a/r)*(.4+Math.random()*.6);this.burst(1800+Math.random()*3500,l,.057+Math.random()*.067,s+a,t)}s+=r+.04+Math.random()*.23}}plasterImpact(t,e){if(!this.context)return;const n=this.stereo(t,this.corridorField),s=e?1:.54;this.burst(790,.19*s,.18,0,n),this.tone(102,52,.071*s,.12,0,n),this.burst(2110,.075*s,.18,.085,n),this.burst(1320,.054*s,.14,.19,n),this.burst(1835,.036*s,.13,.31,n)}chaseSurge(){const t=this.context,e=t.currentTime;for(const[n,s,r,o]of[[89,47,.2,1.58],[121,58,.12,1.37],[310,167,.079,1.94]]){const a=t.createOscillator(),l=t.createGain();a.type="triangle",a.frequency.setValueAtTime(n,e),a.frequency.exponentialRampToValueAtTime(s,e+o),l.gain.setValueAtTime(.001,e),l.gain.exponentialRampToValueAtTime(r,e+.16),l.gain.exponentialRampToValueAtTime(.001,e+o),a.connect(l).connect(this.chase),a.start(e),a.stop(e+o)}}scream(){if(!this.context||!this.voice)return;const t=this.context.createBufferSource();t.buffer=this.voice,t.playbackRate.value=.96+Math.random()*.08;const e=this.context.createGain();e.gain.value=.93,t.connect(e).connect(this.output),e.connect(this.echo),t.start()}rat(){this.burst(1750,.089,.15),this.burst(1410,.052,.115,.17),this.burst(1350,.035,.12,.37),this.tone(1910,2640,.032,.086,.075),this.tone(3010,2190,.022,.1,.22)}burst(t,e,n,s=0,r){if(!this.context)return;const o=this.context,a=o.currentTime+s,l=o.createBufferSource();l.buffer=this.noise;const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=t;const h=o.createGain();h.gain.setValueAtTime(e,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c).connect(h).connect(r??this.output),r?this.remember(l):h.connect(this.echo),l.start(a,Math.random()*.3,n)}tone(t,e,n,s,r=0,o){if(!this.context)return;const a=this.context,l=a.currentTime+r,c=a.createOscillator();c.type="triangle",c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+s);const h=a.createGain();h.gain.setValueAtTime(.001,l),h.gain.linearRampToValueAtTime(n,l+.016),h.gain.exponentialRampToValueAtTime(.001,l+s),c.connect(h).connect(o??this.output),o?this.remember(c):h.connect(this.echo),c.start(l),c.stop(l+s)}step(t,e){const n=t?.079:.041;this.burst((e?525:390)+Math.random()*170,n,t?.15:.12),this.tone(68+Math.random()*17,39,n*.42,.095)}grab(){this.burst(1890,.13,.21,.09),this.tone(73,45,.08,.19,.2)}entry(){this.tone(138,112,.056,.17),this.burst(1450,.091,.18,.1),this.burst(510,.05,.23,.16)}latch(){this.burst(1250,.13,.21),this.tone(145,73,.075,.32)}backpack(t){if(!this.context)return;const e=this.context,n=e.currentTime,s=t?.32:.24,r=e.createBufferSource();r.buffer=this.noise;const o=e.createBiquadFilter();o.type="bandpass",o.Q.value=1.3,o.frequency.setValueAtTime(t?870:2450,n),o.frequency.exponentialRampToValueAtTime(t?2450:870,n+s);const a=e.createGain(),l=new Float32Array(280);for(let c=0;c<l.length;c++){const h=c/(l.length-1),u=h*h*(3-2*h),d=Math.abs(Math.sin(Math.PI*25*u))**4;l[c]=(.029+d*.094)*Math.sin(Math.PI*h)**.5}a.gain.setValueCurveAtTime(l,n,s),r.connect(o).connect(a).connect(this.output),r.start(n,Math.random()*.5,s),this.burst(2950,.059,.063,t?0:s),this.burst(550,.068,.14,t?.071:s-.06)}found(){this.burst(1860,.095,.16)}safe(){this.tone(196,186,.046,.69),this.tone(294,280,.027,.85,.16)}collapse(){this.burst(670,.2,.44),this.tone(90,36,.117,.63)}}const Tr=15196106,Uo=6499634,xu=15127725,k2=12821099;function H2(i){i.cut(4476016,[[.338,.108,.104,.012,-.018,1.1,.013],[.321,.161,.144,.012,-.008,1.3,.011],[.279,.143,.127,.005,-.014,.77,.006],[.269,.141,.117,.003,-.019,.56]]),i.cut(2105908,[[.275,.142,.129,0,-.015],[.228,.137,.127,0,-.015,.48]]),i.cut(8942684,[[.248,.143,.131,0,-.014],[.241,.143,.131,0,-.014,.69]]);const t=[[-.136,.24,.046],[-.133,.239,.142],[-.088,.237,.199],[.083,.237,.196],[.132,.239,.144],[.137,.24,.046]],e=t.map(([n,s,r])=>[n,s-.012,r,.47]);i.cap(2763322,t),i.join(5724006,t,e),i.cap(1381403,e.reverse()),i.face(k2,[-.029,.285,.134],[0,.252,.138,.72],[.029,.285,.134],[0,.317,.143,1.3]),i.face(5126967,[-.013,.285,.14],[0,.27,.14],[.013,.285,.14],[0,.299,.146])}function Mu(i,t){const e=t?[.034,.042,.024,.029,.037,.023,.042,.036]:[.031,.05,.035,.041,.046,.026,.057,.032],n=t?1:-1;for(let s=0;s<e.length;s++){const r=(s-3.5)*.0195,o=(t?-.209:-.087)-n*Math.abs(r)*.16,a=.127-r*r*3.5-(t?.006:0),l=e[s],c=r-r*.095+Math.sin(s*2.6)*.006,h=[[r-.009,o,a,.48],[r+.009,o,a,.53],[r+.008,o,a-.013,.4],[r-.009,o,a-.013,.3]],u=[[r-.009,o+n*.012,a+.003],[r+.008,o+n*.012,a+.003],[r+.008,o+n*.012,a-.008],[r-.008,o+n*.012,a-.008]];i.join(xu,h,u),i.join(xu,u,u.map(([d,,f])=>[c+(d-r)*.18,o+n*l,f+.005,1.25]))}}function G2(i,t){const e=new Ze;let n;function s(f,m,_,g,p){const M=v=>[0,.185,.36,.55,.75,.91,1].map((w,A)=>[v*w*m,f+v*w*.007,_[A],g[A]]),x=[...M(-1).reverse(),...M(1).slice(1),[m,f,p*.58,.64],[m*.56,f,p,.76],[-m*.59,f,p,.7],[-m,f,p*.59,.58]];n?e.join(Tr,n,x):e.cap(Tr,x),n=x}s(.257,.116,[.087,.086,.084,.078,.073,.043,-.004],[.64,.63,.61,.59,.56,.58,.52],-.133),s(.194,.133,[.111,.108,.107,.101,.095,.073,.024],[.84,.85,.82,.83,.76,.79,.64],-.139),s(.161,.131,[.116,.114,.118,.119,.105,.069,.021],[1,1,1.1,1.13,1.19,.9,.72],-.13),s(.127,.128,[.115,.11,.081,.068,.091,.063,.01],[.91,.8,.41,.26,.56,.71,.64],-.126),s(.097,.125,[.122,.107,.066,.049,.075,.061,.012],[1,.74,.28,.13,.34,.72,.69],-.119),s(.063,.124,[.132,.11,.079,.068,.089,.073,.022],[1,.71,.56,.39,.61,.79,.74],-.114),s(.036,.134,[.144,.112,.105,.112,.109,.094,.038],[1,.81,.81,.89,1,1.1,.86],-.111),s(-.012,.118,[.159,.131,.112,.102,.087,.07,.022],[1,1,.75,.73,.68,.77,.71],-.089),s(-.036,.112,[.134,.124,.119,.097,.083,.061,.014],[.66,.68,.78,.72,.59,.55,.49],-.08),s(-.065,.11,[.128,.126,.121,.113,.095,.07,.01],[.87,.88,.86,.81,.61,.46,.39],-.073),s(-.087,.112,[.122,.121,.116,.107,.091,.063,.006],[.47,.54,.48,.56,.53,.44,.38],-.067);const r=[[-.093,-.104,.089],[-.059,-.082,.121],[.007,-.077,.13],[.066,-.085,.118],[.09,-.101,.09]];e.join(Uo,r,r.map(([f,m,_])=>[f*.96,m-.015,_-.001,.52]),!1),Mu(e,!1),H2(e),e.attach(i,t,"Впалые глазницы и фуражка");const o=new Ze,a=(f,m,_)=>[[-.089,f,.097,.55],[-.074,f,.081,_],[-.042,f,m,_],[.041,f,m,_],[.077,f,.083,_],[.09,f,.092,.59]];o.join(2232088,a(.006,.057,1),a(-.063,.025,.14),!1),o.join(2232088,a(-.063,.025,.14),a(-.135,.069,.88),!1);const l=(f,m,_)=>[[.089,f,.09,.48],[m,f,.044,.83],[m*.92,f,-.021,.76],[m*.63,f,_,.44],[-m*.58,f,_,.48],[-m*.94,f,-.021,.75],[-m,f,.045,.87],[-.089,f,.097,.56]];o.join(Tr,l(.001,.112,-.067),l(-.08,.109,-.061),!1),o.join(Tr,l(-.08,.109,-.061),l(-.125,.107,-.045),!1);for(const f of[-1,1]){const m=[[f*.074,-.005,.112],[f*.081,-.033,.101],[f*.075,-.061+f*.012,.102],[f*.087,-.084+f*.009,.098],[f*.071,-.116,.114],[f*.056,-.126,.123]],_=m.map(([g,p,M],x)=>[f*[.087,.097,.094,.1,.092,.084][x],p,M-.009,x%2?.82:.48]);o.join(Uo,m,_,!1)}const c=o.attach(i,t,"Зев");c.position.y=-.081;const h=new Ze;h.cut(Tr,[[-.198,.109,.078,0,.033,.41],[-.215,.111,.084,0,.034,.82],[-.253,.091,.067,-.004,.047,1],[-.27,.064,.043,-.003,.055,.73]]),h.cut(Uo,[[-.196,.094,.049,0,.074,.81],[-.215,.098,.051,0,.072,.63]]);const u=[[-.094,-.192,.096],[-.057,-.204,.125],[-.019,-.2,.127],[.031,-.206,.127],[.061,-.199,.122],[.088,-.187,.098]];h.join(Uo,u,u.map(([f,m,_],g)=>[f,m-.012-g%3*.005,_-.001,.62]),!1),Mu(h,!0);const d=h.attach(i,t,"Нижняя челюсть");return{mouth:c,jaw:d}}const ia=5199225,ti=2698312,Ki=11572068,Yo=14604230,yu=3487827,oc=2236457,ac=8224893;function gn(i,t,e,n,s){const r=new me;return r.name=t,r.position.set(e,n,s),i.add(r),r}function V2(i,t){const e=new Ze;e.cut(ia,[[2.568,.087,.075,-.021,.028,1.3],[2.539,.208,.129,-.018,.034,1.24,.013],[2.466,.265,.16,-.016,.031,1.1,.008],[2.307,.223,.142,-.012,.045,1.04,-.011],[2.179,.185,.117,-.004,.037,.77,.023],[2.063,.149,.106,.005,.01,.64,-.016],[1.961,.157,.105,.006,.003,1.03,.024],[1.931,.151,.093,.003,.008,.54,.026],[1.865,.165,.11,0,0,.91,-.007],[1.825,.151,.103,0,0,.61],[1.743,.189,.119,.001,-.003,.98,.009],[1.71,.19,.12,.001,-.004,.58,.009]]),e.cut(Yo,[[2.872,.068,.064,-.048,.214,.36],[2.77,.066,.059,-.048,.184,.71],[2.695,.056,.055,.013,.147,1.06],[2.631,.065,.063,.039,.096,.93],[2.573,.072,.077,.014,.049,.79],[2.506,.081,.074,-.005,.044,.46]]),e.cut(ti,[[2.613,.099,.098,.023,.086,1.2,.018],[2.522,.128,.112,-.007,.049,.78]]);const n=[[-.015,2.489,.197],[-.016,2.451,.199],[-.013,2.311,.192],[-.006,2.176,.162],[.006,2.067,.121],[.007,1.96,.115],[.004,1.929,.114],[0,1.86,.116],[0,1.721,.126]];e.strap(ti,.048,n),e.strap(ac,.009,n.map(([s,r,o])=>[s,r,o+.003])),e.strap(Ki,.016,[[-.015,2.462,.206],[-.023,2.411,.212,.72]]);for(const s of[-1,1]){const r=o=>o*s-.014;e.face(13223351,[r(0),2.52,.184],[r(.113),2.587,.169],[r(.087),2.431,.211],[r(.022),2.493,.207]),e.face(ti,[r(.11),2.556,.168],[r(.183),2.461,.187],[r(.076),2.329,.204]),e.face(ia,[r(.09),2.504,.185],[r(.171),2.447,.197],[r(.076),2.329,.204,1.26]),e.face(ti,[r(.048),2.31,.195],[r(.15),2.314,.191],[r(.136),2.216,.178],[r(.046),2.204,.179]),e.face(6317705,[r(.044),2.313,.201],[r(.152),2.318,.194],[r(.142),2.292,.196],[r(.099),2.279,.2]),e.face(6317705,[r(.044),2.313,.201],[r(.099),2.279,.2],[r(.047),2.289,.2]),e.face(Ki,[r(.087),2.299,.204],[r(.096),2.288,.204],[r(.106),2.299,.204],[r(.096),2.308,.205]),e.face(ti,[r(.09),2.566,.127],[r(.236),2.535,.129],[r(.253),2.504,.096],[r(.1),2.558,.061]),e.strap(ti,.022,[[s*.122,2.108,.111],[s*.07,1.967,.117]]),e.strap(6843272,.009,[[s*.134,2.108,.112],[s*.082,1.967,.119]]),e.strap(ti,.011,[[s*.138,2.48,-.131],[s*.104,2.285,-.101],[s*.069,1.95,-.106]])}e.face(Ki,[.043,2.367,.203],[.117,2.36,.2],[.115,2.341,.2],[.041,2.349,.202]),e.cut(oc,[[1.879,.172,.12,0,0,1.2],[1.812,.17,.119,0,0,.7]]),e.face(Ki,[-.05,1.874,.124],[.043,1.877,.124],[.046,1.816,.124,.68],[-.047,1.813,.124,.68]),e.face(oc,[-.036,1.865,.126],[.03,1.868,.126],[.031,1.825,.126],[-.034,1.822,.126]),e.face(ac,[-.005,1.852,.128],[.041,1.853,.128],[.041,1.843,.128],[-.005,1.842,.128]),e.attach(i,t,"Потёртый китель")}function Su(i,t,e){const n=gn(i,"Бедро",.071*e,1.76,0);n.scale.x=.78;const s=new Ze;s.cut(yu,[[.036,.083,.086],[-.077,.087,.099,.003,-.006,.95,e*.009],[-.194,.091,.092,.008*e,-.013,.89,-e*.032],[-.447,.069,.073,.014*e,.011,.77,e*.02],[-.669,.057,.061,0,.013,.96,-e*.02],[-.712,.059,.054,.001,.005,.45,-e*.024],[-.773,.061,.072,0,.011,1.15],[-.812,.053,.058,0,.016,.68]]),s.strap(5658741,.009,[[0,-.116,.098],[e*.019,-.356,.09],[0,-.664,.077]]),s.attach(n,t,"Брюки");const r=gn(n,"Колено",0,-.785,0),o=new Ze;o.cut(yu,[[.044,.054,.061,0,.01,.98],[-.029,.064,.071,0,.006,.97,e*.013],[-.068,.057,.063,0,.002,.48,e*.012],[-.174,.062,.074,-e*.004,-.012,.95,-e*.019],[-.327,.057,.064,-e*.006,-.025,1.05],[-.564,.044,.041,0,-.015,.82],[-.639,.059,.054,0,-.009,1.13,e*.026],[-.671,.053,.047,0,-.014,.65,e*.02],[-.706,.062,.056,0,-.006,.94,-e*.017],[-.722,.065,.057,0,-.009,.61,-e*.017]]),o.cut(oc,[[-.659,.057,.047,0,-.009],[-.767,.071,.074,0,-.005,1.23],[-.792,.074,.135,.006*e,.055,1.39],[-.833,.081,.155,.009*e,.064,1.13],[-.852,.081,.155,.009*e,.064,.62]]),o.cut(3683381,[[-.848,.084,.158,.008*e,.065],[-.878,.085,.159,.008*e,.065,.58]]);for(let a=0;a<3;a++){const l=a*.033;o.face(6051666,[-.04,-.767-l*.24,.08+l],[.047,-.767-l*.24,.08+l],[.047,-.769-l*.24,.091+l],[-.04,-.769-l*.24,.091+l])}return o.attach(r,t,"Голень и ботинок"),{leg:n,shin:r}}function W2(i,t,e){const n=gn(i,"Кисть",0,-.805,.008),s=new Ze;s.cut(Yo,[[.012,.029,.026,0,0,.49],[-.039,.044,.03,0,.009,.78],[-.094,.056,.027,0,.016,1.06],[-.124,.053,.02,0,.02,.79,-e*.004]]);for(let a=0;a<4;a++){const l=(a-1.5)*.026;s.strap(12236200,.006,[[l*.44,-.047,.042],[l,-.093,.045],[l,-.119,.043]])}s.attach(n,t,"Ладонь");const r=[],o=[[-.69,1],[.69,1],[1,-.28],[0,-1],[-1,-.28]];for(let a=0;a<5;a++){const l=a===4,c=l?-.042*e:(a-1.5)*.026,h=[.121,.157,.143,.116,.107][a],u=gn(n,"Палец",c,l?-.061:-.119,.019),d=l?-.64*e:(a-1.5)*.135,f=new Ze;f.cut(Yo,[[.014,.014,.016,0,0,.69],[0,.013,.014,0,0,1.13],[-h*.45,.009,.011,0,0,.73],[-h*.55,.011,.011]],o),f.attach(u,t,"Костяшка");const m=gn(u,"Сгиб",0,-h*.51,0),_=new Ze;_.cut(Yo,[[.008,.011,.011],[-h*.24,.009,.009,0,.002,.78],[-h*.4,.008,.008,0,.008,1],[-h*.48,.006,.005,0,.014,.77]],o),_.face(11905929,[-.006,-h*.31,-.004],[.006,-h*.31,-.004],[.004,-h*.52,.009],[0,-h*.59,.021,.39]),_.attach(m,t,"Ноготь"),r.push({base:u,tip:m,spread:d})}return{wrist:n,fingers:r}}function Eu(i,t,e){const n=gn(i,"Плечо",.211*e-.016,2.465,.074),s=new Ze;s.cut(ia,[[.071,.065,.065,.03*e,0,1.21,-e*.014],[.027,.1,.097,.054*e,0,1.16,-e*.022],[-.083,.095,.093,.081*e,-.012,.96,-e*.027],[-.206,.081,.074,.134*e,-.031,.93,-e*.021],[-.39,.068,.063,.168*e,-.068,.85,e*.034],[-.583,.057,.055,.137*e,-.047,.77,-e*.019],[-.681,.057,.05,.106*e,-.033,1.04,e*.032],[-.727,.05,.048,.095*e,-.029,.55,e*.029],[-.796,.061,.056,.091*e,-.021,1.09],[-.824,.05,.051,.091*e,-.021,.82]]);const r=(l,c,h)=>[l*e,c,h];s.face(ti,r(.178,-.083,.02),r(.175,-.082,-.055),r(.22,-.196,-.072),r(.216,-.196,.006)),s.face(Ki,r(.194,-.115,.013),r(.19,-.115,-.054),r(.197,-.133,-.054),r(.2,-.133,.01)),s.face(Ki,r(.205,-.149,.006),r(.201,-.149,-.052),r(.208,-.166,-.05),r(.212,-.166,.002)),s.attach(n,t,"Рукав с нашивкой");const o=gn(n,"Локоть",.091*e,-.79,-.021),a=new Ze;return a.cut(ia,[[.039,.054,.05,0,0,.87],[-.029,.063,.059,-e*.004,.009,1.07,e*.008],[-.104,.056,.051,-e*.026,.037,.57,e*.022],[-.221,.065,.059,-e*.057,.084,1.02,-e*.034],[-.411,.059,.053,-e*.077,.091,.88,-e*.014],[-.655,.045,.045,-e*.027,.033,.69,e*.023],[-.699,.054,.049,-e*.016,.026,1.04,-e*.017],[-.756,.047,.045,0,.009,.8]]),a.cut(ti,[[-.733,.057,.049,-.003*e,.015,1.3],[-.821,.053,.046,0,.01,.88]]),a.cut(Ki,[[-.752,.058,.051,-.002*e,.014],[-.763,.058,.051,-.002*e,.014,.76]]),a.cut(12236460,[[-.818,.047,.041,0,.009],[-.836,.046,.039,0,.009,.71]]),a.attach(o,t,"Манжета"),{arm:n,forearm:o,hand:W2(o,t,e)}}function X2(i,t){const e=gn(i,"Рукоять",.015,-.857,.056);e.rotation.x=Math.PI/2;const n=gn(e,"Фонарь",0,-.056,0),s=new Ze;s.cut(3487543,[[.228,.065,.065],[.178,.064,.064],[.153,.045,.045],[.017,.043,.043]]);for(const o of[.224,.193,.162,.083,.063,.042])s.cut(ac,[[o,.068,.068],[o-.01,.068,.068,0,0,.68]]);s.attach(n,t,"Корпус фонаря");const r=new Ze;return r.cut(14153215,[[.234,.053,.053],[.229,.057,.057]]),r.attach(n,new Tn({vertexColors:!0}),"Стекло"),e}function q2(){const i=t2(),t=new me;t.name="Контролёр",t.scale.y=1.105;const e=gn(t,"Спина",0,1.76,0),n=gn(e,"Торс",0,-1.76,0);n.scale.x=.69,V2(n,i);const s=gn(n,"Голова",-.049,2.818,.223);s.scale.x=1.16;const{mouth:r,jaw:o}=G2(s,i),a=Eu(n,i,-1),l=Eu(n,i,1),c=X2(l.forearm,i),h=Su(t,i,-1),u=Su(t,i,1);return{mesh:t,upper:e,chest:n,head:s,mouth:r,jaw:o,grip:c,arms:[a.arm,l.arm],hands:[a.hand,l.hand],forearms:[a.forearm,l.forearm],legs:[h.leg,u.leg],shins:[h.shin,u.shin]}}const No=.29,Fo=.36,Oo=.49,cl=.72,Y2=new L(0,1,0),Z2=new L(0,-1,0);function Bo(i,t){return Math.atan2(Math.sin(t-i),Math.cos(t-i))}class K2{constructor(t,e){Z(this,"model",q2());Z(this,"aim",new L);Z(this,"handPosition",new L);Z(this,"reachRotation",new rs);Z(this,"grab");Z(this,"nextGrab",0);Z(this,"scan",0);Z(this,"scanTime",0);Z(this,"patrolSteps",0);Z(this,"motion",0);Z(this,"pursuit",0);Z(this,"detour");Z(this,"replan",0);Z(this,"beam",new Bc(11127256,18,12.5,.25,.62,1.7));Z(this,"position",{x:0,z:0});Z(this,"lastSeen",null);Z(this,"route",[]);Z(this,"direction",0);Z(this,"nextPatrol",0);Z(this,"memory",0);Z(this,"turn",0);Z(this,"stride",0);Z(this,"protection",0);this.world=e,this.poseMouth(),t.add(this.model.mesh,this.beam,this.beam.target),this.hide()}hide(){this.model.mesh.visible=this.beam.visible=!1,this.lastSeen=null,this.memory=0,this.grab=void 0}spawn(){const t=this.world.plan;this.position=fn(t.cells[t.stalker]),this.model.mesh.position.set(this.position.x,0,this.position.z),this.model.mesh.visible=this.beam.visible=!0,this.protection=13,this.lastSeen=null,this.route=[],this.nextPatrol=this.memory=this.turn=this.replan=0,this.detour=void 0,this.scan=1.25,this.scanTime=0,this.patrolSteps=0,this.motion=this.pursuit=0,this.stride=0,this.grab=void 0,this.nextGrab=0}giveSpace(){this.lastSeen=null,this.memory=0,this.protection=7,this.nextPatrol=0,this.route=[],this.grab=void 0,this.nextGrab=0}witnessedHiding(t){return this.memory>0&&Math.hypot(t.x-this.position.x,t.z-this.position.z)<4.4&&this.world.clearLine(this.position,t)}update(t,e){var A,R;const n=this.world.plan,s=Math.hypot(e.x-this.position.x,e.z-this.position.z),r=this.memory>0;this.protection=Math.max(0,this.protection-t),this.memory=Math.max(0,this.memory-t),this.turn-=t,this.replan-=t,this.nextGrab=Math.max(0,this.nextGrab-t),this.scan=Math.max(0,this.scan-t),this.scanTime+=t;const o=this.direction+this.model.head.rotation.y*.85,a=s<2.6||((e.x-this.position.x)*Math.sin(o)+(e.z-this.position.z)*Math.cos(o))/s>(e.torch?.28:.55),l=!e.safe&&!e.concealed&&this.protection<=0&&s<(e.torch?12:6.8)&&(a||r)&&this.world.clearLine(this.position,e),c=e.running&&!e.concealed&&!e.safe&&this.protection<=0&&s<8.5&&this.world.clearLine(this.position,e);(l||c)&&(this.scan=0,this.memory=l?7:Math.max(this.memory,3.8),this.lastSeen={x:e.x,z:e.z}),e.safe&&r&&this.giveSpace();const h=this.memory>0,u=this.world.at(this.position.x,this.position.z),d=b=>{var S;const y=n.cells[b].kind;return y==="hall"||y==="apartment"&&((S=this.world.doors.get(b))==null?void 0:S.open)===!0};let f;if(h&&this.lastSeen){const b=this.world.at(this.lastSeen.x,this.lastSeen.z);if(u>=0&&b>=0&&d(b)&&this.turn<=0){const y=this.world.apartmentEntry(u)??fn(n.cells[u]),S=sc(n.cells,u,b,d);S.length&&this.route[0]===u&&Math.hypot(this.position.x-y.x,this.position.z-y.z)>.22&&S.unshift(u),this.route=S,this.turn=.24}l&&s<6.2&&this.world.clearLine(this.position,e,-1,0,.23)?f=e:this.route.length?f=this.world.apartmentEntry(this.route[0])??fn(n.cells[this.route[0]]):u===b&&(f=this.lastSeen)}else{if(this.nextPatrol-=t,u>=0&&this.nextPatrol<=0&&!this.route.length){const b=n.cells.filter(S=>S.kind==="hall"&&S.id!==u&&Math.hypot(S.x-n.cells[u].x,S.z-n.cells[u].z)<5),y=b[Math.floor(Math.random()*b.length)];y&&(this.route=sc(n.cells,u,y.id,d)),this.nextPatrol=.65}this.route.length&&!this.scan&&(f=fn(n.cells[this.route[0]]))}f&&((A=n.cells[u])==null?void 0:A.kind)==="apartment"&&!this.world.clearLine(this.position,f,-1,0,.25)?(this.replan<=0&&(this.detour=this.world.roomDetour(u,this.position,f),this.replan=.19),this.detour&&(f=this.detour)):this.detour=void 0;const m=Math.atan2(e.x-this.position.x,e.z-this.position.z);(!h||e.safe||e.concealed)&&(this.grab=void 0),this.grab&&(this.grab.age+=t,this.grab.age>cl&&(this.grab=void 0,this.nextGrab=.52));const _=h&&!this.grab&&!this.nextGrab&&l&&s<1.92&&(s<.51||Math.abs(Bo(this.direction,m))<.84);_&&(this.grab={age:0,heading:s<.08?this.direction:m});const g=((R=this.grab)==null?void 0:R.age)??0,p=!!(this.grab&&g>=No&&g<=Oo);if(this.grab){const{heading:b}=this.grab;this.direction+=Bo(this.direction,b)*Math.min(1,t*18),f=g<=Oo&&s>.47?{x:this.position.x+Math.sin(b),z:this.position.z+Math.cos(b)}:void 0}let M=0;if(f){const b=f.x-this.position.x,y=f.z-this.position.z,S=Math.hypot(b,y);if(S<.17)this.route.length&&f!==this.detour&&this.route.shift(),!h&&++this.patrolSteps%3===0&&(this.scan=1.75+Math.random()*1.45,this.scanTime=0);else{const C=Math.atan2(b,y);this.direction+=Bo(this.direction,C)*Math.min(1,t*(h?9:5));const z=this.grab?p?4.1:2.15:h?3.12:1.61,k=Math.min(S,z*t),V=this.position.x,K=this.position.z;this.world.move(this.position,b/S*k,y/S*k),M=Math.hypot(this.position.x-V,this.position.z-K),this.stride+=M*(h?2.69:3.79)}}this.motion=Zt.damp(this.motion,Math.min(1,M/Math.max(.001,t)/1.25),9,t),this.pursuit=Zt.damp(this.pursuit,h?1:0,h?9:4,t),this.pose(t,e,l,s,g),this.poseMouth(),this.model.mesh.updateMatrixWorld();const x=this.model.shins[0].localToWorld(this.aim.set(0,-.878,.066)).y,v=this.model.shins[1].localToWorld(this.aim.set(0,-.878,.066)).y,w=Math.min(x,v);return this.model.mesh.position.y-=Zt.clamp(w,-.15,.24),this.aimTorch(),{hunting:h,scream:h&&!r,grabStarted:_,caught:p&&g>=Fo&&!e.safe&&!e.concealed&&this.touches(e),threat:1-Math.min(1,s/17)}}aimTorch(){const t=this.direction+this.model.head.rotation.y*.59;this.beam.target.position.set(this.position.x+Math.sin(t)*7,1.39+.045*Math.sin(this.stride)*this.motion,this.position.z+Math.cos(t)*7);const{grip:e,forearms:n}=this.model;e.position.set(.015+this.pursuit*.068,-.857+this.pursuit*.037,.056),n[1].worldToLocal(this.aim.copy(this.beam.target.position)),e.quaternion.setFromUnitVectors(Y2,this.aim.sub(e.position).normalize()),e.localToWorld(this.beam.position.set(0,.194,0)),this.beam.intensity=(this.memory>0?23:15)+Math.sin(this.stride*5)*3.2}poseMouth(){const t=this.pursuit*(.078+Math.sin(this.scanTime*20)*.012);this.model.jaw.position.y=-t,this.model.mouth.scale.y=1+t/.134}pose(t,e,n,s,r){var M;const o=this.stride,a=Math.sin(o)*this.motion,l=this.pursuit,c=this.grab?Zt.smoothstep(r,No,Fo)*(1-Zt.smoothstep(r,Oo,cl)):0,h=(1-Math.cos(o*2))*this.motion*(.02+.025*l);this.model.mesh.position.set(this.position.x,h,this.position.z),this.model.mesh.rotation.y=this.direction,this.model.upper.rotation.set(.14+.2*l+.16*c,-.07*a*(1-l*.72),.046*a*(1-l*.71)),this.model.head.rotation.z=-.133+Math.sin(this.scanTime*1.9)*.05*(1-l)-a*.019;const u=n?Zt.clamp(Bo(this.direction,Math.atan2(e.x-this.position.x,e.z-this.position.z)),-.57,.57):Math.sin(this.scanTime*(this.scan?2.7:.74))*(this.scan?.93:.22);this.model.head.rotation.y=Zt.damp(this.model.head.rotation.y,u,5.8,t),this.model.head.rotation.x=-.09*l+.07*Math.sin(this.scanTime*2.3)*(this.scan?1:.1);const d=((M=this.grab)==null?void 0:M.heading)??this.direction,f=e.torsoY??1.55,m=this.grab?1.62:n?Math.max(1.7,Math.min(s,3.4)):2.65,_=this.grab?Zt.smoothstep(r,No,Fo):0,g=Zt.lerp(.28,.095,_),p=this.grab?Zt.smoothstep(r,No+.015,Fo+.035)*(1-Zt.smoothstep(r,Oo,cl)):0;this.model.chest.updateWorldMatrix(!0,!1);for(let x=0;x<2;x++){const v=x===0?-1:1,w=(o/(Math.PI*2)+x*.5)%1,A=Zt.clamp((w-.54)/.46,0,1),R=w<.54?-.62+1.13*w/.54:.51-1.13*Zt.smoothstep(A,0,1),b=this.model.legs[x];b.rotation.x=this.motion*Zt.lerp(-v*Math.sin(o)*.32,R,l),this.model.shins[x].rotation.x=this.motion*Zt.lerp(Math.max(0,-v*a)*.36,.1+Math.sin(Math.PI*A)*1.08,l);const y=this.model.arms[x];y.rotation.set(x===0?-.17-a*.29:.035+a*.17,0,v*.048),this.aim.set(this.position.x+Math.sin(d)*m+Math.cos(d)*g*v,f+.12*(1-c),this.position.z+Math.cos(d)*m-Math.sin(d)*g*v),this.model.chest.worldToLocal(this.aim).sub(y.position).normalize(),this.reachRotation.setFromUnitVectors(Z2,this.aim),y.quaternion.slerp(this.reachRotation,l),this.model.forearms[x].rotation.x=Zt.lerp(-.24-v*a*.105,-.025,l);const{wrist:S,fingers:C}=this.model.hands[x];S.rotation.set(-.04*l,v*(.23+.33*l),0);for(const{base:z,tip:k,spread:V}of C)z.rotation.z=V*(.39+.61*l-.72*p),z.rotation.x=-.27*(1-l)-.9*p,k.rotation.x=-.18*(1-l)-1.05*p}}touches(t){const e=Math.hypot(t.x-this.position.x,t.z-this.position.z);if(e>2.02||!this.world.clearLine(this.position,t))return!1;if(e<.48)return!0;for(const{wrist:n}of this.model.hands)if(n.localToWorld(this.handPosition.set(0,-.16,.025)),Math.abs(this.handPosition.y-(t.torsoY??1.55))<.65&&Math.hypot(this.handPosition.x-t.x,this.handPosition.z-t.z)<.48&&this.world.clearLine(this.handPosition,t))return!0;return!1}}const J2=["gust","rustle","running","pipes","plaster"];class $2{constructor(t=Math.random){Z(this,"fear",0);Z(this,"chargeTime",0);Z(this,"remaining",[]);Z(this,"lastSound",null);this.random=t,this.reset()}reset(){this.fear=0,this.chargeTime=15+this.random()*11,this.remaining=[],this.lastSound=null}update(t,e,n,s=!0,r=0){if(!e||t<=0)return null;if(r>=.45)return this.fear=Math.min(this.fear,.8),null;if(this.fear+=t*(n?1:.55)*(s?1:1.24)/this.chargeTime,this.fear<1)return null;const o=c=>c!==this.lastSound&&(n||c!=="plaster");this.remaining.some(o)||(this.remaining=[...J2]);const a=this.remaining.filter(o),l=a[Math.floor(this.random()*a.length)];return this.remaining.splice(this.remaining.indexOf(l),1),this.fear=0,this.chargeTime=24+this.random()*19,this.lastSound=l,l}}const lc=3.42,qr=13.3,Fs=Math.sqrt(2*(lc-.065)/qr),xf=qr*Fs*.18,bu=2*xf/qr;class j2{constructor(t,e=Math.random){Z(this,"chips",[]);Z(this,"fragments");Z(this,"dust");Z(this,"matrix",new de);Z(this,"age",0);Z(this,"impactPlayed",!1);Z(this,"origin",{x:0,z:0});this.random=e;const n=new ua(1,0);this.fragments=new li(n,new ye({color:12037527,roughness:1,emissive:2630942,emissiveIntensity:.23}),10),this.dust=new li(n,new Tn({color:12037527,transparent:!0,opacity:.14,depthWrite:!1}),14);for(const s of[this.fragments,this.dust])s.frustumCulled=!1,s.instanceMatrix.setUsage(wc),t.add(s);for(let s=0;s<this.fragments.count;s++)this.fragments.setColorAt(s,new zt(s%3?16777215:9932930));this.clear()}get active(){return this.fragments.visible}clear(){this.fragments.visible=!1,this.dust.visible=!1,this.chips.length=0}drop(t){this.clear(),this.origin={...t},this.age=0,this.impactPlayed=!1;for(let e=0;e<this.fragments.count;e++)this.chips.push({delay:e===0?0:this.random()*.22,size:e<2?.105+this.random()*.034:.028+this.random()*.068,x:(this.random()-.5)*.37,z:(this.random()-.5)*.31,dx:(this.random()-.5)*.88,dz:(this.random()-.5)*.81,spin:(this.random()-.5)*12});this.fragments.visible=this.dust.visible=!0,this.update(0)}update(t){if(!this.active)return;if(this.age+=t,this.age>=7){this.clear();return}const e=1-Zt.smoothstep(this.age,5.4,7);for(const[n,s]of this.chips.entries()){const r=Math.max(0,this.age-s.delay),o=Zt.clamp(r-Fs,0,bu),a=r<Fs?lc-qr*r*r/2:.065+xf*o-qr*o*o/2,l=Math.min(r,Fs+bu*.53);this.matrix.position.set(this.origin.x+s.x+s.dx*l,a,this.origin.z+s.z+s.dz*l),this.matrix.rotation.set(.19+l*s.spin,n+l*s.spin*.63,.81+l*s.spin*.86);const c=this.age<s.delay?0:s.size*e;this.matrix.scale.set(c*1.35,c*.49,c*.96),this.matrix.updateMatrix(),this.fragments.setMatrixAt(n,this.matrix.matrix)}if(this.fragments.instanceMatrix.needsUpdate=!0,this.dust.visible=this.age<1.46,this.dust.visible){this.dust.material.opacity=.16*(1-Zt.smoothstep(this.age,.42,1.46));for(let n=0;n<this.dust.count;n++){const s=n*2.399,r=Math.max(0,this.age-n*.016),o=n>=9,a=o?Math.max(0,r-Fs):r,l=.1+a*(.17+n%3*.11),c=o?.067+Math.sin(Math.min(a,.7)*Math.PI)*.18:Math.max(.11,lc-r*(1.97+n%4*.31));this.matrix.position.set(this.origin.x+Math.cos(s)*l,c,this.origin.z+Math.sin(s)*l);const h=a>0?.024+n%4*.007+a*.052:0;this.matrix.scale.set(h*1.4,h,h*1.24),this.matrix.updateMatrix(),this.dust.setMatrixAt(n,this.matrix.matrix)}this.dust.instanceMatrix.needsUpdate=!0}if(!this.impactPlayed&&this.age>=Fs)return this.impactPlayed=!0,this.origin}}const wu="podezd.preferences.1";function Q2(i,t,e){const n={volume:100,mouse:100,touch:100,sprint:t?"toggle":"hold"},s={...n},r=document.getElementById("overlay"),o={volume:document.getElementById("volume"),mouse:document.getElementById("mouse"),touch:document.getElementById("touch-sensitivity")},a=Object.keys(o),l=Array.from(r.querySelectorAll("input[name=sprint-mode]"));try{const m=JSON.parse(localStorage.getItem(wu)||"{}");for(const _ of a){const g=o[_];Number.isInteger(m[_])&&m[_]>=+g.min&&m[_]<=+g.max&&(s[_]=m[_])}(m.sprint==="toggle"||m.sprint==="hold")&&(s.sprint=m.sprint)}catch{}function c(){try{localStorage.setItem(wu,JSON.stringify(s))}catch{}}function h(){for(const m of a){const _=o[m];_.value=String(s[m]),_.style.setProperty("--level",(s[m]-+_.min)/(+_.max-+_.min)*100+"%");const g=s[m]+"%";_.setAttribute("aria-valuetext",g),_.parentElement.querySelector("output").textContent=g}for(const m of l)m.checked=m.value===s.sprint;i.setVolume(s.volume)}h();let u=-1/0;for(const m of a)o[m].addEventListener("input",()=>{s[m]=+o[m].value,h(),c(),m==="volume"&&s.volume&&performance.now()-u>230&&(u=performance.now(),i.start().then(()=>i.latch()).catch(()=>{}))});for(const m of l)m.addEventListener("change",()=>{m.checked&&(e(),s.sprint=m.value==="hold"?"hold":"toggle",c())});document.getElementById("defaults").addEventListener("click",()=>{e(),Object.assign(s,n),h(),c()});let d="home";function f(m){var M;if(d===m)return;const _=(M=document.activeElement)==null?void 0:M.matches(":focus-visible"),g=d;d=m,r.dataset.page=m,document.getElementById(g).hidden=!0,document.getElementById(m).hidden=!1;const p=m==="home"?document.getElementById("open-"+g):document.getElementById(m).querySelector("input,button");_&&(p==null||p.focus({preventScroll:!0}))}document.getElementById("open-settings").onclick=()=>f("settings"),document.getElementById("open-help").onclick=()=>f("help");for(const m of Array.from(r.querySelectorAll(".back")))m.onclick=()=>f("home");return{options:s,get page(){return d},home:()=>f("home")}}const yn=i=>document.getElementById(i),Ns=yn("backpack"),zo=yn("bag-button"),hl=yn("bag-close"),jn=yn("bag-use"),tv=yn("inventory"),Ar=[];let Ln=0;function ev(i,t,e){function n(l){Ln=l,a(),Ar[Ln].focus({preventScroll:!0})}for(let l=0;l<Si;l++){const c=document.createElement("button");c.type="button",c.innerHTML=`<span aria-hidden="true"></span><small>${l+1}</small>`,c.addEventListener("click",()=>n(l)),Ar.push(c),tv.append(c)}let s=[],r=100,o=100;function a(){Ar.forEach((h,u)=>{const d=s[u];h.dataset.item=d??"",h.setAttribute("aria-label",`Ячейка ${u+1}, ${d?na(d):"пусто"}`),h.setAttribute("aria-pressed",String(u===Ln)),h.tabIndex=u===Ln?0:-1});for(const[h,u]of[[".food-level",r],[".water-level",o]]){const d=Ns.querySelector(h);d.querySelector("strong").textContent=Math.ceil(u)+"%",d.querySelector("i").style.width=u+"%"}const l=s[Ln],c=l==="food"?r>=100:o>=100;if(yn("bag-item").textContent=l?na(l):s.some(Boolean)?"Пустая ячейка":"Рюкзак пуст",l){const h=vf([...s],Ln,r,o),u=l==="food"?h.hunger-r:h.thirst-o;yn("bag-description").textContent=c?l==="food"?"Вы уже сыты.":"Вы не хотите пить.":(l==="food"?"Утоляет голод":"Утоляет жажду")+" на "+Math.ceil(u)+"%."}else yn("bag-description").textContent=s.some(Boolean)?"Выберите ячейку с припасами.":"Ищите припасы в шкафах и аптечках.";jn.disabled=!l||c,jn.querySelector("span").textContent=l==="food"?"Съесть":"Выпить",jn.hidden=!l}return zo.addEventListener("click",()=>i()),hl.addEventListener("click",t),Ns.addEventListener("click",l=>{l.target===Ns&&t()}),jn.addEventListener("click",()=>{jn.disabled||(e(Ln),Ar[Ln].focus({preventScroll:!0}))}),{sync(l,c,h){s=l,r=c,o=h;const u=s.filter(Boolean).length;yn("bag-count").textContent=String(u),yn("bag-count").hidden=!u,zo.setAttribute("aria-label",`Открыть рюкзак. Занято ${u} из ${Si}`),yn("bag-capacity").textContent=u+" / "+Si,Ns.hidden||a()},show(l){Ns.hidden=!1,zo.setAttribute("aria-expanded","true"),n(l??Math.max(0,s.findIndex(Boolean)))},hide(){Ns.hidden=!0,zo.setAttribute("aria-expanded","false")},key(l){if(l.altKey||l.metaKey||l.ctrlKey||(l.preventDefault(),l.repeat))return;const c=l.code;if(["Escape","KeyI","KeyB"].includes(c))t();else if(/^Digit[1-6]$/.test(c))n(Number(c.at(-1))-1);else if(c==="KeyE")jn.click();else if(c==="Enter"||c==="Space")document.activeElement===hl?t():jn.click();else if(c==="Tab"){const h=[Ar[Ln],...jn.disabled?[]:[jn],hl];h[(h.indexOf(document.activeElement)+(l.shiftKey?-1:1)+h.length)%h.length].focus()}else{const h={ArrowRight:1,ArrowLeft:-1,ArrowUp:-3,ArrowDown:3};c in h&&n((Ln+h[c]+Si)%Si)}}}}const Mf="podezd.checkpoint.3",ge=i=>document.getElementById(i),yf=ge("world"),cc=ge("overlay"),ma=ge("action"),Wc=ge("restore"),Qr=ge("hud"),Ei=ge("prompt"),Sf=ge("notice"),nv=ge("blackout"),is=ge("sprint"),Yr=ge("hide-curtain"),Ef=ge("flashlight"),iv=window.location.protocol==="podezd:"&&matchMedia("(any-pointer: fine)").matches,Li=!iv&&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(any-pointer: coarse)").matches),bf=matchMedia("(orientation: portrait)");document.body.classList.toggle("touch-ui",Li);function sv(){try{return new G_({antialias:!Li,powerPreference:"high-performance"})}catch(i){throw ma.hidden=Wc.hidden=!0,ge("subtitle").textContent="Не удалось запустить 3D. Проверьте поддержку WebGL 2 в браузере.",i}}const Gn=sv();Gn.setPixelRatio(Math.min(devicePixelRatio,Li?1.15:1.5));Gn.toneMapping=Pu;Gn.toneMappingExposure=1.02;yf.append(Gn.domElement);const pn=new _d,rv=new zt(6518918),Xc=new zt(1383979),ov=new zt(526858);pn.background=Xc;const hc=new Rc(Xc,.037);pn.fog=hc;const Te=new Je(67,1,.07,185);Te.rotation.order="YXZ";const wf=new ep(12898529,7828835,.67);pn.add(wf);const ei=new Bc(16772832,61,21,.56,.62,1.44);ei.visible=!1;pn.add(ei,ei.target);const uc=new Zi(10925239,.45,3.7,1.75);pn.add(uc);const Bt=new O2(pn),Qs=new K2(pn,Bt),ne=new z2,Tf=new $2,Zr=new j2(pn),Nt={x:0,z:10.65},Ti={x:0,z:0},Sn=new Set,ji=new ct,sa=new L,ul=new L;let Ci=Array(Si).fill(null),tr=av(),Kr=0,Ne=0,ai=100,Bn=100,Zo=0,se="menu",ke=!1,fc=!1,fr=!1,ga=!1,Or=!1,_a=!1,$e=!1,Br=!1,Ji=!1,er=null,nr=null,In=null,mn=0,ir=0,$i=0,bi=0,Pr=0,dn=0,nn=0,fl=0,sr=null,ra=0,Jr=0,Af=0,oa=!1,Un=!1,$r=!1,va=0,Tu=performance.now();function av(){try{const i=localStorage.getItem(Mf),t=i??localStorage.getItem("podezd.checkpoint.2")??localStorage.getItem("podezd.checkpoint.1");if(!t)return null;const e=JSON.parse(t);return!i&&e&&(e.searched=[],e.doors=[]),!Number.isSafeInteger(e.seed)||!Number.isInteger(e.floor)||e.floor<2||e.floor>ta||!Number.isFinite(e.hunger)||!Number.isFinite(e.thirst)||!Array.isArray(e.inventory)||e.inventory.length!==Si||e.inventory.some(n=>n!==null&&n!=="food"&&n!=="water")||!Array.isArray(e.searched)||!Array.isArray(e.doors)?null:e}catch{return null}}const Qi=Q2(ne,Li,()=>{sr=null,hs(!1)}),cs=Qi.options;function xa(){const i=Li&&bf.matches;i!==ke&&hi(),ke=i,ge("rotate").hidden=!ke;const{clientWidth:t,clientHeight:e}=yf;Te.aspect=t/Math.max(1,e),Te.updateProjectionMatrix(),Gn.setSize(t,e,!1),fc=!0}window.addEventListener("resize",xa);var Au;(Au=window.visualViewport)==null||Au.addEventListener("resize",xa);bf.addEventListener("change",xa);const lv=V_(Li,xa);function hi(){Sn.clear(),sr=null,cs.sprint==="hold"&&hs(!1),ji.set(0,0),ge("stick").firstElementChild.removeAttribute("style"),er=nr=null,Ji=!1,ga=!1}function Rf(){var t;if(Li)return;const i=Gn.domElement;try{i.requestPointerLock?(t=i.requestPointerLock())==null||t.catch(()=>{Or=!0}):Or=!0}catch{Or=!0}}function qc(i,t){se=i,Qi.home(),cc.dataset.kind=i;const[e,n,s]={menu:["Подъезд","","Начать игру"],pause:["Пауза","","Продолжить"],dead:["Тишина",t??"Подъезд оставил вас у себя.","Новый забег"],complete:["Рассвет","Слышен город. Дверь на крышу тихо закрылась за вами.","Новый забег"]}[i];ge("heading").textContent=e,ge("subtitle").textContent=n,ma.querySelector("span").textContent=s,Wc.hidden=!tr||i!=="menu"&&!(i==="dead"&&tr.seed===Kr),cc.hidden=!1,Qr.hidden=!0,Yr.hidden=!0}function ii(i,t=4){Sf.textContent=i,Af=Jr+t}function rr(i){nv.classList.toggle("active",i)}function Yc(){Un=oa=$r=$e=Br=!1,Yr.hidden=!0,va=0,document.body.classList.remove("hunting")}function dc(i,t){hi(),rr(!1),qc(i,t),Zr.clear(),ne.clearCorridorSounds(),i==="dead"&&ne.collapse(),Yc(),document.pointerLockElement&&document.exitPointerLock()}function Ma(){se==="play"&&(ne.ambience(!1,0,!1,!1),hi(),rr(!1),qc("pause"),document.pointerLockElement&&document.exitPointerLock())}function Zc(i){fr=i,Ef.setAttribute("aria-pressed",String(i))}function hs(i){_a=i,is.setAttribute("aria-pressed",String(i))}function Cf(){ge("floor-label").textContent=Ne?"ЭТАЖ":"ДВОР",ge("number").textContent=Ne?String(Ne).padStart(2,"0"):"—"}function Kc(){ge("hunger").value=ai,ge("thirst").value=Bn}const ya=ev(Pf,cv,hv);function Sa(){ya.sync(Ci,ai,Bn)}function Pf(i){se!=="play"||ke||dn>0||nn>0||(se="bag",hi(),Qr.hidden=!0,document.pointerLockElement&&document.exitPointerLock(),Sa(),ya.show(i),ne.ambience(!1,0,!1,!1),ne.backpack(!0))}function cv(){se!=="bag"||ke||(ya.hide(),se="play",Qr.hidden=!1,ne.backpack(!1),Rf())}function hv(i){if(se!=="bag"||ke||!Ci[i])return;const t=Ci[i];({hunger:ai,thirst:Bn}=vf(Ci,i,ai,Bn)),Kc(),Sa(),ne.found(),ii(t==="food"?"Вы поели.":"Вы выпили воду.",2)}function Jc(i=null){ke||Qi.page!=="home"||(Te.fov=67,Te.updateProjectionMatrix(),se!=="pause"&&(Kr=(i==null?void 0:i.seed)??crypto.getRandomValues(new Uint32Array(1))[0],ai=(i==null?void 0:i.hunger)??100,Bn=(i==null?void 0:i.thirst)??100,Ci=i?[...i.inventory]:Array(Si).fill(null),Jr=Pr=ra=Zo=dn=nn=$i=bi=0,Tf.reset(),Zr.clear(),Ne=0,Ei.hidden=!0,In=null,Yc(),Sa(),Kc(),Zc(!1),hs(!1),i?pc(i.floor,i):(se!=="menu"&&Bt.street(),Qs.hide(),Nt.x=0,Nt.z=10.65,mn=0,ir=-.055,ii("Войдите в подъезд.",4))),hi(),se="play",cc.hidden=!0,Qr.hidden=!1,Yr.hidden=!$e,Cf(),rr(dn>0||nn>0),ne.start().catch(()=>{}),lv(),Rf())}function pc(i,t){Yc(),Zr.clear(),ne.clearCorridorSounds(),bi=0,Ne=i;const e=W_(Kr,i);Bt.floor(e,Kr,i,t==null?void 0:t.searched);const n=e.cells[t?e.safe:e.start],s=n.links.findIndex(a=>a>=0),[r,o]=wi[s];if(Object.assign(Nt,fn(n)),ir=0,mn=Math.atan2(-r,-o),t){for(const l of t.doors){const c=Bt.doors.get(l);c&&Bt.openDoor(c)}const a=Bt.doors.get(e.safe);Bt.openDoor(a),oa=Un=!0,mn+=Math.PI}Qs.spawn(),dn=.43,rr(!0),Cf(),ii(t?"Сохранение загружено.":i===1?"Фонарик поможет найти лестницу наверх.":"Этаж "+i,4.2)}function uv(){$i=1.4,hi(),tr={seed:Kr,floor:Ne,hunger:ai,thirst:Bn,inventory:[...Ci],searched:[...Bt.searched],doors:[...Bt.doors.values()].filter(i=>i.open).map(i=>i.cell)};try{localStorage.setItem(Mf,JSON.stringify(tr)),ii("Вы отдохнули. Игра сохранена.")}catch{ii("Вы отдохнули. Сохранение доступно до закрытия страницы.")}ne.safe()}function Lf(){var i;if(!(se!=="play"||dn>0||nn>0||$i>0||ke)){if($e){$e=Br=!1,Yr.hidden=!0,ne.latch();return}if(In){if(In.kind==="entrance")(i=Bt.entry)!=null&&i.openDoor()&&ne.entry();else if(In.kind==="door")Bt.openDoor(In.door),ne.latch();else{const t=In.fixture;if(t.kind==="couch"){Un&&uv();return}if(t.kind==="hide"){$e=!0,Br=Qs.witnessedHiding(Nt),mn+=Math.PI,ir=0,Yr.hidden=!1,hi(),ne.latch(),Br&&ii("Контролёр видел, где вы спрятались.",2.1);return}if(t.supply){const e=Ci.indexOf(null);if(e<0){ii("Нет свободной ячейки.");return}Ci[e]=t.supply,Sa(),ii(na(t.supply)+" в рюкзаке.",2.4),ne.found()}else ne.latch(),ii("Пусто.",1.75);Bt.search(t)}In=null,Ei.hidden=!0}}}ma.addEventListener("click",()=>Jc());Wc.addEventListener("click",()=>{tr&&Jc(tr)});ge("pause").addEventListener("click",Ma);Ef.addEventListener("click",()=>{se==="play"&&!ke&&Zc(!fr)});Ei.addEventListener("click",Lf);is.addEventListener("click",()=>{cs.sprint==="toggle"&&se==="play"&&!ke&&hs(!_a)});is.addEventListener("pointerdown",i=>{cs.sprint!=="hold"||se!=="play"||ke||sr!==null||(sr=i.pointerId,is.setPointerCapture(i.pointerId),hs(!0))});function $c(i){i.pointerId===sr&&(sr=null,hs(!1))}is.addEventListener("pointerup",$c);is.addEventListener("pointercancel",$c);is.addEventListener("lostpointercapture",$c);window.addEventListener("keydown",i=>{if(!ke){if(se==="bag")return ya.key(i);if(se!=="play"){if(i.repeat||ge("screen-guide").open)return;i.code==="Escape"?(i.preventDefault(),Qi.page!=="home"?Qi.home():se==="pause"&&Jc()):Qi.page==="home"&&i.code==="Enter"&&!(i.target instanceof HTMLButtonElement)&&ma.click();return}if(["KeyW","KeyA","KeyS","KeyD","KeyF","KeyE","Escape"].includes(i.code)&&i.preventDefault(),!i.repeat){if(i.code==="Escape"){Ma();return}cs.sprint==="toggle"&&(i.code==="ShiftLeft"||i.code==="ShiftRight")&&!Sn.has("ShiftLeft")&&!Sn.has("ShiftRight")&&hs(!_a),i.code==="KeyE"&&Lf(),i.code==="KeyF"&&Zc(!fr);const t=/^Digit([1-6])$/.exec(i.code);if(!i.metaKey&&!i.ctrlKey&&(t||i.code==="KeyI"||i.code==="KeyB")){i.preventDefault(),Pf(t?Number(t[1])-1:void 0);return}}Sn.add(i.code)}});window.addEventListener("keyup",i=>Sn.delete(i.code));document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!Li?Ma():document.pointerLockElement&&se!=="play"&&document.exitPointerLock()});document.addEventListener("pointerlockerror",()=>{Or=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&Ma()});window.addEventListener("blur",hi);function Df(i,t,e){ke||se!=="play"||dn>0||nn>0||$e||(mn-=i*e,ir=Zt.clamp(ir-t*e,-1.43,1.43))}Gn.domElement.addEventListener("pointerdown",()=>{ga=!0});window.addEventListener("pointerup",()=>{ga=!1});window.addEventListener("mousemove",i=>{(document.pointerLockElement===Gn.domElement||Or&&ga)&&Df(i.movementX,i.movementY,.00235*cs.mouse/100)});const ss=ge("stick");function If(i){const t=ss.getBoundingClientRect(),e=t.width*.4;ji.set((i.clientX-t.left-t.width/2)/e,(i.clientY-t.top-t.height/2)/e).clampLength(0,1);const n=t.width*.25;ss.firstElementChild.style.transform=`translate(${ji.x*n}px,${ji.y*n}px)`}ss.addEventListener("pointerdown",i=>{ke||se!=="play"||er!==null||(er=i.pointerId,ss.setPointerCapture(i.pointerId),If(i))});ss.addEventListener("pointermove",i=>{i.pointerId===er&&If(i)});ss.addEventListener("lostpointercapture",i=>{i.pointerId===er&&(er=null,ji.set(0,0),ss.firstElementChild.removeAttribute("style"))});const aa=ge("look");let mc=0,gc=0;aa.addEventListener("pointerdown",i=>{ke||se!=="play"||i.pointerType==="mouse"||nr!==null||(nr=i.pointerId,aa.setPointerCapture(i.pointerId),mc=i.clientX,gc=i.clientY)});aa.addEventListener("pointermove",i=>{i.pointerId===nr&&(Df(i.clientX-mc,i.clientY-gc,.005*cs.touch/100),mc=i.clientX,gc=i.clientY)});aa.addEventListener("lostpointercapture",i=>{i.pointerId===nr&&(nr=null)});function fv(){var n;if(In=null,Ei.hidden=!0,dn>0||nn>0)return;if($e){Ei.hidden=!1,Ei.querySelector("span").textContent="Выйти из укрытия";return}Te.getWorldDirection(sa);let i=1/0,t="";function e(s,r,o,a,l,c=2.18){ul.set(r,o,a).sub(Te.position);const h=ul.length(),u=ul.normalize().dot(sa);if(h>c||u<.63)return;const d=h+(1-u)*2.1;d>=i||(i=d,In=s,t=l)}if(Ne){const s=Bt.at(Nt.x,Nt.z);for(const r of Bt.doors.values())!r.open&&!r.sealed&&Math.hypot(r.barrier.x-Nt.x,r.barrier.z-Nt.z)<2.4&&Bt.clearLine(Nt,r.barrier,r.cell)&&e({kind:"door",door:r},r.barrier.x,1.43,r.barrier.z,"Открыть дверь");for(const r of Bt.fixtures)!Bt.searched.has(r.id)&&Bt.at(r.x,r.z)===s&&Bt.clearLine(Nt,r,-1,r.kind==="loose"?.32:0)&&e({kind:"fixture",fixture:r},r.x,r.y,r.z,r.label,r.kind==="couch"?2.42:2.15)}else{if((n=Bt.entry)!=null&&n.open)return;e({kind:"entrance"},.16,1.31,.91,"Открыть дверь",2.45),e({kind:"entrance"},-.975,1.38,.94,"Нажать кнопку домофона",1.62)}In&&(Ei.querySelector("span").textContent=t,Ei.hidden=!1)}function dv(i){const t=Nt.x,e=Nt.z,n=Number(Sn.has("KeyW"))-Number(Sn.has("KeyS"))-ji.y,s=Number(Sn.has("KeyD"))-Number(Sn.has("KeyA"))+ji.x,r=Bt.stairPosition(Nt.x,Nt.z),o=_a||cs.sprint==="hold"&&(Sn.has("ShiftLeft")||Sn.has("ShiftRight")),a=(r.y>0?o?2.22:1.64:o?3.6:2.24)*i/Math.max(1,Math.hypot(n,s));Bt.move(Nt,(-Math.sin(mn)*n+Math.cos(mn)*s)*a,(-Math.cos(mn)*n-Math.sin(mn)*s)*a),i>0&&(Ti.x=(Nt.x-t)/i,Ti.z=(Nt.z-e)/i);const l=Math.hypot(Nt.x-t,Nt.z-e);Ji=o&&l>.008;const c=r.y>.1?.82:Ji?1.1:1.23;Pr+=l,Pr>=c&&(Pr-=c,ne.step(Ji,r.y>.1)),ra=Zt.damp(ra,l>.001?Math.sin(Pr/c*Math.PI*2)*(Ji?.045:.018):0,9,i)}function ko(i){const t=i.x-Nt.x,e=i.z-Nt.z,n=Math.hypot(t,e);return n>.05?(Math.cos(mn)*t-Math.sin(mn)*e)/n:0}function pv(i,t){var a;ne.trackCorridor(ko);const e=Zr.update(i),n=Bt.plan,s=n.cells[t],r=(s==null?void 0:s.kind)==="hall"&&!$e&&!$r;if(e&&r){const l=Math.hypot(Nt.x-e.x,Nt.z-e.z)<1.45;l&&(bi=.23),ne.plasterImpact(ko(e),l)}const o=Tf.update(i,r,Math.hypot(Ti.x,Ti.z)>.45,fr,va);if(o)if(o==="plaster"){let l={...Nt};for(const c of[.56,.33,.16]){const h={x:Nt.x+Ti.x*c,z:Nt.z+Ti.z*c};if(((a=n.cells[Bt.at(h.x,h.z)])==null?void 0:a.kind)==="hall"&&!Bt.solid(h.x,h.z,.39)&&Bt.clearLine(Nt,h)){l=h;break}}Zr.drop(l),ne.corridorEvent(o,ko(l))}else{const l=s.links.filter(u=>u>=0&&n.cells[u].kind==="hall"),c=l[Math.floor(Math.random()*l.length)],h=fn(c!==void 0?n.cells[c]:s);ne.corridorEvent(o,ko(h)*.83,h)}}function mv(i){const t=Bt.plan,e=Bt.at(Nt.x,Nt.z),n=Bt.doors.get(t.safe),s=e>=0&&e===t.safe;s&&!Un&&(oa=!0,ne.safe()),!s&&oa&&(n!=null&&n.open)&&(n.barrier.hx<n.barrier.hz?Math.abs(Nt.x-n.barrier.x):Math.abs(Nt.z-n.barrier.z))>.39&&(Bt.sealDoor(n.cell),Qs.giveSpace(),ne.latch()),Un=s,Bt.animate(i,e),!Un&&Bt.rats.update(Jr,Nt,(a,l)=>Bt.clearLine(a,l))&&ne.rat();const r=Bt.stairPosition(Nt.x,Nt.z).y,o=Qs.update(i,{...Nt,safe:Un||r>1.4,torch:fr,running:Ji,concealed:$e&&!Br,torsoY:r+($e?1.21:1.48)});if($r=o.hunting,va=o.threat,document.body.classList.toggle("hunting",$r),o.scream&&ne.scream(),o.grabStarted&&ne.grab(),o.caught){dc("dead","Контролёр схватил вас.");return}pv(i,e),!Un&&(ai=Math.max(0,ai-i*.205),Bn=Math.max(0,Bn-i*.268),Zo=Math.max(0,Zo+(ai===0||Bn===0?i:-2*i)),Zo>23&&dc("dead",Bn===0?"Вы выбились из сил от жажды.":"Вы выбились из сил от голода."),Kc())}function gv(){Bt.street(!0),Qs.hide(),Te.position.set(0,1.74,-4.66),Te.lookAt(-.42,1.44,-20),dc("complete")}function _v(i,t){fl=Zt.clamp(fl+(Qi.page==="settings"?1:-1)*t/1.32,0,1);const e=Zt.smootherstep(fl,0,1),n=(o,a)=>Zt.lerp(o,a,e),s=Math.sin(i/7150),r=Math.atan(.44*Te.aspect*Math.tan(25*Math.PI/180));Te.fov=n(67,50),Te.position.set(n(-9.45,4.4),n(1.05,1.27),n(7.7,9.6)),Te.rotation.set(n(1.09,.071)+.002*s,n(.025,r-.38)-.17*Math.sin(e*Math.PI)+.005*s,0,"YXZ"),Te.updateProjectionMatrix()}Bt.street();qc("menu");function Ko(i){var o,a,l,c;const t=Math.max(0,(i-Tu)/1e3),e=Math.min(t,.05);if(Tu=i,ke){ne.ambience(!1,0,!1,!1),requestAnimationFrame(Ko);return}if(se==="bag"){fc&&(Gn.render(pn,Te),fc=!1),requestAnimationFrame(Ko);return}if((se==="menu"||se==="play")&&((o=Bt.entry)==null||o.animate(e),(a=Bt.bench)==null||a.animate(e)),se==="menu")_v(i,Math.min(.18,t));else if(se==="play"&&(Jr+=e,nn>0?(nn=Math.max(0,nn-e),nn||pc(1)):dn>0?(dn=Math.max(0,dn-e),dn||rr(!1)):(Ji=!1,Ti.x=Ti.z=0,bi=Math.max(0,bi-e),$i>0?$i=Math.max(0,$i-e):$e||dv(e),Ne&&mv(e)),se==="play")){const h=Bt.stairPosition(Nt.x,Nt.z);if(Ne&&h.complete?(ne.latch(),Ne===ta?gv():pc(Ne+1)):!Ne&&!nn&&Bt.entered(Nt.x,Nt.z)&&(nn=.47,hi(),rr(!0)),Qr.hidden===!1){const u=$e?.29:.49*Math.sin(Math.PI*$i/1.4),d=!Ne&&Math.abs(Nt.x)<2.1?.12*(1-Zt.smoothstep(Nt.z,2.5,3)):0;Te.position.set(Nt.x,1.61+d+Bt.stairPosition(Nt.x,Nt.z).y+ra-u,Nt.z);const f=bi>0?Math.sin(bi*47)*bi*.12:0;Te.rotation.set(ir+f,mn,f*.66,"YXZ"),fv()}Jr>Af&&(Sf.textContent="")}const n=se==="play"&&!dn&&!nn,s=Ne===0||se==="complete";pn.background=Ne?s?Xc:ov:rv,hc.color.copy(pn.background),hc.density=Ne?s?.026:.072:.021,wf.intensity=Ne?s?.96:Un?.53:.12:.74,uc.intensity=s?0:.26,uc.position.copy(Te.position),ei.visible=fr&&n&&!$e,ei.visible&&(Te.getWorldDirection(sa),ei.position.copy(Te.position),ei.position.y-=.105,ei.target.position.copy(ei.position).add(sa));const r=!$e&&((c=(l=Bt.plan)==null?void 0:l.cells[Bt.at(Nt.x,Nt.z)])==null?void 0:c.kind)==="hall";ne.ambience(n&&!s,va,$r,Un,r),Gn.render(pn,Te),requestAnimationFrame(Ko)}requestAnimationFrame(Ko);
