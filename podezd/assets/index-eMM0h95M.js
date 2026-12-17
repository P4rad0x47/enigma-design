var X0=Object.defineProperty;var q0=(i,t,e)=>t in i?X0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var J=(i,t,e)=>q0(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yc="179",Y0=0,ch=1,Z0=2,Uu=1,K0=2,Qn=3,Ii=0,Xe=1,ke=2,Ri=0,ks=1,gl=2,hh=3,uh=4,J0=5,Yi=100,$0=101,j0=102,Q0=103,tf=104,ef=200,nf=201,sf=202,rf=203,_l=204,vl=205,of=206,af=207,lf=208,cf=209,hf=210,uf=211,ff=212,df=213,pf=214,xl=0,Ml=1,yl=2,Zs=3,Sl=4,El=5,bl=6,wl=7,Nu=0,mf=1,gf=2,Ci=0,_f=1,vf=2,xf=3,Fu=4,Mf=5,yf=6,Sf=7,Ou=300,Ks=301,Js=302,Tl=303,Al=304,fa=306,$s=1e3,Ki=1001,Rl=1002,Ue=1003,Ef=1004,oo=1005,bn=1006,Ca=1007,ni=1008,Hn=1009,zu=1010,Bu=1011,Gr=1012,Sc=1013,es=1014,Fn=1015,no=1016,Ec=1017,bc=1018,Vr=1020,ku=35902,Hu=1021,Gu=1022,wn=1023,Wr=1026,Xr=1027,wc=1028,Tc=1029,Vu=1030,Ac=1031,Rc=1033,qo=33776,Yo=33777,Zo=33778,Ko=33779,Cl=35840,Pl=35841,Ll=35842,Il=35843,Dl=36196,Ul=37492,Nl=37496,Fl=37808,Ol=37809,zl=37810,Bl=37811,kl=37812,Hl=37813,Gl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Kl=37821,Jo=36492,Jl=36494,$l=36495,Wu=36283,jl=36284,Ql=36285,tc=36286,bf=3200,wf=3201,Xu=0,Tf=1,vi="",Re="srgb",js="srgb-linear",ea="linear",oe="srgb",ds=7680,fh=519,Af=512,Rf=513,Cf=514,qu=515,Pf=516,Lf=517,If=518,Df=519,ec=35044,Cc=35048,dh="300 es",On=2e3,na=2001;class hr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ph=1234567;const Nr=Math.PI/180,Qs=180/Math.PI;function Bn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Pc(i,t){return(i%t+t)%t}function Uf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nf(i,t,e){return i!==t?(e-i)/(t-i):0}function Fr(i,t,e){return(1-e)*i+e*t}function Ff(i,t,e,n){return Fr(i,t,1-Math.exp(-e*n))}function Of(i,t=1){return t-Math.abs(Pc(i,t*2)-t)}function zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hf(i,t){return i+Math.random()*(t-i)}function Gf(i){return i*(.5-Math.random())}function Vf(i){i!==void 0&&(ph=i);let t=ph+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wf(i){return i*Nr}function Xf(i){return i*Qs}function qf(i){return(i&i-1)===0&&i!==0}function Yf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),l=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*c,h*u,h*d,a*l);break;case"YZY":i.set(h*d,a*c,h*u,a*l);break;case"ZXZ":i.set(h*u,h*d,a*c,a*l);break;case"XZX":i.set(a*c,h*g,h*f,a*l);break;case"YXY":i.set(h*f,a*c,h*g,a*l);break;case"ZYZ":i.set(h*g,h*f,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Yt={DEG2RAD:Nr,RAD2DEG:Qs,generateUUID:Bn,clamp:Xt,euclideanModulo:Pc,mapLinear:Uf,inverseLerp:Nf,lerp:Fr,damp:Ff,pingpong:Of,smoothstep:zf,smootherstep:Bf,randInt:kf,randFloat:Hf,randFloatSpread:Gf,seededRandom:Vf,degToRad:Wf,radToDeg:Xf,isPowerOfTwo:qf,ceilPowerOfTwo:Yf,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:Kf,normalize:ie,denormalize:Sn};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class os{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||h!==d||l!==f||c!==g){let m=1-a;const p=h*d+l*f+c*g+u*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const b=Math.sqrt(x),T=Math.atan2(b,p*M);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}const v=a*M;if(h=h*m+d*v,l=l*m+f*v,c=c*m+g*v,u=u*m+_*v,m===1-a){const b=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=b,l*=b,c*=b,u*=b}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],h=n[s+1],l=n[s+2],c=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+c*u+h*f-l*d,t[e+1]=h*g+c*d+l*u-a*f,t[e+2]=l*g+c*f+a*d-h*u,t[e+3]=c*g-a*u-h*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,l=a(n/2),c=a(s/2),u=a(r/2),d=h(n/2),f=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=d*c*u+l*f*g,this._y=l*f*u-d*c*g,this._z=l*c*g+d*f*u,this._w=l*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+l*f*g,this._y=l*f*u-d*c*g,this._z=l*c*g-d*f*u,this._w=l*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-l*f*g,this._y=l*f*u+d*c*g,this._z=l*c*g+d*f*u,this._w=l*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-l*f*g,this._y=l*f*u+d*c*g,this._z=l*c*g-d*f*u,this._w=l*c*u+d*f*g;break;case"YZX":this._x=d*c*u+l*f*g,this._y=l*f*u+d*c*g,this._z=l*c*g-d*f*u,this._w=l*c*u-d*f*g;break;case"XZY":this._x=d*c*u-l*f*g,this._y=l*f*u-d*c*g,this._z=l*c*g+d*f*u,this._w=l*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],l=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-h)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(c-h)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(h+c)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(h+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,l=e._z,c=e._w;return this._x=n*c+o*a+s*l-r*h,this._y=s*c+o*h+r*a-n*l,this._z=r*c+o*l+n*h-s*a,this._w=o*c-n*a-s*h-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(h),c=Math.atan2(l,a),u=Math.sin((1-e)*c)/l,d=Math.sin(e*c)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,l=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+h*l+o*u-a*c,this.y=n+h*c+a*l-r*u,this.z=s+h*u+r*c-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pa.copy(this).projectOnVector(t),this.sub(Pa)}reflect(t){return this.sub(Pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pa=new I,mh=new os;class Gt{constructor(t,e,n,s,r,o,a,h,l){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l)}set(t,e,n,s,r,o,a,h,l){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=h,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],x=s[4],v=s[7],b=s[2],T=s[5],A=s[8];return r[0]=o*_+a*M+h*b,r[3]=o*m+a*x+h*T,r[6]=o*p+a*v+h*A,r[1]=l*_+c*M+u*b,r[4]=l*m+c*x+u*T,r[7]=l*p+c*v+u*A,r[2]=d*_+f*M+g*b,r[5]=d*m+f*x+g*T,r[8]=d*p+f*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],c=t[8];return e*o*c-e*a*l-n*r*c+n*a*h+s*r*l-s*o*h}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],c=t[8],u=c*o-a*l,d=a*h-c*r,f=l*r-o*h,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-c*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(c*e-s*h)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*h-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*o+l*a)+o+t,-s*l,s*h,-s*(-l*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(La.makeScale(t,e)),this}rotate(t){return this.premultiply(La.makeRotation(-t)),this}translate(t,e){return this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const La=new Gt;function Yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){const i=qr("canvas");return i.style.display="block",i}const gh={};function Hs(i){i in gh||(gh[i]=!0,console.warn(i))}function $f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const _h=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){const i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?ea:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}const $t=jf();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ps;class Qf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ps===void 0&&(ps=qr("canvas")),ps.width=t.width,ps.height=t.height;const s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let td=0;class Lc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ia(s[o].image)):r.push(Ia(s[o]))}else r=Ia(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ed=0;const Da=new I;class Fe extends hr{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=Ki,s=Ki,r=bn,o=ni,a=wn,h=Hn,l=Fe.DEFAULT_ANISOTROPY,c=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Bn(),this.name="",this.source=new Lc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Ou;Fe.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const h=t.elements,l=h[0],c=h[4],u=h[8],d=h[1],f=h[5],g=h[9],_=h[2],m=h[6],p=h[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(f+1)/2,b=(p+1)/2,T=(c+d)/4,A=(u+_)/4,R=(g+m)/4;return x>v&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=A/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-c)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nd extends hr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Fe(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ns extends nd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zu extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class id extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class as{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),lo.subVectors(this.max,_r),ms.subVectors(t.a,_r),gs.subVectors(t.b,_r),_s.subVectors(t.c,_r),hi.subVectors(gs,ms),ui.subVectors(_s,gs),Fi.subVectors(ms,_s);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Fi.z,Fi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Fi.z,0,-Fi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Fi.y,Fi.x,0];return!Ua(e,ms,gs,_s,lo)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,ms,gs,_s,lo))?!1:(co.crossVectors(hi,ui),e=[co.x,co.y,co.z],Ua(e,ms,gs,_s,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new I,new I,new I,new I,new I,new I,new I,new I],gn=new I,ao=new as,ms=new I,gs=new I,_s=new I,hi=new I,ui=new I,Fi=new I,_r=new I,lo=new I,co=new I,Oi=new I;function Ua(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);const a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),h=t.dot(Oi),l=e.dot(Oi),c=n.dot(Oi);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>a)return!1}return!0}const sd=new as,vr=new I,Na=new I;class ur{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);const e=vr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(Na)),this.expandByPoint(vr.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Yn=new I,Fa=new I,ho=new I,fi=new I,Oa=new I,uo=new I,za=new I;class rd{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fa.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Fa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ho),a=fi.dot(this.direction),h=-fi.dot(ho),l=fi.lengthSq(),c=Math.abs(1-o*o);let u,d,f,g;if(c>0)if(u=o*h-a,d=o*a-h,g=r*c,u>=0)if(d>=-g)if(d<=g){const _=1/c;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*h)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*h)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*h)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-h),r),f=-u*u+d*(d+2*h)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-h),r),f=-u*u+d*(d+2*h)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(ho,d),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h;const l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Oa.subVectors(e,t),uo.subVectors(n,t),za.crossVectors(Oa,uo);let o=this.direction.dot(za),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);const h=a*this.direction.dot(uo.crossVectors(fi,uo));if(h<0)return null;const l=a*this.direction.dot(Oa.cross(fi));if(l<0||h+l>o)return null;const c=-a*fi.dot(za);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,o,a,h,l,c,u,d,f,g,_,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l,c,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,h,l,c,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=h,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*c,f=o*u,g=a*c,_=a*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*h,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*h}else if(t.order==="YXZ"){const d=h*c,f=h*u,g=l*c,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*h}else if(t.order==="ZXY"){const d=h*c,f=h*u,g=l*c,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*c,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){const d=o*c,f=o*u,g=a*c,_=a*u;e[0]=h*c,e[4]=g*l-f,e[8]=d*l+_,e[1]=h*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){const d=o*h,f=o*l,g=a*h,_=a*l;e[0]=h*c,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-l*c,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*h,f=o*l,g=a*h,_=a*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=d*u+_,e[5]=o*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*c,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(od,t,ad)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),di.crossVectors(n,tn),di.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),di.crossVectors(n,tn)),di.normalize(),fo.crossVectors(tn,di),s[0]=di.x,s[4]=fo.x,s[8]=tn.x,s[1]=di.y,s[5]=fo.y,s[9]=tn.y,s[2]=di.z,s[6]=fo.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],x=n[7],v=n[11],b=n[15],T=s[0],A=s[4],R=s[8],y=s[12],S=s[1],C=s[5],U=s[9],z=s[13],H=s[2],X=s[6],L=s[10],N=s[14],F=s[3],$=s[7],q=s[11],Q=s[15];return r[0]=o*T+a*S+h*H+l*F,r[4]=o*A+a*C+h*X+l*$,r[8]=o*R+a*U+h*L+l*q,r[12]=o*y+a*z+h*N+l*Q,r[1]=c*T+u*S+d*H+f*F,r[5]=c*A+u*C+d*X+f*$,r[9]=c*R+u*U+d*L+f*q,r[13]=c*y+u*z+d*N+f*Q,r[2]=g*T+_*S+m*H+p*F,r[6]=g*A+_*C+m*X+p*$,r[10]=g*R+_*U+m*L+p*q,r[14]=g*y+_*z+m*N+p*Q,r[3]=M*T+x*S+v*H+b*F,r[7]=M*A+x*C+v*X+b*$,r[11]=M*R+x*U+v*L+b*q,r[15]=M*y+x*z+v*N+b*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],l=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*h*u-s*l*u-r*a*d+n*l*d+s*a*f-n*h*f)+_*(+e*h*f-e*l*d+r*o*d-s*o*f+s*l*c-r*h*c)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*c-n*l*c)+p*(-s*a*c-e*h*u+e*a*d+s*o*u-n*o*d+n*h*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*l-_*d*l+_*h*f-a*m*f-u*h*p+a*d*p,x=g*d*l-c*m*l-g*h*f+o*m*f+c*h*p-o*d*p,v=c*_*l-g*u*l+g*a*f-o*_*f-c*a*p+o*u*p,b=g*u*h-c*_*h-g*a*d+o*_*d+c*a*m-o*u*m,T=e*M+n*x+s*v+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=M*A,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*A,t[2]=(a*m*r-_*h*r+_*s*l-n*m*l-a*s*p+n*h*p)*A,t[3]=(u*h*r-a*d*r-u*s*l+n*d*l+a*s*f-n*h*f)*A,t[4]=x*A,t[5]=(c*m*r-g*d*r+g*s*f-e*m*f-c*s*p+e*d*p)*A,t[6]=(g*h*r-o*m*r-g*s*l+e*m*l+o*s*p-e*h*p)*A,t[7]=(o*d*r-c*h*r+c*s*l-e*d*l-o*s*f+e*h*f)*A,t[8]=v*A,t[9]=(g*u*r-c*_*r-g*n*f+e*_*f+c*n*p-e*u*p)*A,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*A,t[11]=(c*a*r-o*u*r-c*n*l+e*u*l+o*n*f-e*a*f)*A,t[12]=b*A,t[13]=(c*_*s-g*u*s+g*n*d-e*_*d-c*n*m+e*u*m)*A,t[14]=(g*a*s-o*_*s-g*n*h+e*_*h+o*n*m-e*a*m)*A,t[15]=(o*u*s-c*a*s+c*n*h-e*u*h-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*h,l*h+s*a,0,l*a+s*h,c*a+n,c*h-s*o,0,l*h-s*a,c*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,l=r+r,c=o+o,u=a+a,d=r*l,f=r*c,g=r*u,_=o*c,m=o*u,p=a*u,M=h*l,x=h*c,v=h*u,b=n.x,T=n.y,A=n.z;return s[0]=(1-(_+p))*b,s[1]=(f+v)*b,s[2]=(g-x)*b,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+x)*A,s[9]=(m-M)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=vs.set(s[0],s[1],s[2]).length();const o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const l=1/r,c=1/o,u=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=c,_n.elements[5]*=c,_n.elements[6]*=c,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=On,h=!1){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(h)g=r/(o-r),_=o*r/(o-r);else if(a===On)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===na)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On,h=!1){const l=this.elements,c=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(h)g=1/(o-r),_=o/(o-r);else if(a===On)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===na)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const vs=new I,_n=new le,od=new I(0,0,0),ad=new I(1,1,1),di=new I,fo=new I,tn=new I,xh=new le,Mh=new os;class An{constructor(t=0,e=0,n=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Ku{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ld=0;const yh=new I,xs=new os,Zn=new le,po=new I,xr=new I,cd=new I,hd=new os,Sh=new I(1,0,0),Eh=new I(0,1,0),bh=new I(0,0,1),wh={type:"added"},ud={type:"removed"},Ms={type:"childadded",child:null},Ba={type:"childremoved",child:null};class me extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new I,e=new An,n=new os,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Gt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return yh.copy(t).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?po.copy(t):po.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(xr,po,this.up):Zn.lookAt(po,xr,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(Zn),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){const u=h[l];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){const a=o(t.geometries),h=o(t.materials),l=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const h=[];for(const l in a){const c=a[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}me.DEFAULT_UP=new I(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new I,Kn=new I,ka=new I,Jn=new I,ys=new I,Ss=new I,Th=new I,Ha=new I,Ga=new I,Va=new I,Wa=new ae,Xa=new ae,qa=new ae;class un{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Kn.subVectors(n,e),ka.subVectors(t,e);const o=vn.dot(vn),a=vn.dot(Kn),h=vn.dot(ka),l=Kn.dot(Kn),c=Kn.dot(ka),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*h-a*c)*d,g=(o*c-a*h)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,Jn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Jn.x),h.addScaledVector(o,Jn.y),h.addScaledVector(a,Jn.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wa.setScalar(0),Xa.setScalar(0),qa.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,n),qa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector(Xa,r.y),o.addScaledVector(qa,r.z),o}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Kn.subVectors(t,e),vn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),vn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ys.subVectors(s,n),Ss.subVectors(r,n),Ha.subVectors(t,n);const h=ys.dot(Ha),l=Ss.dot(Ha);if(h<=0&&l<=0)return e.copy(n);Ga.subVectors(t,s);const c=ys.dot(Ga),u=Ss.dot(Ga);if(c>=0&&u<=c)return e.copy(s);const d=h*u-c*l;if(d<=0&&h>=0&&c<=0)return o=h/(h-c),e.copy(n).addScaledVector(ys,o);Va.subVectors(t,r);const f=ys.dot(Va),g=Ss.dot(Va);if(g>=0&&f<=g)return e.copy(r);const _=f*l-h*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ss,a);const m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return Th.subVectors(r,s),a=(u-c)/(u-c+(f-g)),e.copy(s).addScaledVector(Th,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(ys,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=Pc(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ya(o,r,t+1/3),this.g=Ya(o,r,t),this.b=Ya(o,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return $t.workingToColorSpace(ze.copy(this),t),Math.round(Xt(ze.r*255,0,255))*65536+Math.round(Xt(ze.g*255,0,255))*256+Math.round(Xt(ze.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let h,l;const c=(a+o)/2;if(a===o)h=0,l=0;else{const u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Re){$t.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(mo);const n=Fr(pi.h,mo.h,e),s=Fr(pi.s,mo.s,e),r=Fr(pi.l,mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new kt;kt.NAMES=Ju;let fd=0;class fr extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=ks,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=vl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_l&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Rn extends fr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new I,go=new ct;let dd=0;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}}class $u extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ju extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pd=0;const an=new le,Za=new me,Es=new I,en=new as,Mr=new as,De=new I;class Te extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?ju:$u)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(en.min,Mr.min),en.expandByPoint(De),De.addVectors(en.max,Mr.max),en.expandByPoint(De)):(en.expandByPoint(Mr.min),en.expandByPoint(Mr.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],h=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)De.fromBufferAttribute(a,l),h&&(Es.fromBufferAttribute(t,l),De.add(Es)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let R=0;R<n.count;R++)a[R]=new I,h[R]=new I;const l=new I,c=new I,u=new I,d=new ct,f=new ct,g=new ct,_=new I,m=new I;function p(R,y,S){l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),c.sub(l),u.sub(l),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(C),a[R].add(_),a[y].add(_),a[S].add(_),h[R].add(m),h[y].add(m),h[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,y=M.length;R<y;++R){const S=M[R],C=S.start,U=S.count;for(let z=C,H=C+U;z<H;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new I,v=new I,b=new I,T=new I;function A(R){b.fromBufferAttribute(s,R),T.copy(b);const y=a[R];x.copy(y),x.sub(b.multiplyScalar(b.dot(y))).normalize(),v.crossVectors(T,y);const C=v.dot(h[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,y=M.length;R<y;++R){const S=M[R],C=S.start,U=S.count;for(let z=C,H=C+U;z<H;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,h=new I,l=new I,c=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,g),h.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(c),h.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,h){const l=a.array,c=a.itemSize,u=a.normalized,d=new l.constructor(h.length*c);let f=0,g=0;for(let _=0,m=h.length;_<m;_++){a.isInterleavedBufferAttribute?f=h[_]*a.data.stride+a.offset:f=h[_]*c;for(let p=0;p<c;p++)d[g++]=l[f++]}return new qe(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const a in s){const h=s[a],l=t(h,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const h=[],l=r[a];for(let c=0,u=l.length;c<u;c++){const d=l[c],f=t(d,n);h.push(f)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const h in n){const l=n[h];t.data.attributes[h]=l.toJSON(t.data)}const s={};let r=!1;for(const h in this.morphAttributes){const l=this.morphAttributes[h],c=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];c.push(f.toJSON(t.data))}c.length>0&&(s[h]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const c=s[l];this.setAttribute(l,c.clone(e))}const r=t.morphAttributes;for(const l in r){const c=[],u=r[l];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,c=o.length;l<c;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ah=new le,zi=new rd,_o=new ur,Rh=new I,vo=new I,xo=new I,Mo=new I,Ka=new I,yo=new I,Ch=new I,So=new I;class Bt extends me{constructor(t=new Te,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){yo.set(0,0,0);for(let h=0,l=r.length;h<l;h++){const c=a[h],u=r[h];c!==0&&(Ka.fromBufferAttribute(u,t),o?yo.addScaledVector(Ka,c):yo.addScaledVector(Ka.sub(e),c))}e.add(yo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(_o.containsPoint(zi.origin)===!1&&(zi.intersectSphere(_o,Rh)===null||zi.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ah.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,b=x;v<b;v+=3){const T=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=Eo(this,p,t,n,l,c,u,T,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=Eo(this,o,t,n,l,c,u,M,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(h.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,b=x;v<b;v+=3){const T=v,A=v+1,R=v+2;s=Eo(this,p,t,n,l,c,u,T,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(h.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,x=m+1,v=m+2;s=Eo(this,o,t,n,l,c,u,M,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function md(i,t,e,n,s,r,o,a){let h;if(t.side===Xe?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===Ii,a),h===null)return null;So.copy(a),So.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(So);return l<e.near||l>e.far?null:{distance:l,point:So.clone(),object:i}}function Eo(i,t,e,n,s,r,o,a,h,l){i.getVertexPosition(a,vo),i.getVertexPosition(h,xo),i.getVertexPosition(l,Mo);const c=md(i,t,e,n,vo,xo,Mo,Ch);if(c){const u=new I;un.getBarycoord(Ch,vo,xo,Mo,u),s&&(c.uv=un.getInterpolatedAttribute(s,a,h,l,u,new ct)),r&&(c.uv1=un.getInterpolatedAttribute(r,a,h,l,u,new ct)),o&&(c.normal=un.getInterpolatedAttribute(o,a,h,l,u,new I),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:h,c:l,normal:new I,materialIndex:0};un.getNormal(vo,xo,Mo,d.normal),c.face=d,c.barycoord=u}return c}class li extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],l=[],c=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(u,2));function g(_,m,p,M,x,v,b,T,A,R,y){const S=v/A,C=b/R,U=v/2,z=b/2,H=T/2,X=A+1,L=R+1;let N=0,F=0;const $=new I;for(let q=0;q<L;q++){const Q=q*C-z;for(let nt=0;nt<X;nt++){const It=nt*S-U;$[_]=It*M,$[m]=Q*x,$[p]=H,l.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=T>0?1:-1,c.push($.x,$.y,$.z),u.push(nt/A),u.push(1-q/R),N+=1}}for(let q=0;q<R;q++)for(let Q=0;Q<A;Q++){const nt=d+Q+X*q,It=d+Q+X*(q+1),bt=d+(Q+1)+X*(q+1),Z=d+(Q+1)+X*q;h.push(nt,It,Z),h.push(It,bt,Z),F+=6}a.addGroup(f,F,y),f+=F,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function tr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=tr(i[e]);for(const s in n)t[s]=n[s]}return t}function gd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const _d={clone:tr,merge:We};var vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends fr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class t0 extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new I,Ph=new ct,Lh=new ct;class Je extends t0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Ph,Lh),e.subVectors(Lh,Ph)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/l,s*=o.width/h,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bs=-90,ws=1;class Md extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(bs,ws,t,e);s.layers=this.layers,this.add(s);const r=new Je(bs,ws,t,e);r.layers=this.layers,this.add(r);const o=new Je(bs,ws,t,e);o.layers=this.layers,this.add(o);const a=new Je(bs,ws,t,e);a.layers=this.layers,this.add(a);const h=new Je(bs,ws,t,e);h.layers=this.layers,this.add(h);const l=new Je(bs,ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(const l of e)this.remove(l);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class e0 extends Fe{constructor(t=[],e=Ks,n,s,r,o,a,h,l,c){super(t,e,n,s,r,o,a,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yd extends ns{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new e0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ri});r.uniforms.tEquirect.value=e;const o=new Bt(s,r),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=bn),new Md(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class pe extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sd={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ic{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new Ic(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ed extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new I;class ia{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ia(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class n0 extends fr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ts;const yr=new I,As=new I,Rs=new I,Cs=new ct,Sr=new ct,i0=new le,bo=new I,Er=new I,wo=new I,Ih=new ct,$a=new ct,Dh=new ct;class s0 extends me{constructor(t=new n0){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bd(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new ia(n,3,0,!1)),Ts.setAttribute("uv",new ia(n,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),i0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;To(bo.set(-.5,-.5,0),Rs,o,As,s,r),To(Er.set(.5,-.5,0),Rs,o,As,s,r),To(wo.set(.5,.5,0),Rs,o,As,s,r),Ih.set(0,0),$a.set(1,0),Dh.set(1,1);let a=t.ray.intersectTriangle(bo,Er,wo,!1,yr);if(a===null&&(To(Er.set(-.5,.5,0),Rs,o,As,s,r),$a.set(0,1),a=t.ray.intersectTriangle(bo,wo,Er,!1,yr),a===null))return;const h=t.ray.origin.distanceTo(yr);h<t.near||h>t.far||e.push({distance:h,point:yr.clone(),uv:un.getInterpolation(yr,bo,Er,wo,Ih,$a,Dh,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function To(i,t,e,n,s,r){Cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Cs.x-s*Cs.y,Sr.y=s*Cs.x+r*Cs.y):Sr.copy(Cs),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(i0)}class Dc extends Fe{constructor(t=null,e=1,n=1,s,r,o,a,h,l=Ue,c=Ue,u,d){super(null,o,a,h,l,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uh extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ps=new le,Nh=new le,Ao=[],Fh=new as,wd=new le,br=new Bt,wr=new ur;class oi extends Bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),Fh.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Fh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),wr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Nh.multiplyMatrices(n,Ps),br.matrixWorld=Nh,br.raycast(t,Ao);for(let o=0,a=Ao.length;o<a;o++){const h=Ao[o];h.instanceId=r,h.object=this,e.push(h)}Ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dc(new Float32Array(s*this.count),s,this.count,wc,Fn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*t;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ja=new I,Td=new I,Ad=new Gt;class Vi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ja.subVectors(n,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ad.getNormalMatrix(t),s=this.coplanarPoint(ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new ur,Rd=new ct(.5,.5),Ro=new I;class Uc{constructor(t=new Vi,e=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],x=r[13],v=r[14],b=r[15];if(s[0].setComponents(l-o,f-c,p-g,b-M).normalize(),s[1].setComponents(l+o,f+c,p+g,b+M).normalize(),s[2].setComponents(l+a,f+u,p+_,b+x).normalize(),s[3].setComponents(l-a,f-u,p-_,b-x).normalize(),n)s[4].setComponents(h,d,m,v).normalize(),s[5].setComponents(l-h,f-d,p-m,b-v).normalize();else if(s[4].setComponents(l-h,f-d,p-m,b-v).normalize(),e===On)s[5].setComponents(l+h,f+d,p+m,b+v).normalize();else if(e===na)s[5].setComponents(h,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);const e=Rd.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ro.x=s.normal.x>0?t.max.x:t.min.x,Ro.y=s.normal.y>0?t.max.y:t.min.y,Ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ls extends Fe{constructor(t,e,n,s,r,o,a,h,l){super(t,e,n,s,r,o,a,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class r0 extends Fe{constructor(t,e,n=es,s,r,o,a=Ue,h=Ue,l,c=Wr,u=1){if(c!==Wr&&c!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,h,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class da extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],h=[],l=new I,c=new ct;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class kn extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};const l=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function M(){const v=new I,b=new I;let T=0;const A=(e-t)/n;for(let R=0;R<=r;R++){const y=[],S=R/r,C=S*(e-t)+t;for(let U=0;U<=s;U++){const z=U/s,H=z*h+a,X=Math.sin(H),L=Math.cos(H);b.x=C*X,b.y=-S*n+m,b.z=C*L,u.push(b.x,b.y,b.z),v.set(X,A,L).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-S),y.push(g++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const S=_[y][R],C=_[y+1][R],U=_[y+1][R+1],z=_[y][R+1];(t>0||y!==0)&&(c.push(S,C,z),T+=3),(e>0||y!==r-1)&&(c.push(C,U,z),T+=3)}l.addGroup(p,T,0),p+=T}function x(v){const b=g,T=new ct,A=new I;let R=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const C=g;for(let U=0;U<=s;U++){const H=U/s*h+a,X=Math.cos(H),L=Math.sin(H);A.x=y*L,A.y=m*S,A.z=y*X,u.push(A.x,A.y,A.z),d.push(0,S,0),T.x=X*.5+.5,T.y=L*.5*S+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){const z=b+U,H=C+U;v===!0?c.push(H,H+1,z):c.push(H+1,H,z),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pa extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),c(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new I,v=new I,b=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],v),f(e[T+2],b),h(x,v,b,M)}function h(M,x,v,b){const T=b+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const y=M.clone().lerp(v,R/T),S=x.clone().lerp(v,R/T),C=T-R;for(let U=0;U<=C;U++)U===0&&R===T?A[R][U]=y:A[R][U]=y.clone().lerp(S,U/C)}for(let R=0;R<T;R++)for(let y=0;y<2*(T-R)-1;y++){const S=Math.floor(y/2);y%2===0?(d(A[R][S+1]),d(A[R+1][S]),d(A[R][S])):(d(A[R][S+1]),d(A[R+1][S+1]),d(A[R+1][S]))}}function l(M){const x=new I;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function c(){const M=new I;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=m(M)/2/Math.PI+.5,b=p(M)/Math.PI+.5;o.push(v,1-b)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const x=o[M+0],v=o[M+2],b=o[M+4],T=Math.max(x,v,b),A=Math.min(x,v,b);T>.9&&A<.1&&(x<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const M=new I,x=new I,v=new I,b=new I,T=new ct,A=new ct,R=new ct;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),b.copy(M).add(x).add(v).divideScalar(3);const C=m(b);_(T,S+0,M,C),_(A,S+2,x,C),_(R,S+4,v,C)}}function _(M,x,v,b){b<0&&M.x===1&&(o[x]=M.x-1),v.x===0&&v.z===0&&(o[x]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.vertices,t.indices,t.radius,t.details)}}class Nc extends pa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Nc(t.radius,t.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,h=r-1,l;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);const c=n[s],d=n[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),h=e||(o.isVector2?new ct:new I);return h.copy(a).sub(o).normalize(),h}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,h=new le;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Xt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fc extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let h=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=h-this.aX,f=l-this.aY;h=d*c-f*u+this.aX,l=d*u+f*c+this.aY}return n.set(h,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cd extends Fc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Oc(){let i=0,t=0,e=0,n=0;function s(r,o,a,h){i=r,t=a,e=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,l){s(o,a,l*(a-r),l*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,l,c,u){let d=(o-r)/l-(a-r)/(l+c)+(a-o)/c,f=(a-o)/c-(h-o)/(c+u)+(h-a)/u;d*=c,f*=c,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Co=new I,Qa=new Oc,tl=new Oc,el=new Oc;class zc extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let l,c;this.closed||a>0?l=s[(a-1)%r]:(Co.subVectors(s[0],s[1]).add(s[0]),l=Co);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Co.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Co),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Qa.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,g,_,m),tl.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,g,_,m),el.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),tl.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),el.initCatmullRom(l.z,u.z,d.z,c.z,this.tension));return n.set(Qa.calc(h),tl.calc(h),el.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Oh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,h=i*a;return(2*e-2*n+r+o)*h+(-3*e+3*n-2*r-o)*a+r*i+e}function Pd(i,t){const e=1-i;return e*e*t}function Ld(i,t){return 2*(1-i)*i*t}function Id(i,t){return i*i*t}function Or(i,t,e,n){return Pd(i,t)+Ld(i,e)+Id(i,n)}function Dd(i,t){const e=1-i;return e*e*e*t}function Ud(i,t){const e=1-i;return 3*e*e*i*t}function Nd(i,t){return 3*(1-i)*i*i*t}function Fd(i,t){return i*i*i*t}function zr(i,t,e,n,s){return Dd(i,t)+Ud(i,e)+Nd(i,n)+Fd(i,s)}class o0 extends Wn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Od extends Wn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y),zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class a0 extends Wn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends Wn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class l0 extends Wn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c0 extends Wn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class h0 extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],l=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Oh(a,h.x,l.x,c.x,u.x),Oh(a,h.y,l.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var nc=Object.freeze({__proto__:null,ArcCurve:Cd,CatmullRomCurve3:zc,CubicBezierCurve:o0,CubicBezierCurve3:Od,EllipseCurve:Fc,LineCurve:a0,LineCurve3:zd,QuadraticBezierCurve:l0,QuadraticBezierCurve3:c0,SplineCurve:h0});class Bd extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],h=a.getLength(),l=h===0?0:1-o/h;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,h=o.getPoints(a);for(let l=0;l<h.length;l++){const c=h[l];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new nc[s.type]().fromJSON(s))}return this}}class zh extends Bd{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new a0(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new l0(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new o0(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new h0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+a,e+h,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,h){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,s,r,o,a,h),this}absellipse(t,e,n,s,r,o,a,h){const l=new Fc(t,e,n,s,r,o,a,h);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bc extends zh{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new zh().fromJSON(s))}return this}}function kd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=u0(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,h,l;if(n&&(r=Xd(i,t,r,e)),i.length>80*e){a=1/0,h=1/0;let c=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=i[d],g=i[d+1];f<a&&(a=f),g<h&&(h=g),f>c&&(c=f),g>u&&(u=g)}l=Math.max(c-a,u-h),l=l!==0?32767/l:0}return Yr(r,o,e,a,h,l,0),o}function u0(i,t,e,n,s){let r;if(s===np(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bh(o/n|0,i[o],i[o+1],r);return r&&er(r,r.next)&&(Kr(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(er(e,e.next)||ye(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const h=i.prev,l=i.next;if(r?Gd(i,n,s,r):Hd(i)){t.push(h.i,i.i,l.i),Kr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Vd(is(i),t),Yr(i,t,e,n,s,r,2)):o===2&&Wd(i,t,e,n,s,r):Yr(is(i),t,e,n,s,r,1);break}}}function Hd(i){const t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,h=e.y,l=n.y,c=Math.min(s,r,o),u=Math.min(a,h,l),d=Math.max(s,r,o),f=Math.max(a,h,l);let g=n.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=f&&Ir(s,a,r,h,o,l,g.x,g.y)&&ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ye(s,r,o)>=0)return!1;const a=s.x,h=r.x,l=o.x,c=s.y,u=r.y,d=o.y,f=Math.min(a,h,l),g=Math.min(c,u,d),_=Math.max(a,h,l),m=Math.max(c,u,d),p=ic(f,g,t,e,n),M=ic(_,m,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ir(a,c,h,u,l,d,x.x,x.y)&&ye(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ir(a,c,h,u,l,d,v.x,v.y)&&ye(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ir(a,c,h,u,l,d,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ir(a,c,h,u,l,d,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Vd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!er(n,s)&&d0(n,e,e.next,s)&&Zr(n,s)&&Zr(s,n)&&(t.push(n.i,e.i,s.i),Kr(e),Kr(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function Wd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qd(o,a)){let h=p0(o,a);o=is(o,o.next),h=is(h,h.next),Yr(o,t,e,n,s,r,0),Yr(h,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,h=r<o-1?t[r+1]*n:i.length,l=u0(i,a,h,n,!1);l===l.next&&(l.steiner=!0),s.push(jd(l))}s.sort(qd);for(let r=0;r<s.length;r++)e=Yd(s[r],e);return e}function qd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Yd(i,t){const e=Zd(i,t);if(!e)return t;const n=p0(e,i);return is(n,n.next),is(e,e.next)}function Zd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(er(i,e))return e;do{if(er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,h=o.x,l=o.y;let c=1/0;e=o;do{if(n>=e.x&&e.x>=h&&n!==e.x&&f0(s<l?n:r,s,h,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Zr(e,i)&&(u<c||u===c&&(e.x>o.x||e.x===o.x&&Kd(o,e)))&&(o=e,c=u)}e=e.next}while(e!==a);return o}function Kd(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function Jd(i,t,e,n){let s=i;do s.z===0&&(s.z=ic(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$d(s)}function $d(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let h=e;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ic(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function f0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ir(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&f0(i,t,e,n,s,r,o,a)}function Qd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!tp(i,t)&&(Zr(i,t)&&Zr(t,i)&&ep(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||er(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function er(i,t){return i.x===t.x&&i.y===t.y}function d0(i,t,e,n){const s=Lo(ye(i,t,e)),r=Lo(ye(i,t,n)),o=Lo(ye(e,n,i)),a=Lo(ye(e,n,t));return!!(s!==r&&o!==a||s===0&&Po(i,e,t)||r===0&&Po(i,n,t)||o===0&&Po(e,i,n)||a===0&&Po(e,t,n))}function Po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lo(i){return i>0?1:i<0?-1:0}function tp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&d0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zr(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function ep(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function p0(i,t){const e=sc(i.i,i.x,i.y),n=sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bh(i,t,e,n){const s=sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function np(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ip{static triangulate(t,e,n=2){return kd(t,e,n)}}class Vs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Vs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];kh(t),Hh(n,t);let o=t.length;e.forEach(kh);for(let h=0;h<e.length;h++)s.push(o),o+=e[h].length,Hh(n,e[h]);const a=ip.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}}function kh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ma extends pa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ma(t.radius,t.detail)}}class kc extends Te{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xt(s,0,Math.PI*2);const r=[],o=[],a=[],h=[],l=[],c=1/e,u=new I,d=new ct,f=new I,g=new I,_=new I;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),h.push(f.x,f.y,f.z);break;case t.length-1:h.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),h.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){const x=n+M*c*s,v=Math.sin(x),b=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*b,o.push(u.x,u.y,u.z),d.x=M/e,d.y=T/(t.length-1),a.push(d.x,d.y);const A=h[3*T+0]*v,R=h[3*T+1],y=h[3*T+0]*b;l.push(A,R,y)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const v=x+M*t.length,b=v,T=v+t.length,A=v+t.length+1,R=v+1;r.push(b,T,R),r.push(A,R,T)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kc(t.points,t.segments,t.phiStart,t.phiLength)}}class ai extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),l=a+1,c=h+1,u=t/a,d=e/h,f=[],g=[],_=[],m=[];for(let p=0;p<c;p++){const M=p*d-o;for(let x=0;x<l;x++){const v=x*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(x/a),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let M=0;M<a;M++){const x=M+l*p,v=M+l*(p+1),b=M+1+l*(p+1),T=M+1+l*p;f.push(x,v,T),f.push(v,b,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.width,t.height,t.widthSegments,t.heightSegments)}}class ga extends Te{constructor(t=new Bc([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,h=0;if(Array.isArray(t)===!1)l(t);else for(let c=0;c<t.length;c++)l(t[c]),this.addGroup(a,h,c),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function l(c){const u=s.length/3,d=c.extractPoints(e);let f=d.shape;const g=d.holes;Vs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];Vs.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=Vs.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],x=M[0]+u,v=M[1]+u,b=M[2]+u;n.push(x,v,b),h+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return sp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new ga(n,t.curveSegments)}}function sp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class cs extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let l=0;const c=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&h===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){const T=b/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+v,1-x),M.push(l++)}c.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=c[p][M+1],v=c[p][M],b=c[p+1][M],T=c[p+1][M+1];(p!==0||o>0)&&f.push(x,v,T),(p!==n-1||h<Math.PI)&&f.push(v,b,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dr extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],h=[],l=[],c=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(u,c).normalize(),h.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _a extends Te{constructor(t=new c0(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,h=new I,l=new ct;let c=new I;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),M(),p()}function m(x){c=t.getPointAt(x/e,c);const v=o.normals[x],b=o.binormals[x];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,R=Math.sin(A),y=-Math.cos(A);h.x=y*v.x+R*b.x,h.y=y*v.y+R*b.y,h.z=y*v.z+R*b.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=c.x+n*h.x,a.y=c.y+n*h.y,a.z=c.z+n*h.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const b=(s+1)*(x-1)+(v-1),T=(s+1)*x+(v-1),A=(s+1)*x+v,R=(s+1)*(x-1)+v;g.push(b,T,R),g.push(T,A,R)}}function M(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _a(new nc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class he extends fr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rp extends fr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class op extends fr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const nl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class ap{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,h;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){const u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const lp=new ap;class Hc{constructor(t){this.manager=t!==void 0?t:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ls=new WeakMap;class cp extends Hc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=nl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ls.get(o);u===void 0&&(u=[],Ls.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=qr("img");function h(){c(),e&&e(this);const u=Ls.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Ls.delete(this),r.manager.itemEnd(t)}function l(u){c(),s&&s(u),nl.remove(`image:${t}`);const d=Ls.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Ls.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",h,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",h,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),nl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class hp extends Hc{constructor(t){super(t)}load(t,e,n,s){const r=new Fe,o=new cp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Gc extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class up extends Gc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const il=new le,Gh=new I,Vh=new I;class m0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uc,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fp extends m0{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Qs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Vc extends Gc{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Wh=new le,Tr=new I,sl=new I;class dp extends m0{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Tr),sl.copy(n.position),sl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(sl),n.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh,n.coordinateSystem,n.reversedDepth)}}class Pi extends Gc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class pp extends t0{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,h=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mp extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Xh(i,t,e,n){const s=gp(n);switch(e){case Hu:return i*t;case wc:return i*t/s.components*s.byteLength;case Tc:return i*t/s.components*s.byteLength;case Vu:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Il:return Math.max(i,16)*Math.max(t,8)/4;case Cl:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Dl:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Jl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wu:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gp(i){switch(i){case Hn:case zu:return{byteLength:1,components:1};case Gr:case Bu:case no:return{byteLength:2,components:1};case Ec:case bc:return{byteLength:2,components:4};case es:case Sc:case Fn:return{byteLength:4,components:1};case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function g0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _p(i){const t=new WeakMap;function e(a,h){const l=a.array,c=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,l,c),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,h,l){const c=h.array,u=h.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(l,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,_m=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n1=`float getShadowMask() {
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
}`,i1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o1=`#ifdef USE_SKINNING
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
#endif`,a1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v1=`uniform sampler2D t2D;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,b1=`#if DEPTH_PACKING == 3200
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
}`,w1=`#define DISTANCE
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
}`,T1=`#define DISTANCE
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`uniform float scale;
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
}`,P1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,I1=`uniform vec3 diffuse;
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
}`,D1=`#define LAMBERT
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
}`,U1=`#define LAMBERT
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
}`,N1=`#define MATCAP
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
}`,F1=`#define MATCAP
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
}`,O1=`#define NORMAL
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
}`,z1=`#define NORMAL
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
}`,B1=`#define PHONG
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
}`,k1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,V1=`#define TOON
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
}`,W1=`#define TOON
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
}`,X1=`uniform float size;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,Z1=`uniform vec3 color;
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
}`,K1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:vp,alphahash_pars_fragment:xp,alphamap_fragment:Mp,alphamap_pars_fragment:yp,alphatest_fragment:Sp,alphatest_pars_fragment:Ep,aomap_fragment:bp,aomap_pars_fragment:wp,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Pp,iridescence_fragment:Lp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:zp,color_pars_vertex:Bp,color_vertex:kp,common:Hp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:Zp,colorspace_pars_fragment:Kp,envmap_fragment:Jp,envmap_common_pars_fragment:$p,envmap_pars_fragment:jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:_m,lights_fragment_maps:vm,lights_fragment_end:xm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Em,map_fragment:bm,map_pars_fragment:wm,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Lm,morphnormal_vertex:Im,morphtarget_pars_vertex:Dm,morphtarget_vertex:Um,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:zm,normal_vertex:Bm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:Km,dithering_pars_fragment:Jm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:t1,shadowmap_vertex:e1,shadowmask_pars_fragment:n1,skinbase_vertex:i1,skinning_pars_vertex:s1,skinning_vertex:r1,skinnormal_vertex:o1,specularmap_fragment:a1,specularmap_pars_fragment:l1,tonemapping_fragment:c1,tonemapping_pars_fragment:h1,transmission_fragment:u1,transmission_pars_fragment:f1,uv_pars_fragment:d1,uv_pars_vertex:p1,uv_vertex:m1,worldpos_vertex:g1,background_vert:_1,background_frag:v1,backgroundCube_vert:x1,backgroundCube_frag:M1,cube_vert:y1,cube_frag:S1,depth_vert:E1,depth_frag:b1,distanceRGBA_vert:w1,distanceRGBA_frag:T1,equirect_vert:A1,equirect_frag:R1,linedashed_vert:C1,linedashed_frag:P1,meshbasic_vert:L1,meshbasic_frag:I1,meshlambert_vert:D1,meshlambert_frag:U1,meshmatcap_vert:N1,meshmatcap_frag:F1,meshnormal_vert:O1,meshnormal_frag:z1,meshphong_vert:B1,meshphong_frag:k1,meshphysical_vert:H1,meshphysical_frag:G1,meshtoon_vert:V1,meshtoon_frag:W1,points_vert:X1,points_frag:q1,shadow_vert:Y1,shadow_frag:Z1,sprite_vert:K1,sprite_frag:J1},ut={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Un={basic:{uniforms:We([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:We([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new kt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:We([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:We([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:We([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new kt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:We([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:We([ut.points,ut.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:We([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:We([ut.common,ut.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:We([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:We([ut.sprite,ut.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:We([ut.common,ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:We([ut.lights,ut.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Un.physical={uniforms:We([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Io={r:0,b:0,g:0},ki=new An,$1=new le;function j1(i,t,e,n,s,r,o){const a=new kt(0);let h=r===!0?0:1,l,c,u=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const b=g(x);b===null?p(a,h):b&&b.isColor&&(p(b,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const b=g(v);b&&(b.isCubeTexture||b.mapping===fa)?(c===void 0&&(c=new Bt(new li(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:tr(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ki.copy(v.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(ki)),c.material.toneMapped=$t.getTransfer(b.colorSpace)!==oe,(u!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Bt(new ai(2,2),new Gn({name:"BackgroundMaterial",uniforms:tr(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=$t.getTransfer(b.colorSpace)!==oe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Io,Qu(i)),n.buffers.color.setClear(Io.r,Io.g,Io.b,v,o)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),h=v,p(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(x){h=x,p(a,h)},render:_,addToRenderList:m,dispose:M}}function Q1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(S,C,U,z,H){let X=!1;const L=u(z,U,C);r!==L&&(r=L,l(r.object)),X=f(S,z,U,H),X&&g(S,z,U,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(S,C,U,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function h(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function c(S){return i.deleteVertexArray(S)}function u(S,C,U){const z=U.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let X=H[C.id];X===void 0&&(X={},H[C.id]=X);let L=X[z];return L===void 0&&(L=d(h()),X[z]=L),L}function d(S){const C=[],U=[],z=[];for(let H=0;H<e;H++)C[H]=0,U[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,C,U,z){const H=r.attributes,X=C.attributes;let L=0;const N=U.getAttributes();for(const F in N)if(N[F].location>=0){const q=H[F];let Q=X[F];if(Q===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;L++}return r.attributesNum!==L||r.index!==z}function g(S,C,U,z){const H={},X=C.attributes;let L=0;const N=U.getAttributes();for(const F in N)if(N[F].location>=0){let q=X[F];q===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));const Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),H[F]=Q,L++}r.attributes=H,r.attributesNum=L,r.index=z}function _(){const S=r.newAttributes;for(let C=0,U=S.length;C<U;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const U=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;U[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),H[S]!==C&&(i.vertexAttribDivisor(S,C),H[S]=C)}function M(){const S=r.newAttributes,C=r.enabledAttributes;for(let U=0,z=C.length;U<z;U++)C[U]!==S[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function x(S,C,U,z,H,X,L){L===!0?i.vertexAttribIPointer(S,C,U,H,X):i.vertexAttribPointer(S,C,U,z,H,X)}function v(S,C,U,z){_();const H=z.attributes,X=U.getAttributes(),L=C.defaultAttributeValues;for(const N in X){const F=X[N];if(F.location>=0){let $=H[N];if($===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const q=$.normalized,Q=$.itemSize,nt=t.get($);if(nt===void 0)continue;const It=nt.buffer,bt=nt.type,Z=nt.bytesPerElement,ht=bt===i.INT||bt===i.UNSIGNED_INT||$.gpuType===Sc;if($.isInterleavedBufferAttribute){const ot=$.data,Tt=ot.stride,At=$.offset;if(ot.isInstancedInterleavedBuffer){for(let Ft=0;Ft<F.locationSize;Ft++)p(F.location+Ft,ot.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<F.locationSize;Ft++)m(F.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Ft=0;Ft<F.locationSize;Ft++)x(F.location+Ft,Q/F.locationSize,bt,q,Tt*Z,(At+Q/F.locationSize*Ft)*Z,ht)}else{if($.isInstancedBufferAttribute){for(let ot=0;ot<F.locationSize;ot++)p(F.location+ot,$.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ot=0;ot<F.locationSize;ot++)m(F.location+ot);i.bindBuffer(i.ARRAY_BUFFER,It);for(let ot=0;ot<F.locationSize;ot++)x(F.location+ot,Q/F.locationSize,bt,q,Q*Z,Q/F.locationSize*ot*Z,ht)}}else if(L!==void 0){const q=L[N];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(F.location,q);break;case 3:i.vertexAttrib3fv(F.location,q);break;case 4:i.vertexAttrib4fv(F.location,q);break;default:i.vertexAttrib1fv(F.location,q)}}}}M()}function b(){R();for(const S in n){const C=n[S];for(const U in C){const z=C[U];for(const H in z)c(z[H].object),delete z[H];delete C[U]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const U in C){const z=C[U];for(const H in z)c(z[H].object),delete z[H];delete C[U]}delete n[S.id]}function A(S){for(const C in n){const U=n[C];if(U[S.id]===void 0)continue;const z=U[S.id];for(const H in z)c(z[H].object),delete z[H];delete U[S.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function tg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}function h(l,c,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,c,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===no&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!R)}function h(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:b,maxSamples:T}}function ng(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Vi,a=new Gt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):l();else{const M=r?0:n,x=M*4;let v=p.clippingState||null;h.value=v,v=c(g,d,x,f);for(let b=0;b!==x;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=h.value,g!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function ig(i){let t=new WeakMap;function e(o,a){return a===Tl?o.mapping=Ks:a===Al&&(o.mapping=Js),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tl||a===Al)if(t.has(o)){const h=t.get(o).texture;return e(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const l=new yd(h.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Bs=4,qh=[.125,.215,.35,.446,.526,.582],Zi=20,rl=new pp,Yh=new kt;let ol=null,al=0,ll=0,cl=!1;const Wi=(1+Math.sqrt(5))/2,Is=1/Wi,Zh=[new I(-Wi,Is,0),new I(Wi,Is,0),new I(-Is,0,Wi),new I(Is,0,Wi),new I(0,Wi,-Is),new I(0,Wi,Is),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],sg=new I;class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=sg}=r;ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,n,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ol,al,ll),this._renderer.xr.enabled=cl,t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:no,format:wn,colorSpace:js,depthBuffer:!1},s=Jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=og(r,t,e)}return s}_compileMaterial(t){const e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,rl)}_sceneToCubeUV(t,e,n,s,r){const h=new Je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Yh),u.toneMapping=Ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Rn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new Bt(new li,_);let p=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(Yh),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(h.up.set(0,l[x],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+c[x],r.y,r.z)):v===1?(h.up.set(0,0,l[x]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+c[x],r.z)):(h.up.set(0,l[x],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+c[x]));const b=this._cubeSize;Do(s,v*b,x>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(m,h),u.render(t,h)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ks||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const h=this._cubeSize;Do(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,rl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zh[(s-r-1)%Zh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const h=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new Bt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),_=r/g,m=isFinite(r)?1+Math.floor(c*_):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const p=[];let M=0;for(let A=0;A<Zi;++A){const R=A/_,y=Math.exp(-R*R/2);p.push(y),A===0?M+=y:A<m&&(M+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[s],b=3*v*(s>x-Bs?s-x+Bs:0),T=4*(this._cubeSize-v);Do(e,b,T,3*v,2*v),h.setRenderTarget(e),h.render(u,rl)}}function rg(i){const t=[],e=[],n=[];let s=i;const r=i-Bs+1+qh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let h=1/a;o>i-Bs?h=qh[o-i+Bs-1]:o===0&&(h=0),n.push(h);const l=1/(a-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,R=T>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(y,_*g*T),x.set(d,m*g*T);const S=[T,T,T,T,T,T];v.set(S,p*g*T)}const b=new Te;b.setAttribute("position",new qe(M,_)),b.setAttribute("uv",new qe(x,m)),b.setAttribute("faceIndex",new qe(v,p)),t.push(b),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jh(i,t,e){const n=new ns(i,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function og(i,t,e){const n=new Float32Array(Zi),s=new I(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function $h(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function jh(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function ag(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const h=a.mapping,l=h===Tl||h===Al,c=h===Ks||h===Js;if(l||c){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Kh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new Kh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let h=0;const l=6;for(let c=0;c<l;c++)a[c]!==void 0&&h++;return h===l}function r(a){const h=a.target;h.removeEventListener("dispose",r);const l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cg(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function h(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){const b=M[x+0],T=M[x+1],A=M[x+2];d.push(b,T,T,A,A,b)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const b=x+0,T=x+1,A=x+2;d.push(b,T,T,A,A,b)}}else return;const m=new(Yu(d)?ju:$u)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function c(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:h,getWireframeAttribute:c}}function hg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function h(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function ug(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fg(i,t,e){const n=new WeakMap,s=new ae;function r(o,a,h){const l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let b=a.attributes.position.count*v,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const A=new Float32Array(b*T*4*u),R=new Zu(A,b,T,u);R.type=Fn,R.needsUpdate=!0;const y=v*4;for(let C=0;C<u;C++){const U=p[C],z=M[C],H=x[C],X=b*T*4*C;for(let L=0;L<U.count;L++){const N=L*y;g===!0&&(s.fromBufferAttribute(U,L),A[X+N+0]=s.x,A[X+N+1]=s.y,A[X+N+2]=s.z,A[X+N+3]=0),_===!0&&(s.fromBufferAttribute(z,L),A[X+N+4]=s.x,A[X+N+5]=s.y,A[X+N+6]=s.z,A[X+N+7]=0),m===!0&&(s.fromBufferAttribute(H,L),A[X+N+8]=s.x,A[X+N+9]=s.y,A[X+N+10]=s.z,A[X+N+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ct(b,T)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function dg(i,t,e,n){let s=new WeakMap;function r(h){const l=n.render.frame,c=h.geometry,u=t.get(h,c);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==l&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){const d=h.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(h){const l=h.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const _0=new Fe,Qh=new r0(1,1),v0=new Zu,x0=new id,M0=new e0,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function pr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function va(i,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function vg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),Le(e,n)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),Le(e,n)}}function Mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),Le(e,n)}}function yg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function wg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qh.compareFunction=qu,r=Qh):r=_0,e.setTexture2D(t||r,s)}function Pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||x0,s)}function Lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||M0,s)}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||v0,s)}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return vg;case 35675:return xg;case 35676:return Mg;case 5124:case 35670:return yg;case 35667:case 35671:return Sg;case 35668:case 35672:return Eg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Ug(i,t){i.uniform1fv(this.addr,t)}function Ng(i,t){const e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function Fg(i,t){const e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function Og(i,t){const e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function zg(i,t){const e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bg(i,t){const e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kg(i,t){const e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hg(i,t){i.uniform1iv(this.addr,t)}function Gg(i,t){i.uniform2iv(this.addr,t)}function Vg(i,t){i.uniform3iv(this.addr,t)}function Wg(i,t){i.uniform4iv(this.addr,t)}function Xg(i,t){i.uniform1uiv(this.addr,t)}function qg(i,t){i.uniform2uiv(this.addr,t)}function Yg(i,t){i.uniform3uiv(this.addr,t)}function Zg(i,t){i.uniform4uiv(this.addr,t)}function Kg(i,t,e){const n=this.cache,s=t.length,r=va(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_0,r[o])}function Jg(i,t,e){const n=this.cache,s=t.length,r=va(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||x0,r[o])}function $g(i,t,e){const n=this.cache,s=t.length,r=va(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||M0,r[o])}function jg(i,t,e){const n=this.cache,s=t.length,r=va(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||v0,r[o])}function Qg(i){switch(i){case 5126:return Ug;case 35664:return Ng;case 35665:return Fg;case 35666:return Og;case 35674:return zg;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return jg}}class t2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dg(e.type)}}class e2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}}class n2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const hl=/(\w+)(\])?(\[|\.)?/g;function ru(i,t){i.seq.push(t),i.map[t.id]=t}function i2(i,t,e){const n=i.name,s=n.length;for(hl.lastIndex=0;;){const r=hl.exec(n),o=hl.lastIndex;let a=r[1];const h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){ru(e,l===void 0?new t2(a,i,t):new e2(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new n2(a),ru(e,u)),e=u}}}class $o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);i2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function ou(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const s2=37297;let r2=0;function o2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const au=new Gt;function a2(i){$t._getMatrix(au,$t.workingColorSpace,i);const t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+o2(i.getShaderSource(t),a)}else return r}function l2(i,t){const e=a2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c2(i,t){let e;switch(t){case _f:e="Linear";break;case vf:e="Reinhard";break;case xf:e="Cineon";break;case Fu:e="ACESFilmic";break;case yf:e="AgX";break;case Sf:e="Neutral";break;case Mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Uo=new I;function h2(){$t.getLuminanceCoefficients(Uo);const i=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function f2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Dr(i){return i!==""}function cu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(p2,g2)}const m2=new Map;function g2(i,t){let e=Vt[t];if(e===void 0){const n=m2.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rc(e)}const _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(_2,v2)}function v2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function x2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===K0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function M2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ks:case Js:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Js:t="ENVMAP_MODE_REFRACTION";break}return t}function S2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nu:t="ENVMAP_BLENDING_MULTIPLY";break;case mf:t="ENVMAP_BLENDING_MIX";break;case gf:t="ENVMAP_BLENDING_ADD";break}return t}function E2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function b2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const h=x2(e),l=M2(e),c=y2(e),u=S2(e),d=E2(e),f=u2(e),g=f2(r),_=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(m=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?c2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,l2("linearToOutputTexel",e.outputColorSpace),h2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=rc(o),o=cu(o,e),o=hu(o,e),a=rc(a),a=cu(a,e),a=hu(a,e),o=uu(o),a=uu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,v=M+p+a,b=ou(s,s.VERTEX_SHADER,x),T=ou(s,s.FRAGMENT_SHADER,v);s.attachShader(_,b),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(T)||"",X=U.trim(),L=z.trim(),N=H.trim();let F=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,T);else{const q=lu(s,b,"vertex"),Q=lu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+q+`
`+Q)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(L===""||N==="")&&($=!1);$&&(C.diagnostics={runnable:F,programLog:X,vertexShader:{log:L,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(b),s.deleteShader(T),R=new $o(s,_),y=d2(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,s2)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}let w2=0;class T2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new A2(t),e.set(t,n)),n}}class A2{constructor(t){this.id=w2++,this.code=t,this.usedTimes=0}}function R2(i,t,e,n,s,r,o){const a=new Ku,h=new T2,l=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,C,U,z){const H=U.fog,X=z.geometry,L=y.isMeshStandardMaterial?U.environment:null,N=(y.isMeshStandardMaterial?e:t).get(y.envMap||L),F=N&&N.mapping===fa?N.image.height:null,$=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Q=q!==void 0?q.length:0;let nt=0;X.morphAttributes.position!==void 0&&(nt=1),X.morphAttributes.normal!==void 0&&(nt=2),X.morphAttributes.color!==void 0&&(nt=3);let It,bt,Z,ht;if($){const ee=Un[$];It=ee.vertexShader,bt=ee.fragmentShader}else It=y.vertexShader,bt=y.fragmentShader,h.update(y),Z=h.getVertexShaderID(y),ht=h.getFragmentShaderID(y);const ot=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),At=z.isInstancedMesh===!0,Ft=z.isBatchedMesh===!0,Ee=!!y.map,Kt=!!y.matcap,D=!!N,ue=!!y.aoMap,Ct=!!y.lightMap,jt=!!y.bumpMap,wt=!!y.normalMap,ge=!!y.displacementMap,_t=!!y.emissiveMap,Wt=!!y.metalnessMap,Ie=!!y.roughnessMap,be=y.anisotropy>0,P=y.clearcoat>0,E=y.dispersion>0,G=y.iridescence>0,K=y.sheen>0,tt=y.transmission>0,Y=be&&!!y.anisotropyMap,Et=P&&!!y.clearcoatMap,at=P&&!!y.clearcoatNormalMap,Mt=P&&!!y.clearcoatRoughnessMap,yt=G&&!!y.iridescenceMap,st=G&&!!y.iridescenceThicknessMap,pt=K&&!!y.sheenColorMap,Dt=K&&!!y.sheenRoughnessMap,St=!!y.specularMap,ft=!!y.specularColorMap,Ht=!!y.specularIntensityMap,O=tt&&!!y.transmissionMap,rt=tt&&!!y.thicknessMap,lt=!!y.gradientMap,gt=!!y.alphaMap,et=y.alphaTest>0,j=!!y.alphaHash,xt=!!y.extensions;let Ot=Ci;y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const fe={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:bt,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:ht,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&z._colorsTexture!==null,instancing:At,instancingColor:At&&z.instanceColor!==null,instancingMorph:At&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:js,alphaToCoverage:!!y.alphaToCoverage,map:Ee,matcap:Kt,envMap:D,envMapMode:D&&N.mapping,envMapCubeUVHeight:F,aoMap:ue,lightMap:Ct,bumpMap:jt,normalMap:wt,displacementMap:d&&ge,emissiveMap:_t,normalMapObjectSpace:wt&&y.normalMapType===Tf,normalMapTangentSpace:wt&&y.normalMapType===Xu,metalnessMap:Wt,roughnessMap:Ie,anisotropy:be,anisotropyMap:Y,clearcoat:P,clearcoatMap:Et,clearcoatNormalMap:at,clearcoatRoughnessMap:Mt,dispersion:E,iridescence:G,iridescenceMap:yt,iridescenceThicknessMap:st,sheen:K,sheenColorMap:pt,sheenRoughnessMap:Dt,specularMap:St,specularColorMap:ft,specularIntensityMap:Ht,transmission:tt,transmissionMap:O,thicknessMap:rt,gradientMap:lt,opaque:y.transparent===!1&&y.blending===ks&&y.alphaToCoverage===!1,alphaMap:gt,alphaTest:et,alphaHash:j,combine:y.combine,mapUv:Ee&&_(y.map.channel),aoMapUv:ue&&_(y.aoMap.channel),lightMapUv:Ct&&_(y.lightMap.channel),bumpMapUv:jt&&_(y.bumpMap.channel),normalMapUv:wt&&_(y.normalMap.channel),displacementMapUv:ge&&_(y.displacementMap.channel),emissiveMapUv:_t&&_(y.emissiveMap.channel),metalnessMapUv:Wt&&_(y.metalnessMap.channel),roughnessMapUv:Ie&&_(y.roughnessMap.channel),anisotropyMapUv:Y&&_(y.anisotropyMap.channel),clearcoatMapUv:Et&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:st&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&_(y.sheenRoughnessMap.channel),specularMapUv:St&&_(y.specularMap.channel),specularColorMapUv:ft&&_(y.specularColorMap.channel),specularIntensityMapUv:Ht&&_(y.specularIntensityMap.channel),transmissionMapUv:O&&_(y.transmissionMap.channel),thicknessMapUv:rt&&_(y.thicknessMap.channel),alphaMapUv:gt&&_(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(wt||be),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Ee||gt),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&$t.getTransfer(y.map.colorSpace)===oe,decodeVideoTextureEmissive:_t&&y.emissiveMap.isVideoTexture===!0&&$t.getTransfer(y.emissiveMap.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===Xe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&y.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(M(S,y),x(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=g[y.type];let C;if(S){const U=Un[S];C=_d.clone(U.uniforms)}else C=y.uniforms;return C}function b(y,S){let C;for(let U=0,z=c.length;U<z;U++){const H=c[U];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new b2(i,S,y,r),c.push(C)),C}function T(y){if(--y.usedTimes===0){const S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),y.destroy()}}function A(y){h.remove(y)}function R(){h.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:R}}function C2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function P2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function h(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||P2),n.length>1&&n.sort(d||du),s.length>1&&s.sort(d||du)}function c(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:c,sort:l}}function L2(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new pu,i.set(n,[o])):s>=r.length?(o=new pu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new kt};break;case"SpotLight":e={position:new I,direction:new I,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function D2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let U2=0;function N2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function F2(i){const t=new I2,e=D2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new le,o=new le;function a(l){let c=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,x=0,v=0,b=0,T=0,A=0;l.sort(N2);for(let y=0,S=l.length;y<S;y++){const C=l[y],U=C.color,z=C.intensity,H=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=U.r*z,u+=U.g*z,d+=U.b*z;else if(C.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(C.sh.coefficients[L],z);A++}else if(C.isDirectionalLight){const L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const N=C.shadow,F=e.get(C);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=L,f++}else if(C.isSpotLight){const L=t.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(U).multiplyScalar(z),L.distance=H,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,n.spot[_]=L;const N=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,N.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=N.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=X,v++}_++}else if(C.isRectAreaLight){const L=t.get(C);L.color.copy(U).multiplyScalar(z),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=L,m++}else if(C.isPointLight){const L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){const N=C.shadow,F=e.get(C);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,F.shadowCameraNear=N.camera.near,F.shadowCameraFar=N.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=L,g++}else if(C.isHemisphereLight){const L=t.get(C);L.skyColor.copy(C.color).multiplyScalar(z),L.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==b||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=b,R.numLightProbes=A,n.version=U2++)}function h(l,c){let u=0,d=0,f=0,g=0,_=0;const m=c.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const x=l[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:h,state:n}}function mu(i){const t=new F2(i),e=[],n=[];function s(c){l.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function h(c){t.setupView(e,c)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function O2(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new mu(i),t.set(s,[a])):r>=o.length?(a=new mu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B2=`uniform sampler2D shadow_pass;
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
}`;function k2(i,t,e){let n=new Uc;const s=new ct,r=new ct,o=new ae,a=new rp({depthPacking:wf}),h=new op,l={},c=e.maxTextureSize,u={[Ii]:Xe,[Xe]:Ii,[ke]:ke},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:z2,fragmentShader:B2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Bt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uu;let p=this.type;this.render=function(T,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ri),U.buffers.depth.getReversed()?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=p!==Qn&&this.type===Qn,H=p===Qn&&this.type!==Qn;for(let X=0,L=T.length;X<L;X++){const N=T[X],F=N.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const $=F.getFrameExtents();if(s.multiply($),r.copy(F.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/$.x),s.x=r.x*$.x,F.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/$.y),s.y=r.y*$.y,F.mapSize.y=r.y)),F.map===null||z===!0||H===!0){const Q=this.type!==Qn?{minFilter:Ue,magFilter:Ue}:{};F.map!==null&&F.map.dispose(),F.map=new ns(s.x,s.y,Q),F.map.texture.name=N.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const q=F.getViewportCount();for(let Q=0;Q<q;Q++){const nt=F.getViewport(Q);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),U.viewport(o),F.updateMatrices(N,Q),n=F.getFrustum(),v(A,R,F.camera,N,this.type)}F.isPointLightShadow!==!0&&this.type===Qn&&M(F,R),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,C)};function M(T,A){const R=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ns(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,f,_,null)}function x(T,A,R,y){let S=null;const C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?h:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=S.uuid,z=A.uuid;let H=l[U];H===void 0&&(H={},l[U]=H);let X=H[z];X===void 0&&(X=S.clone(),H[z]=X,A.addEventListener("dispose",b)),S=X}if(S.visible=A.visible,S.wireframe=A.wireframe,y===Qn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=i.properties.get(S);U.light=R}return S}function v(T,A,R,y,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const z=t.update(T),H=T.material;if(Array.isArray(H)){const X=z.groups;for(let L=0,N=X.length;L<N;L++){const F=X[L],$=H[F.materialIndex];if($&&$.visible){const q=x(T,$,y,S);T.onBeforeShadow(i,T,A,R,z,q,F),i.renderBufferDirect(R,null,z,q,T,F),T.onAfterShadow(i,T,A,R,z,q,F)}}}else if(H.visible){const X=x(T,H,y,S);T.onBeforeShadow(i,T,A,R,z,X,null),i.renderBufferDirect(R,null,z,X,T,null),T.onAfterShadow(i,T,A,R,z,X,null)}}const U=T.children;for(let z=0,H=U.length;z<H;z++)v(U[z],A,R,y,S)}function b(T){T.target.removeEventListener("dispose",b);for(const R in l){const y=l[R],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const H2={[xl]:Ml,[yl]:bl,[Sl]:wl,[Zs]:El,[Ml]:xl,[bl]:yl,[wl]:Sl,[El]:Zs};function G2(i,t){function e(){let O=!1;const rt=new ae;let lt=null;const gt=new ae(0,0,0,0);return{setMask:function(et){lt!==et&&!O&&(i.colorMask(et,et,et,et),lt=et)},setLocked:function(et){O=et},setClear:function(et,j,xt,Ot,fe){fe===!0&&(et*=Ot,j*=Ot,xt*=Ot),rt.set(et,j,xt,Ot),gt.equals(rt)===!1&&(i.clearColor(et,j,xt,Ot),gt.copy(rt))},reset:function(){O=!1,lt=null,gt.set(-1,0,0,0)}}}function n(){let O=!1,rt=!1,lt=null,gt=null,et=null;return{setReversed:function(j){if(rt!==j){const xt=t.get("EXT_clip_control");j?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),rt=j;const Ot=et;et=null,this.setClear(Ot)}},getReversed:function(){return rt},setTest:function(j){j?ot(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(j){lt!==j&&!O&&(i.depthMask(j),lt=j)},setFunc:function(j){if(rt&&(j=H2[j]),gt!==j){switch(j){case xl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=j}},setLocked:function(j){O=j},setClear:function(j){et!==j&&(rt&&(j=1-j),i.clearDepth(j),et=j)},reset:function(){O=!1,lt=null,gt=null,et=null,rt=!1}}}function s(){let O=!1,rt=null,lt=null,gt=null,et=null,j=null,xt=null,Ot=null,fe=null;return{setTest:function(ee){O||(ee?ot(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(ee){rt!==ee&&!O&&(i.stencilMask(ee),rt=ee)},setFunc:function(ee,Xn,Cn){(lt!==ee||gt!==Xn||et!==Cn)&&(i.stencilFunc(ee,Xn,Cn),lt=ee,gt=Xn,et=Cn)},setOp:function(ee,Xn,Cn){(j!==ee||xt!==Xn||Ot!==Cn)&&(i.stencilOp(ee,Xn,Cn),j=ee,xt=Xn,Ot=Cn)},setLocked:function(ee){O=ee},setClear:function(ee){fe!==ee&&(i.clearStencil(ee),fe=ee)},reset:function(){O=!1,rt=null,lt=null,gt=null,et=null,j=null,xt=null,Ot=null,fe=null}}}const r=new e,o=new n,a=new s,h=new WeakMap,l=new WeakMap;let c={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,b=null,T=null,A=new kt(0,0,0),R=0,y=!1,S=null,C=null,U=null,z=null,H=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,N=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=N>=2);let $=null,q={};const Q=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),It=new ae().fromArray(Q),bt=new ae().fromArray(nt);function Z(O,rt,lt,gt){const et=new Uint8Array(4),j=i.createTexture();i.bindTexture(O,j),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<lt;xt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(rt+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return j}const ht={};ht[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Zs),jt(!1),wt(ch),ot(i.CULL_FACE),ue(Ri);function ot(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function Tt(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function At(O,rt){return u[O]!==rt?(i.bindFramebuffer(O,rt),u[O]=rt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ft(O,rt){let lt=f,gt=!1;if(O){lt=d.get(rt),lt===void 0&&(lt=[],d.set(rt,lt));const et=O.textures;if(lt.length!==et.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let j=0,xt=et.length;j<xt;j++)lt[j]=i.COLOR_ATTACHMENT0+j;lt.length=et.length,gt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(lt)}function Ee(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const Kt={[Yi]:i.FUNC_ADD,[$0]:i.FUNC_SUBTRACT,[j0]:i.FUNC_REVERSE_SUBTRACT};Kt[Q0]=i.MIN,Kt[tf]=i.MAX;const D={[ef]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[_l]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[of]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[ff]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(O,rt,lt,gt,et,j,xt,Ot,fe,ee){if(O===Ri){_===!0&&(Tt(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),O!==J0){if(O!==m||ee!==y){if((p!==Yi||v!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,v=Yi),ee)switch(O){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,x=null,b=null,T=null,A.set(0,0,0),R=0,m=O,y=ee}return}et=et||rt,j=j||lt,xt=xt||gt,(rt!==p||et!==v)&&(i.blendEquationSeparate(Kt[rt],Kt[et]),p=rt,v=et),(lt!==M||gt!==x||j!==b||xt!==T)&&(i.blendFuncSeparate(D[lt],D[gt],D[j],D[xt]),M=lt,x=gt,b=j,T=xt),(Ot.equals(A)===!1||fe!==R)&&(i.blendColor(Ot.r,Ot.g,Ot.b,fe),A.copy(Ot),R=fe),m=O,y=!1}function Ct(O,rt){O.side===ke?Tt(i.CULL_FACE):ot(i.CULL_FACE);let lt=O.side===Xe;rt&&(lt=!lt),jt(lt),O.blending===ks&&O.transparent===!1?ue(Ri):ue(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const gt=O.stencilWrite;a.setTest(gt),gt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),_t(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function wt(O){O!==Y0?(ot(i.CULL_FACE),O!==C&&(O===ch?i.cullFace(i.BACK):O===Z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),C=O}function ge(O){O!==U&&(L&&i.lineWidth(O),U=O)}function _t(O,rt,lt){O?(ot(i.POLYGON_OFFSET_FILL),(z!==rt||H!==lt)&&(i.polygonOffset(rt,lt),z=rt,H=lt)):Tt(i.POLYGON_OFFSET_FILL)}function Wt(O){O?ot(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function Ie(O){O===void 0&&(O=i.TEXTURE0+X-1),$!==O&&(i.activeTexture(O),$=O)}function be(O,rt,lt){lt===void 0&&($===null?lt=i.TEXTURE0+X-1:lt=$);let gt=q[lt];gt===void 0&&(gt={type:void 0,texture:void 0},q[lt]=gt),(gt.type!==O||gt.texture!==rt)&&($!==lt&&(i.activeTexture(lt),$=lt),i.bindTexture(O,rt||ht[O]),gt.type=O,gt.texture=rt)}function P(){const O=q[$];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(O){It.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),It.copy(O))}function Dt(O){bt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),bt.copy(O))}function St(O,rt){let lt=l.get(rt);lt===void 0&&(lt=new WeakMap,l.set(rt,lt));let gt=lt.get(O);gt===void 0&&(gt=i.getUniformBlockIndex(rt,O.name),lt.set(O,gt))}function ft(O,rt){const gt=l.get(rt).get(O);h.get(rt)!==gt&&(i.uniformBlockBinding(rt,gt,O.__bindingPointIndex),h.set(rt,gt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},$=null,q={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,b=null,T=null,A=new kt(0,0,0),R=0,y=!1,S=null,C=null,U=null,z=null,H=null,It.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Tt,bindFramebuffer:At,drawBuffers:Ft,useProgram:Ee,setBlending:ue,setMaterial:Ct,setFlipSided:jt,setCullFace:wt,setLineWidth:ge,setPolygonOffset:_t,setScissorTest:Wt,activeTexture:Ie,bindTexture:be,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:yt,texImage3D:st,updateUBOMapping:St,uniformBlockBinding:ft,texStorage2D:at,texStorage3D:Mt,texSubImage2D:K,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Et,scissor:pt,viewport:Dt,reset:Ht}}function V2(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,c=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):qr("canvas")}function _(P,E,G){let K=1;const tt=be(P);if((tt.width>G||tt.height>G)&&(K=G/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor(K*tt.width),Et=Math.floor(K*tt.height);u===void 0&&(u=g(Y,Et));const at=E?g(Y,Et):u;return at.width=Y,at.height=Et,at.getContext("2d").drawImage(P,0,0,Y,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Et+")."),at}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,E,G,K,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=E;if(E===i.RED&&(G===i.FLOAT&&(Y=i.R32F),G===i.HALF_FLOAT&&(Y=i.R16F),G===i.UNSIGNED_BYTE&&(Y=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.R8UI),G===i.UNSIGNED_SHORT&&(Y=i.R16UI),G===i.UNSIGNED_INT&&(Y=i.R32UI),G===i.BYTE&&(Y=i.R8I),G===i.SHORT&&(Y=i.R16I),G===i.INT&&(Y=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Y=i.RG32F),G===i.HALF_FLOAT&&(Y=i.RG16F),G===i.UNSIGNED_BYTE&&(Y=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RG8UI),G===i.UNSIGNED_SHORT&&(Y=i.RG16UI),G===i.UNSIGNED_INT&&(Y=i.RG32UI),G===i.BYTE&&(Y=i.RG8I),G===i.SHORT&&(Y=i.RG16I),G===i.INT&&(Y=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),G===i.UNSIGNED_INT&&(Y=i.RGB32UI),G===i.BYTE&&(Y=i.RGB8I),G===i.SHORT&&(Y=i.RGB16I),G===i.INT&&(Y=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),G===i.UNSIGNED_INT&&(Y=i.RGBA32UI),G===i.BYTE&&(Y=i.RGBA8I),G===i.SHORT&&(Y=i.RGBA16I),G===i.INT&&(Y=i.RGBA32I)),E===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),E===i.RGBA){const Et=tt?ea:$t.getTransfer(K);G===i.FLOAT&&(Y=i.RGBA32F),G===i.HALF_FLOAT&&(Y=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Y=Et===oe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(P,E){let G;return P?E===null||E===es||E===Vr?G=i.DEPTH24_STENCIL8:E===Fn?G=i.DEPTH32F_STENCIL8:E===Gr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===es||E===Vr?G=i.DEPTH_COMPONENT24:E===Fn?G=i.DEPTH_COMPONENT32F:E===Gr&&(G=i.DEPTH_COMPONENT16),G}function b(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ue&&P.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){const E=P.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&c.delete(E)}function A(P){const E=P.target;E.removeEventListener("dispose",A),S(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const G=P.source,K=d.get(G);if(K){const tt=K[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(P),Object.keys(K).length===0&&d.delete(G)}n.remove(P)}function y(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const G=P.source,K=d.get(G);delete K[E.__cacheKey],o.memory.textures--}function S(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let tt=0;tt<E.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=P.textures;for(let K=0,tt=G.length;K<tt;K++){const Y=n.get(G[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(P)}let C=0;function U(){C=0}function z(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function H(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function X(P,E){const G=n.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function L(P,E){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ht(G,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function N(P,E){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ht(G,P,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function F(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){ot(G,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}const $={[$s]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},q={[Ue]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},Q={[Af]:i.NEVER,[Df]:i.ALWAYS,[Rf]:i.LESS,[qu]:i.LEQUAL,[Cf]:i.EQUAL,[If]:i.GEQUAL,[Pf]:i.GREATER,[Lf]:i.NOTEQUAL};function nt(P,E){if(E.type===Fn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===bn||E.magFilter===Ca||E.magFilter===oo||E.magFilter===ni||E.minFilter===bn||E.minFilter===Ca||E.minFilter===oo||E.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,$[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,q[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,q[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Q[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ue||E.minFilter!==oo&&E.minFilter!==ni||E.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function It(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));const K=E.source;let tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));const Y=H(E);if(Y!==P.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[Y].usedTimes++;const Et=tt[P.__cacheKey];Et!==void 0&&(tt[P.__cacheKey].usedTimes--,Et.usedTimes===0&&y(E)),P.__cacheKey=Y,P.__webglTexture=tt[Y].texture}return G}function bt(P,E,G){return Math.floor(Math.floor(P/G)/E)}function Z(P,E,G,K){const Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,K,E.data);else{Y.sort((st,pt)=>st.start-pt.start);let Et=0;for(let st=1;st<Y.length;st++){const pt=Y[Et],Dt=Y[st],St=pt.start+pt.count,ft=bt(Dt.start,E.width,4),Ht=bt(pt.start,E.width,4);Dt.start<=St+1&&ft===Ht&&bt(Dt.start+Dt.count-1,E.width,4)===ft?pt.count=Math.max(pt.count,Dt.start+Dt.count-pt.start):(++Et,Y[Et]=Dt)}Y.length=Et+1;const at=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let st=0,pt=Y.length;st<pt;st++){const Dt=Y[st],St=Math.floor(Dt.start/4),ft=Math.ceil(Dt.count/4),Ht=St%E.width,O=Math.floor(St/E.width),rt=ft,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Ht,O,rt,lt,G,K,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function ht(P,E,G){let K=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=i.TEXTURE_3D);const tt=It(P,E),Y=E.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+G);const Et=n.get(Y);if(Y.version!==Et.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);const at=$t.getPrimaries($t.workingColorSpace),Mt=E.colorSpace===vi?null:$t.getPrimaries(E.colorSpace),yt=E.colorSpace===vi||at===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let st=_(E.image,!1,s.maxTextureSize);st=Ie(E,st);const pt=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type);let St=x(E.internalFormat,pt,Dt,E.colorSpace,E.isVideoTexture);nt(K,E);let ft;const Ht=E.mipmaps,O=E.isVideoTexture!==!0,rt=Et.__version===void 0||tt===!0,lt=Y.dataReady,gt=b(E,st);if(E.isDepthTexture)St=v(E.format===Xr,E.type),rt&&(O?e.texStorage2D(i.TEXTURE_2D,1,St,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,St,st.width,st.height,0,pt,Dt,null));else if(E.isDataTexture)if(Ht.length>0){O&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,St,Ht[0].width,Ht[0].height);for(let et=0,j=Ht.length;et<j;et++)ft=Ht[et],O?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,Dt,ft.data):e.texImage2D(i.TEXTURE_2D,et,St,ft.width,ft.height,0,pt,Dt,ft.data);E.generateMipmaps=!1}else O?(rt&&e.texStorage2D(i.TEXTURE_2D,gt,St,st.width,st.height),lt&&Z(E,st,pt,Dt)):e.texImage2D(i.TEXTURE_2D,0,St,st.width,st.height,0,pt,Dt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){O&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,St,Ht[0].width,Ht[0].height,st.depth);for(let et=0,j=Ht.length;et<j;et++)if(ft=Ht[et],E.format!==wn)if(pt!==null)if(O){if(lt)if(E.layerUpdates.size>0){const xt=Xh(ft.width,ft.height,E.format,E.type);for(const Ot of E.layerUpdates){const fe=ft.data.subarray(Ot*xt/ft.data.BYTES_PER_ELEMENT,(Ot+1)*xt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Ot,ft.width,ft.height,1,pt,fe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ft.width,ft.height,st.depth,pt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,St,ft.width,ft.height,st.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ft.width,ft.height,st.depth,pt,Dt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,St,ft.width,ft.height,st.depth,0,pt,Dt,ft.data)}else{O&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,St,Ht[0].width,Ht[0].height);for(let et=0,j=Ht.length;et<j;et++)ft=Ht[et],E.format!==wn?pt!==null?O?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,et,St,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,Dt,ft.data):e.texImage2D(i.TEXTURE_2D,et,St,ft.width,ft.height,0,pt,Dt,ft.data)}else if(E.isDataArrayTexture)if(O){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,St,st.width,st.height,st.depth),lt)if(E.layerUpdates.size>0){const et=Xh(st.width,st.height,E.format,E.type);for(const j of E.layerUpdates){const xt=st.data.subarray(j*et/st.data.BYTES_PER_ELEMENT,(j+1)*et/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,pt,Dt,xt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,Dt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,st.width,st.height,st.depth,0,pt,Dt,st.data);else if(E.isData3DTexture)O?(rt&&e.texStorage3D(i.TEXTURE_3D,gt,St,st.width,st.height,st.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,Dt,st.data)):e.texImage3D(i.TEXTURE_3D,0,St,st.width,st.height,st.depth,0,pt,Dt,st.data);else if(E.isFramebufferTexture){if(rt)if(O)e.texStorage2D(i.TEXTURE_2D,gt,St,st.width,st.height);else{let et=st.width,j=st.height;for(let xt=0;xt<gt;xt++)e.texImage2D(i.TEXTURE_2D,xt,St,et,j,0,pt,Dt,null),et>>=1,j>>=1}}else if(Ht.length>0){if(O&&rt){const et=be(Ht[0]);e.texStorage2D(i.TEXTURE_2D,gt,St,et.width,et.height)}for(let et=0,j=Ht.length;et<j;et++)ft=Ht[et],O?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,pt,Dt,ft):e.texImage2D(i.TEXTURE_2D,et,St,pt,Dt,ft);E.generateMipmaps=!1}else if(O){if(rt){const et=be(st);e.texStorage2D(i.TEXTURE_2D,gt,St,et.width,et.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Dt,st)}else e.texImage2D(i.TEXTURE_2D,0,St,pt,Dt,st);m(E)&&p(K),Et.__version=Y.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ot(P,E,G){if(E.image.length!==6)return;const K=It(P,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const Y=n.get(tt);if(tt.version!==Y.__version||K===!0){e.activeTexture(i.TEXTURE0+G);const Et=$t.getPrimaries($t.workingColorSpace),at=E.colorSpace===vi?null:$t.getPrimaries(E.colorSpace),Mt=E.colorSpace===vi||Et===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const yt=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,pt=[];for(let j=0;j<6;j++)!yt&&!st?pt[j]=_(E.image[j],!0,s.maxCubemapSize):pt[j]=st?E.image[j].image:E.image[j],pt[j]=Ie(E,pt[j]);const Dt=pt[0],St=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),Ht=x(E.internalFormat,St,ft,E.colorSpace),O=E.isVideoTexture!==!0,rt=Y.__version===void 0||K===!0,lt=tt.dataReady;let gt=b(E,Dt);nt(i.TEXTURE_CUBE_MAP,E);let et;if(yt){O&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ht,Dt.width,Dt.height);for(let j=0;j<6;j++){et=pt[j].mipmaps;for(let xt=0;xt<et.length;xt++){const Ot=et[xt];E.format!==wn?St!==null?O?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,0,0,Ot.width,Ot.height,St,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,Ht,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,0,0,Ot.width,Ot.height,St,ft,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,Ht,Ot.width,Ot.height,0,St,ft,Ot.data)}}}else{if(et=E.mipmaps,O&&rt){et.length>0&&gt++;const j=be(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ht,j.width,j.height)}for(let j=0;j<6;j++)if(st){O?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pt[j].width,pt[j].height,St,ft,pt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,pt[j].width,pt[j].height,0,St,ft,pt[j].data);for(let xt=0;xt<et.length;xt++){const fe=et[xt].image[j].image;O?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,0,0,fe.width,fe.height,St,ft,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,Ht,fe.width,fe.height,0,St,ft,fe.data)}}else{O?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,St,ft,pt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,St,ft,pt[j]);for(let xt=0;xt<et.length;xt++){const Ot=et[xt];O?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,0,0,St,ft,Ot.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,Ht,St,ft,Ot.image[j])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Y.__version=tt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Tt(P,E,G,K,tt,Y){const Et=r.convert(G.format,G.colorSpace),at=r.convert(G.type),Mt=x(G.internalFormat,Et,at,G.colorSpace),yt=n.get(E),st=n.get(G);if(st.__renderTarget=E,!yt.__hasExternalTextures){const pt=Math.max(1,E.width>>Y),Dt=Math.max(1,E.height>>Y);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,Mt,pt,Dt,E.depth,0,Et,at,null):e.texImage2D(tt,Y,Mt,pt,Dt,0,Et,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,st.__webglTexture,0,ge(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,st.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(P,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const K=E.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Y=v(E.stencilBuffer,tt),Et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=ge(E);_t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Y,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,P)}else{const K=E.textures;for(let tt=0;tt<K.length;tt++){const Y=K[tt],Et=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),Mt=x(Y.internalFormat,Et,at,Y.colorSpace),yt=ge(E);G&&_t(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Mt,E.width,E.height):_t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,Mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);const tt=K.__webglTexture,Y=ge(E);if(E.depthTexture.format===Wr)_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(E.depthTexture.format===Xr)_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ee(P){const E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=K}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const K=P.texture.mipmaps;K&&K.length>0?Ft(E.__webglFramebuffer[0],P):Ft(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=i.createRenderbuffer(),At(E.__webglDepthbuffer[K],P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}else{const K=P.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),At(E.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(P,E,G){const K=n.get(P);E!==void 0&&Tt(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ee(P)}function D(P){const E=P.texture,G=n.get(P),K=n.get(E);P.addEventListener("dispose",A);const tt=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=E.version,o.memory.textures++),Y){G.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[at]=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)G.__webglFramebuffer[at][Mt]=i.createFramebuffer()}else G.__webglFramebuffer[at]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)G.__webglFramebuffer[at]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Et)for(let at=0,Mt=tt.length;at<Mt;at++){const yt=n.get(tt[at]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&_t(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let at=0;at<tt.length;at++){const Mt=tt[at];G.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[at]);const yt=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),pt=x(Mt.internalFormat,yt,st,Mt.colorSpace,P.isXRRenderTarget===!0),Dt=ge(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,pt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,G.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),At(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),nt(i.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)Tt(G.__webglFramebuffer[at][Mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt);else Tt(G.__webglFramebuffer[at],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let at=0,Mt=tt.length;at<Mt;at++){const yt=tt[at],st=n.get(yt);let pt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,st.__webglTexture),nt(pt,yt),Tt(G.__webglFramebuffer,P,yt,i.COLOR_ATTACHMENT0+at,pt,0),m(yt)&&p(pt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),nt(at,E),E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)Tt(G.__webglFramebuffer[Mt],P,E,i.COLOR_ATTACHMENT0,at,Mt);else Tt(G.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,at,0);m(E)&&p(at),e.unbindTexture()}P.depthBuffer&&Ee(P)}function ue(P){const E=P.textures;for(let G=0,K=E.length;G<K;G++){const tt=E[G];if(m(tt)){const Y=M(P),Et=n.get(tt).__webglTexture;e.bindTexture(Y,Et),p(Y),e.unbindTexture()}}}const Ct=[],jt=[];function wt(P){if(P.samples>0){if(_t(P)===!1){const E=P.textures,G=P.width,K=P.height;let tt=i.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(P),at=E.length>1;if(at)for(let yt=0;yt<E.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const Mt=P.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let yt=0;yt<E.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const st=n.get(E[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,tt,i.NEAREST),h===!0&&(Ct.length=0,jt.length=0,Ct.push(i.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ct.push(Y),jt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,jt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let yt=0;yt<E.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const st=n.get(E[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ge(P){return Math.min(s.maxSamples,P.samples)}function _t(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(P){const E=o.render.frame;c.get(P)!==E&&(c.set(P,E),P.update())}function Ie(P,E){const G=P.colorSpace,K=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==js&&G!==vi&&($t.getTransfer(G)===oe?(K!==wn||tt!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=L,this.setTexture3D=N,this.setTextureCube=F,this.rebindTextures=Kt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=_t}function W2(i,t){function e(n,s=vi){let r;const o=$t.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return i.BYTE;if(n===Bu)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===no)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===wn)return i.RGBA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===Xr)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===Vu)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===qo||n===Yo||n===Zo||n===Ko)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Ll||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Ul||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Ul)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fl||n===Ol||n===zl||n===Bl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Jl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wu||n===jl||n===Ql||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class y0 extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q2=`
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

}`;class Y2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new y0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gn({vertexShader:X2,fragmentShader:q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z2 extends hr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",h=1,l=null,c=null,u=null,d=null,f=null,g=null;const _=new Y2,m={},p=e.getContextAttributes();let M=null,x=null;const v=[],b=[],T=new ct;let A=null;const R=new Je;R.viewport=new ae;const y=new Je;y.viewport=new ae;const S=[R,y],C=new mp;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ht=v[Z];return ht===void 0&&(ht=new Ja,v[Z]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Z){let ht=v[Z];return ht===void 0&&(ht=new Ja,v[Z]=ht),ht.getGripSpace()},this.getHand=function(Z){let ht=v[Z];return ht===void 0&&(ht=new Ja,v[Z]=ht),ht.getHandSpace()};function H(Z){const ht=b.indexOf(Z.inputSource);if(ht===-1)return;const ot=v[ht];ot!==void 0&&(ot.update(Z.inputSource,Z.frame,l||o),ot.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",L);for(let Z=0;Z<v.length;Z++){const ht=b[Z];ht!==null&&(b[Z]=null,v[Z].disconnect(ht))}U=null,z=null,_.reset();for(const Z in m)delete m[Z];t.setRenderTarget(M),f=null,d=null,u=null,s=null,x=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",L),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,e)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Tt=null,At=null;p.depth&&(At=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=p.stencil?Xr:Wr,Tt=p.stencil?Vr:es);const Ft={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new ns(d.textureWidth,d.textureHeight,{format:wn,type:Hn,depthTexture:new r0(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ot={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ns(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(Z){for(let ht=0;ht<Z.removed.length;ht++){const ot=Z.removed[ht],Tt=b.indexOf(ot);Tt>=0&&(b[Tt]=null,v[Tt].disconnect(ot))}for(let ht=0;ht<Z.added.length;ht++){const ot=Z.added[ht];let Tt=b.indexOf(ot);if(Tt===-1){for(let Ft=0;Ft<v.length;Ft++)if(Ft>=b.length){b.push(ot),Tt=Ft;break}else if(b[Ft]===null){b[Ft]=ot,Tt=Ft;break}if(Tt===-1)break}const At=v[Tt];At&&At.connect(ot)}}const N=new I,F=new I;function $(Z,ht,ot){N.setFromMatrixPosition(ht.matrixWorld),F.setFromMatrixPosition(ot.matrixWorld);const Tt=N.distanceTo(F),At=ht.projectionMatrix.elements,Ft=ot.projectionMatrix.elements,Ee=At[14]/(At[10]-1),Kt=At[14]/(At[10]+1),D=(At[9]+1)/At[5],ue=(At[9]-1)/At[5],Ct=(At[8]-1)/At[0],jt=(Ft[8]+1)/Ft[0],wt=Ee*Ct,ge=Ee*jt,_t=Tt/(-Ct+jt),Wt=_t*-Ct;if(ht.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Wt),Z.translateZ(_t),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),At[10]===-1)Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const Ie=Ee+_t,be=Kt+_t,P=wt-Wt,E=ge+(Tt-Wt),G=D*Kt/be*Ie,K=ue*Kt/be*Ie;Z.projectionMatrix.makePerspective(P,E,G,K,Ie,be),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function q(Z,ht){ht===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ht.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ht=Z.near,ot=Z.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),C.near=y.near=R.near=ht,C.far=y.far=R.far=ot,(U!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,z=C.far),C.layers.mask=Z.layers.mask|6,R.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;const Tt=Z.parent,At=C.cameras;q(C,Tt);for(let Ft=0;Ft<At.length;Ft++)q(At[Ft],Tt);At.length===2?$(C,R,y):C.projectionMatrix.copy(R.projectionMatrix),Q(Z,C,Tt)};function Q(Z,ht,ot){ot===null?Z.matrix.copy(ht.matrixWorld):(Z.matrix.copy(ot.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ht.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(Z){h=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(Z){return m[Z]};let nt=null;function It(Z,ht){if(c=ht.getViewerPose(l||o),g=ht,c!==null){const ot=c.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Tt=!1;ot.length!==C.cameras.length&&(C.cameras.length=0,Tt=!0);for(let Kt=0;Kt<ot.length;Kt++){const D=ot[Kt];let ue=null;if(f!==null)ue=f.getViewport(D);else{const jt=u.getViewSubImage(d,D);ue=jt.viewport,Kt===0&&(t.setRenderTargetTextures(x,jt.colorTexture,jt.depthStencilTexture),t.setRenderTarget(x))}let Ct=S[Kt];Ct===void 0&&(Ct=new Je,Ct.layers.enable(Kt),Ct.viewport=new ae,S[Kt]=Ct),Ct.matrix.fromArray(D.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(D.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(ue.x,ue.y,ue.width,ue.height),Kt===0&&(C.matrix.copy(Ct.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Tt===!0&&C.cameras.push(Ct)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Kt=u.getDepthInformation(ot[0]);Kt&&Kt.isValid&&Kt.texture&&_.init(Kt,s.renderState)}if(At&&At.includes("camera-access")&&(t.state.unbindTexture(),u))for(let Kt=0;Kt<ot.length;Kt++){const D=ot[Kt].camera;if(D){let ue=m[D];ue||(ue=new y0,m[D]=ue);const Ct=u.getCameraImage(D);ue.sourceTexture=Ct}}}for(let ot=0;ot<v.length;ot++){const Tt=b[ot],At=v[ot];Tt!==null&&At!==void 0&&At.update(Tt,ht,l||o)}nt&&nt(Z,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}const bt=new g0;bt.setAnimationLoop(It),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}}const Hi=new An,K2=new le;function J2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Qu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?h(m,p,M,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,Hi.copy(v),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(K2.makeRotationFromEuler(Hi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $2(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function l(M,x){let v=s[M.id];v===void 0&&(g(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",m));const b=x.program;n.updateUBOMapping(M,b);const T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function c(M){const x=u();M.__bindingPointIndex=x;const v=i.createBuffer(),b=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=s[M.id],v=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,A=v.length;T<A;T++){const R=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,S=R.length;y<S;y++){const C=R[y];if(f(C,T,y,b)===!0){const U=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let X=0;X<z.length;X++){const L=z[X],N=_(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,U+H,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,H),H+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,v,b){const T=M.value,A=x+"_"+v;if(b[A]===void 0)return typeof T=="number"||typeof T=="boolean"?b[A]=T:b[A]=T.clone(),!0;{const R=b[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return b[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(M){const x=M.uniforms;let v=0;const b=16;for(let A=0,R=x.length;A<R;A++){const y=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,C=y.length;S<C;S++){const U=y[S],z=Array.isArray(U.value)?U.value:[U.value];for(let H=0,X=z.length;H<X;H++){const L=z[H],N=_(L),F=v%b,$=F%N.boundary,q=F+$;v+=$,q!==0&&b-q<N.storage&&(v+=b-q),U.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=N.storage}}}const T=v%b;return T>0&&(v+=b-T),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:h,update:l,dispose:p}}class j2{constructor(t={}){const{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let b=!1;this._outputColorSpace=Re;let T=0,A=0,R=null,y=-1,S=null;const C=new ae,U=new ae;let z=null;const H=new kt(0);let X=0,L=e.width,N=e.height,F=1,$=null,q=null;const Q=new ae(0,0,L,N),nt=new ae(0,0,L,N);let It=!1;const bt=new Uc;let Z=!1,ht=!1;const ot=new le,Tt=new I,At=new ae,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function Kt(){return R===null?F:1}let D=n;function ue(w,B){return e.getContext(w,B)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",et,!1),D===null){const B="webgl2";if(D=ue(B,w),D===null)throw ue(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ct,jt,wt,ge,_t,Wt,Ie,be,P,E,G,K,tt,Y,Et,at,Mt,yt,st,pt,Dt,St,ft,Ht;function O(){Ct=new lg(D),Ct.init(),St=new W2(D,Ct),jt=new eg(D,Ct,t,St),wt=new G2(D,Ct),jt.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),ge=new ug(D),_t=new C2,Wt=new V2(D,Ct,wt,_t,jt,St,ge),Ie=new ig(v),be=new ag(v),P=new _p(D),ft=new Q1(D,P),E=new cg(D,P,ge,ft),G=new dg(D,E,P,ge),st=new fg(D,jt,Wt),at=new ng(_t),K=new R2(v,Ie,be,Ct,jt,ft,at),tt=new J2(v,_t),Y=new L2,Et=new O2(Ct),yt=new j1(v,Ie,be,wt,G,f,h),Mt=new k2(v,G,jt),Ht=new $2(D,ge,jt,wt),pt=new tg(D,Ct,ge),Dt=new hg(D,Ct,ge),ge.programs=K.programs,v.capabilities=jt,v.extensions=Ct,v.properties=_t,v.renderLists=Y,v.shadowMap=Mt,v.state=wt,v.info=ge}O();const rt=new Z2(v,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Ct.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ct.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(w){w!==void 0&&(F=w,this.setSize(L,N,!1))},this.getSize=function(w){return w.set(L,N)},this.setSize=function(w,B,V=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=w,N=B,e.width=Math.floor(w*F),e.height=Math.floor(B*F),V===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(L*F,N*F).floor()},this.setDrawingBufferSize=function(w,B,V){L=w,N=B,F=V,e.width=Math.floor(w*V),e.height=Math.floor(B*V),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(Q)},this.setViewport=function(w,B,V,W){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,B,V,W),wt.viewport(C.copy(Q).multiplyScalar(F).round())},this.getScissor=function(w){return w.copy(nt)},this.setScissor=function(w,B,V,W){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,B,V,W),wt.scissor(U.copy(nt).multiplyScalar(F).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(w){wt.setScissorTest(It=w)},this.setOpaqueSort=function(w){$=w},this.setTransparentSort=function(w){q=w},this.getClearColor=function(w){return w.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,V=!0){let W=0;if(w){let k=!1;if(R!==null){const it=R.texture.format;k=it===Rc||it===Ac||it===Tc}if(k){const it=R.texture.type,dt=it===Hn||it===es||it===Gr||it===Vr||it===Ec||it===bc,vt=yt.getClearColor(),mt=yt.getClearAlpha(),Lt=vt.r,Ut=vt.g,Rt=vt.b;dt?(g[0]=Lt,g[1]=Ut,g[2]=Rt,g[3]=mt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Lt,_[1]=Ut,_[2]=Rt,_[3]=mt,D.clearBufferiv(D.COLOR,0,_))}else W|=D.COLOR_BUFFER_BIT}B&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),yt.dispose(),Y.dispose(),Et.dispose(),_t.dispose(),Ie.dispose(),be.dispose(),G.dispose(),ft.dispose(),Ht.dispose(),K.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Cn),rt.removeEventListener("sessionend",ih),Ui.stop()};function lt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=ge.autoReset,B=Mt.enabled,V=Mt.autoUpdate,W=Mt.needsUpdate,k=Mt.type;O(),ge.autoReset=w,Mt.enabled=B,Mt.autoUpdate=V,Mt.needsUpdate=W,Mt.type=k}function et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){const B=w.target;B.removeEventListener("dispose",j),xt(B)}function xt(w){Ot(w),_t.remove(w)}function Ot(w){const B=_t.get(w).programs;B!==void 0&&(B.forEach(function(V){K.releaseProgram(V)}),w.isShaderMaterial&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,V,W,k,it){B===null&&(B=Ft);const dt=k.isMesh&&k.matrixWorld.determinant()<0,vt=B0(w,B,V,W,k);wt.setMaterial(W,dt);let mt=V.index,Lt=1;if(W.wireframe===!0){if(mt=E.getWireframeAttribute(V),mt===void 0)return;Lt=2}const Ut=V.drawRange,Rt=V.attributes.position;let Zt=Ut.start*Lt,re=(Ut.start+Ut.count)*Lt;it!==null&&(Zt=Math.max(Zt,it.start*Lt),re=Math.min(re,(it.start+it.count)*Lt)),mt!==null?(Zt=Math.max(Zt,0),re=Math.min(re,mt.count)):Rt!=null&&(Zt=Math.max(Zt,0),re=Math.min(re,Rt.count));const Se=re-Zt;if(Se<0||Se===1/0)return;ft.setup(k,W,vt,V,mt);let de,ce=pt;if(mt!==null&&(de=P.get(mt),ce=Dt,ce.setIndex(de)),k.isMesh)W.wireframe===!0?(wt.setLineWidth(W.wireframeLinewidth*Kt()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(k.isLine){let Pt=W.linewidth;Pt===void 0&&(Pt=1),wt.setLineWidth(Pt*Kt()),k.isLineSegments?ce.setMode(D.LINES):k.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else k.isPoints?ce.setMode(D.POINTS):k.isSprite&&ce.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Pt=k._multiDrawStarts,xe=k._multiDrawCounts,Jt=k._multiDrawCount,je=mt?P.get(mt).bytesPerElement:1,fs=_t.get(W).currentProgram.getUniforms();for(let Qe=0;Qe<Jt;Qe++)fs.setValue(D,"_gl_DrawID",Qe),ce.render(Pt[Qe]/je,xe[Qe])}else if(k.isInstancedMesh)ce.renderInstances(Zt,Se,k.count);else if(V.isInstancedBufferGeometry){const Pt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,xe=Math.min(V.instanceCount,Pt);ce.renderInstances(Zt,Se,xe)}else ce.render(Zt,Se)};function fe(w,B,V){w.transparent===!0&&w.side===ke&&w.forceSinglePass===!1?(w.side=Xe,w.needsUpdate=!0,ro(w,B,V),w.side=Ii,w.needsUpdate=!0,ro(w,B,V),w.side=ke):ro(w,B,V)}this.compile=function(w,B,V=null){V===null&&(V=w),p=Et.get(V),p.init(B),x.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==V&&w.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const W=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const it=k.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){const vt=it[dt];fe(vt,V,k),W.add(vt)}else fe(it,V,k),W.add(it)}),p=x.pop(),W},this.compileAsync=function(w,B,V=null){const W=this.compile(w,B,V);return new Promise(k=>{function it(){if(W.forEach(function(dt){_t.get(dt).currentProgram.isReady()&&W.delete(dt)}),W.size===0){k(w);return}setTimeout(it,10)}Ct.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ee=null;function Xn(w){ee&&ee(w)}function Cn(){Ui.stop()}function ih(){Ui.start()}const Ui=new g0;Ui.setAnimationLoop(Xn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(w){ee=w,rt.setAnimationLoop(w),w===null?Ui.stop():Ui.start()},rt.addEventListener("sessionstart",Cn),rt.addEventListener("sessionend",ih),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,R),p=Et.get(w,x.length),p.init(B),x.push(p),ot.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),bt.setFromProjectionMatrix(ot,On,B.reversedDepth),ht=this.localClippingEnabled,Z=at.init(this.clippingPlanes,ht),m=Y.get(w,M.length),m.init(),M.push(m),rt.enabled===!0&&rt.isPresenting===!0){const it=v.xr.getDepthSensingMesh();it!==null&&Aa(it,B,-1/0,v.sortObjects)}Aa(w,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,q),Ee=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ee&&yt.addToRenderList(m,w),this.info.render.frame++,Z===!0&&at.beginShadows();const V=p.state.shadowsArray;Mt.render(V,w,B),Z===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){const it=B.cameras;if(k.length>0)for(let dt=0,vt=it.length;dt<vt;dt++){const mt=it[dt];rh(W,k,w,mt)}Ee&&yt.render(w);for(let dt=0,vt=it.length;dt<vt;dt++){const mt=it[dt];sh(m,w,mt,mt.viewport)}}else k.length>0&&rh(W,k,w,B),Ee&&yt.render(w),sh(m,w,B);R!==null&&A===0&&(Wt.updateMultisampleRenderTarget(R),Wt.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,B),ft.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],Z===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Aa(w,B,V,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||bt.intersectsSprite(w)){W&&At.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ot);const dt=G.update(w),vt=w.material;vt.visible&&m.push(w,dt,vt,V,At.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||bt.intersectsObject(w))){const dt=G.update(w),vt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),At.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),At.copy(dt.boundingSphere.center)),At.applyMatrix4(w.matrixWorld).applyMatrix4(ot)),Array.isArray(vt)){const mt=dt.groups;for(let Lt=0,Ut=mt.length;Lt<Ut;Lt++){const Rt=mt[Lt],Zt=vt[Rt.materialIndex];Zt&&Zt.visible&&m.push(w,dt,Zt,V,At.z,Rt)}}else vt.visible&&m.push(w,dt,vt,V,At.z,null)}}const it=w.children;for(let dt=0,vt=it.length;dt<vt;dt++)Aa(it[dt],B,V,W)}function sh(w,B,V,W){const k=w.opaque,it=w.transmissive,dt=w.transparent;p.setupLightsView(V),Z===!0&&at.setGlobalState(v.clippingPlanes,V),W&&wt.viewport(C.copy(W)),k.length>0&&so(k,B,V),it.length>0&&so(it,B,V),dt.length>0&&so(dt,B,V),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function rh(w,B,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ns(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?no:Hn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const it=p.state.transmissionRenderTarget[W.id],dt=W.viewport||C;it.setSize(dt.z*v.transmissionResolutionScale,dt.w*v.transmissionResolutionScale);const vt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Lt=v.getActiveMipmapLevel();v.setRenderTarget(it),v.getClearColor(H),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Ee&&yt.render(V);const Ut=v.toneMapping;v.toneMapping=Ci;const Rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Z===!0&&at.setGlobalState(v.clippingPlanes,W),so(w,V,W),Wt.updateMultisampleRenderTarget(it),Wt.updateRenderTargetMipmap(it),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let re=0,Se=B.length;re<Se;re++){const de=B[re],ce=de.object,Pt=de.geometry,xe=de.material,Jt=de.group;if(xe.side===ke&&ce.layers.test(W.layers)){const je=xe.side;xe.side=Xe,xe.needsUpdate=!0,oh(ce,V,W,Pt,xe,Jt),xe.side=je,xe.needsUpdate=!0,Zt=!0}}Zt===!0&&(Wt.updateMultisampleRenderTarget(it),Wt.updateRenderTargetMipmap(it))}v.setRenderTarget(vt,mt,Lt),v.setClearColor(H,X),Rt!==void 0&&(W.viewport=Rt),v.toneMapping=Ut}function so(w,B,V){const W=B.isScene===!0?B.overrideMaterial:null;for(let k=0,it=w.length;k<it;k++){const dt=w[k],vt=dt.object,mt=dt.geometry,Lt=dt.group;let Ut=dt.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),vt.layers.test(V.layers)&&oh(vt,B,V,mt,Ut,Lt)}}function oh(w,B,V,W,k,it){w.onBeforeRender(v,B,V,W,k,it),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(v,B,V,W,w,it),k.transparent===!0&&k.side===ke&&k.forceSinglePass===!1?(k.side=Xe,k.needsUpdate=!0,v.renderBufferDirect(V,B,W,k,w,it),k.side=Ii,k.needsUpdate=!0,v.renderBufferDirect(V,B,W,k,w,it),k.side=ke):v.renderBufferDirect(V,B,W,k,w,it),w.onAfterRender(v,B,V,W,k,it)}function ro(w,B,V){B.isScene!==!0&&(B=Ft);const W=_t.get(w),k=p.state.lights,it=p.state.shadowsArray,dt=k.state.version,vt=K.getParameters(w,k.state,it,B,V),mt=K.getProgramCacheKey(vt);let Lt=W.programs;W.environment=w.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(w.isMeshStandardMaterial?be:Ie).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",j),Lt=new Map,W.programs=Lt);let Ut=Lt.get(mt);if(Ut!==void 0){if(W.currentProgram===Ut&&W.lightsStateVersion===dt)return lh(w,vt),Ut}else vt.uniforms=K.getUniforms(w),w.onBeforeCompile(vt,v),Ut=K.acquireProgram(vt,mt),Lt.set(mt,Ut),W.uniforms=vt.uniforms;const Rt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=at.uniform),lh(w,vt),W.needsLights=H0(w),W.lightsStateVersion=dt,W.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Ut,W.uniformsList=null,Ut}function ah(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=$o.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function lh(w,B){const V=_t.get(w);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function B0(w,B,V,W,k){B.isScene!==!0&&(B=Ft),Wt.resetTextureUnits();const it=B.fog,dt=W.isMeshStandardMaterial?B.environment:null,vt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:js,mt=(W.isMeshStandardMaterial?be:Ie).get(W.envMap||dt),Lt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!V.morphAttributes.position,Zt=!!V.morphAttributes.normal,re=!!V.morphAttributes.color;let Se=Ci;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Se=v.toneMapping);const de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ce=de!==void 0?de.length:0,Pt=_t.get(W),xe=p.state.lights;if(Z===!0&&(ht===!0||w!==S)){const Ge=w===S&&W.id===y;at.setState(W,w,Ge)}let Jt=!1;W.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==xe.state.version||Pt.outputColorSpace!==vt||k.isBatchedMesh&&Pt.batching===!1||!k.isBatchedMesh&&Pt.batching===!0||k.isBatchedMesh&&Pt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Pt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Pt.instancing===!1||!k.isInstancedMesh&&Pt.instancing===!0||k.isSkinnedMesh&&Pt.skinning===!1||!k.isSkinnedMesh&&Pt.skinning===!0||k.isInstancedMesh&&Pt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Pt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Pt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Pt.instancingMorph===!1&&k.morphTexture!==null||Pt.envMap!==mt||W.fog===!0&&Pt.fog!==it||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==Lt||Pt.vertexTangents!==Ut||Pt.morphTargets!==Rt||Pt.morphNormals!==Zt||Pt.morphColors!==re||Pt.toneMapping!==Se||Pt.morphTargetsCount!==ce)&&(Jt=!0):(Jt=!0,Pt.__version=W.version);let je=Pt.currentProgram;Jt===!0&&(je=ro(W,B,k));let fs=!1,Qe=!1,gr=!1;const Me=je.getUniforms(),rn=Pt.uniforms;if(wt.useProgram(je.program)&&(fs=!0,Qe=!0,gr=!0),W.id!==y&&(y=W.id,Qe=!0),fs||S!==w){wt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Me.setValue(D,"projectionMatrix",w.projectionMatrix),Me.setValue(D,"viewMatrix",w.matrixWorldInverse);const Ze=Me.map.cameraPosition;Ze!==void 0&&Ze.setValue(D,Tt.setFromMatrixPosition(w.matrixWorld)),jt.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Me.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Qe=!0,gr=!0)}if(k.isSkinnedMesh){Me.setOptional(D,k,"bindMatrix"),Me.setOptional(D,k,"bindMatrixInverse");const Ge=k.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Me.setValue(D,"boneTexture",Ge.boneTexture,Wt))}k.isBatchedMesh&&(Me.setOptional(D,k,"batchingTexture"),Me.setValue(D,"batchingTexture",k._matricesTexture,Wt),Me.setOptional(D,k,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",k._indirectTexture,Wt),Me.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",k._colorsTexture,Wt));const on=V.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&st.update(k,V,je),(Qe||Pt.receiveShadow!==k.receiveShadow)&&(Pt.receiveShadow=k.receiveShadow,Me.setValue(D,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(rn.envMap.value=mt,rn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),Qe&&(Me.setValue(D,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&k0(rn,gr),it&&W.fog===!0&&tt.refreshFogUniforms(rn,it),tt.refreshMaterialUniforms(rn,W,F,N,p.state.transmissionRenderTarget[w.id]),$o.upload(D,ah(Pt),rn,Wt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&($o.upload(D,ah(Pt),rn,Wt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Me.setValue(D,"center",k.center),Me.setValue(D,"modelViewMatrix",k.modelViewMatrix),Me.setValue(D,"normalMatrix",k.normalMatrix),Me.setValue(D,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ge=W.uniformsGroups;for(let Ze=0,Ra=Ge.length;Ze<Ra;Ze++){const Ni=Ge[Ze];Ht.update(Ni,je),Ht.bind(Ni,je)}}return je}function k0(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function H0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,B,V){const W=_t.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),_t.get(w.texture).__webglTexture=B,_t.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const V=_t.get(w);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0};const G0=D.createFramebuffer();this.setRenderTarget=function(w,B=0,V=0){R=w,T=B,A=V;let W=!0,k=null,it=!1,dt=!1;if(w){const mt=_t.get(w);if(mt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(mt.__webglFramebuffer===void 0)Wt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Wt.rebindTextures(w,_t.get(w.texture).__webglTexture,_t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Rt=w.depthTexture;if(mt.__boundDepthTexture!==Rt){if(Rt!==null&&_t.has(Rt)&&(w.width!==Rt.image.width||w.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(w)}}const Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(dt=!0);const Ut=_t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ut[B])?k=Ut[B][V]:k=Ut[B],it=!0):w.samples>0&&Wt.useMultisampledRTT(w)===!1?k=_t.get(w).__webglMultisampledFramebuffer:Array.isArray(Ut)?k=Ut[V]:k=Ut,C.copy(w.viewport),U.copy(w.scissor),z=w.scissorTest}else C.copy(Q).multiplyScalar(F).floor(),U.copy(nt).multiplyScalar(F).floor(),z=It;if(V!==0&&(k=G0),wt.bindFramebuffer(D.FRAMEBUFFER,k)&&W&&wt.drawBuffers(w,k),wt.viewport(C),wt.scissor(U),wt.setScissorTest(z),it){const mt=_t.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,mt.__webglTexture,V)}else if(dt){const mt=B;for(let Lt=0;Lt<w.textures.length;Lt++){const Ut=_t.get(w.textures[Lt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Lt,Ut.__webglTexture,V,mt)}}else if(w!==null&&V!==0){const mt=_t.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(w,B,V,W,k,it,dt,vt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt){wt.bindFramebuffer(D.FRAMEBUFFER,mt);try{const Lt=w.textures[vt],Ut=Lt.format,Rt=Lt.type;if(!jt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&V>=0&&V<=w.height-k&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+vt),D.readPixels(B,V,W,k,St.convert(Ut),St.convert(Rt),it))}finally{const Lt=R!==null?_t.get(R).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,B,V,W,k,it,dt,vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt)if(B>=0&&B<=w.width-W&&V>=0&&V<=w.height-k){wt.bindFramebuffer(D.FRAMEBUFFER,mt);const Lt=w.textures[vt],Ut=Lt.format,Rt=Lt.type;if(!jt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.bufferData(D.PIXEL_PACK_BUFFER,it.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+vt),D.readPixels(B,V,W,k,St.convert(Ut),St.convert(Rt),0);const re=R!==null?_t.get(R).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,re);const Se=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $f(D,Se,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,it),D.deleteBuffer(Zt),D.deleteSync(Se),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,V=0){const W=Math.pow(2,-V),k=Math.floor(w.image.width*W),it=Math.floor(w.image.height*W),dt=B!==null?B.x:0,vt=B!==null?B.y:0;Wt.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,dt,vt,k,it),wt.unbindTexture()};const V0=D.createFramebuffer(),W0=D.createFramebuffer();this.copyTextureToTexture=function(w,B,V=null,W=null,k=0,it=null){it===null&&(k!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=k,k=0):it=0);let dt,vt,mt,Lt,Ut,Rt,Zt,re,Se;const de=w.isCompressedTexture?w.mipmaps[it]:w.image;if(V!==null)dt=V.max.x-V.min.x,vt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,Ut=V.min.y,Rt=V.isBox3?V.min.z:0;else{const on=Math.pow(2,-k);dt=Math.floor(de.width*on),vt=Math.floor(de.height*on),w.isDataArrayTexture?mt=de.depth:w.isData3DTexture?mt=Math.floor(de.depth*on):mt=1,Lt=0,Ut=0,Rt=0}W!==null?(Zt=W.x,re=W.y,Se=W.z):(Zt=0,re=0,Se=0);const ce=St.convert(B.format),Pt=St.convert(B.type);let xe;B.isData3DTexture?(Wt.setTexture3D(B,0),xe=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),xe=D.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),xe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const Jt=D.getParameter(D.UNPACK_ROW_LENGTH),je=D.getParameter(D.UNPACK_IMAGE_HEIGHT),fs=D.getParameter(D.UNPACK_SKIP_PIXELS),Qe=D.getParameter(D.UNPACK_SKIP_ROWS),gr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Rt);const Me=w.isDataArrayTexture||w.isData3DTexture,rn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const on=_t.get(w),Ge=_t.get(B),Ze=_t.get(on.__renderTarget),Ra=_t.get(Ge.__renderTarget);wt.bindFramebuffer(D.READ_FRAMEBUFFER,Ze.__webglFramebuffer),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ra.__webglFramebuffer);for(let Ni=0;Ni<mt;Ni++)Me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(w).__webglTexture,k,Rt+Ni),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(B).__webglTexture,it,Se+Ni)),D.blitFramebuffer(Lt,Ut,dt,vt,Zt,re,dt,vt,D.DEPTH_BUFFER_BIT,D.NEAREST);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||_t.has(w)){const on=_t.get(w),Ge=_t.get(B);wt.bindFramebuffer(D.READ_FRAMEBUFFER,V0),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,W0);for(let Ze=0;Ze<mt;Ze++)Me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,k,Rt+Ze):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,k),rn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ge.__webglTexture,it,Se+Ze):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ge.__webglTexture,it),k!==0?D.blitFramebuffer(Lt,Ut,dt,vt,Zt,re,dt,vt,D.COLOR_BUFFER_BIT,D.NEAREST):rn?D.copyTexSubImage3D(xe,it,Zt,re,Se+Ze,Lt,Ut,dt,vt):D.copyTexSubImage2D(xe,it,Zt,re,Lt,Ut,dt,vt);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(xe,it,Zt,re,Se,dt,vt,mt,ce,Pt,de.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(xe,it,Zt,re,Se,dt,vt,mt,ce,de.data):D.texSubImage3D(xe,it,Zt,re,Se,dt,vt,mt,ce,Pt,de):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,it,Zt,re,dt,vt,ce,Pt,de.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,it,Zt,re,de.width,de.height,ce,de.data):D.texSubImage2D(D.TEXTURE_2D,it,Zt,re,dt,vt,ce,Pt,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,Jt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,je),D.pixelStorei(D.UNPACK_SKIP_PIXELS,fs),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,gr),it===0&&B.generateMipmaps&&D.generateMipmap(xe),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,V=null,W=null,k=0){return Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,V,W,k)},this.initRenderTarget=function(w){_t.get(w).__webglFramebuffer===void 0&&Wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Wt.setTextureCube(w,0):w.isData3DTexture?Wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Wt.setTexture2DArray(w,0):Wt.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,wt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}function Q2(i,t){const e=document.documentElement,n=document,s=document.getElementById("screen-mode"),r=document.getElementById("rotate-screen-mode"),o=document.getElementById("screen-guide"),a=document.getElementById("screen-guide-text"),h=document.getElementById("screen-guide-close"),l=matchMedia("(display-mode: standalone)"),c=matchMedia("(display-mode: fullscreen)"),u=navigator.standalone,d=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let f=!1,g=!1,_=null;const m=()=>n.fullscreenElement??n.webkitFullscreenElement,p=()=>typeof e.requestFullscreen=="function"&&n.fullscreenEnabled!==!1||typeof e.webkitRequestFullscreen=="function"&&n.webkitFullscreenEnabled!==!1;function M(){const b=!!m(),T=!!(u||l.matches||c.matches),A=b?"Выйти из полноэкранного режима":"На весь экран";s.hidden=r.hidden=!b&&(T||!i&&!p()),s.title=r.textContent=A,s.setAttribute("aria-label",A),s.setAttribute("aria-pressed",String(b)),t()}function x(b){_=b,a.textContent=d?"Откройте игру в Safari, нажмите «Поделиться» → «На экран „Домой“». Если есть переключатель «Открывать как веб‑приложение», включите его. Затем запустите «Подъезд» с домашнего экрана.":i?"Откройте игру в обычной вкладке браузера. Для запуска без адресной строки выберите в меню браузера «Установить приложение» или «Добавить на главный экран», затем откройте «Подъезд» со значка.":"Откройте игру в отдельной вкладке. Если полноэкранный режим недоступен, используйте команду полноэкранного просмотра в меню браузера.",typeof o.showModal=="function"?o.showModal():o.setAttribute("open",""),h.focus()}h.addEventListener("click",()=>{typeof o.close=="function"?o.close():(o.removeAttribute("open"),_==null||_.focus())}),o.addEventListener("close",()=>_==null?void 0:_.focus());async function v(b){var T,A;if(!g){g=!0;try{m()?typeof n.exitFullscreen=="function"?await n.exitFullscreen():await((T=n.webkitExitFullscreen)==null?void 0:T.call(n)):p()?typeof e.requestFullscreen=="function"&&n.fullscreenEnabled!==!1?await e.requestFullscreen({navigationUI:"hide"}):await((A=e.webkitRequestFullscreen)==null?void 0:A.call(e)):b&&x(b)}catch{b&&x(b)}finally{g=!1,M()}}}for(const b of[s,r])b.addEventListener("click",()=>{f=!0,v(b)});return document.addEventListener("fullscreenchange",M),document.addEventListener("webkitfullscreenchange",M),l.addEventListener("change",M),c.addEventListener("change",M),M(),()=>{f||!i||(f=!0,!m()&&!u&&!l.matches&&!c.matches&&p()&&v())}}const Ce=5.6,S0=[9,10,10,11,11],sa=S0.length,wi=[[0,-1],[1,0],[0,1],[-1,0]],Ws=i=>(i+2)%4;function _e(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ul(i,t){for(let e=i.length-1;e>0;e--){const n=Math.floor(t()*(e+1)),s=i[e];i[e]=i[n],i[n]=s}return i}function oc(i,t,e=n=>!0){const n=[t],s=Array(i.length).fill(-1),r=Array(i.length).fill(-1);r[t]=0;for(let o=0;o<n.length;o++){const a=n[o];for(const h of i[a].links)h<0||r[h]>=0||!e(h)||(s[h]=a,r[h]=r[a]+1,n.push(h))}return{queue:n,parent:s,distance:r}}function ac(i,t,e,n){const{parent:s,distance:r}=oc(i,t,n);if(r[e]<0)return[];const o=[];for(let a=e;a!==t;a=s[a])o.unshift(a);return o}function t_(i,t,e=!1){const n=S0[t-1],s=_e(i^Math.imul(t,95127411));for(;;){const r=Array.from({length:n*n},(U,z)=>({id:z,x:z%n,z:Math.floor(z/n),links:[-1,-1,-1,-1],kind:"hall"})),o=(U,z)=>{const[H,X]=wi[z],L=U.x+H,N=U.z+X;return L>=0&&L<n&&N>=0&&N<n?N*n+L:-1},a=(U,z,H)=>{r[U].links[H]=z,r[z].links[Ws(H)]=U},h=Math.floor(s()*n)+(s()<.5?0:n*(n-1)),l=[h],c=new Set(l);for(;l.length;){const U=l[l.length-1],z=l[l.length-2],H=z===void 0?-1:Ws(r[U].links.indexOf(z)),X=ul([0,1,2,3],s);H>=0&&s()<.66&&X.unshift(H);const L=X.find(N=>{const F=o(r[U],N);return F>=0&&!c.has(F)});if(L===void 0)l.pop();else{const N=o(r[U],L);a(U,N,L),c.add(N),l.push(N)}}const u=t>1&&!e,d=r[h].links.filter(U=>U>=0);if(u&&d.length!==1)continue;const f=u?d[0]:h,g=r.filter(U=>U.id!==h&&U.id!==f&&U.links.filter(z=>z>=0).length===1);if(g.length<7)continue;const _=new Set([...g.map(U=>U.id),h,f]),m=ul(r.flatMap(U=>[1,2].flatMap(z=>{const H=o(U,z);return H>=0&&U.links[z]<0&&!_.has(U.id)&&!_.has(H)?[[U.id,H,z]]:[]})),s),p=17+(t>2?4:0);for(const[U,z,H]of m.slice(0,p))a(U,z,H);const{distance:M}=oc(r,f);g.sort((U,z)=>M[z.id]-M[U.id]);const x=g[0];if(M[x.id]<14)continue;const v=[f,...ac(r,f,x.id,()=>!0)];let b=0;for(let U=1;U<v.length;U++){const z=v[U-1],H=v[U],X=r[z].links.indexOf(H);r[z].links[X]=r[H].links[Ws(X)]=-1,oc(r,z).distance[H]>=0&&b++,a(z,H,X)}if(b<v.length*.63)continue;x.kind="stairs";const T=g.slice(1).reverse();let A=-1;if(t>1){const U=u?r[h]:T.find(z=>M[z.id]>=3&&M[z.id]<=9)??T[0];U.kind="safe",A=U.id}const y=ul(T.filter(U=>U.id!==A),s).slice(0,5+Math.floor(s()*3)),S=_e(i^Math.imul(t,180113));for(const U of y)U.kind="apartment",U.rooms=1+Math.floor(s()*3),U.bathroom=S()<.62;y.some(U=>U.bathroom)||(y[0].bathroom=!0);const C=r.filter(U=>U.kind==="hall"&&M[U.id]>=9&&M[U.id]<=17);return{cells:r,side:n,start:f,stairs:x.id,safe:A,stalker:C[Math.floor(s()*C.length)].id}}}function gu(i,t,e){const n=Math.floor(t/Ce+.5),s=Math.floor(e/Ce+.5);return n>=0&&n<i&&s>=0&&s<i?s*i+n:-1}const _u=new he({color:4602674,roughness:.95}),e_=new he({color:7627352,roughness:.95}),No=new he({color:7951179,roughness:.91}),n_=new he({color:1445647,roughness:.58}),i_=new cs(1,12,8),s_=new kn(.011,.015,.058,7);function r_(i){return i<.25}class o_{constructor(t){J(this,"model",new pe);J(this,"feet",[]);J(this,"tail",[]);J(this,"runs",[]);J(this,"current");const e=(n,s,r,o,a,h,l)=>{const c=new Bt(i_,n);return c.position.set(s,r,o),c.scale.set(a,h,l),this.model.add(c),c};e(_u,0,.095,-.039,.103,.076,.152),e(e_,0,.071,.036,.086,.054,.123),e(_u,0,.114,.109,.07,.061,.083),e(No,0,.1,.178,.029,.021,.033);for(const n of[-1,1]){e(No,n*.057,.155,.084,.033,.042,.017),e(n_,n*.058,.127,.14,.014,.014,.012);for(const s of[-.1,.08])this.feet.push(e(No,n*.076,.033,s,.026,.02,.04))}for(let n=0;n<7;n++){const s=new Bt(s_,No);s.rotation.x=Math.PI/2,s.position.set(0,.037,-.16-n*.045),s.scale.x=s.scale.z=1-n*.1,this.model.add(s),this.tail.push(s)}t.add(this.model),this.clear()}clear(){this.model.visible=!1,this.runs=[],this.current=void 0}add(t,e,n,s){this.runs.push({from:t,to:e,drift:n,ready:r_(s),triggered:!1,started:0})}update(t,e,n){let s=!1;if(!this.current){const c=this.runs.find(u=>!u.triggered&&Math.hypot(e.x-u.from.x,e.z-u.from.z)<4.3&&n(e,u.from));c&&(c.triggered=!0,c.ready&&(c.started=t,this.current=c,s=!0))}const r=this.current;if(!r)return s;const o=Math.hypot(r.to.x-r.from.x,r.to.z-r.from.z),a=(t-r.started)*4.25/o;if(a>1)return this.current=void 0,this.model.visible=!1,s;const h=Math.sin(Math.PI*a)**.67;this.model.visible=!0,this.model.position.set(Yt.lerp(r.from.x,r.to.x,a)+r.drift.x*h,Math.abs(Math.sin(t*43))*.025,Yt.lerp(r.from.z,r.to.z,a)+r.drift.z*h);const l=Math.sin(Math.PI*Math.min(1,a+.018))**.67;this.model.rotation.y=Math.atan2(r.to.x-r.from.x+(l-h)*r.drift.x*55,r.to.z-r.from.z+(l-h)*r.drift.z*55);for(let c=0;c<this.feet.length;c++){const u=Math.sin(t*46+(c===0||c===3?0:Math.PI));this.feet[c].rotation.x=.57*u,this.feet[c].position.y=.024+.024*Math.max(0,u)}for(let c=0;c<this.tail.length;c++)this.tail[c].position.x=Math.sin(t*19-c*.4)*c*.007,this.tail[c].rotation.y=Math.sin(t*19-c*.4)*.4;return s}}function a_(i){const t=_e(1982);function e(l,c=.91){const u=i(256,256,d=>{l(d);for(let f=0;f<16600;f++)d.fillStyle=f%2?"#f3eacc":"#1e120a",d.globalAlpha=t()*.14,d.fillRect(t()*256,t()*256,1+t()*2,1);d.globalAlpha=1});return new he({map:u,roughness:c})}const n=e(l=>{l.fillStyle="#565b52",l.fillRect(0,0,256,256);for(let c=0;c<256;c+=32)for(let u=0;u<256;u+=32)l.fillStyle=c===32?"#437171":["#7eaaa6","#81a8a0","#8baea0"][Math.floor(t()*3)],l.fillRect(u+1,c+1,31,31),l.fillStyle="#c9dcc4",l.fillRect(u+2,c+2,28,1),c===32?(l.beginPath(),l.moveTo(u,c+16),l.lineTo(u+16,c+6),l.lineTo(u+32,c+16),l.lineTo(u+16,c+26),l.closePath(),l.fill(),l.fillStyle="#588181",l.fillRect(u+13,c+13,6,6)):t()<.1&&(l.strokeStyle="#496463",l.beginPath(),l.moveTo(u,c+16),l.lineTo(u+8,c+10),l.lineTo(u+12,c+12),l.lineTo(u+18,c),l.stroke())},.49),s=e(l=>{l.fillStyle="#ac9978",l.fillRect(0,0,256,256);for(let c=0;c<256;c+=16){l.fillStyle="#84694e",l.fillRect(c,0,1,256),l.fillStyle="#c4ae88",l.fillRect(c+1,0,1,256);for(let u=c%32-16;u<256;u+=32){l.fillStyle="#896e55",l.fillRect(c+8,u+9,1,15);for(const d of[-1,1])for(const f of[10,17])l.beginPath(),l.ellipse(c+8.5+d*2.8,u+f,3.9,1.65,d*-.9,0,2*Math.PI),l.fill()}}}),r=e(l=>{l.fillStyle="#342720",l.fillRect(0,0,256,256);for(let c=0;c<256;c+=32)for(let u=0;u<256;u+=32){l.save(),l.translate(u+16,c+16),(u+c)%64&&l.rotate(Math.PI/2);for(let d=-16;d<16;d+=8){l.fillStyle=["#785340","#76523c","#76553c","#825e44","#6c4938"][Math.floor(t()*5)],l.fillRect(-15.4,d+.5,31.4,7.5);for(let f=0;f<5;f++)l.fillStyle=t()>.5?"#38271e53":"#d1b48048",l.fillRect(-15+t()*14,d+t()*6+1,t()*16,.6)}l.restore()}},.74),o=e(l=>{l.fillStyle="#868a81",l.fillRect(0,0,256,256),l.fillStyle="#d7bc91",l.beginPath(),l.arc(62,81,31,0,2*Math.PI),l.fill();for(let c=0;c<95;c++){const u=t()*256;l.fillStyle="#4c5349",l.fillRect(u,98+18*Math.sin(u/50)-t()*28,16,110)}l.fillStyle="#798781",l.fillRect(0,135,256,130);for(let c=0;c<250;c++)l.fillStyle=c%2?"#505e58":"#a9ac9c",l.fillRect(t()*256,135+t()*121,t()*30,2);for(const[c,u]of[[32,99],[208,171],[234,117],[169,102]]){l.fillStyle="#403728",l.fillRect(c-4,231-u,8,u);for(let d=0;d<15;d++){const f=218-u+d*u/20;l.fillStyle=d%2?"#293a2b":"#334032",l.beginPath(),l.moveTo(c,f),l.lineTo(c+d*2.5,f+31),l.lineTo(c-d*2.5,f+31),l.fill()}}l.fillStyle="#48493a",l.fillRect(0,224,256,32)}),a=e(l=>{l.fillStyle="#c9c4a8",l.fillRect(0,0,256,256),l.strokeStyle="#777261",l.lineWidth=3,l.strokeRect(8,8,240,240),l.fillStyle="#9b3024",l.fillRect(63,81,130,44),l.fillRect(106,38,44,130),l.font="bold 32px Arial",l.textAlign="center",l.fillText("АПТЕЧКА",128,214);for(let c=0;c<380;c++){const u=t()*256,d=t()*256;Math.min(u,d,256-u,256-d)>10||(l.fillStyle="#734f32",l.fillRect(u,d,1+t()*7,t()*5))}},.57),h=new Rn({map:i(256,256,l=>{l.fillStyle="#263445",l.fillRect(0,0,256,256);for(let c=-17;c<256;c+=73){const u=69+t()*109;l.fillStyle="#151c25",l.fillRect(c,u,68,256);for(let d=u+7;d<256;d+=15)for(let f=0;f<5;f++)l.fillStyle=t()<.12?"#977a51":"#202a34",l.fillRect(c+6+f*12,d,7,9)}l.fillStyle="#96a6a722";for(let c=0;c<730;c++)l.fillRect(t()*256,t()*256,1,t()**3*28+1)})});return{wallPaper:s,parquet:r,ceramic:n,landscape:o,medicine:a,windowPane:h}}const Ar=new I;function ln(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),h=Math.PI/4;Ar.copy(t),Ar[n]=0,Ar.normalize();const l=.5*o/(o+a),c=1-Ar.angleTo(i)/h;return Math.sign(Ar[e])===1?c*l:a/(o+a)+l+l*(1-c)}class Xs extends li{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const h=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new I,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(h.fromArray(u,p),l.copy(h),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=c.x*Math.sign(h.x)+l.x*r,u[p+1]=c.y*Math.sign(h.y)+l.y*r,u[p+2]=c.z*Math.sign(h.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=ln(_,l,"z","y",r,n),f[M+1]=1-ln(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-ln(_,l,"z","y",r,n),f[M+1]=1-ln(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-ln(_,l,"x","z",r,t),f[M+1]=ln(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-ln(_,l,"x","z",r,t),f[M+1]=1-ln(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-ln(_,l,"x","y",r,t),f[M+1]=1-ln(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=ln(_,l,"x","y",r,t),f[M+1]=1-ln(_,l,"y","x",r,e);break}}static fromJSON(t){return new Xs(t.width,t.height,t.depth,t.segments,t.radius)}}function l_(i){const t=_e(1984),e=new hp().load("./pack/tabriz.webp");e.colorSpace=Re,e.anisotropy=4;function n(l,c,u,d=1){const f=i(l,c,u);return f.magFilter=bn,f.anisotropy=4,new he({map:f,roughness:d})}function s(l,c,u){return n(l,c,d=>{d.fillStyle=u?"#a4866a":"#28463c",d.fillRect(0,0,l,c);for(let g=0;g<2;g++){d.setTransform(1-g,g,g,1-g,0,0);for(let _=0;_<=(g?c:l);_+=96)for(const[m,p,M]of[[-25,50,u?"#e5cfa66c":"#a9a68158"],[-13,26,"#1a14162f"],[-16,3,"#15141c99"],[13,3,"#15141c99"],[-9,3,"#ecdaba99"],[6,3,"#ecdaba99"],[-2,4,u?"#6a362d":"#727b64"],[44,2,"#efe0c44a"]])d.fillStyle=M,d.fillRect(_+m,0,p,g?l:c);for(let _=0;_<(g?c:l);_+=3)d.fillStyle=t()>.5?"#e3d69522":"#2016112f",d.fillRect(_,0,1,g?l:c)}d.resetTransform();const f=d.createLinearGradient(0,0,0,c);f.addColorStop(0,"#00000049"),f.addColorStop(.08,"#fff6bb1a"),f.addColorStop(.7,"#00000000"),f.addColorStop(1,"#0e061490"),d.fillStyle=f,d.fillRect(0,0,l,c)})}const r=n(384,512,l=>{l.fillStyle="#563a28",l.fillRect(0,0,384,512);for(let u=0;u<1800;u++){const d=t()*384,f=t()*912-400;l.strokeStyle=t()<.4?"#b084531f":"#170c061d",l.lineWidth=.4+t()*2.9,l.beginPath(),l.moveTo(d,f),l.quadraticCurveTo(d+Math.sin(d*.15)*9,f+149,d+2,f+144+t()*300),l.stroke()}const c=l.createLinearGradient(0,0,384,0);for(const[u,d]of[[0,"#230f0788"],[.015,"#db924533"],[.27,"#14080728"],[.94,"#cc814016"],[1,"#19080588"]])c.addColorStop(u,d);l.fillStyle=c,l.fillRect(0,0,384,512)},.48),o=n(768,896,l=>{l.fillStyle="#291e18",l.fillRect(0,0,768,896);for(let c=0;c<768;c+=32){l.fillStyle=["#7b583d","#806044","#634837","#886746","#77573b"][Math.floor(t()*5)],l.fillRect(c,0,31,896),l.fillStyle="#fed49c55",l.fillRect(c+1,0,1,896);for(let u=0;u<390;u++)l.fillStyle=t()<.5?"#23160f22":"#ffd69914",l.fillRect(c+t()*30,t()*1e3-110,1+t(),t()*118);l.fillStyle="#120e0bbb",l.fillRect(c,t()*600+120,32,1.3)}for(const[c,u,d,f]of[[0,2.1,2.87,.94],[1.91,-.43,.68,3.54],[-1.63,-.44,1,1.14],[-1.79,1.94,.67,.67]])for(let g=0;g<19;g++){const _=g*2.35;l.fillStyle="#0907091a",l.fillRect(384-(c+d/2)*169-_,448+(u-f/2)*164-_,d*169+2*_,f*164+2*_)}for(let c=0;c<80;c++)l.strokeStyle="#10080608",l.strokeRect(c,c,768-2*c,896-2*c)},.73),a=n(512,384,l=>{l.fillStyle="#cbb6a5",l.fillRect(0,0,512,384);for(let c=4;c<512;c+=13){l.fillStyle="#6d463215",l.fillRect(c,0,1,384);for(let u=c%2*13;u<384;u+=26)for(const d of[-1,1])l.beginPath(),l.ellipse(c+d*2.4,u,1.6,3.8,.67*d,0,Math.PI*2),l.fill()}for(let c=0;c<26e3;c++)l.fillStyle=t()<.5?"#66412318":"#fff4d633",l.fillRect(t()*512,t()*384,1+t()*2,1+t()*3);for(let c=0;c<28;c++)l.strokeStyle="#200e090d",l.strokeRect(c,c,512-2*c,384-2*c)}),h=n(768,160,l=>{l.fillStyle="#231d1c",l.fillRect(0,0,768,160);for(let c of[5,13,28,132,147,155])l.fillStyle="#d3b88a",l.fillRect(0,c,768,2);for(let c=0;c<=768;c+=64){for(let u=0;u<8;u++)l.fillStyle=u%2?"#36211e":"#c3ab82",l.beginPath(),l.ellipse(c,80,40-u*4,51-u*6,0,0,Math.PI*2),l.fill();l.fillStyle="#d1b892";for(let u of[21,140])for(let d=0;d<4;d++)l.fillRect(c+d*16,u-3,6,6)}});return{rug:new he({map:e,roughness:1}),plaid:s(864,288,!1),wool:s(288,288,!0),runner:h,walnut:r,walls:a,floor:o,brass:new he({color:11963470,roughness:.43,metalness:.22}),velvet:new he({color:2703158,roughness:1}),shade:new he({color:15118443,emissive:16751938,emissiveIntensity:.81,side:ke})}}function c_({room:i,materials:t,boxes:e,block:n,stock:s}){const r=t.refuge,o=e.box.bind(e),a=_e(854),h=Math.PI;function l(m,p,M,x,v,b,T,A){const R=new Bt(new Xs(v,b,T,2,A),m);return R.position.set(p,M,x),i.add(R),R}function c(m,p,M,x,v,b,T){const A=new Bt(new kn(v,b,T,24),m);return A.position.set(p,M,x),i.add(A),A}o(r.floor,0,.002,0,4.55,.02,5.46),o(t.plaster,0,3.29,0,4.61,.12,5.46),o(r.walls,0,1.61,2.66,4.55,3.23,.1),n(0,2.66,4.55,.1);for(const m of[-1,1])o(r.walls,m*2.31,1.61,0,.16,3.23,5.48),n(m*2.31,0,.16,5.48),o(r.walls,m*1.52,1.61,-2.682,1.36,3.23,.06),o(t.darkWood,m*2.21,.076,0,.06,.148,5.44),o(t.pale,m*2.21,3.194,0,.07,.092,5.44),o(t.darkWood,m*.804,1.16,-2.64,.1,2.32,.11);o(r.walls,0,2.77,-2.682,1.7,.92,.06),o(t.darkWood,0,2.3,-2.64,1.72,.1,.11),o(t.darkWood,0,.075,2.59,4.44,.15,.06),o(t.pale,0,3.194,2.58,4.44,.092,.068);const u=new ai(2.94,1.57,62,12),d=u.attributes.position;for(let m=0;m<d.count;m++){const p=d.getX(m),M=d.getY(m);d.setXYZ(m,p,M-.015*Math.cos(p*7),.009*Math.sin(p*27)+.014*Math.cos(p*12)*(1-M))}u.computeVertexNormals();const f=new Bt(u,r.rug);f.position.set(0,2.086,2.544),f.rotation.y=h,i.add(f),o(t.darkWood,0,2.88,2.55,3.06,.035,.038);for(let m=0;m<178;m++){const p=m*.0165-1.46,M=.043+a()*.044;o(m%3?r.brass:t.pale,p,1.307-M*.5-.015*Math.cos(p*7),2.544-.009*Math.sin(p*27)-.025*Math.cos(p*12),.009,M,.012)}o(t.darkWood,0,3.04,2.552,.026,.228,.027),o(t.darkWood,0,3.08,2.552,.148,.027,.027),n(0,2.075,2.79,1.03),o(t.shadow,0,.101,2.07,2.55,.17,.81),l(r.plaid,0,.26,2.07,2.68,.28,.92,.046),l(r.plaid,0,.467,2.01,2.31,.214,.8,.069),l(r.plaid,0,.841,2.375,2.42,.755,.31,.103).rotation.x=.12,l(r.runner,0,.578,1.92,2.18,.023,.55,.009),o(r.runner,0,.517,1.65,2.18,.119,.024);for(let m=-3;m<=3;m++)for(const p of[.735,1.021])o(r.velvet,m*.314,p,2.201+(p-.82)*.12,.032,.031,.024);for(const m of[-1,1])l(r.velvet,m*1.257,.693,2.343,.273,1.039,.379,.115),l(r.velvet,m*1.263,.491,1.991,.275,.489,.875,.104),l(r.walnut,m*1.263,.45,1.563,.139,.41,.035,.017),o(r.brass,m*1.263,.578,1.536,.043,.043,.021),o(r.walnut,m*1.27,.094,1.716,.125,.18,.116);n(1.922,-.43,.633,3.55),o(t.shadow,2.175,1.28,-.43,.079,2.54,3.52);for(const m of[.086,2.546])o(r.walnut,1.92,m,-.43,.645,.112,3.59);for(const m of[-2.18,-1.146,.286,1.31])o(r.walnut,1.928,1.32,m,.6,2.47,.05);for(const m of[-1.665,.802])for(const p of[-1,1]){const M=m+.242*p;o(r.walnut,1.624,1.575,M,.065,1.849,.473),o(r.walnut,1.616,.388,M,.064,.466,.473);for(const x of[.397,1.267]){const v=m+.071*p;o(r.brass,1.531,x,v,.024,.153,.022);for(const b of[-1,1])o(r.brass,1.556,x+b*.067,v,.071,.02,.025)}}for(const m of[.535,1.158,1.763,2.217])o(r.walnut,1.895,m,-.43,.595,.05,1.409);for(const m of[.316,.69,.998])o(r.walnut,1.604,m,-.43,.07,.263,1.337),o(r.brass,1.538,m,-.43,.032,.028,.314);o(r.walnut,2.109,1.456,-.43,.038,.57,1.383);for(let m=0;m<10;m++){const p=-1.05+m*.068,M=.22+a()*.15;o([t.paper,t.steel[2],t.blue,t.darkWood,t.steel[1]][m%5],1.864,1.79+M/2,p,.33,M,.062);for(const x of[.04,.08])o(r.brass,1.694,1.79+x,p,.012,.008,.057)}for(let m=0;m<3;m++){const p=-.13+.147*m;c(t.porcelain,1.85,1.844,p,.061,.041,.108),c(r.brass,1.85,1.893,p,.062,.062,.012)}s("water",1.68,1.184,-.758),s("food",1.68,1.184,-.121),n(-1.655,-.48,1.079,1.14);for(const m of[-1,1]){for(const p of[-1.366,-1.97])o(r.walnut,p,.155,-.48+m*.415,.086,.284,.09);l(t.cloth,-1.62,.532,-.48+m*.474,.936,.43,.173,.07),l(r.walnut,-1.584,.761,-.48+m*.474,.901,.068,.168,.03)}l(r.wool,-1.665,.361,-.48,1,.308,.926,.107),l(r.wool,-2,.812,-.48,.271,1.004,1.04,.115).rotation.z=.17,l(r.wool,-1.824,1.102,-.48,.153,.534,.994,.065).rotation.z=.21,l(r.wool,-1.95,1.307,-.48,.368,.112,1.001,.055),o(r.walnut,-2.176,1.817,-.495,.07,.864,1.218),o(t.landscape,-2.131,1.817,-.495,.025,.78,1.116),n(-1.798,1.923,.668,.672),o(r.walnut,-1.798,.334,1.923,.642,.627,.645),o(t.wood,-1.798,.66,1.923,.695,.05,.694);for(const m of[.212,.477])o(r.walnut,-1.798,m,1.589,.593,.243,.04),o(r.brass,-1.798,m,1.557,.109,.032,.047);c(r.brass,-1.798,.713,1.923,.126,.159,.059),c(r.brass,-1.798,.923,1.923,.026,.036,.386),c(r.shade,-1.798,1.227,1.923,.165,.277,.323);for(const[m,p]of[[.28,1.068],[.17,1.391]])c(r.brass,-1.798,p,1.923,m,m,.021);const g=new Pi(16756577,3.8,3.85,1.7);g.position.set(-1.709,1.176,1.885);const _=new Pi(16770758,16.5,5.81,1.55);_.position.set(.13,2.461,.064),i.add(g,_),c(t.porcelain,0,3.16,0,.277,.304,.094),c(t.amber,0,3.08,0,.295,.178,.098),e.apply(i)}function h_({room:i,cell:t,materials:e,boxes:n,draw:s,random:r,block:o,container:a,loose:h,hide:l}){const c=n.box.bind(n),u=t.rooms??1,d=t.bathroom,f=.64,g=-.96,_=Math.PI,m=t.id%2?e.cloth:e.cushion,p=t.id%2?e.cushion:e.cloth,M=3.47;function x(L,N,F,$,q,Q){c(L,N,q*.5,F,$,q,Q),o(N,F,$,Q)}function v(L,N,F,$,q,Q,nt,It=1){const bt=new Bt(new kn(.5,It*.5,1,12),L);return bt.position.set(N,F,$),bt.scale.set(q,Q,nt),i.add(bt),bt}function b(L,N,F,$,q){const Q=(It,bt,Z=0)=>{if(bt<=It)return;const ht=L?(It+bt)/2:N,ot=L?N:(It+bt)/2,Tt=L?bt-It:.12,At=L?.12:bt-It;c(e.wallPaper,ht,(M+Z)/2,ot,Tt,M-Z,At),Z||(c(e.darkWood,ht,.065,ot,Tt+.028,.13,At+.028),o(ht,ot,Tt,At))};if(q===void 0)return Q(F,$);const nt=.56;Q(F,q-nt),Q(q+nt,$),Q(q-nt,q+nt,2.22);for(const It of[-1,1]){const bt=q+It*nt;c(e.wood,L?bt:N,1.12,L?N:bt,L?.085:.185,2.24,L?.185:.085)}c(e.wood,L?q:N,2.22,L?N:q,L?1.22:.19,.1,L?.19:1.22),c(e.darkWood,L?q:N,.02,L?N:q,L?1.15:.15,.034,L?.15:1.15)}c(e.parquet,0,-.003,0,5.44,.022,5.44);for(const L of[-1,1])c(e.wallPaper,L*2.703,1.72,0,.029,3.44,5.42),c(e.darkWood,L*2.68,.067,0,.041,.134,5.36),c(e.wallPaper,L*1.767,1.72,-2.703,1.868,3.44,.029),c(e.darkWood,L*1.767,.067,-2.68,1.869,.134,.041),c(e.pale,L*2.656,3.38,0,.085,.14,5.36),c(e.pale,0,3.38,L*2.656,5.36,.14,.085);c(e.wallPaper,0,1.72,2.703,5.4,3.44,.029),c(e.darkWood,0,.067,2.68,5.36,.134,.041),(u>1||d)&&(d&&(b(!1,g,-2.7,0,-1.31),b(!0,0,-2.7,g)),u===2&&b(!0,0,d?g:-2.7,2.7,0),u===3&&(b(!0,0,d?g:-2.7,f,0),b(!0,0,f,2.7,1.36),b(!1,f,.06,2.7)));function T(L,N){c(e.trim,L,3.42,N,.19,.09,.19),c(e.shadow,L,3.18,N,.022,.51,.022),v(e.porcelain,L,2.88,N,.21,.22,.21,2.08),v(e.pale,L,2.76,N,.45,.029,.45),v(e.porcelain,L,2.73,N,.1,.086,.1,.61)}function A(L,N,F,$){c(m,L,.016,N,F,.015,$);for(const q of[-1,1]){for(const Q of[.065,.135])c(e.pale,L,.025,N+q*($/2-Q),F,.002,.025),c(e.pale,L+q*(F/2-Q),.025,N,.025,.002,$);for(let Q=0;Q<17;Q++)c(e.pale,L-F/2+F*(Q+.5)/17,.013,N+q*($/2+.025),.023,.009,.072)}}function R(L,N){const F=Math.sign(L);c(e.darkWood,L,1.83,N,.074,.79,1.03),c(e.can,L-.04*F,1.83,N,.02,.71,.95),c(e.landscape,L-.052*F,1.83,N,.015,.66,.9)}function y(L){c(e.trim,L,1.96,2.64,1.83,1.62,.096),c(e.windowPane,L,1.96,2.575,1.68,1.49,.038),c(e.pale,L-.18,1.96,2.54,.062,1.52,.072),c(e.pale,L,2.35,2.54,1.72,.063,.061),c(e.pale,L,1.14,2.55,1.97,.078,.22),c(e.darkWood,L,2.9,2.44,2.17,.045,.048);for(const N of[-1,1])for(let F=0;F<7;F++){const $=L+N*(.63+F*.06);c(m,$,1.92,2.427+F%2*.044,.079,1.93-F%3*.013,.055,N*(F%2?.54:-.54)),c(e.metal,$,2.89,2.44,.015,.079,.02)}}function S(L,N,F){const $=[e.cloth,e.paper,e.darkWood,e.blue,e.wood];for(let q=0;q<$.length;q++){const Q=.21+q%3*.027,nt=L+q*.052;c($[q],nt,N+Q/2,F,.049,Q,.16),c(e.can,nt,N+Q*.72,F-.081,.046,.014,.005)}}function C(L,N,F,$=!1){const q=$?_/2:_;x(e.darkWood,N,F,$?.6:.48,.72,$?.48:.6),c(e.wood,N,.739,F,.524,.056,.64,q);const Q=new pe;Q.position.set(N,0,F),Q.rotation.y=q,i.add(Q),s(Q,e.wood,.25,.495,0,.036,.37,.555),s(Q,e.can,.29,.55,0,.065,.034,.185);const nt=Math.cos(q),It=-Math.sin(q);for(const bt of[-1,1])s(Q,e.darkWood,.13,.45,bt*.255,.24,.26,.029);c(e.wood,N+nt*.245,.177,F+It*.245,.035,.2,.545,q),c(e.pale,N+nt*.28,.193,F+It*.28,.058,.026,.126,q),a(L,N+nt*.33,.54,F+It*.33,Q,"тумбу")}function U(){const L=e.steel[t.id%e.steel.length];x(L,2.34,-1.33,.63,.85,.96),c(e.ceramic,2.66,1.44,-1.71,.037,1.29,1.86),c(e.foil,2.34,.87,-1.33,.67,.06,.99),c(e.shadow,2.34,.906,-1.38,.39,.012,.54),c(e.metal,2.34,.914,-1.38,.34,.009,.49),c(e.foil,2.57,1.055,-1.38,.038,.33,.037),c(e.foil,2.45,1.2,-1.38,.27,.036,.041),c(e.foil,2.33,1.17,-1.38,.032,.077,.035);for(const N of[-1,1])c(L,2.016,.446,-1.33+.23*N,.042,.71,.445),c(e.can,1.974,.617,-1.33+.085*N,.055,.19,.03),c(e.wood,2.47,1.99,-1.33+.25*N,.4,.62,.49),c(e.can,2.243,1.855,-1.33+.071*N,.057,.128,.028);x(e.porcelain,2.34,-2.174,.623,.88,.68),c(e.metal,2.014,.386,-2.174,.033,.472,.55),c(e.shadow,1.99,.386,-2.174,.024,.376,.441),c(e.foil,1.962,.642,-2.174,.084,.046,.559);for(let N=0;N<4;N++)v(e.trim,2.34+(N%2?.134:-.134),.893,-2.174+(N>1?.16:-.16),.218,.022,.218),c(e.metal,2,.755,-2.377+N*.135,.068,.06,.059);if(v(e.blue,2.47,.984,-2.01,.219,.161,.219,.93),v(e.foil,2.47,1.073,-2.01,.233,.021,.233),c(e.trim,2.47,1.105,-2.01,.058,.047,.058),c(e.metal,2.47,1.03,-2.215,.035,.033,.211),!d){x(e.pale,-2.22,-2.25,.77,1.87,.78);for(const[N,F]of[[.674,1.196],[1.587,.53]])c(e.porcelain,-2.22,N,-1.837,.753,F,.07),c(e.foil,-1.939,N+F*.25,-1.788,.05,.194,.064);c(e.paper,-2.23,.96,-1.795,.21,.265,.01,-.007),c(e.blue,-2.22,1.082,-1.78,.061,.041,.027),c(e.wood,-2.2,.777,-.71,.84,.072,.81),o(-2.2,-.71,.84,.81);for(const N of[-.32,.32])for(const F of[-.31,.31])c(e.darkWood,-2.2+N,.39,-.71+F,.062,.78,.062);v(e.porcelain,-2.36,.833,-.59,.25,.036,.25,.71),v(e.blue,-2.37,.876,-.94,.104,.13,.104,.91)}if(u>1)C(0,2.4,-.48),c(e.paper,2.41,.794,-.54,.234,.038,.167,.15),r()<.4?h(0,d?2.18:-1.95,d?.91:.82,d?-.945:-.71):r()<.25&&h(0,.36,.027,-.67),T(.53,-1.32);else{c(e.wood,2.357,.861,-.537,.659,.079,.637),o(2.357,-.537,.659,.637);for(const N of[2.089,2.596])for(const F of[-.754,-.302])c(e.darkWood,N,.41,F,.055,.821,.055);v(e.porcelain,2.285,.924,-.492,.239,.042,.239,.762),v(e.porcelain,2.464,.97,-.702,.111,.14,.111,.88),c(e.pale,2.443,1.786,-.493,.331,.058,.497);for(let N=0;N<3;N++)v([e.can,e.paper,e.porcelain][N],2.388,1.898,-.663+.146*N,.107,.167,.107),v(e.trim,2.388,1.994,-.663+.146*N,.113,.026,.113)}}function z(L){x(e.darkWood,-2.214,1.32,.8,.343,1.98),c(m,-2.504,.714,1.32,.245,.83,1.98);for(const N of[-1,1])c(m,-2.118,.454,1.32+N*.393,.657,.219,.772),c(m,-2.21,.61,1.32+N*.904,.89,.554,.201),c(p,-2.27,.765,1.32+N*.444,.202,.415,.48,N*.15);R(-2.636,1.36),y(-.7),A(-.767,1.05,1.69,1.36),x(e.wood,-.68,2.357,1.16,.619,.53),c(e.darkWood,-.68,.902,2.34,.858,.56,.486),c(e.trim,-.745,.909,2.08,.641,.477,.062),c(e.metal,-.745,.909,2.04,.573,.416,.037);for(const N of[.975,1.084])v(e.pale,-.33,N,2.07,.079,.065,.079).rotation.x=_/2;for(let N=0;N<6;N++)c(e.shadow,-.332,.724+N*.027,2.085,.103,.013,.026);S(-.89,.098,2.066),C(L,.237,2.36,!0),r()<.4?h(L,-1.182,.625,2.21):r()<.25&&h(L,-.721,.031,1.26),T(-.97,1.37)}function H(L){const N=u===3;x(e.darkWood,1.698,2.268,1.45,2.26,.72);for(const F of[-1,1]){const $=1.698+.353*F;c(e.wood,$,1.114,1.887,.684,2.072,.061),c(e.darkWood,$,1.299,1.85,.549,1.343,.021),c(e.wood,$,1.299,1.834,.473,1.272,.015),c(e.can,1.698+F*.094,1.156,1.802,.038,.202,.083)}c(e.wood,1.698,2.26,2.252,1.53,.113,.804),c(e.darkWood,1.611,2.461,2.255,.876,.288,.54);for(const F of[-1,1])c(e.metal,1.611+F*.272,2.467,2.255,.048,.3,.551);if(c(e.pale,1.611,2.467,1.965,.15,.044,.07),l(1.698,1.75),C(L,2.404,.862),c(e.darkWood,2.416,.8,.7,.29,.052,.179,.06),c(e.paper,2.416,.851,.7,.244,.047,.16,-.09),v(e.porcelain,2.425,.864,1,.104,.194,.104,1.22),N){R(2.626,.897),c(e.wood,.845,1.733,1.168,.301,.048,1.32);for(let F=0;F<12;F++){const $=.202+F%4*.028;c([e.wood,e.blue,e.can,e.cloth][F%4],.84,1.757+$/2,.774+F*.063,.224,$,.061)}A(1.48,.925,1.03,1.44),T(1.565,1.35)}else{y(-.407),R(-2.628,1.37),x(e.darkWood,-2.035,1.486,1.084,.372,2.082),c(e.wood,-2.035,.569,2.538,1.126,1.104,.078),c(e.porcelain,-2.035,.476,1.47,1.047,.228,2.013),c(m,-2.033,.601,1.133,1.081,.131,1.43),c(m,-1.496,.487,1.133,.05,.334,1.431);for(const F of[1.546,1.619,1.73])c(p,-2.033,.674,F,1.084,.017,.037);c(e.porcelain,-2.06,.697,2.204,.748,.209,.433,.094),x(e.wood,-1.095,2.307,.618,.626,.532),c(e.pale,-1.095,.736,2.307,.041,.261,.041),v(p,-1.095,.94,2.307,.212,.25,.212,1.6),A(-.232,1.131,2.097,1.526),T(-.27,1.164)}r()<.4?h(L,N?2.241:-1.28,N?.774:.637,N?.948:2.159):r()<.25&&h(L,N?1.28:.13,.031,.72)}function X(){c(e.ceramic,-1.86,.016,-1.38,1.65,.015,2.64);for(const nt of[-2.663,-.084])c(e.ceramic,-1.86,1.29,nt,1.646,2.544,.037);c(e.ceramic,-2.656,1.29,-1.373,.036,2.544,2.603);for(const[nt,It]of[[-2.27,.786],[-.409,.674]])c(e.ceramic,-1.035,1.29,nt,.028,2.544,It);c(e.pale,-2.103,2.94,-.126,.674,.36,.12);for(let nt=0;nt<7;nt++)c(e.trim,-2.103,2.818+nt*.041,-.196,.6,.019,.026);c(e.foil,-1.455,2.223,-2.573,.58,.137,.109),c(e.dimLamp,-1.455,2.222,-2.5,.492,.077,.05);for(const nt of[-2.534,-2.423]){v(e.foil,nt,1.752,-.231,.052,3.4,.052);for(const It of[.365,1.716,2.638])v(e.trim,nt,It,-.231,.072,.077,.072)}const L=-2.281,N=-1.788;x(e.pale,L,N,.723,.19,1.604),c(e.porcelain,L,.193,N,.62,.025,1.471);for(const nt of[-1,1])c(e.porcelain,L+nt*.325,.359,N,.073,.431,1.608),c(e.porcelain,L,.359,N+nt*.766,.637,.429,.078),c(e.porcelain,L+nt*.325,.59,N,.103,.052,1.63),c(e.porcelain,L,.59,N+nt*.786,.56,.052,.099);v(e.metal,L,.211,-2.359,.075,.013,.075),c(e.foil,L,.92,-2.553,.363,.057,.082),c(e.foil,L,.909,-2.436,.047,.041,.225),c(e.foil,L,.885,-2.327,.051,.067,.055);for(const nt of[-1,1])v(e.foil,L+nt*.145,.976,-2.552,.078,.077,.078),v(nt===1?e.blue:e.paper,L+nt*.145,1.019,-2.552,.042,.01,.042);v(e.foil,L,1.556,-2.584,.034,1.263,.034),c(e.foil,L,2.172,-2.432,.033,.035,.335),v(e.foil,L,2.124,-2.27,.072,.084,.072,2.27),v(e.trim,L,2.079,-2.27,.151,.014,.151),c(e.foil,-2.55,1.492,-1.637,.132,.038,.575),c(m,-2.493,1.284,-1.635,.042,.473,.407),c(p,-2.463,1.122,-1.635,.02,.036,.405);const F=-1.918;o(F,-.498,.49,.797),v(e.porcelain,F,.167,-.476,.258,.277,.293,1.27),v(e.porcelain,F,.358,-.551,.426,.24,.541,.5),v(e.trim,F,.482,-.551,.35,.013,.451),v(e.blue,F,.49,-.551,.237,.007,.315);const $=new Bt(new dr(.178,.035,6,16),e.pale);$.rotation.x=_/2,$.position.set(F,.495,-.551),$.scale.y=1.235,i.add($),c(e.porcelain,F,.667,-.228,.465,.519,.212),c(e.porcelain,F,.945,-.228,.506,.055,.246),v(e.foil,F,.982,-.228,.076,.021,.076),c(e.foil,-1.396,.881,-.171,.241,.029,.104),v(e.porcelain,-1.385,.843,-.241,.121,.098,.121).rotation.z=_/2;const q=-1.431;o(q,-2.434,.644,.445),v(e.porcelain,q,.423,-2.461,.194,.808,.152,1.36),v(e.porcelain,q,.805,-2.428,.673,.226,.426,.51),v(e.foil,q,.922,-2.398,.496,.011,.276),v(e.metal,q,.93,-2.398,.051,.009,.048),v(e.foil,q,.977,-2.573,.032,.185,.031),c(e.foil,q,1.055,-2.511,.034,.032,.144),c(e.pale,q,1.575,-2.595,.606,.642,.062);for(const nt of[-1,1])c(e.porcelain,q+nt*.288,1.575,-2.548,.038,.632,.149);for(const nt of[1.275,1.575,1.874])c(e.porcelain,q,nt,-2.548,.58,.036,.149);for(const[nt,It,bt]of[[-.17,1.362,e.paper],[-.06,1.362,e.blue],[.164,1.662,e.cloth]])v(bt,q+nt,It,-2.517,.074,.132,.071),v(e.porcelain,q+nt,It+.076,-2.517,.06,.026,.06);const Q=new pe;Q.position.set(q+.302,1.575,-2.451),i.add(Q),s(Q,e.medicine,-.302,0,0,.604,.643,.043),s(Q,e.foil,-.547,0,.039,.035,.094,.061),a(0,q,1.575,-2.14,Q,"аптечку")}c(e.pale,1.009,1.318,-2.66,.102,.149,.074),c(e.porcelain,1.008,1.316,-2.612,.066,.094,.028),c(e.wood,1.557,1.787,-2.628,.749,.15,.076);for(const L of[1.32,1.56,1.8])c(e.foil,L,1.792,-2.555,.031,.031,.098),c(e.foil,L,1.818,-2.507,.03,.061,.031);c(m,1.538,1.389,-2.555,.14,.804,.046),c(m,1.589,1.476,-2.494,.123,.67,.044),c(p,1.538,1.046,-2.522,.14,.027,.026),c(e.dirt,0,.017,-2.217,1.233,.017,.645);for(let L=0;L<8;L++)c(e.trim,0,.03,-2.481+.076*L,1.19,.013,.028);U(),u===3&&z(1),H(u-1),d&&X(),n.apply(i)}const u_=[[-.61,1],[.61,1],[1,.52],[1,-.55],[.62,-1],[-.62,-1],[-1,-.55],[-1,.52]];function f_(){const t=new Uint8Array(65536),e=_e(7921),n=Array.from({length:256},()=>e());for(let r=0;r<128;r++)for(let o=0;o<128;o++){const a=n[(o>>3)+(r>>3)*16],h=e()<.02?46:0,l=(o+r*2)%4===0?13:0,c=Math.floor(207+e()*27+a*19-l-h);t.set([c,c,c+2,255],(o+128*r)*4)}const s=new Dc(t,128,128);return s.wrapS=s.wrapT=$s,s.magFilter=Ue,s.minFilter=ni,s.generateMipmaps=s.needsUpdate=!0,new he({map:s,vertexColors:!0,flatShading:!0,side:ke,roughness:.88})}class Ye{constructor(){J(this,"positions",[]);J(this,"colors",[]);J(this,"uv",[]);J(this,"paint",new kt)}face(t,e,n,s,r){this.paint.setHex(t);const o=new I(n[0]-e[0],n[1]-e[1],n[2]-e[2]),a=new I(s[0]-e[0],s[1]-e[1],s[2]-e[2]),h=o.cross(a),l=Math.abs(h.y)>Math.max(Math.abs(h.x),Math.abs(h.z)),c=!l&&Math.abs(h.x)>Math.abs(h.z);for(const[u,d,f,g=1]of r?[e,n,s,e,s,r]:[e,n,s])this.positions.push(u,d,f),this.colors.push(this.paint.r*g,this.paint.g*g,this.paint.b*g),this.uv.push((c?f:u)*2.6,(l?f:d)*2.6)}join(t,e,n,s=!0){for(let r=0;r<e.length-(s?0:1);r++){const o=(r+1)%e.length;this.face(t,e[r],n[r],n[o],e[o])}}cap(t,e){for(let n=2;n<e.length;n++)this.face(t,e[0],e[n-1],e[n])}cut(t,e,n=u_){let s;for(const[r,o,a,h=0,l=0,c=1,u=0]of e){const d=n.map(([f,g])=>[h+o*f,r+u*(f+g*.34),l+a*g,c]);s?this.join(t,s,d):this.cap(t,d),s=d}this.cap(t,s.reverse())}strap(t,e,n){const s=r=>n.map(([o,a,h,l])=>[o+r*e/2,a,h,l]);this.join(t,s(-1),s(1),!1)}attach(t,e,n){const s=new Te;s.setAttribute("position",new qt(this.positions,3)),s.setAttribute("color",new qt(this.colors,3)),s.setAttribute("uv",new qt(this.uv,2)),s.computeVertexNormals();const r=new Bt(s,e);return r.name=n,t.add(r),r}}const xi=Math.PI*2,Xc=[[-55.8,-2.25],[2.28,4.12],[8.4,55.8]],ra=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]];function d_(){const i=_e(6944);return[[-.42,6.93,.77,.57,-.67,.043],[5.36,7.68,.99,.58,-.86,.034],[6.27,8.03,.26,.17,-.44,.016],[4.67,8.59,.23,.13,-1.14,-.081],[1.01,4.3,.46,.33,.38,-.123],[-.91,4.32,.39,.69,.14,.022],[.32,5.94,.17,.14,.83,-.061],[-1.6,7.5,.26,.16,1,-.076],[.69,8.68,.69,.42,-.14,-.098],[-1.57,9.34,.68,.4,-.63,.042],[-3.61,5.01,.37,.82,-.87,.044],[3.36,3.74,.6,.31,.9,.046],[-6.31,10.1,1.12,.43,-.17,-.14],[6.8,12.77,.95,.53,.42,.048],[-4.02,12.67,.76,.52,.9,.028],[2.91,11.55,.48,.57,1,-.123],[-9.7,3.1,.61,.48,.41,-.107],[11.11,5.98,1.28,.53,-.13,.052]].map(([t,e,n,s,r,o])=>{const a=Math.round(14+(n+s)*13),h=Array.from({length:a},(l,c)=>{const u=(c+i()*.57)*xi/a,d=.82+i()*.28+.102*Math.sin(3*u)+.073*Math.cos(7*u),f=n*d*Math.cos(u),g=s*d*Math.sin(u);return[t+f*Math.cos(r)-g*Math.sin(r),e+f*Math.sin(r)+g*Math.cos(r)]});return{center:[t,e],rim:h,wet:o>0,depth:Math.abs(o)}})}function p_(i){const t=document.createElement("canvas"),e=48;t.width=32*e,t.height=16*e;const n=t.getContext("2d"),s=_e(51710),{width:r,height:o}=t,a=n.createImageData(r,o),h=a.data,l=Float32Array.from({length:256*128},()=>s()-.5);for(let _=0,m=0;_<o;_++){const p=_>8.85*e,M=_<1.18*e;for(let x=0;x<r;x++,m+=4){const v=s(),b=l[(x>>1&255)+(_>>1&127)*256],T=l[(x>>3&255)+(_>>3)*256],A=(p?84:M?107:99)+b*27+T*10+(v>.936?43:v<.1?-39:(v-.5)*43);h[m]=A,h[m+1]=A+2,h[m+2]=A+(p?3:-1),h[m+3]=255}}n.putImageData(a,0,0),n.setTransform(e,0,0,e,r/2,0);const c=(_,m=!0)=>{n.beginPath();for(const[p,M]of _)n.lineTo(p,M);m&&n.closePath()},u=(_,m)=>{n.strokeStyle=_,n.lineWidth=m,n.stroke()},d=_=>{n.fillStyle=_,n.fill()};n.lineJoin="round";for(const _ of[10.02,11.55,12.85,14.37])for(let m=0;m<22;m++){const p=s()*38-23;n.fillStyle="#0c111516",n.fillRect(p,_+s()*.25,s()*10,.02+s()*.13)}for(let _=0;_<166;_++){const m=s()*30-15,p=s()*15.6,M=.1+s()*1.25,x=.07+s()*.64;c(Array.from({length:22},(v,b)=>{const T=b*xi/22,A=.4+s()*.76;return[m+Math.sin(T)*M*A,p+Math.cos(T)*x*A]})),d(_%5?"#09121923":"#9a856721")}for(const[_,m,p,M,x]of[[-.05,8.98,2.45,1.24,.061],[-1.21,4.8,1.31,2.3,-.075],[3.51,11.67,2.98,1.21,.041],[-6.46,11.22,3.8,2.44,-.074],[4.9,7.52,1.34,1.9,.18],[9.18,3.66,2.33,1.7,.07]]){n.save(),n.translate(_,m),n.rotate(x);const v=ra(-p/2,-M/2,p/2,M/2),b=[];v.forEach(([T,A],R)=>{const[y,S]=v[(R+1)%4];for(let C=0;C<17;C++)b.push([T+(y-T)*C/17+s()*.07,A+(S-A)*C/17+s()*.07])}),c(b),d("#22232964"),u("#16191c66",.082),u("#14161682",.028),n.restore()}function f(_,m,p,M,x){const v=[[_,m]];for(let b=0;b<M;b+=.109){const T=p+(s()-.5)*1.81;_+=Math.cos(T)*.14,m+=Math.sin(T)*.14,v.push([_,m]),x>.018&&s()<.18&&f(_,m,T+(s()<.5?1:-1)*.8,.26+s()*.68,x*.54)}c(v,!1),u("#23221e50",x*3),u("#111317c9",x)}for(let _=0;_<42;_++)f(s()*28-14,s()*15.6,s()*xi,.57+s()*2.2,.016+s()*.026);for(const{rim:_,center:[m,p],wet:M}of i){c(_),u(M?"#10151dc2":"#211f1a9a",.163),u("#121412ba",.086),u("#b7997245",.04);for(let x=1;x<_.length;x+=5+Math.floor(s()*5)){const[v,b]=_[x];f(v,b,Math.atan2(b-p,v-m),.17+s()*1.14,.017+s()*.037)}}n.fillStyle="#171a1990";for(let _=-16;_<16;_+=2)n.fillRect(_,.3,.025,.885);n.fillRect(-16,1.15,32,.032);for(let _=1;_<=5;_++){n.fillStyle="#0e121434",n.fillRect(-16,0,32,.27+_*.12),n.fillRect(-2.16,2.77,4.32,.055*_),n.fillRect(-16,15.48-.12*_,32,.12*_);for(const[m,p]of Xc)c(ra(m,6.65,p,8.78)),u("#090b0a32",.14+_*.11)}for(const[_,m]of[[-2.91,9.21],[3.6,9.2],[8.93,9.21],[-5.5,15]]){n.fillStyle="#211f1d",n.fillRect(_-.36,m-.23,.72,.46);for(let p=0;p<13;p++)n.fillStyle=p%3?"#605443":"#50493d",n.fillRect(_-.344+p*.055,m-.198,.029,.396);n.fillStyle="#9b8261",n.fillRect(_-.355,m-.222,.71,.023)}n.save(),n.translate(1.48,7.53),n.rotate(.23),n.beginPath(),n.arc(0,0,.395,0,xi),d("#252525");for(const _ of[.389,.331,.285,.128])n.beginPath(),n.arc(0,0,_,0,xi),u("#695742",.032);for(let _=0;_<22;_++)n.fillStyle=_%2?"#645545":"#504738",n.fillRect(-.023,.133,.046,.16),n.rotate(xi/22);n.fillStyle="#978977",n.font="bold .11px sans-serif",n.textAlign="center",n.fillText("ГТС",0,.035),n.restore();const g=new ls(t);return g.wrapS=$s,g.colorSpace=Re,g.magFilter=Ue,g.anisotropy=2,g}function m_(i){return new Gn({uniforms:{grain:{value:i}},side:ke,vertexShader:`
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
      }`})}function g_(i){const t=o=>o.map(([a,h])=>new ct(a,h)),e=t(ra(-56,0,56,15.51)),n=[...i.map(o=>t(o.rim)),...Xc.map(([o,a])=>t(ra(o,6.65,a,8.78)))],s=[...e,...n.flat()],r=new Te().setFromPoints(s.map(o=>new I(o.x,0,o.y)));return r.setAttribute("uv",new qt(s.flatMap(o=>[o.x/32+.5,1-o.y/16]),2)),r.setIndex(Vs.triangulateShape(e,n).flat().reverse()),r.computeVertexNormals(),r}function __(i,t,e){const n=_e(12653);function s(h,l,c,u=0){const d=[h,u+c*.74,l],f=[h-c,u,l+c*.49],g=[h+c*.85,u,l+c*.59],_=[h+c*.17,u,l-c];i.face(6906192,f,g,d),i.face(4537906,g,_,d),i.face(10063482,_,f,d)}for(const{center:[h,l],rim:c,depth:u,wet:d}of e){const f=(p,M,x)=>c.map(([v,b])=>{const T=p+n()*M;return[h+(v-h)*T,x,l+(b-l)*T,.52+n()*.59]}),g=f(1,0,0),_=f(.93,.064,-Math.min(.016,u*.44)),m=f(d?.79:.61,.14,-u);i.join(9798510,g,_),i.join(4339241,_,m);for(let p=0;p<m.length;p++){const M=m[p],x=m[(p+1)%m.length];if(d?t.face(16777215,[h,-u,l],M,x):i.face(3353635,[h,-u*1.14,l],M,x),n()>.47){const[v,b]=c[p],T=1.03+n()*.37;s(h+(v-h)*T,l+(b-l)*T,.007+n()*.041)}}}function r(h,l,c,u=0){const d=4+Math.floor(n()*5);for(let f=0;f<d;f++){const g=n()*xi,_=Math.sin(g),m=Math.cos(g),p=h+_*c*.3,M=l+m*c*.3,x=c*(.35+n()*.93),v=.007+x*.047,b=n()>.73?10324562:n()<.5?5462323:7502149,T=[p-m*v,u,M+_*v,.31];i.face(b,T,[p+m*v,u,M-_*v,.53],[p+_*c*.42,u+x,M+m*c*.43,1.3])}}function o(h,l,c,u=!1){const d=Math.ceil(c/1.03),f=c/d,g=(_,m,p)=>u?[h+p,m,l+_]:[h+_,m,l+p];for(let _=0;_<d;_++){const m=_*f+.008,p=m+f-.019,M=n()<.06?.034:.083+n()*.036,x=A=>[g(A,0,-.071),g(A,M-.021,-.071),g(A,M,-.051),g(A,M,.051),g(A,M-.016,.071),g(A,0,.071)],v=x(m),b=x(p),T=n()<.56?9472888:10722955;i.join(T,v,b,!1),i.cap(5525566,v),i.cap(5525566,b),n()<.8&&r(u?h-.1:h+m,u?l+m:l+.1,.06+.16*n())}}const a=(h,l,c,u)=>i.face(3619879,[h,0,l],[h,0,u],[c,0,u],[c,0,l]);for(const[h,l]of Xc){a(h,6.65,l,8.78);const c=Math.max(h,-23),u=Math.min(l,23);for(const d of[6.65,8.78])o(c,d,u-c);for(const d of[h,l])Math.abs(d)<20&&o(d,6.722,1.984,!0);for(let d=0;d<(u-c)*7;d++)r(c+.14+n()*(u-c-.28),6.79+n()*1.85,.064+n()*.28)}a(-56,15.51,56,56),o(-23,15.51,46);for(let h=0;h<126;h++)r(n()*36-18,15.65+n()*4,.08+n()*.31);for(let h=0;h<51;h++)r((n()>.5?-1:1)*(2.24+n()*12),.41+n()*.26,.08+n()*.17);for(let h=0;h<235;h++){const l=n()*26-13,c=(h%2?9.02:6.43)+(n()-.5)*.8;if(Math.abs(l)<2||l>4.18&&l<8.39)continue;const u=.024+n()*.055,d=n()*xi,f=Math.sin(d)*u,g=Math.cos(d)*u,_=[l-f,.005,c-g],m=[l+f,.015,c+g];i.face(9466170,_,[l-.53*g,.022,c+.53*f],m),i.face(5653800,_,[l+.57*g,.016,c-.57*f],m),n()<.44&&s(l+.09,c-.05,.008+n()*.02)}for(const[h,l]of[[-2.66,6.31],[3.22,8.98],[-1.95,3.47],[8.93,5.4],[-8.75,9.3]])i.face(11182475,[h,.005,l],[h+.154,.009,l+.066],[h+.108,.021,l+.19],[h-.025,.003,l+.154]),i.face(7694160,[h-.025,.003,l+.154],[h+.108,.021,l+.19],[h+.094,.04,l+.217])}class v_{constructor(t){J(this,"root",new pe);J(this,"map");J(this,"noise");const e=d_();this.map=p_(e);const n=new Bt(g_(e),new he({map:this.map,roughness:.64}));n.name="Асфальт",this.root.add(n);const s=_e(1479),r=new Uint8Array(16384*4);for(let l=0;l<r.length;l+=4){const c=148+s()*107;r[l]=r[l+1]=r[l+2]=c,r[l+3]=255}const o=this.noise=new Dc(r,128,128);o.wrapS=o.wrapT=$s,o.minFilter=ni,o.magFilter=Ue,o.generateMipmaps=o.needsUpdate=!0;const a=new Ye,h=new Ye;__(a,h,e),a.attach(this.root,new he({map:o,vertexColors:!0,roughness:.93,side:ke}),"Обочина"),h.attach(this.root,m_(o),"Лужи"),t.add(this.root)}dispose(){this.root.removeFromParent();for(const t of this.root.children)t instanceof Bt&&(t.geometry.dispose(),t.material.dispose());this.map.dispose(),this.noise.dispose()}}const Pn=192,Mi=6;function x_(){const i=_e(407),t=document.createElement("canvas");t.width=t.height=Pn*Mi;const e=t.getContext("2d");function n(o,a,h,l,c){e.fillStyle=c,e.fillRect(o,a,h,l)}for(let o=0;o<36;o++){e.save(),e.translate(o%Mi*Pn,Math.floor(o/Mi)*Pn),e.beginPath(),e.rect(0,0,Pn,Pn),e.clip();const a=o>=24,h=o>=16&&o<24,l=["#495259","#3b4448","#475055","#505651","#39464b"][o%5];n(0,0,Pn,Pn,l);const c=e.createLinearGradient(0,0,0,192);c.addColorStop(0,"#00060b99"),c.addColorStop(.18,"#030e1512"),c.addColorStop(.92,"#10131823"),c.addColorStop(1,"#1114145c"),n(0,0,Pn,Pn,c);for(let u=0;u<150;u++)n(i()*192,i()*192,1+i()*12,2+i()*43,i()<.4?"#04081017":"#d7e2db08");for(let u=0;u<72;u++)n(i()*192,0,1+i()*8,i()**3*105,"#03080919");for(const u of[0,190])n(u,0,2,192,"#101419");for(const u of[0,190])n(0,u,192,2,"#141a20");if(n(3,3,186,1,"#939b985e"),n(2,2,1,187,"#737d7a80"),o<4)o===1&&n(3,3,186,186,"#16171c73");else if(h){const u=["#303a3e","#576365","#293337","#494a42","#343a3d","#294145","#333636","#40464a"][o-16];n(2,2,188,188,u);for(let d=3;d<190;d+=7)n(d,2,1,188,"#b3c0bc54"),n(d+1,2,3,188,"#03090957");for(let d=0;d<60;d++)n(i()*192,1,i()*4,i()*110,"#35271db0");n(0,2,192,11,"#172024"),n(0,4,192,2,"#849191"),n(0,169,192,6,"#1a1f22")}else{const u=o%3===0?123:98,d=(Pn-u)/2,f=41,g=93;for(let M=0;M<36;M++)n(d+i()*u,f+g,i()*3,i()*54,"#040c1066");const _=["#edba7e","#ffd490","#ed9558","#e0aa63","#b7c8b3","#e89d5e","#ecd394","#ffbe65","#eb9554","#c3b994","#eabe86","#c9a989"][o-24];if(a){const M=e.createRadialGradient(96,90,29,96,90,110);M.addColorStop(0,_+"bc"),M.addColorStop(.55,_+"3f"),M.addColorStop(1,_+"00"),n(0,0,192,192,M)}n(d-5,f-5,u+10,g+10,"#161c20"),n(d-3,f-3,u+6,g+6,o%3===1?"#737977":"#43494b"),n(d,f,u,g,"#101416");const m=e.createLinearGradient(0,f,0,f+g);m.addColorStop(0,a?_:"#202d35"),m.addColorStop(.4,a?_:"#142028"),m.addColorStop(1,a?"#875337":"#060c12"),n(d+3,f+3,u-6,g-6,m);for(let M=0;M<2;M++){const x=i()*u*.42,v=M?d+u-3-x:d+3;n(v,f+3,x,g-6,a?"#311a1088":"#02060882");for(let b=0;b<x;b+=5)n(v+b,f+3,1+i()*2,g-6,"#03030347")}if(o%4===0){const M=i()*55+8;n(d+3,f+3,u-6,M,"#192229ba");for(let x=5;x<M;x+=4)n(d+3,f+x,u-6,2,"#88857862")}for(let M=0;M<6;M++){const x=i()**3*23;n(d+6+i()*(u-20),f+g-2-x,2+i()*11,x,a?"#301907bb":"#04090a9e")}const p=a?"#322821":"#394349";for(let M=1;M<(u>100?3:2);M++)n(d+u*M/(u>100?3:2)-2,f,4.6,g,p);o%3!==2&&n(d,f+24,u,4,p),n(d-6,f+g+3,u+12,3,a?"#927455":"#7b8380"),n(d-6,f+g+6,u+12,6,"#0e1114bd")}e.restore()}const s=e.getImageData(0,0,t.width,t.height);for(let o=0;o<s.data.length;o+=4){const a=(i()-.5)*18;for(let h=0;h<3;h++)s.data[o+h]+=a}e.putImageData(s,0,0);const r=new ls(t);return r.colorSpace=Re,r.anisotropy=4,r}const vu=`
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
`;class M_{constructor(t,e,n){J(this,"atlas",x_());J(this,"wall",new Rn({map:this.atlas,vertexColors:!0,side:ke,toneMapped:!1}));J(this,"sky",new Gn({side:Xe,depthWrite:!1,vertexShader:`
    varying vec3 ray;
    void main() {
      ray = position;
      gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position,1.);
    }`,fragmentShader:`
    varying vec3 ray;
    ${vu}
    void main() {
      gl_FragColor=vec4(mistColor(normalize(ray)),1.);
    }`}));const s=_e(4807),r=[],o=[],a=[],h=[],l=-4.95,c=.3,u=3.3,d=3.02;function f(p,M,x,v,b,T){const A=r.length/3,R=b%Mi/Mi,y=1-(Math.floor(b/Mi)+1)/Mi,S=.001,C=1/Mi-S;r.push(...p,...M,...x,...v);for(let U=0;U<4;U++)o.push(T,T,T);a.push(R+S,y+S,R+C,y+S,R+C,y+C,R+S,y+C),h.push(A,A+1,A+2,A+2,A+3,A)}function g(p,M,x,v,b,T,A){function R(y,S,C=0){return b?[p-C,S,M-y]:[p+y,S,M+C]}for(let y=0;y<x;y++){const S=A&&(y%6===0||y%6===3||y%6===4),C=b&&(y<1||y%4===2),U=T*(.77+s()*.32);for(let z=0;z<v;z++){const H=y*u,X=H+u,L=3.45+z*d,N=C?y%3:s()<.157?24+Math.floor(s()*12):4+Math.floor(s()*12),F=N>=24?1.65:U*(.81+s()*.24);if(f(R(H,L),R(X,L),R(X,L+d),R(H,L+d),N,F),!(C||!A||z>18)){if(S){const q=L+1.06,Q=H+.075,nt=X-.075,It=16+Math.floor(s()*8);f(R(Q,L,1.09),R(nt,L,1.09),R(nt,q,1.09),R(Q,q,1.09),It,U);for(const bt of[Q,nt])f(R(bt,L),R(bt,L,1.09),R(bt,q,1.09),R(bt,q),It,U*.55);if(f(R(Q,L-.015),R(nt,L-.015),R(nt,L-.015,1.09),R(Q,L-.015,1.09),1,.25),s()<.38){f(R(Q,q,1.09),R(nt,q,1.09),R(nt,L+d,1.09),R(Q,L+d,1.09),N,F*.77);for(const bt of[Q,nt])f(R(bt,q),R(bt,q,1.09),R(bt,L+d,1.09),R(bt,L+d),4,U*.48)}}else if(z<10){const $=H+.53,q=X-.53;f(R($,L+.805),R(q,L+.805),R(q,L+.805,.18),R($,L+.805,.18),1,.38),s()<.25&&!b&&(e.box(n.pale,p+X-.43,L+.53,M+.17,.66,.42,.35),e.box(n.trim,p+X-.51,L+.52,M+.36,.37,.31,.05))}}}}}g(l,c,22,36,!1,.72,!0),g(l,c,9,36,!0,.36,!0),g(l-16*u,-20,16,27,!1,.42,!1),g(-32,36,15,20,!0,.56,!1),g(-32,36,22,18,!1,.53,!1),g(37,36,11,22,!0,.53,!1);const _=new Te;_.setAttribute("position",new qt(r,3)),_.setAttribute("color",new qt(o,3)),_.setAttribute("uv",new qt(a,2)),_.setIndex(h),this.wall.onBeforeCompile=p=>{p.vertexShader=`varying vec3 skyRay;
`+p.vertexShader.replace("#include <fog_vertex>",`
        #include <fog_vertex>
        skyRay = position - cameraPosition;
        vFogDepth += max(position.y-8.,0.)*.83;
      `),p.fragmentShader=`varying vec3 skyRay;
`+vu+p.fragmentShader.replace("#include <fog_fragment>",`
        float amount = 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
        vec3 haze = fogColor;
        if (amount > .42) haze = mix(haze, mistColor(normalize(skyRay)), smoothstep(.42,.99,amount));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, amount);
      `)};const m=new Bt(new cs(139,24,16),this.sky);m.frustumCulled=!1,m.renderOrder=1,t.add(m,new Bt(_,this.wall));for(const p of[-1,1]){for(let M=0;M<17;M++){const x=p*(2+(M+.5)*u);e.box(n.panel,x,1.695,.04,u,3.51,.52)}e.box(n.trim,p*29,.29,.32,54,.59,.08),e.box(n.concrete,p*29,.62,.34,54,.09,.16);for(let M=0;M<15;M++){const x=p*(3.46+M*u);e.box(n.trim,p*(2.03+M*u),2,.307,.022,2.77,.018),e.box(n.metal,x,1.925,.38,1.78,1.82,.18),e.box(n.shadow,x,1.93,.48,1.63,1.68,.041),e.box(s()<.11?n.litWindow:n.night,x,1.93,.505,1.53,1.54,.02),e.box(n.trim,x,1.93,.526,.082,1.58,.045),e.box(n.trim,x,2.303,.528,1.57,.074,.04),e.box(n.concrete,x,1.015,.46,1.93,.085,.42);for(let v=-4;v<=4;v++)e.box(n.metal,x+v*.166,1.96,.586,.022,1.68,.027);for(const v of[1.37,2.5])e.box(n.metal,x,v,.58,1.57,.032,.037)}}e.box(n.concrete,0,3.4,.285,110,.127,.31),e.box(n.trim,l-25,3.36,-10,50,.18,21);for(const p of[-32,37])e.box(n.trim,p,1.6,15,.34,3.8,43);e.box(n.trim,2,1.6,36,70,3.8,.34);for(const p of[l+.035,4.92,14.82]){e.box(n.metal,p,22,.58,.114,44,.12);for(let M=0;M<10;M++)e.box(n.trimSteel,p,1.13+3.02*M,.58,.175,.1,.18)}for(const[p,M,x,v]of[[4.8,13.4,28,2.1],[4.8,13.58,28,2.22],[-4.8,22,17,3.7],[-4.8,22.17,17,3.9],[14.5,8,27,3.1]]){const b=[];for(let T=0;T<=12;T++){const A=T/12;b.push(new I(p-32*A,M-v*4*A*(1-A),.5+x*A))}t.add(new Bt(new _a(new zc(b),24,.018,4),n.shadow))}}dispose(){this.atlas.dispose(),this.wall.dispose(),this.sky.dispose()}}function y_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,h=new Te;let l=0;for(let c=0;c<i.length;++c){const u=i[c];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,f,c),l+=f}}if(e){let c=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+c);c+=i[d].attributes.position.count}h.setIndex(u)}for(const c in r){const u=xu(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;h.setAttribute(c,u)}for(const c in o){const u=o[c][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[c]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[c].length;++_)f.push(o[c][_][d]);const g=xu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;h.morphAttributes[c].push(g)}}return h}function xu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const c=i[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const o=new t(r),a=new qe(o,e,n);let h=0;for(let l=0;l<i.length;++l){const c=i[l];if(c.isInterleavedBufferAttribute){const u=h/e;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<e;g++){const _=c.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(c.array,h);h+=c.count*e}return s!==void 0&&(a.gpuType=s),a}const S_=new I(0,1,0);class qc{constructor(){J(this,"pieces",[])}add(t,e,n,s){s&&t.applyMatrix4(new le().makeRotationFromEuler(new An(...s))),t.translate(...n);const r=new kt(e);if(!t.hasAttribute("color")){const o=new Float32Array(t.attributes.position.count*3);for(let a=0;a<o.length;a+=3)r.toArray(o,a);t.setAttribute("color",new qe(o,3))}this.pieces.push(t.index?t.toNonIndexed():t)}oval(t,e,n,s=0,r=10){const o=new cs(1,r,Math.max(3,r*.5));this.add(o.scale(...n),t,e,[0,0,s])}rod(t,e,n,s,r=s,o=7){const a=new I(...n).sub(new I(...e)),h=new kn(r,s,a.length(),o);h.applyQuaternion(new os().setFromUnitVectors(S_,a.normalize())),this.add(h,t,[(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2])}mesh(t,e,n){const s=new Bt(y_(this.pieces),e);return s.name=n,t.add(s),this.pieces.length=0,s}}const E_=8885935,b_=3622231,Mu=1778994;function w_(i){i.oval(9477553,[-.014,0,0],[.145,.091,.088],-.22,14),i.oval(11845065,[-.036,-.018,0],[.111,.086,.084],-.18,12);for(let t=-2;t<=2;t++){const e=.19-.008*Math.abs(t);i.oval(b_,[e,-.049,t*.021],[.115,.014,.026],-.27,8),i.oval(6648970,[e+.077,-.064,t*.021],[.023,.009,.023],-.28,8),i.oval(Mu,[e+.094,-.074,t*.021],[.021,.009,.018],-.26,8)}for(const t of[-1,1]){const e=(n,s,r)=>[n,s,r*t];i.oval(6912401,e(.055,.007,.063),[.145,.077,.039],-.26,14);for(let n=0;n<5;n++){const s=.147-n*.012,r=.017-n*.016,o=.065+n*.004;i.oval(n%2?3753561:4740714,e(s,r,o),[.112,.014,.016],-.34,8),i.oval(Mu,e(s+.061,r-.025,o),[.053,.009,.016],-.34,8)}i.oval(E_,e(.014,.019,.082),[.104,.064,.03],-.24,14);for(let n=0;n<5;n++){const s=.068-n*.022;i.oval(n%2?10267326:9675448,e(s,.043-n*.006,.096),[.043,.022,.015],-.48,8)}for(const n of[.051,.095]){const s=n>.08?.103:.111;i.oval(2437960,e(n,.013,s-.009),[.013,.057,.013],-.37,9)}}}function T_(i){for(const t of[-1,1]){const e=.021*t,n=.036*t;i.oval(8226716,[e,.098,n],[.033,.052,.028],-.24),i.rod(9977673,[e+.01,.092,n],[e+.014,.049,n],.011,.008,6),i.rod(13328994,[e+.014,.049,n],[e-.009,.014,n],.008,.006,6);for(const[s,r]of[[-.065,.002],[-.045,.031],[-.043,-.021],[.031,0]])i.rod(13461345,[e-.009,.015,n],[e+s,.009,n+t*r],.006,.004,5),i.rod(3417386,[e+s,.009,n+t*r],[e+s*1.14,.005,n+t*r],.0037,.001,4)}}function A_(i){i.oval(4741230,[0,.005,0],[.065,.059,.054],-.09,16),i.oval(4215397,[-.006,-.013,0],[.055,.046,.054],0,12),i.rod(3158334,[-.039,-.012,0],[-.109,-.026,0],.021,.004,8),i.rod(1515307,[-.047,-.021,0],[-.108,-.029,0],.014,.003,8);for(const t of[-1,1])i.oval(14998989,[-.064,-.007,.008*t],[.019,.011,.01],.48),i.oval(3290181,[-.073,-.006,.015*t],[.006,.0025,.0025],.53,8)}function R_(i){const t=[[.147,.034,4215397],[.118,.052,4215397],[.097,.056,3693673],[.084,.061,3444358],[.069,.065,2583914],[.056,.068,4473447],[.041,.071,6442357],[.017,.069,4280168],[-.046,.044,5662073]],e=new kn(1,1,1,14,t.length-1,!0),n=e.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){const[o,a,h]=t[Math.floor(r/15)],l=n.getX(r),c=n.getZ(r);n.setXYZ(r,l*a,o+.011*l,a*c),new kt(h).multiplyScalar(1-.13*l).toArray(s,r*3)}e.setAttribute("color",new qe(s,3)),e.computeVertexNormals(),i.add(e,16777215,[0,0,0])}function C_(i){for(const t of[-1,1]){const e=(n,s,r)=>i.add(new da(s,12),n,[-.021,.012,(r+.004)*t],[0,t>0?-.21:Math.PI+.21,0]);e(1647409,.015,.048),e(14590563,.013,.051),e(15037227,.01,.052),e(724502,.0078,.054),i.oval(16776170,[-.024,.016,.059*t],[.0029,.003,.0019],0,8)}}const Rr=[[0,0,.53,.2],[.76,0,.53,.2],[.92,0,-.25,.04],[1.3,0,-.25,.04],[1.52,.46,0,.02],[1.68,1,0,0],[1.76,1,0,0],[1.98,.49,.07,0],[2.26,.49,.07,0],[2.43,1,0,0],[2.5,1,0,0],[2.74,.06,.12,.19],[3.43,0,.09,.16],[3.57,0,.91,.29],[4.14,0,.91,.29],[4.31,0,.17,.1],[4.72,.1,.17,.04],[4.93,.62,-.09,0],[5.16,.62,-.09,0],[5.29,1,0,0],[5.36,1,0,0],[5.63,.32,-.18,.08],[6.02,.32,-.18,.08],[6.16,1,0,0],[6.23,1,0,0],[6.4,.51,.04,0],[6.61,1,0,0],[6.69,1,0,0],[6.94,0,-.03,.22],[7.24,0,-.03,.22],[7.44,0,-.69,.13],[7.91,0,-.69,.13],[8.14,0,.53,.2],[8.49,0,.53,.2]];class P_{constructor(t){J(this,"body",new pe);J(this,"neck",new pe);J(this,"skull",new pe);J(this,"eyes");J(this,"morsel");J(this,"elapsed",0);const e=new pe;e.name="Голубь",e.position.set(5.95,0,5.65),e.rotation.y=-.09,e.scale.setScalar(1.16),t.add(e),e.add(this.body),this.body.add(this.neck),this.neck.position.set(-.084,.038,0),this.neck.add(this.skull),this.skull.position.y=.138;const n=new he({vertexColors:!0,roughness:.74});n.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.32,.268,.216);
      `)};const s=new qc;T_(s),s.mesh(e,n,"Лапки"),w_(s),s.mesh(this.body,n,"Крылья и хвост"),R_(s),s.mesh(this.neck,n,"Сизая шея"),A_(s),s.mesh(this.skull,n,"Голова"),C_(s),this.eyes=s.mesh(this.skull,n,"Глаза"),this.eyes.geometry.translate(0,-.012,0),this.eyes.position.y=.012;const r=_e(719);for(let o=0;o<27;o++){const a=o===0?0:.05+r()**2*.34,h=r()*Math.PI*2,l=-.3+Math.cos(h)*a,c=Math.sin(h)*a,u=o<4?.019+r()*.007:.005+r()*.009;s.add(new ma(u).scale(1.23,.7,.95),o%3?15187840:11958332,[l,u*.64+.006,c],[r()*.4,o*.38,r()*.5]),s.add(new da(1,7).scale(u*1.6,u*1.1,1),4339241,[l+.005,.005,c-.005],[-Math.PI/2,0,0])}s.mesh(e,n,"Хлебные крошки"),s.add(new Nc(.012),15780238,[-.109,-.029,0]),this.morsel=s.mesh(this.skull,n,"Крошка"),this.animate(0)}animate(t){const e=this.elapsed=(this.elapsed+t)%Rr[Rr.length-1][0];let n=1;for(;Rr[n][0]<e;)n++;const s=Rr[n-1],r=Rr[n],o=Yt.smoothstep(e,s[0],r[0]),a=Yt.lerp(s[1],r[1],o),h=Yt.lerp(s[2],r[2],o),l=Yt.lerp(s[3],r[3],o),c=Math.sin(e*5.18)*(1-a);this.body.position.y=.157+.003*c,this.body.rotation.z=-.045+.676*a+.013*c,this.neck.rotation.z=.51+.903*a-l*.41,this.skull.rotation.order="YZX",this.skull.rotation.set(-.11*h,h,.315*a-this.body.rotation.z-this.neck.rotation.z-.29*l),this.eyes.scale.y=1-.92*Math.pow(Math.max(0,Math.cos(2.22*e+2.35)),330),this.morsel.visible=e>=2.46&&e<2.87||e>=6.65&&e<7.08}}const xn=6.4,te=4.6,Xi=7.76,qi=4.33,qs=new I(6.85,3.38,4.75),Be=3556165,yi=6647915,Br=7754042;function Yc(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new ls(n);return s.colorSpace=Re,s}function L_(){const i=_e(278);return Yc(768,448,t=>{for(let e=0;e<7;e++){t.save(),t.translate(0,e*64);const n=t.createLinearGradient(0,0,0,64);n.addColorStop(0,"#9d9771"),n.addColorStop(.075,"#598078"),n.addColorStop(.34,e%2?"#3d7873":"#44716a"),n.addColorStop(.88,"#355650"),n.addColorStop(1,"#282b26"),t.fillStyle=n,t.fillRect(0,0,768,64);for(let s=0;s<165;s++){const r=i()*768,o=s<70?11+42*i():i()<.5?2:61,a=2+i()**3*44,h=1+i()**3*6;for(const[l,c]of["#272622","#aa8660","#715339"].entries()){t.fillStyle=c,t.globalAlpha=.72;for(let u=0;u<9;u++)t.fillRect(r+a*i(),Yt.clamp(o+h*(i()-.5)+l,1,62),a*i()*.45,1.3)}}for(let s=0;s<1200;s++)t.fillStyle=i()<.57?"#262521":"#ccbe87",t.globalAlpha=i()*.28,t.fillRect(i()*768,i()*63,1+i()**4*93,.4+i()**3*1.6);for(const s of[88,680]){const r=t.createRadialGradient(s,32,1,s,32,18);r.addColorStop(0,"#1f1512"),r.addColorStop(.42,"#513023cc"),r.addColorStop(1,"#67432500"),t.globalAlpha=.9,t.fillStyle=r,t.fillRect(s-18,14,36,36)}t.restore()}})}function Ys(i,t,e,n,s=14){const r=new zc(e.map(o=>new I(...o)));i.add(new _a(r,s,n,6,!1),t,[0,0,0])}function I_(i,t){const e=new qc,n=L_(),s=new he({map:n,roughnessMap:n,roughness:.92,vertexColors:!0}),r=o=>o<4?te-.187+o*.136:te-.23-(o-4)*.029;for(let o=0;o<7;o++){const a=o>=4,h=a?.688+(o-4)*.149:.488+o*.003,l=r(o),c=new Xs(2.2,a?.13:.062,a?.056:.12,1,.009),u=c.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,(6-o+.016+.968*u.getY(d))/7);e.add(c,16777215,[xn,h,l],[a?-.19:-.022,0,o===6?-.005:.001]);for(const d of[xn-.846,xn+.846])t.rod(Br,[d,h,l],a?[d,h+.006,l+.035]:[d,h+.038,l],.017),t.rod(yi,[d,h,l],a?[d,h+.007,l+.04]:[d,h+.042,l],.012,.011,6)}e.mesh(i,s,"Доски с облупившейся краской");for(const o of[xn-.846,xn+.846]){Ys(t,Be,[[o,.046,te-.235],[o,.25,te-.154],[o,.437,te-.18],[o,.593,te-.256],[o,1.045,te-.345]],.034),Ys(t,Be,[[o,.046,te+.26],[o,.25,te+.157],[o,.418,te+.188],[o,.452,te+.213]],.035),t.add(new Xs(.078,.055,.59,1,.007),Be,[o,.431,te]),t.add(new dr(.137,.017,6,24),Be,[o,.254,te],[0,Math.PI/2,0]);for(const h of[te-.235,te+.26]){t.add(new Xs(.14,.038,.151,1,.01),Be,[o,.021,h]),t.rod(Br,[o,.025,h],[o,.09,h],.05,.037);for(const l of[-.052,.052])t.rod(yi,[o+l,.04,h],[o+l,.053,h],.01,.01,6)}const a=o+Math.sign(o-xn)*.086;Ys(t,Be,[[o,.577,te-.247],[a,.71,te-.16],[a,.743,te-.025],[a,.727,te+.174],[a,.651,te+.231],[a,.557,te+.199],[a,.524,te+.114]],.022),t.rod(Be,[a,.706,te],[a,.518,te-.09],.015),t.rod(yi,[o,.431,te-.153],[o,.432,te+.155],.031)}t.rod(Be,[xn-.85,.351,te-.169],[xn+.85,.351,te-.169],.027)}function D_(i,t){const e=(u,d,f,g,_=g)=>t.rod(u,[Xi,d,qi],[Xi,f,qi],g,_,14);e(Be,0,.098,.146),e(Br,.074,.113,.148,.142),e(Be,.108,.54,.129,.114),e(Be,.54,.62,.114,.071),e(5332572,.614,3.257,.072,.054);for(const u of[.137,.48,.539])e(yi,u,u+.019,.131);for(const u of[.626,1.92,3.14,3.22])e(Be,u,u+.032,u<2?.081:.069);const n=_e(324);for(let u=0;u<38;u++){const d=.19+n()*.305,f=n()*Math.PI*2,g=Xi+Math.cos(f)*(.133-.035*d),_=qi+Math.sin(f)*(.133-.035*d);t.rod(Br,[g,d,_],[g,d+n()*.041,_],.004,.0025,4)}const{x:s,y:r,z:o}=qs;Ys(t,Be,[[Xi,3.16,qi],[Xi,3.41,qi],[7.62,3.675,4.41],[7.31,3.788,4.55],[6.991,3.764,4.69],[s,3.657,o],[s,3.547,o]],.039,21),Ys(t,Be,[[Xi,3.097,qi],[7.556,3.446,4.43],[7.103,3.795,4.635]],.017);for(const[u,d,f,g,_]of[[.135,.236,.105,.069,Be],[.082,.139,.166,.096,yi],[.023,.093,.299,.154,Be],[0,.03,.309,.302,yi],[-.008,.003,.302,.309,Br]])t.rod(_,[s,r+u,o],[s,r+d,o],f,g,22);const a=new Bt(new cs(1,22,10),new Rn({color:16770734,toneMapped:!1}));a.scale.set(.246,.149,.246),a.position.set(s,r+.008,o),i.add(a);for(let u=0;u<8;u++){const d=Math.PI*u/4,f=Math.cos(d),g=Math.sin(d);Ys(t,yi,[[s+.261*f,r,o+.261*g],[s+.223*f,r-.096,o+.223*g],[s+.132*f,r-.135,o+.132*g],[s,r-.152,o]],.0048,6)}t.add(new dr(.196,.005,5,24),yi,[s,r-.117,o],[Math.PI/2,0,0]);const h=Yc(128,128,u=>{const d=u.createRadialGradient(64,64,0,64,64,64);for(const[f,g]of[[0,"#fff6b8eb"],[.11,"#ffca69a8"],[.28,"#ffb34e68"],[.54,"#ffac4921"],[1,"#ff984000"]])d.addColorStop(f,g);u.fillStyle=d,u.fillRect(0,0,128,128)}),l=new s0(new n0({map:h,transparent:!0,opacity:.73,depthWrite:!1,blending:gl,toneMapped:!1}));l.position.copy(qs),l.position.y-=.107,l.scale.setScalar(1.77);const c=new Vc(16764040,64,7.1,.704,.67,1.64);return c.position.copy(qs),c.position.y-=.159,c.target.position.set(6.26,0,5.1),i.add(l,c,c.target),c}function U_(i){const t=Yc(512,384,n=>{n.scale(128,128),n.translate(-4.3,-3.18);function s(r,o,a,h,l){n.save(),n.translate(r,o),n.scale(a,h);const c=n.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,"rgba(9,8,7,"+l+")"),c.addColorStop(.58,"rgba(9,8,7,"+l*.5+")"),c.addColorStop(1,"rgba(9,8,7,0)"),n.fillStyle=c,n.fillRect(-1,-1,2,2),n.restore()}s(xn,te,1.62,.67,.67);for(const r of[xn-.846,xn+.846])for(const o of[te-.235,te+.26])s(r,o,.205,.168,.96);s(Xi,qi,.28,.28,.95),s(5.915,5.697,.365,.168,.72),s(5.958,5.647,.163,.098,.68),n.fillStyle="rgba(12,11,13,.44)",n.shadowColor="rgba(10,9,13,.55)",n.shadowBlur=6;for(let r=0;r<4;r++)n.fillRect(5.04,4.265+r*.16,2.597,.142);n.fillRect(4.66,4.025,3.07,.168),n.fillRect(4.876,4.203,2.82,.11)}),e=new Bt(new ai(4,3),new Rn({map:t,transparent:!0,depthWrite:!1}));e.position.set(6.3,.004,4.68),e.rotation.x=-Math.PI*.5,i.add(e)}function N_(i){const t=new Te;t.setAttribute("position",new qt([0,0,0,.031,0,-.017,.043,0,.005,0,0,0,.043,0,.005,.021,0,.017],3));const e=new oi(t,new Rn({color:16769453,side:ke,toneMapped:!1}),26);for(let n=0;n<e.count;n++)e.setColorAt(n,new kt(Math.floor(n/2)%4?15851438:10321745));return e.frustumCulled=!1,e.instanceMatrix.setUsage(Cc),i.add(e),e}class F_{constructor(t){J(this,"root",new pe);J(this,"light");J(this,"pigeon");J(this,"cloud");J(this,"wing",new me);J(this,"time",0);const e=new qc;this.root.name="Дворовая скамейка",t.add(this.root),I_(this.root,e),this.light=D_(this.root,e),e.mesh(this.root,new he({vertexColors:!0,metalness:.37,roughness:.35}),"Чугун"),U_(this.root),this.pigeon=new P_(this.root),this.cloud=N_(this.root),this.animate(0)}animate(t){this.pigeon.animate(t);const e=this.time+=t;this.light.intensity=63+Math.sin(e*7.28)*.88+Math.sin(e*21.13)*.38;for(let n=0;n<this.cloud.count/2;n++){const s=n*2.39+e*(1.71+n*.134),r=.243+n*.027+.052*Math.sin(s*1.92);this.wing.position.set(qs.x+r*Math.cos(s),qs.y-.228+.184*Math.sin(s*1.3)+.076*Math.cos(n*13+e*6),qs.z+r*Math.sin(s));const o=.92*Math.cos(e*(44+n*.512)+n*4.74),a=.51+n*.034;for(let h=0;h<2;h++)this.wing.rotation.set(.26*Math.cos(s),-s+(h?Math.PI:0),o,"YXZ"),this.wing.scale.setScalar(a),this.wing.updateMatrix(),this.cloud.setMatrixAt(n*2+h,this.wing.matrix)}this.cloud.instanceMatrix.needsUpdate=!0}dispose(){var e;this.root.removeFromParent();const t=new Set;this.root.traverse(n=>{n instanceof Bt&&(n.geometry.dispose(),n instanceof oi&&n.dispose()),(n instanceof Bt||n instanceof s0)&&t.add(n.material)});for(const n of t)(e=n.map)==null||e.dispose(),n.dispose()}}class lc{constructor(){J(this,"parts",new Map);J(this,"part",new me);J(this,"box",(t,e,n,s,r,o,a,h=0,l=0,c=0)=>{this.part.position.set(e,n,s),this.part.rotation.set(h,l,c),this.part.scale.set(r,o,a),this.part.updateMatrix(),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(this.part.matrix.clone())})}mount(t){for(const[e,n]of this.parts){const s=new oi(new li,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.computeBoundingSphere(),t.add(s)}this.parts.clear()}}function O_(){const i=_e(19870814);function t(e,n){const s=document.createElement("canvas");s.width=s.height=256;const r=s.getContext("2d");if(r.fillStyle=e,r.fillRect(0,0,256,256),n==="floor"){r.fillStyle="#3e4137",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=16)for(let h=0;h<256;h+=16)r.fillStyle=(a+h)%32?"#837967":"#65635a",r.fillRect(a,h,15,15),r.fillStyle="#bdb8a167",r.fillRect(a+1,h+1,13,1),!(i()>.13)&&(r.fillStyle="#333a31aa",r.fillRect(a+15-i()*5,h+12,4,3))}for(let a=0;a<18e3;a++)r.fillStyle=i()>.55?"#fff1c8":"#131710",r.globalAlpha=i()*.165,r.fillRect(i()*256,i()*256,1+i()*2,1+i()*1.6);for(let a=0;a<180;a++){r.fillStyle="#140e05",r.globalAlpha=i()*.08;const h=i()*256,l=i()*256;r.fillRect(h,l,i()*22,i()*19),r.fillRect(h,l,i()*2,i()*78)}r.globalAlpha=1;for(let a=0;a<44;a++){const h=i()*256,l=i()*256,c=i()*(n==="canopy"?22:14);if(!(n==="steel"&&Math.min(h,256-h,l,256-l)>25))for(let u=0;u<48;u++){const d=h+(i()-.5)*c,f=l+(i()-.5)*c,g=1+i()*3,_=.65+i()*3;r.fillStyle="#27261e77",r.fillRect(d,f-.75,g,_+1),r.fillStyle=n==="steel"?"#9a6246aa":n==="paint"?"#ad9f79bd":"#605e5499",r.fillRect(d,f,g,_)}}if(n==="steel"){r.strokeStyle="#191b17ac",r.lineWidth=2,r.strokeRect(4,4,248,248);for(let a=0;a<170;a++){const h=i()*256,l=i()*363;r.strokeStyle=a%2?"#a4866644":"#1b170d55",r.lineWidth=.55+i()*.71,r.beginPath(),r.moveTo(h,l),r.lineTo(h+i()*28,l-i()*9),r.stroke()}}for(let a=0;a<28;a++)r.fillStyle="#100f0d",r.globalAlpha=.033*(1-a/30),r.fillRect(0,0,256,a),r.fillRect(0,256-a,256,a),r.fillRect(0,0,a/2,256),r.fillRect(256-a/2,0,a/2,256);const o=new ls(s);return o.colorSpace=Re,o.magFilter=Ue,new he({map:o,roughness:n==="steel"?.65:n==="paint"?.76:.94,metalness:n==="steel"?.24:0})}return{render:t("#ada797","render"),paint:t("#487060","paint"),door:t("#36494b","steel"),floor:t("#8e816b","floor"),canopy:t("#757267","canopy")}}function z_(i,t){const e=new pe,n=new lc,s=n.box;s(t.floor,0,.031,-1.345,3.75,.146,3.74),s(i.trim,0,3.33,-1.344,3.85,.17,3.54),s(i.plaster,0,3.267,-1.344,3.61,.081,3.54),s(i.plaster,0,4.708,-5.23,3.86,.16,4.61),s(i.plaster,0,3.934,-3.015,3.82,1.44,.17),s(t.render,0,2.317,-7.371,3.92,4.688,.236),s(t.paint,0,2.26,-7.223,3.68,1.56,.064),s(i.trim,0,3.053,-7.185,3.68,.029,.025);for(const f of[-1,1]){const g=1.871*f;s(t.render,g,1.667,-1.342,.19,3.388,3.462),s(t.render,g,2.324,-5.2,.19,4.69,4.43),s(t.paint,1.76*f,.787,-1.231,.041,1.495,3.129),s(i.trim,1.735*f,1.549,-1.231,.021,.031,3.129),s(i.trimSteel,1.73*f,.166,-1.231,.055,.135,3.129),s(t.paint,1.76*f,2.287,-6.397,.041,1.496,1.81),s(i.trim,1.736*f,3.05,-6.397,.022,.03,1.81)}const r=-2.769,o=.306,a=.166,h=9,l=Math.atan2(a,o),c=Math.hypot(o,a)*h,u=r-o*h/2,d=.104+a*h/2;for(let f=0;f<h;f++){const g=r-o*(f+.5),_=.104+(f+1)*a;s(i.concrete,-.379,_/2-.02,g,2.82,_,o+.005),s(t.canopy,-.379,_,g+.017,2.82,.044,o+.028),s(i.pale,-.379,_+.021,g+.126,2.8,.007,.045),s(i.trim,-.379,_-.033,g+.152,2.8,.017,.014);for(const m of[-.076,.075])s(i.metal,.839,_+.437,g+m,.031,.902,.03)}s(t.paint,-1.766,d+.186,u,.047,2.182,c+1.02,l),s(i.trim,-1.724,d+1.433,u,.039,.035,c,l),s(i.metal,.839,d+.246,u,.045,.052,c,l);for(const f of[-1.6,.839])s(i.metal,f,d+.971,u,.065,.065,c+.13,l),s(i.wood,f,d+1.019,u,.102,.058,c+.22,l);for(const f of[r-.092,u,r-h*o+.092])s(i.metal,-1.674,.979+(r-f)*a/o,f,.184,.045,.043),s(i.metal,-1.601,1.023+(r-f)*a/o,f,.042,.118,.042);s(i.metal,.839,.636,-2.774,.085,1.064,.074),s(i.concrete,0,.761,-6.42,3.721,1.631,1.89),s(t.floor,0,1.591,-6.42,3.61,.055,1.89),s(i.trimSteel,-.498,2.731,-7.13,1.428,2.265,.16),s(i.steel[1],-.498,2.709,-7.027,1.286,2.164,.071),s(i.foil,-.07,2.692,-6.97,.076,.244,.066),s(i.can,-.145,2.743,-6.935,.168,.041,.054),s(i.metal,-.488,3.154,-6.981,.042,.042,.035),s(i.pale,-.488,3.406,-6.98,.212,.088,.045),s(i.metal,-.498,4.136,-7.089,.68,.216,.206),s(i.amber,-.498,4.113,-6.961,.589,.124,.053),s(t.render,1.385,1.628,-4.053,.849,3.255,2.479),s(t.paint,1.376,.825,-2.793,.795,1.487,.066),s(i.trimSteel,1.36,1.38,-2.687,.777,1.371,.198);for(let f=0;f<6;f++)for(let g=0;g<2;g++){const _=1.181+g*.356,m=.856+f*.208,p=f===3&&g===0;s(i.steel[f===2?2:0],_,m,p?-2.523:-2.57,.342,.197,.038,p?.48:0),s(i.shadow,_,m+.049,p?-2.466:-2.544,.253,.021,.013),s(i.can,_+.113,m-.043,p?-2.507:-2.532,.025,.032,.046),s(i.pale,_-.078,m-.04,p?-2.505:-2.54,.093,.045,.023),(f+2*g)%5===0&&s(i.porcelain,_,m+.078,-2.502,.194,.008,.127,-.56,.09)}s(i.wood,-1.689,1.684,-1.394,.087,1.005,1.375),s(i.trim,-1.639,1.684,-1.394,.025,.921,1.306);for(const[f,g,_,m]of[[0,1.847,-1.085,-.05],[1,1.47,-1.552,.078],[2,1.908,-1.694,.025]])s(i.notices[f],-1.619,g,_,.496,.366,.017,m,Math.PI/2);for(const f of[-1.635,-1.539]){s(i.metal,f,2.871,-3.591,.064,.064,7.151);for(const g of[-.205,-2.035,-4.132,-6.004])s(i.foil,f,2.87,g,.082,.084,.046)}s(i.trim,1.655,2.514,-1.632,.117,.283,.268),s(i.metal,1.67,2.514,-1.14,.044,.044,2.736),s(i.trim,1.691,1.283,-2.508,.057,2.563,.053),s(i.metal,0,3.182,-1.836,3.545,.043,.041),s(i.trimSteel,0,3.107,-1.836,1.116,.121,.344);for(const f of[-1.903,-1.769])s(i.amber,0,3.027,f,.992,.042,.058);return n.mount(e),e}const Ds={left:-.6,right:.94,threshold:-1.5};class B_{constructor(t,e){J(this,"root",new pe);J(this,"door",new pe);J(this,"lobby");J(this,"surfaces",O_());J(this,"inside",new Pi(16772533,0,7.5,1.57));J(this,"lamp",new Pi(16763005,30,8,1.52));J(this,"moving",!1);J(this,"angle",0);J(this,"elapsed",0);J(this,"led");J(this,"wingMaterial");J(this,"mothBodies");J(this,"mothWings");J(this,"insect",new me);J(this,"body",new me);J(this,"wing",new me);t.add(this.root);const n=this.surfaces,s=new lc,r=s.box,o=new lc,a=o.box;r(n.render,0,3.125,.275,4.08,.74,.294),r(n.canopy,0,2.946,1.315,4.46,.28,2.767),r(e.trim,0,3.093,1.467,4.491,.047,2.515),r(e.metal,0,3.036,2.708,4.484,.096,.035),r(e.trim,0,2.801,2.57,4.32,.048,.1),r(n.render,0,2.564,.429,4.04,.5,.784),r(e.trim,0,2.773,.856,3.68,.065,.117);for(const x of[-1,1]){const v=x*1.903;r(n.render,v,1.388,1.105,.351,2.85,1.79),r(n.paint,v-x*.01,.654,1.112,.37,1.26,1.794),r(e.trim,v-x*.009,1.274,1.117,.378,.031,1.794),r(n.canopy,v,.165,1.12,.397,.373,1.793),r(e.metal,v+x*.004,2.743,1.582,.389,.128,.967)}for(const[x,v]of[[-1.355,1.397],[1.563,1.03]])r(n.paint,x,.596,.436,v,1.286,.808),r(e.trim,x,1.247,.433,v,.031,.827),r(n.render,x,1.788,.435,v,1.073,.81),r(e.trimSteel,x,.168,.438,v,.156,.834);r(n.canopy,0,.027,1.39,4.18,.185,2.21),r(n.canopy,0,.015,2.61,4.278,.092,.44),r(e.trim,0,.117,2.352,4.12,.014,.035),r(e.shadow,.19,.121,1.51,1.66,.023,.4);for(let x=0;x<17;x++)r(e.metal,-.59+x*.097,.132,1.51,.025,.012,.385);for(const x of[1.364,1.64])r(e.trimSteel,.19,.134,x,1.649,.015,.016);this.lobby=z_(e,n),this.lobby.visible=!1,this.inside.position.set(-.19,2.844,-2.482),this.root.add(this.lobby,this.inside);for(const x of[-.657,1.062])r(e.trimSteel,x,1.184,.828,.111,2.358,.142),r(e.metal,x,1.198,.916,.057,2.322,.046);r(e.trimSteel,.2,2.335,.826,1.837,.127,.158),r(e.metal,.2,.121,.827,1.724,.034,.176),this.root.add(this.door),this.door.position.set(1.015,.11,.863),a(n.door,-.813,1.096,0,1.626,2.179,.096),a(e.trimSteel,-.813,.129,.056,1.575,.217,.028);for(const x of[.24,1.026,2.115])a(e.trimSteel,-.813,x,.056,1.564,.037,.025);for(const x of[-1.57,-.058]){a(e.trimSteel,x,1.105,.053,.026,2.07,.018);for(const v of[.085,.261,1.026,2.095])a(e.foil,x,v,.074,.023,.022,.013)}for(const x of[.43,1.78])a(e.metal,-.047,x,.075,.093,.12,.089);for(const x of[-1.139,-.815,-.491])a(e.trimSteel,x,1.575,.051,.071,.84,.016),a(n.door,x+.012,1.584,.065,.052,.833,.013);a(e.metal,-1.345,1.09,.065,.127,.455,.035);for(const x of[.95,1.23])a(e.foil,-1.346,x,.109,.041,.048,.092),a(e.can,-1.346,x,.162,.033,.031,.019);const h=new Bt(new kn(.019,.019,.28,10),e.foil);h.position.set(-1.346,1.09,.153),this.door.add(h),a(e.shadow,-1.349,.886,.09,.031,.036,.014),a(e.pale,-1.263,1.707,.052,.122,.078,.006,0,0,.054),a(e.paper,-1.242,1.712,.057,.082,.046,.005,0,0,-.177),a(e.trim,-.224,2.026,-.068,.348,.083,.046),o.mount(this.door),r(e.shadow,-.975,1.38,.868,.269,.521,.05),r(e.foil,-.975,1.38,.904,.241,.488,.027),r(e.shadow,-.975,1.534,.921,.178,.105,.009);for(let x=0;x<5;x++)r(e.pale,-.975,1.497+x*.018,.928,.126,.004,.006);r(e.shadow,-.975,1.428,.922,.168,.039,.009);for(let x=0;x<4;x++)for(let v=0;v<3;v++){const b=-1.031+v*.055,T=1.365-x*.054;r(e.trim,b,T,.925,.044,.041,.018)}for(const x of[-1.076,-.874])for(const v of[1.597,1.159])r(e.metal,x,v,.921,.013,.014,.009);r(e.trimSteel,-.975,1.071,.882,.127,.114,.087);const l=new Bt(new kn(.044,.044,.029,12),e.foil);l.rotation.x=Math.PI/2,l.position.set(-.975,1.071,.929),this.root.add(l);const c=this.sign("ДОМОФОН",[],"#acae87","#383b31",208,164,(x,v,b)=>{x.clearRect(0,0,v,b),x.fillStyle="#d2ceb4",x.font="bold 22px Arial",x.textBaseline="middle";for(const[T,A]of[..."123456789*0#"].entries())x.fillText(A,(T%3+.5)*v/3,(Math.floor(T/3)+.5)*b/4)});c.material.transparent=!0,c.material.alphaTest=.11,c.position.set(-.975,1.284,.938),c.scale.set(.165,.216,1),this.root.add(c),this.led=new Rn({color:15223847}),r(this.led,-1.033,1.43,.931,.015,.012,.004),r(e.metal,-1.126,1.958,.847,.019,1.065,.026),r(e.trim,-1.126,2.636,.858,.026,.337,.019),r(e.metal,-1.084,2.795,1.202,.024,.022,.721,0,.137);for(const x of[1.719,2.227,2.607])r(e.foil,-1.126,x,.863,.075,.019,.034);const u=this.sign("ПОДЪЕЗД 1",["КВАРТИРЫ 1–40"],"#e4dbb5","#3a4a42",256,100);r(e.trimSteel,.21,2.574,.844,.93,.326,.052),u.position.set(.21,2.574,.876),u.scale.set(.891,.292,1),this.root.add(u);const d=this.sign("ОБЪЯВЛЕНИЕ",["Не оставляйте дверь","открытой"],"#34322b","#bcb59b",208,164);r(e.trimSteel,1.412,1.706,.855,.53,.698,.046),r(e.wood,1.412,1.706,.882,.488,.649,.018),r(e.pale,1.373,1.694,.897,.341,.411,.008,0,0,.107),r(e.notices[0],1.432,1.546,.906,.31,.213,.006,0,0,.038),r(e.can,1.408,1.958,.924,.018,.017,.013),d.position.set(1.408,1.808,.914),d.scale.set(.414,.346,1),d.rotation.z=-.071,this.root.add(d);const f=new I(-1.03,2.56,1.55);r(e.metal,f.x,2.774,f.z,.104,.112,.104);const g=new Bt(new kn(.108,.085,.075,12),e.metal);g.position.copy(f).add(new I(0,.143,0)),this.root.add(g);const _=new Bt(new cs(1,16,12),e.amber);_.position.copy(f),_.scale.set(.093,.132,.091),this.root.add(_);for(let x=0;x<8;x++){const v=x/8*Math.PI*2;r(e.foil,f.x+Math.sin(v)*.112,f.y+.012,f.z+Math.cos(v)*.112,.009,.23,.01)}const m=new Bt(new dr(.113,.008,6,22),e.foil);m.position.copy(f).add(new I(0,-.108,0)),m.rotation.x=Math.PI/2,this.root.add(m),this.lamp.position.copy(f),this.lamp.position.y-=.12,this.root.add(this.lamp),s.mount(this.root);const p=new Bc;p.moveTo(0,0),p.quadraticCurveTo(.041,.014,.058,-.022),p.quadraticCurveTo(.035,-.046,.009,-.019),p.closePath();const M=new ga(p);this.wingMaterial=new he({color:10720106,roughness:.88,side:ke,emissive:2168843,emissiveIntensity:.55}),this.mothBodies=new oi(new li(.012,.011,.045),e.trim,7),this.mothWings=new oi(M,this.wingMaterial,14);for(const x of[this.mothBodies,this.mothWings])x.instanceMatrix.setUsage(Cc),x.boundingSphere=new ur(f,.98),this.root.add(x);this.body.position.z=-.013,this.insect.add(this.body,this.wing),this.animate(0)}sign(t,e,n,s,r,o,a){const h=document.createElement("canvas");h.width=r,h.height=o;const l=h.getContext("2d");l.fillStyle=s,l.fillRect(0,0,r,o),l.lineWidth=2,l.strokeStyle=n,l.strokeRect(4,4,r-8,o-8),l.fillStyle=n,l.font=`bold ${Math.round(r*.115)}px Arial`,l.textAlign="center",l.fillText(t,r/2,o*.397,r*.9),l.font=`${Math.round(r*.08)}px Arial`,e.forEach((u,d)=>l.fillText(u,r/2,o*(.705+d*.131),r*.88)),a==null||a(l,r,o);const c=new ls(h);return c.colorSpace=Re,new Bt(new ai(1,1),new he({map:c,roughness:.84}))}get passable(){return this.angle>1.4}get open(){return this.moving}openDoor(){return this.moving?!1:(this.moving=!0,this.lobby.visible=!0,this.led.color.set(7128667),!0)}animate(t){this.elapsed+=t,this.moving&&(this.angle=Math.min(Math.PI/2,this.angle+t*2.94),this.door.rotation.y=-this.angle,this.inside.intensity=Math.min(1,this.angle*1.8)*(15.5+.31*Math.sin(this.elapsed*16))),this.lamp.intensity=29+Math.sin(this.elapsed*5.1)*.83+Math.sin(this.elapsed*17.3)*.22;for(let e=0;e<this.mothBodies.count;e++){const n=2.37*e,s=1.25+.119*e,r=this.elapsed*s+n,o=.21+.061*e+Math.sin(r*1.71+n)*.065;this.insect.position.set(this.lamp.position.x+Math.cos(r)*o,this.lamp.position.y-.08+Math.sin(r*1.94)*.14,this.lamp.position.z+Math.sin(r)*o+.11),this.insect.scale.setScalar(.53+e*.053),this.insect.rotation.set(Math.sin(r*1.7)*.15,-r+.13,Math.sin(r*.83)*.23);const a=.87*Math.sin(this.elapsed*(60+s*8)+n);this.wing.rotation.set(-Math.PI/2,Math.PI,-a,"ZXY"),this.insect.updateMatrixWorld(!0),this.mothBodies.setMatrixAt(e,this.body.matrixWorld),this.mothWings.setMatrixAt(2*e,this.wing.matrixWorld),this.wing.rotation.set(-Math.PI/2,0,a,"ZXY"),this.wing.updateMatrixWorld(!0),this.mothWings.setMatrixAt(2*e+1,this.wing.matrixWorld)}this.mothBodies.instanceMatrix.needsUpdate=!0,this.mothWings.instanceMatrix.needsUpdate=!0}dispose(){var t;this.root.traverse(e=>{var n;e instanceof Bt&&e.material instanceof he&&e.geometry.type==="PlaneGeometry"&&((n=e.material.map)==null||n.dispose(),e.material.dispose())});for(const e of Object.values(this.surfaces))(t=e.map)==null||t.dispose(),e.dispose();this.led.dispose(),this.wingMaterial.dispose()}}function k_(i){return i<.48?"plaster":i<.85?"mildew":"moss"}function yu(i,t,e,n,s,r,o){i.beginPath();for(let a=0;a<26;a++){const h=a/26*Math.PI*2,l=.76+r()*o,c=t+Math.cos(h)*n*l,u=e+Math.sin(h)*s*l;a===0?i.moveTo(c,u):i.lineTo(c,u)}i.closePath()}function H_(i,t){const e=[[119,83,88,48],[57,116,23,15],[198,45,26,15],[183,122,14,9]];for(const[n,s,r,o]of e){yu(i,n+1.5,s+1.8,r,o,t,.36),i.fillStyle="#302822aa",i.fill(),yu(i,n,s,r,o,t,.34),i.fillStyle="#858177",i.fill(),i.lineWidth=2.7,i.strokeStyle="#c0b39bd1",i.stroke(),i.save(),i.clip();for(let a=0;a<(r>50?2300:420);a++){const h=n+(t()*2-1)*r,l=s+(t()*2-1)*o;i.fillStyle=["#c2b3a1","#5f554b","#958475","#414039","#c3bfa6"][Math.floor(t()*5)],i.globalAlpha=.08+t()*.46,i.fillRect(h,l,1+t()*6,1+t()*2.4)}i.restore()}i.globalAlpha=1;for(let n=0;n<9;n++){const s=46+t()*159,r=43+t()*91;i.beginPath(),i.moveTo(s,r),i.lineTo(s+9+t()*24,r-2-t()*13),i.lineTo(s+20+t()*33,r-10-t()*13),i.lineWidth=.6+t()*1.27,i.strokeStyle=n%3?"#c3bfa67c":"#5d5348b4",i.stroke()}}function G_(i,t,e){const n=e?["#2a3025","#333c24","#526139","#566843","#748153","#85925d"]:["#161714","#22231e","#292924","#35342a","#474438"],s=e?[[70,120,52,27],[118,119,63,28],[158,130,53,19],[202,134,25,15]]:[[98,70,61,46],[137,88,74,46],[182,117,28,27],[67,119,30,20]];for(const[r,o,a,h]of s){i.save(),i.translate(r,o),i.scale(a/h,1);const l=i.createRadialGradient(0,0,0,0,0,h);l.addColorStop(0,e?"#24291eb0":"#29231f59"),l.addColorStop(.58,e?"#31392996":"#302d2354"),l.addColorStop(1,"#24291e00"),i.fillStyle=l,i.fillRect(-h,-h,2*h,2*h),i.restore();for(let c=0;c<(e?280:115);c++){const u=t()*Math.PI*2,d=Math.sqrt(t()),f=r+Math.cos(u)*a*d,g=o+Math.sin(u)*h*d,_=(e?3.4:2.4)*t()**1.4+.45;i.globalAlpha=(.17+t()*.65)*(1-d*.53),i.fillStyle=n[Math.floor(t()*n.length)],i.beginPath(),i.ellipse(f,g,_*(e?1.4:1),_,t(),0,Math.PI*2),i.fill(),e&&_>2&&(i.fillStyle="#8a9561",i.fillRect(f-_*.6,g-_*.65,_*.6,.8))}}i.globalAlpha=1}function V_(){return{plaster:[Us("plaster",182),Us("plaster",514)],mildew:[Us("mildew",81),Us("mildew",142)],moss:[Us("moss",264),Us("moss",297)]}}function Us(i,t){const e=document.createElement("canvas");e.width=256,e.height=160;const n=e.getContext("2d"),s=_e(t);i==="plaster"?H_(n,s):G_(n,s,i==="moss");const r=new ls(e);return r.colorSpace=Re,r.anisotropy=2,new he({map:r,transparent:!0,depthWrite:!1,alphaTest:.035,roughness:.97,polygonOffset:!0,polygonOffsetFactor:-1})}const Si=6,Su=.189;function W_(i){return i<Su?"food":i<Su+.235?"water":null}function oa(i){return i==="food"?"Консервы":"Вода"}function E0(i,t,e,n){const s=i[t];return s?(i[t]=null,{hunger:Math.min(100,e+(s==="food"?41:0)),thirst:Math.min(100,n+(s==="water"?45:0))}):{hunger:e,thirst:n}}const gi=Ce/2,cn=3.55,$n=.16,_i=1.27,Ns=3.28,fl=-1.65,Ln=2.55,Ke=.21,X_=1.66;function nr(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new ls(n);return s.colorSpace=Re,s.magFilter=Ue,s}function In(i,t,e,n=1){const s=_e(e);return new he({map:nr(128,128,r=>{r.fillStyle=i,r.fillRect(0,0,128,128);for(let o=0;o<4800;o++)r.fillStyle=s()>.58?t:s()>.5?"#151911":"#e4dbbf",r.globalAlpha=s()*.23,r.fillRect(s()*128,s()*128,1+s()*3,1+s()*n);r.fillStyle="#1f251c";for(let o=0;o<29;o++)r.globalAlpha=s()*.16,r.fillRect(s()*128,s()*128,1+s()*42,.9+s()*2.1)}),roughness:.93})}const hn=i=>new he({color:i,roughness:.83}),Fs=i=>new Rn({color:i});function Fo(i,t,e){const n=_e(e),s=nr(192,280,r=>{r.fillStyle=i,r.fillRect(0,0,192,280);for(let o=0;o<14e3;o++)r.globalAlpha=.035+n()*.15,r.fillStyle=o%3===0?"#c9c6bd":"#171414",r.fillRect(n()*192,n()*280,1+n()*2.7,1+n()*2.2);for(let o=0;o<660;o++){const a=n()*280,h=n()*192;(Math.min(h,192-h)<13||a>258||n()<.04)&&(r.globalAlpha=.3+n()*.6,r.fillStyle=o%4?t:"#b3b6b3",r.fillRect(h,a,1+n()*3,1+n()*11))}r.globalAlpha=.33,r.strokeStyle="#101517",r.lineWidth=2,r.strokeRect(4,4,184,272),r.strokeRect(11,11,170,258),r.globalAlpha=1});return new he({map:s,roughness:.73,metalness:.31})}function Oo(i,t,e,n,s=!1){return new he({map:nr(256,192,r=>{const o=_e(n);r.fillStyle="#e3d9ae",r.fillRect(0,0,256,192),r.fillStyle="#ad9e78";for(let a=0;a<850;a++)r.globalAlpha=o()*.34,r.fillRect(o()*256,o()*192,1+o()*4,1+o()*2);r.globalAlpha=1,r.fillStyle=e,r.font="bold 25px Arial",r.fillText(i,16,43,224),r.font="18px Arial";for(let a=0;a<t.length;a++)r.fillText(t[a],16,77+a*23,224);if(s)for(let a=12;a<256;a+=26)r.fillRect(a,150,1,42),r.fillRect(a+4,155,4,19);r.fillStyle="#706b60",r.fillRect(103,0,54,14)}),roughness:.94})}function Eu(i){const t=nr(256,256,e=>{if(e.fillStyle=i?"#74a3b8":"#ada993",e.fillRect(0,0,256,256),i){e.fillStyle="#244774",e.fillRect(0,0,256,25);for(const s of[63,74,198,208,218,228])e.fillStyle="#38556a",e.fillRect(0,s,256,4),e.fillStyle="#c1e6e9",e.fillRect(0,s+4,256,2)}const n=i?"#164d75":"#9d281b";e.fillStyle=n,e.fillRect(0,i?88:26,256,i?91:205),e.fillStyle=i?"#d5ddd7":"#efdcb0",e.fillRect(0,100,256,64),e.fillStyle=n,e.textAlign="center",e.font="bold "+(i?36:24)+"px Arial";for(const s of[64,192])e.fillText(i?"ВОДА":"ТУШЁНКА",s,143,115);if(!i){e.fillStyle="#ead3a3";for(const s of[44,56,205,217])e.fillRect(0,s,256,4)}});return new he({map:t,roughness:i?.42:.67})}function bu(i,t){const e=i==="water",n=e?[[0,0],[.042,0],[.05,.01],[.049,.053],[.046,.059],[.049,.065],[.05,.18],[.046,.185],[.049,.193],[.047,.21],[.022,.238],[.021,.251],[.025,.254],[.025,.279],[0,.28]]:[[0,0],[.066,0],[.068,.006],[.064,.01],[.064,.11],[.068,.114],[.068,.121],[.059,.121],[.057,.117],[0,.117]],s=new kc(n.map(([a,h])=>new ct(a,h)),12),{position:r,uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setY(a,r.getY(a)/(e?.28:.121));return new Bt(s,e?t.bottle:t.tin)}function q_(){return{steel:[Fo("#454b4e","#795241",737),Fo("#543c40","#6c4c3a",1103),Fo("#434b40","#8a553b",1663)],trimSteel:Fo("#303335","#866b53",244),notices:[Oo("ПРОДАМ ГАРАЖ",["Сухой, с ямой","Спросить в кв. 18"],"#3b3432",174,!0),Oo("ОТКЛЮЧЕНИЕ ВОДЫ",["В четверг с 10:00","Управляющая компания"],"#263e3d",330),Oo("НАЙДЕНЫ КЛЮЧИ",["Связка у домофона","Кв. 12, после 19:00"],"#424032",623,!0)],...a_(nr),bottle:Eu(!0),tin:Eu(!1),numberPlate:Oo("КВАРТИРЫ",["Лестничная площадка","Не загромождать проход"],"#493f35",690),porcelain:hn(11710368),foil:hn(7701127),concrete:In("#696d65","#a6a39a",99),plaster:In("#96938a","#c7b898",21),green:In("#38594d","#9c9981",13,5),wood:In("#735442","#bc9370",54,16),darkWood:In("#483830","#a77e63",68,20),cloth:In("#50665d","#8f9a77",61,5),cushion:In("#978076","#b2a488",61,5),dirt:In("#333833","#787069",72,2),paving:In("#535958","#88847b",31,2),panel:In("#68695e","#b1b0a1",773),metal:hn(4279110),trim:hn(2765099),pale:hn(9274994),skin:hn(11381152),sleeve:hn(2632491),shadow:hn(1051405),can:hn(11576443),paper:hn(11696200),blue:hn(4813187),water:hn(6127494),night:Fs(2239801),litWindow:Fs(9401936),dimLamp:Fs(6976088),amber:Fs(16040839),lightBlue:Fs(12241878),red:Fs(8604215),refuge:l_(nr)}}const Zc=new li;class zo{constructor(){J(this,"batches",new Map);J(this,"dummy",new me)}box(t,e,n,s,r,o,a,h=0){const l=this.batches.get(t)??[];this.dummy.position.set(e,n,s),this.dummy.rotation.y=h,this.dummy.scale.set(r,o,a),this.dummy.updateMatrix(),l.push(this.dummy.matrix.clone()),this.batches.set(t,l)}apply(t){for(const[e,n]of this.batches){const s=new oi(Zc,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.computeBoundingSphere(),t.add(s)}}}function Qt(i,t,e,n,s,r,o,a){const h=new Bt(Zc,t);return h.position.set(e,n,s),h.scale.set(r,o,a),i.add(h),h}function Tn(i){return{x:i.x*Ce,z:i.z*Ce}}function nn(i,t,e,n){const[s,r]=wi[t];return{x:i.x*Ce+r*e+s*n,z:i.z*Ce-s*e+r*n}}function Gi(i,t,e,n=0,s=0){const r=new pe,o=nn(t,e,n,s);r.position.set(o.x,0,o.z);const[a,h]=wi[e];return r.rotation.y=Math.atan2(a,h),i.add(r),r}class Y_{constructor(t){J(this,"materials",q_());J(this,"root",new pe);J(this,"wearMaterials",V_());J(this,"doors",new Map);J(this,"fixtures",[]);J(this,"searched",new Set);J(this,"walls",[]);J(this,"decor",[]);J(this,"decoratedCell",-1);J(this,"wallGrid",new Map);J(this,"stair");J(this,"entry");J(this,"bench");J(this,"highrise");J(this,"asphalt");J(this,"rats");J(this,"plan",null);t.add(this.root),this.rats=new o_(t)}clear(){var t,e,n,s;this.rats.clear(),(t=this.entry)==null||t.dispose(),this.entry=void 0,(e=this.bench)==null||e.dispose(),this.bench=void 0,(n=this.highrise)==null||n.dispose(),this.highrise=void 0,(s=this.asphalt)==null||s.dispose(),this.asphalt=void 0,this.root.traverse(r=>{r instanceof oi&&r.dispose(),r instanceof Bt&&r.geometry!==Zc&&r.geometry.dispose()}),this.root.clear(),this.doors.clear(),this.searched.clear(),this.fixtures.length=0,this.walls=[],this.decor=[],this.decoratedCell=-1,this.wallGrid.clear(),this.stair=void 0,this.plan=null}street(t=!1){this.clear();const e=this.materials,n=new zo,s=_e(60832);if(t){n.box(e.paving,0,-.17,1,21,.33,19),n.box(e.panel,0,.47,-8.6,21,.94,.35);for(const r of[-10.5,10.5])n.box(e.panel,r,.48,1,.35,.96,19);for(const r of[-7,6,8])n.box(e.metal,r,.9,-3.2,.48,1.8,.42);for(let r=0;r<29;r++){const o=(s()-.5)*130,a=3+s()*14,h=-20-s()*65;n.box(e.trim,o,a/2-9,h,2+s()*5,a,4),r%4===0&&n.box(e.litWindow,o,a-10,h+2.02,.26,.3,.045)}}else this.highrise=new M_(this.root,n,e),this.asphalt=new v_(this.root),this.bench=new F_(this.root),this.entry=new B_(this.root,e);n.apply(this.root)}floor(t,e,n,s=[]){var x;this.clear(),this.plan=t;const r=this.materials,o=new zo,a=_e(e^Math.imul(n,359987)),h=new Set(s),l=_e(e^Math.imul(n,6037312)),c=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start&&v.links.filter(b=>b>=0).length===2&&v.links[0]>=0==v.links[2]>=0&&v.links[1]>=0==v.links[3]>=0),u=new Map,d=new Set;for(;c.length&&u.size<12;){const[v]=c.splice(Math.floor(l()*c.length),1);u.size<4&&d.add(v.id),u.set(v.id,u.size%4)}const f=_e(e^Math.imul(n,193711093)),g=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start&&!u.has(v.id)&&v.links.includes(-1)),_=new Map,m=5+Math.floor(f()*3);for(;g.length&&_.size<m;){const[v]=g.splice(Math.floor(f()*g.length),1),b=v.links.flatMap((T,A)=>T<0?[A]:[]);_.set(v.id,b[Math.floor(f()*b.length)])}const p=[],M=t.cells.filter(v=>v.kind==="hall"&&v.id!==t.start);for(;M.length&&p.length<(n>=4?3:2);){const[v]=M.splice(Math.floor(a()*M.length),1);p.every(b=>Math.abs(b.x-v.x)+Math.abs(b.z-v.z)>5)&&p.push(v)}for(const v of t.cells){const{x:b,z:T}=Tn(v);o.box(r.concrete,b,-.105,T,Ce+.016,.19,Ce+.016);const A=v.kind==="stairs";o.box(r.plaster,b,A?cn+Ln:cn,T,Ce+.03,.16,Ce+.03);const R=v.links.findIndex(y=>y>=0);for(let y=0;y<4;y++){const S=v.links[y];if(S<0){const[C,U]=wi[y],z=gu(t.side,b+C*Ce,T+U*Ce);if(z<0||z>v.id){const H=A||((x=t.cells[z])==null?void 0:x.kind)==="stairs";this.wall(o,v,y,0,Ce+$n,H?cn+Ln:cn)}}else if(S>v.id||v.kind==="safe"||v.kind==="apartment"){const C=v.kind==="safe"||v.kind==="apartment"?v:t.cells[S];if(C.kind==="safe"||C.kind==="apartment")C===v&&this.roomDoor(o,v,y);else{const z=(Ce-2.86)/2;for(const H of[-1,1])this.wall(o,v,y,H*(gi-z/2),z+$n,cn)}}}if(v.kind==="hall"){this.hallShape(o,v);const y=_.get(v.id);y!==void 0&&this.wallWear(v,y,f);const S=u.get(v.id),C=v.links.findIndex(U=>U<0);C>=0&&(S!==void 0||v.id===t.start)&&this.landmark(v,C,v.id===t.start?2:S),d.has(v.id)&&C>=0&&this.ratHoles(v,C,l())}if(v.kind==="stairs")this.staircase(o,v,Ws(R),n);else if(v.kind==="safe")this.safeRoom(v,R,h);else if(v.kind==="apartment")this.apartment(v,R,a,h);else if(p.includes(v)){o.box(r.metal,b,cn-.13,T,1.08,.12,.26),o.box(r.dimLamp,b,cn-.2,T,.94,.048,.18);const y=new Pi(12634532,17,7,1.55);y.position.set(b,cn-.27,T),this.root.add(y)}else a()<.17&&o.box(r.metal,b,cn-.13,T,.79,.12,.22)}o.apply(this.root);for(const v of this.walls){const b=T=>Math.floor(T/Ce+.5);for(let T=b(v.x-v.hx-.36);T<=b(v.x+v.hx+.36);T++)for(let A=b(v.z-v.hz-.36);A<=b(v.z+v.hz+.36);A++){if(T<0||T>=t.side||A<0||A>=t.side)continue;const R=A*t.side+T,y=this.wallGrid.get(R)??[];y.push(v),this.wallGrid.set(R,y)}}}rect(t,e,n,s,r,o){return{...nn(t,e,n,s),hx:(e%2?o:r)/2,hz:(e%2?r:o)/2}}wall(t,e,n,s,r,o){const a=this.materials,h=nn(e,n,s,gi),l=n%2?Math.PI/2:0;t.box(a.green,h.x,.66,h.z,r,1.32,$n,l),t.box(a.plaster,h.x,(o+1.32)/2,h.z,r,o-1.32,$n,l),t.box(a.trim,h.x,.061,h.z,r,.122,$n+.04,l),this.walls.push(this.rect(e,n,s,gi,r,$n))}hallShape(t,e){const n=this.materials,s=gi-_i,r=_i+s/2,o=(a,h,l,c)=>{const u=nn(e,2,a,h);t.box(n.green,u.x,.65,u.z,l,1.3,c),t.box(n.plaster,u.x,(cn+1.3)/2,u.z,l,cn-1.3,c),t.box(n.trim,u.x,.063,u.z,l+.021,.126,c+.021),this.walls.push(this.rect(e,2,a,h,l,c))};for(const a of[-r,r])for(const h of[-r,r])o(a,h,s,s);for(let a=0;a<4;a++){if(e.links[a]>=0)continue;const[h,l]=wi[a];o(h*r,l*r,h?s:2*_i,l?s:2*_i)}}wallWear(t,e,n){const s=k_(n()),r=this.wearMaterials[s],o=s==="moss"?.76+n()*.37:.74+n()*.69,a=o*(s==="moss"?.45:.6),h=Gi(this.root,t,e,(n()-.5)*(2*_i-o-.24),_i-.013),l=s==="moss"?.12+a*.5:s==="mildew"?.37+n()*1.79:.83+n()*1.33,c=new Bt(new ai(o,a),r[Math.floor(n()*r.length)]);c.position.y=l,c.rotation.set(0,Math.PI,(n()-.5)*.37),h.add(c),this.decor.push(h)}landmark(t,e,n){const s=this.materials,r=Gi(this.root,t,e,0,_i-.017);this.decor.push(r);const o=(a,h,l,c,u,d=0,f=-.07)=>{const g=new Bt(new ai(c,u),a);g.position.set(h,l,f),g.rotation.set(0,Math.PI,d),r.add(g)};if(n===0||n===3)Qt(r,s.darkWood,0,1.62,-.035,1.5,.91,.065),o(s.notices[0],-.35,1.65,.63,.51,-.055),o(s.notices[1],.33,1.72,.57,.45,.05),o(s.notices[2],.36,1.43,.36,.28,-.08,-.077);else if(n===2){for(const a of[0,1])for(let h=0;h<5;h++){const l=(h-2)*.29,c=1.31+a*.27;Qt(r,s.trimSteel,l,c,-.098,.271,.242,.181),Qt(r,s.shadow,l,c+.051,-.194,.158,.025,.012),Qt(r,s.pale,l+.059,c-.06,-.198,.058,.034,.016),Qt(r,s.metal,l-.066,c-.043,-.196,.023,.025,.014)}o(s.numberPlate,-.11,1.93,.53,.34,-.017)}else{for(let a=0;a<10;a++)Qt(r,s.porcelain,(a-4.5)*.108,.39,-.074,.087,.58,.137);for(const a of[.18,.61])Qt(r,s.foil,0,a,-.072,1.23,.057,.11);Qt(r,s.foil,.67,1.38,-.05,.062,2.76,.081),Qt(r,s.red,.63,.62,-.11,.13,.095,.16)}}ratHoles(t,e,n){const s=_i-.035,r=nn(t,e,-2.32,s),o=nn(t,e,2.32,s),[a,h]=wi[e],l=Gi(this.root,t,e,0,s+.015),c=new Bc;c.moveTo(-.16,.003),c.lineTo(-.169,.11),c.quadraticCurveTo(-.133,.231,-.01,.222),c.quadraticCurveTo(.152,.208,.165,.085),c.lineTo(.14,.003),c.closePath();const u=this.materials.shadow,d=new ga(c);for(const f of[-2.32,2.32]){const g=new Bt(d,u);g.position.set(f,.004,-.023),g.rotation.y=Math.PI,l.add(g)}this.rats.add(r,o,{x:-.62*a,z:-.62*h},n)}roomDoor(t,e,n){const s=this.materials,r=1.56,o=(Ce-r)/2;for(const f of[-1,1])this.wall(t,e,n,f*(gi-o/2),o+.04,cn);const a=Gi(this.root,e,n,0,gi);Qt(a,s.plaster,0,2.93,0,r+.03,1.24,.18);const h=new pe;a.add(h);for(const f of[-.79,.79])Qt(h,s.trimSteel,f,1.16,0,.13,2.32,.26);Qt(h,s.trimSteel,0,2.27,0,1.7,.13,.28);const l=e.kind==="safe",c=new pe;c.position.set(-.72,0,-.025),a.add(c);const u=s.steel[(e.id+(l?1:0))%s.steel.length];Qt(c,u,.72,1.13,0,1.44,2.21,.11);for(const f of[.105,2.17])Qt(c,s.trimSteel,.72,f,.069,1.4,.061,.032);for(const f of[.3,1.96])Qt(c,s.metal,.052,f,.087,.114,.162,.077);Qt(c,s.foil,1.246,1.08,.067,.111,.34,.043),Qt(c,s.pale,1.17,1.125,.127,.23,.048,.12),Qt(c,s.shadow,1.246,.99,.112,.031,.034,.022),Qt(c,s.foil,.72,1.61,.063,.069,.069,.037),Qt(c,s.shadow,.72,1.61,.086,.027,.027,.012);let d;if(l){Qt(c,s.amber,.72,.016,.014,1.39,.035,.12);for(const g of[-.718,.718])Qt(h,s.amber,g,1.126,.047,.017,2.2,.024);Qt(h,s.amber,0,2.211,.046,1.425,.023,.029);const f=new Pi(16760696,10,4.1,1.54);f.position.set(0,.45,.71),h.add(f),d=new pe,a.add(d),Qt(d,s.green,0,.66,0,r+.03,1.32,$n),Qt(d,s.plaster,0,1.84,0,r+.03,1.06,$n),Qt(d,s.trim,0,.061,0,r+.03,.122,$n+.04),d.visible=!1}this.doors.set(e.id,{cell:e.id,open:!1,sealed:!1,pivot:c,casing:h,plug:d,angle:0,barrier:this.rect(e,n,0,gi,r,.23)})}staircase(t,e,n,s){this.stair={cell:e,dir:n};const r=this.materials,o=n%2?Math.PI/2:0;for(let l=0;l<13;l++){const c=nn(e,n,0,fl+(l+.5)*Ns/13),u=(l+1)*Ln/13;t.box(r.concrete,c.x,u-.145,c.z,2.45,.29,Ns/13+.012,o);for(const d of[-1,1]){const f=nn(e,n,d*1.26,fl+(l+.5)*Ns/13);t.box(r.metal,f.x,u+.49,f.z,.08,.98,.08)}}for(const l of[-1.26,1.26])this.walls.push(this.rect(e,n,l,.04,.13,3.65));const a=Gi(this.root,e,n),h=-Math.atan2(Ln,Ns);for(const l of[-1.26,1.26])Qt(a,r.wood,l,2.35,-.03,.115,.08,Math.hypot(Ln,Ns)).rotation.x=h;if(Qt(a,r.concrete,0,Ln-.12,1.88,2.46,.24,.55),Qt(a,r.metal,0,Ln+1.22,1.99,1.59,2.44,.15),Qt(a,s===sa?r.lightBlue:r.dimLamp,0,Ln+2.56,1.96,.47,.12,.045),s===sa){const l=new Pi(9679813,13,5,1.5);l.position.set(0,Ln+2.2,1.68),a.add(l)}}safeRoom(t,e,n){const s=Ws(e),r=Gi(this.root,t,s);r.visible=!1,this.doors.get(t.id).interior=r,c_({room:r,materials:this.materials,boxes:new zo,block:(o,a,h,l)=>this.walls.push(this.rect(t,s,o,a,h,l)),stock:(o,a,h,l)=>{const c="refuge:"+o;if(n.has(c)){this.searched.add(c);return}const u=new pe;u.position.set(a,h,l),u.rotation.y=Math.PI,u.scale.setScalar(1.33),u.add(bu(o,this.materials)),r.add(u),this.fixtures.push({id:c,...nn(t,s,a,l),y:h+(o==="water"?.18:.08),kind:"loose",supply:o,display:u,label:o==="water"?"Взять воду":"Взять тушёнку"})}}),this.fixtures.push({id:"couch",...nn(t,s,0,1.547),y:.89,kind:"couch",label:"Сесть и сохраниться",supply:null})}apartment(t,e,n,s){const r=Ws(e),o=Gi(this.root,t,r);o.visible=!1,this.doors.get(t.id).interior=o,h_({room:o,cell:t,materials:this.materials,boxes:new zo,draw:Qt,random:n,block:(a,h,l,c)=>this.walls.push(this.rect(t,r,a,h,l,c)),hide:(a,h)=>this.fixtures.push({id:t.id+":hide",...nn(t,r,a,h),y:1.22,kind:"hide",label:"Спрятаться в шкафу",supply:null}),container:(a,h,l,c,u,d)=>this.loot(t,r,h,l,c,d,"container",n,s,o,a,u),loose:(a,h,l,c)=>this.loot(t,r,h,l,c,"","loose",n,s,o,a)})}loot(t,e,n,s,r,o,a,h,l,c,u,d){const f=t.id+":"+(a==="container"?o:"loose")+":"+u,g=o==="аптечку"?h()<.45?"water":null:W_(h()),_=nn(t,e,n,r);if(l.has(f)&&this.searched.add(f),a==="loose"&&(!g||l.has(f)))return;let m;a==="loose"&&g&&(m=new pe,m.position.set(n,s,r),m.rotation.y=Math.PI/3,m.add(bu(g,this.materials)),c.add(m)),this.fixtures.push({id:f,..._,y:s,label:g&&a==="loose"?"Взять "+oa(g).toLowerCase():"Осмотреть "+o,kind:a,supply:g,display:m,lid:d}),l.has(f)&&d&&this.openFixture(d,o)}search(t){this.searched.add(t.id),t.display&&(t.display.visible=!1),t.lid&&this.openFixture(t.lid,t.id.split(":")[1])}openFixture(t,e){e==="аптечку"?t.rotation.y=1.29:t.translateX(.18)}openDoor(t){t.sealed||(t.open=!0,t.interior&&(t.interior.visible=!0))}sealDoor(t){const e=this.doors.get(t);e!=null&&e.plug&&(e.sealed=!0,e.open=!1,e.pivot.visible=!1,e.casing.visible=!1,e.plug.visible=!0,e.interior&&(e.interior.visible=!1))}animate(t,e){if(this.plan&&e>=0&&this.decoratedCell!==e){this.decoratedCell=e;const n=Tn(this.plan.cells[e]);for(const s of this.decor)s.visible=Math.hypot(s.position.x-n.x,s.position.z-n.z)<21;for(const{interior:s,open:r}of this.doors.values())s&&(s.visible=r&&Math.hypot(s.position.x-n.x,s.position.z-n.z)<21)}for(const n of this.doors.values()){if(n.sealed)continue;const s=n.plug?1.98:1.62;n.angle=Yt.damp(n.angle,n.open?s:0,8,t),n.pivot.rotation.y=n.angle}}at(t,e){return this.plan?gu(this.plan.side,t,e):-1}solid(t,e,n,s=-1){const r=a=>Math.abs(t-a.x)<a.hx+n&&Math.abs(e-a.z)<a.hz+n;if((n<=.36?this.wallGrid.get(this.at(t,e))??this.walls:this.walls).some(r))return!0;for(const a of this.doors.values())if(!a.open&&a.cell!==s&&r(a.barrier))return!0;return!1}yardClear(t,e){var n;return Math.abs(t-6.4)<1.12+Ke&&Math.abs(e-4.57)<.35+Ke||Math.abs(t-7.76)<.145+Ke&&Math.abs(e-4.33)<.145+Ke?!1:Math.abs(t)>2.1+Ke?e>.67+Ke:Math.abs(t)>1.7-Ke?e>2+Ke:e>1.04+Ke||((n=this.entry)==null?void 0:n.passable)&&t>Ds.left+Ke&&t<Ds.right-Ke}move(t,e,n,s=!1){var l;const r=t.x+e,o=t.z+n;if(!this.plan){this.yardClear(r,t.z)&&(t.x=Yt.clamp(r,-13,13)),this.yardClear(t.x,o)&&(t.z=Yt.clamp(o,Ds.threshold-.13,15.5));return}const a=s?(l=this.doors.get(this.plan.safe))==null?void 0:l.barrier:void 0,h=(c,u)=>!(a&&Math.abs(c-a.x)<a.hx+.58&&Math.abs(u-a.z)<a.hz+.58)&&!this.solid(c,u,Ke);h(r,t.z)&&(t.x=r),h(t.x,o)&&(t.z=o)}clearLine(t,e,n=-1,s=0,r=0){const o=Math.hypot(e.x-t.x,e.z-t.z),a=Math.ceil(o/.12);for(let h=1;h<a;h++){const l=h/a;if(l*o>=o-s)break;if(this.solid(Yt.lerp(t.x,e.x,l),Yt.lerp(t.z,e.z,l),r,n))return!1}return!0}apartmentEntry(t){var s;const e=(s=this.plan)==null?void 0:s.cells[t];if((e==null?void 0:e.kind)!=="apartment")return;const n=e.links.findIndex(r=>r>=0);return nn(e,n,0,gi-.48)}roomDetour(t,e,n){const s=this.plan.cells[t],r=this.apartmentEntry(t),o=this.at(n.x,n.z)===t?n:r,a=Tn(s),h=(f,g)=>this.clearLine(f,g,-1,0,.245);if(h(e,o))return o;const l=[e,o,r];for(let f=-.42;f<=.43;f+=.14)for(let g=-.42;g<=.43;g+=.14){const _={x:a.x+Ce*f,z:a.z+Ce*g};this.solid(_.x,_.z,.26)||l.push(_)}const c=[0],u=Array(l.length).fill(-1);u[0]=0;for(let f=0;f<c.length&&u[1]<0;f++){const g=c[f];for(let _=1;_<l.length;_++)u[_]>=0||!h(l[g],l[_])||(u[_]=g,c.push(_))}if(u[1]<0)return;let d=1;for(;u[d]!==0;)d=u[d];return l[d]}entered(t,e){var n;return!!((n=this.entry)!=null&&n.passable&&t>Ds.left+Ke&&t<Ds.right-Ke&&e<Ds.threshold+.18)}stairPosition(t,e){if(!this.stair||this.at(t,e)!==this.stair.cell.id)return{y:0,complete:!1};const n=Tn(this.stair.cell),[s,r]=wi[this.stair.dir],o=(t-n.x)*-r+(e-n.z)*s;if(Math.abs(o)>=1.23)return{y:0,complete:!1};const a=(t-n.x)*s+(e-n.z)*r;return{y:Yt.clamp((a-fl)/Ns,0,1)*Ln,complete:a>X_}}}function Z_(i){const t=Math.floor(i*1.92),e=new Float32Array(t),n=[{f:720,q:4.6,gain:2.12},{f:1390,q:6.2,gain:1.56},{f:2780,q:8.1,gain:.86},{f:3670,q:8.4,gain:.52}].map(l=>{const c=2*Math.PI*l.f/i,u=Math.sin(c)/(2*l.q);return{a:-2*Math.cos(c)/(1+u),b:(1-u)/(1+u),gain:l.gain*u/(1+u),y1:0,y2:0}});let s=0,r=0,o=0,a=0,h=1201791761;for(let l=0;l<t;l++){const c=l/i,u=l/t;h=Math.imul(h,1664525)+1013904223>>>0;const d=h/2147483648-1;a+=(d-a)*.14;const f=Math.max(0,(u-.41)/.59),g=325+131*(1-Math.exp(-19*u))-256*f**1.08+Math.sin(c*68)*17+Math.sin(c*123.8)*9+a*39;o+=g/i;const _=o%1,m=_<.58?Math.sin(Math.PI*(_/.58)**.56)**1.28:0,p=Math.sin(o*Math.PI)*.33+Math.sin(o*2*Math.PI*.73)*.18,M=m*(.82+p)+d*(.08+.26*f)+a*.19;let x=.065*(M-s);for(const A of n){const R=(M-r)*A.gain-A.a*A.y1-A.b*A.y2;A.y2=A.y1,A.y1=R,x+=R}r=s,s=M;const v=Math.min(1,u*13)*(.87+.13*Math.sin(c*44)),b=(1-u)**.45*Math.min(1,(1-u)*6),T=1-Math.max(0,u-.54)*Math.max(0,Math.sin(c*38))*.62;e[l]=Math.tanh(x*2.5)*v*b*T*.84}return e}class K_{constructor(){J(this,"context");J(this,"output");J(this,"master");J(this,"volume",1);J(this,"echo");J(this,"hum");J(this,"dread");J(this,"chase");J(this,"voice");J(this,"chaseFilter");J(this,"hunting",!1);J(this,"noise");J(this,"corridorFocus");J(this,"corridorField");J(this,"corridorBus");J(this,"corridorAudible",!1);J(this,"corridorSources",new Set)}setVolume(t){if(this.volume=t/100,!this.master||!this.context)return;const e=this.context.currentTime,n=this.master.gain;n.cancelScheduledValues(e),n.setValueAtTime(n.value,e),n.linearRampToValueAtTime(this.volume,e+.025)}async start(){if(!this.context){const t=new AudioContext;this.context=t,this.output=t.createGain(),this.output.gain.value=.58;const e=t.createDynamicsCompressor();e.threshold.value=-19,e.knee.value=15,e.ratio.value=4,e.attack.value=.012,e.release.value=.24,this.master=t.createGain(),this.master.gain.value=this.volume;const n=t.createGain();n.gain.value=.25;const s=t.createWaveShaper(),r=new Float32Array(4097);for(let c=0;c<r.length;c++){const u=8*c/(r.length-1)-4,d=Math.abs(u)-.8;r[c]=d<=0?u:Math.sign(u)*(.8+.18*Math.tanh(d/.18))}s.curve=r,this.output.connect(e).connect(this.master).connect(n).connect(s).connect(t.destination);const o=t.createBuffer(2,Math.floor(t.sampleRate*1.55),t.sampleRate);for(let c=0;c<2;c++){const u=o.getChannelData(c);for(let d=0;d<u.length;d++)u[d]=(Math.random()*2-1)*Math.pow(1-d/u.length,4)*.32}this.echo=t.createConvolver(),this.echo.buffer=o;const a=t.createGain();a.gain.value=.16,this.echo.connect(a).connect(this.output),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);const h=this.noise.getChannelData(0);for(let c=0;c<h.length;c++)h[c]=Math.random()*2-1;this.hum=t.createGain(),this.hum.gain.value=0,this.hum.connect(this.output);for(const c of[50,101,151]){const u=t.createOscillator();u.type=c===50?"sine":"triangle",u.frequency.value=c,u.connect(this.hum),u.start()}this.buildProximityScore(t),this.chase=t.createGain(),this.chase.gain.value=0,this.chase.connect(this.output),this.chase.connect(this.echo),this.chaseFilter=t.createBiquadFilter(),this.chaseFilter.type="lowpass",this.chaseFilter.frequency.value=520,this.chaseFilter.Q.value=.82,this.chaseFilter.connect(this.chase),this.buildChase(t),this.buildCorridor(t);const l=Z_(t.sampleRate);this.voice=t.createBuffer(1,l.length,t.sampleRate),this.voice.copyToChannel(l,0)}await this.context.resume()}buildProximityScore(t){this.dread=t.createGain(),this.dread.gain.value=0,this.dread.connect(this.output);const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=285,e.Q.value=1.1,e.connect(this.dread);for(const s of[44.5,46.2,62.4,67.8]){const r=t.createOscillator(),o=t.createGain();r.type="triangle",r.frequency.value=s,o.gain.value=.27,r.connect(o).connect(e),r.start()}const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=1030,n.Q.value=.82,n.connect(this.dread);for(const[s,r,o]of[[224,.148,.13],[237,.117,.18],[334.5,.071,.23],[466,.05,.087]]){const a=t.createOscillator(),h=t.createGain();a.type="triangle",a.frequency.value=s,h.gain.value=r,a.connect(h).connect(n),this.modulate(t,o,2.45,a.frequency),this.modulate(t,o*.66,r*.23,h.gain),a.start()}}buildChase(t){for(const[n,s,r,o]of[[37.5,.2,.14,2.5],[53.6,.15,.22,3.8],[104.5,.085,.09,5.4],[112.8,.072,.31,6.8],[152.4,.057,.19,4.2],[181.3,.049,.24,8.7],[283,.094,.17,6.1],[302.5,.081,.125,4.7],[451,.054,.21,9.1]]){const a=t.createOscillator(),h=t.createGain();a.type=n<60?"triangle":"sawtooth",a.frequency.value=n,h.gain.value=s,a.connect(h).connect(this.chaseFilter),this.modulate(t,r,o,a.frequency),this.modulate(t,r*.57,s*.3,h.gain),a.start()}const e=t.createBufferSource();e.buffer=this.noise,e.loop=!0;for(const[n,s,r,o,a]of[[250,2.1,.54,.11,66],[690,5.6,.48,.18,149],[1280,4.8,.15,.27,301]]){const h=t.createBiquadFilter(),l=t.createGain();h.type="bandpass",h.frequency.value=n,h.Q.value=s,l.gain.value=r,e.connect(h).connect(l).connect(this.chaseFilter),this.modulate(t,o,a,h.frequency),this.modulate(t,o*1.71,r*.25,l.gain)}e.start()}buildCorridor(t){this.corridorBus=t.createGain(),this.corridorBus.gain.value=0,this.corridorBus.connect(this.output),this.corridorBus.connect(this.echo);const e=this.corridorField=t.createGain();e.connect(this.corridorBus);for(const[n,s,r,o]of[[.053,2350,.24,-.77],[.126,1280,.16,.64]]){const a=t.createDelay(.15);a.delayTime.value=n;const h=t.createBiquadFilter();h.frequency.value=s;const l=t.createGain();l.gain.value=r,e.connect(a).connect(h).connect(l).connect(this.stereo(o,this.corridorBus))}}modulate(t,e,n,s){const r=t.createOscillator(),o=t.createGain();r.frequency.value=e,o.gain.value=n,r.connect(o).connect(s),r.start()}ambience(t,e,n,s,r=!1){if(!this.context)return;const o=this.context.currentTime,a=t&&!s,h=a&&n,l=a?e**1.04:0;this.hum.gain.setTargetAtTime(a?.006+e*.009:0,o,.12),this.dread.gain.setTargetAtTime(l*(h?.22:.6),o,a?.35:.16),this.chase.gain.setTargetAtTime(h?.6+.39*e:0,o,h?.085:.41),this.chaseFilter.frequency.setTargetAtTime(560+e**1.6*940,o,.27),h&&!this.hunting&&this.chaseSurge(),this.hunting=h;const c=a&&r&&!h,u=1-.84*Math.min(1,l/.34);this.corridorBus.gain.setTargetAtTime(c?u:0,o,c?.13:.07),!c&&this.corridorAudible&&this.clearCorridorSounds(),this.corridorAudible=c}clearCorridorSounds(){this.corridorFocus=void 0;for(const t of this.corridorSources)t.stop();this.corridorSources.clear()}remember(t){this.corridorSources.add(t),t.onended=()=>{this.corridorSources.delete(t),this.corridorSources.size||(this.corridorFocus=void 0)}}stereo(t,e,n){const s=this.context;if(typeof s.createStereoPanner!="function")return e;const r=s.createStereoPanner();return r.pan.setValueAtTime(Math.max(-.89,Math.min(.89,t)),s.currentTime),r.connect(e),n&&(this.corridorFocus={point:n,pan:r.pan}),r}trackCorridor(t){const e=this.corridorFocus;e&&e.pan.setTargetAtTime(t(e.point)*.83,this.context.currentTime,.09)}corridorEvent(t,e,n){if(!this.context)return;const s=this.stereo(e,this.corridorField,n);switch(t){case"gust":this.gust(s);break;case"rustle":this.rustle(s);break;case"running":{const r=5+Math.floor(Math.random()*4),o=e<0?-1:1;for(let a=0,h=0;a<r;a++){const l=a/(r-1),c=.23+.77*Math.sin(Math.PI*l)**.72,u=this.stereo(.62*o*(l-.32),s);this.burst(410+620*(1-l)+Math.random()*90,.112*c,.13,h,u),this.tone(89+a%2*12,36,.054*c,.106,h,u),a%2===1&&this.burst(1440,.04*c,.12,h+.038,u),h+=.108+Math.random()*.087+l*.031}break}case"pipes":{const r=.29+Math.random()*.46;this.tone(357,332,.051,.38,0,s),this.tone(617,495,.024,.25,0,s),this.burst(640,.062,.21,r,s),this.tone(338,291,.031,.25,r,s);break}case"plaster":{this.burst(1650,.097,.18,0,s),this.burst(2380,.047,.23,.095,s),this.burst(2850,.066,.32,.22,s);break}}}gust(t){const e=this.context,n=e.currentTime,s=3.9+Math.random()*2.2,r=.26+Math.random()*.17,o=r+.19+Math.random()*.15,a=.32+Math.random()*.48,h=.85+Math.random()*.3,l=Math.random()<.5?1:-1,c=d=>Math.exp(-d*d),u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2180*h,u.Q.value=-.5,u.connect(t);for(const[d,f,g,_,m,p]of[[125,172,.85,.205,0,-.28],[300,235,21,.5,.06,.48],[521,452,49,.42,.14,.26],[1020,1470,1.7,.039,.04,-.58]]){const M=e.createBufferSource();M.buffer=this.noise,M.loop=!0;const x=e.createBiquadFilter();x.type="bandpass",x.Q.value=g;const v=e.createGain();M.connect(x).connect(v).connect(this.stereo(p*l,u));const b=new Float32Array(112),T=new Float32Array(b.length),A=Math.random()*Math.PI*2;for(let y=0;y<b.length;y++){const S=y/(b.length-1),C=c((S-r)/.16)+a*c((S-o)/.14),U=.055*Math.sin(31*S+A)+.025*Math.sin(63*S)+.018*(Math.random()-.5);b[y]=h*(d+f*(C+U)),T[y]=_*C*(1+U*2.8)*Math.sin(Math.PI*S)**.55}const R=n+m;x.frequency.setValueCurveAtTime(b,R,s),v.gain.setValueCurveAtTime(T,R,s),M.playbackRate.setValueAtTime(.77+Math.random()*.28,R),M.playbackRate.linearRampToValueAtTime(.84+Math.random()*.45,R+s),this.remember(M),M.start(R,Math.random()),M.stop(R+s)}}rustle(t){const e=Math.random()<.65?2:3;for(let n=0,s=0;n<e;n++){const r=.13+Math.random()*.24,o=n===0?.11:.068;for(let a=.01;a<r;a+=.014+Math.random()*.036){const h=o*Math.sin(Math.PI*a/r)*(.4+Math.random()*.6);this.burst(1800+Math.random()*3500,h,.057+Math.random()*.067,s+a,t)}s+=r+.04+Math.random()*.23}}plasterImpact(t,e){if(!this.context)return;const n=this.stereo(t,this.corridorField),s=e?1:.54;this.burst(790,.19*s,.18,0,n),this.tone(102,52,.071*s,.12,0,n),this.burst(2110,.075*s,.18,.085,n),this.burst(1320,.054*s,.14,.19,n),this.burst(1835,.036*s,.13,.31,n)}chaseSurge(){const t=this.context,e=t.currentTime;for(const[n,s,r,o]of[[89,47,.2,1.58],[121,58,.12,1.37],[310,167,.079,1.94]]){const a=t.createOscillator(),h=t.createGain();a.type="triangle",a.frequency.setValueAtTime(n,e),a.frequency.exponentialRampToValueAtTime(s,e+o),h.gain.setValueAtTime(.001,e),h.gain.exponentialRampToValueAtTime(r,e+.16),h.gain.exponentialRampToValueAtTime(.001,e+o),a.connect(h).connect(this.chase),a.start(e),a.stop(e+o)}}scream(){if(!this.context||!this.voice)return;const t=this.context.createBufferSource();t.buffer=this.voice,t.playbackRate.value=.96+Math.random()*.08;const e=this.context.createGain();e.gain.value=.93,t.connect(e).connect(this.output),e.connect(this.echo),t.start()}rat(){this.burst(1750,.089,.15),this.burst(1410,.052,.115,.17),this.burst(1350,.035,.12,.37),this.tone(1910,2640,.032,.086,.075),this.tone(3010,2190,.022,.1,.22)}burst(t,e,n,s=0,r){if(!this.context)return;const o=this.context,a=o.currentTime+s,h=o.createBufferSource();h.buffer=this.noise;const l=o.createBiquadFilter();l.type="lowpass",l.frequency.value=t;const c=o.createGain();c.gain.setValueAtTime(e,a),c.gain.exponentialRampToValueAtTime(.001,a+n),h.connect(l).connect(c).connect(r??this.output),r?this.remember(h):c.connect(this.echo),h.start(a,Math.random()*.3,n)}tone(t,e,n,s,r=0,o){if(!this.context)return;const a=this.context,h=a.currentTime+r,l=a.createOscillator();l.type="triangle",l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(e,h+s);const c=a.createGain();c.gain.setValueAtTime(.001,h),c.gain.linearRampToValueAtTime(n,h+.016),c.gain.exponentialRampToValueAtTime(.001,h+s),l.connect(c).connect(o??this.output),o?this.remember(l):c.connect(this.echo),l.start(h),l.stop(h+s)}step(t,e){const n=t?.079:.041;this.burst((e?525:390)+Math.random()*170,n,t?.15:.12),this.tone(68+Math.random()*17,39,n*.42,.095)}grab(){this.burst(1890,.13,.21,.09),this.tone(73,45,.08,.19,.2)}entry(){this.tone(138,112,.056,.17),this.burst(1450,.091,.18,.1),this.burst(510,.05,.23,.16)}latch(){this.burst(1250,.13,.21),this.tone(145,73,.075,.32)}backpack(t){if(!this.context)return;const e=this.context,n=e.currentTime,s=t?.32:.24,r=e.createBufferSource();r.buffer=this.noise;const o=e.createBiquadFilter();o.type="bandpass",o.Q.value=1.3,o.frequency.setValueAtTime(t?870:2450,n),o.frequency.exponentialRampToValueAtTime(t?2450:870,n+s);const a=e.createGain(),h=new Float32Array(280);for(let l=0;l<h.length;l++){const c=l/(h.length-1),u=c*c*(3-2*c),d=Math.abs(Math.sin(Math.PI*25*u))**4;h[l]=(.029+d*.094)*Math.sin(Math.PI*c)**.5}a.gain.setValueCurveAtTime(h,n,s),r.connect(o).connect(a).connect(this.output),r.start(n,Math.random()*.5,s),this.burst(2950,.059,.063,t?0:s),this.burst(550,.068,.14,t?.071:s-.06)}found(){this.burst(1860,.095,.16)}safe(){this.tone(196,186,.046,.69),this.tone(294,280,.027,.85,.16)}collapse(){this.burst(670,.2,.44),this.tone(90,36,.117,.63)}}const Cr=15196106,Bo=6499634,wu=15127725,J_=12821099;function $_(i){i.cut(4476016,[[.338,.108,.104,.012,-.018,1.1,.013],[.321,.161,.144,.012,-.008,1.3,.011],[.279,.143,.127,.005,-.014,.77,.006],[.269,.141,.117,.003,-.019,.56]]),i.cut(2105908,[[.275,.142,.129,0,-.015],[.228,.137,.127,0,-.015,.48]]),i.cut(8942684,[[.248,.143,.131,0,-.014],[.241,.143,.131,0,-.014,.69]]);const t=[[-.136,.24,.046],[-.133,.239,.142],[-.088,.237,.199],[.083,.237,.196],[.132,.239,.144],[.137,.24,.046]],e=t.map(([n,s,r])=>[n,s-.012,r,.47]);i.cap(2763322,t),i.join(5724006,t,e),i.cap(1381403,e.reverse()),i.face(J_,[-.029,.285,.134],[0,.252,.138,.72],[.029,.285,.134],[0,.317,.143,1.3]),i.face(5126967,[-.013,.285,.14],[0,.27,.14],[.013,.285,.14],[0,.299,.146])}function Tu(i,t){const e=t?[.034,.042,.024,.029,.037,.023,.042,.036]:[.031,.05,.035,.041,.046,.026,.057,.032],n=t?1:-1;for(let s=0;s<e.length;s++){const r=(s-3.5)*.0195,o=(t?-.209:-.087)-n*Math.abs(r)*.16,a=.127-r*r*3.5-(t?.006:0),h=e[s],l=r-r*.095+Math.sin(s*2.6)*.006,c=[[r-.009,o,a,.48],[r+.009,o,a,.53],[r+.008,o,a-.013,.4],[r-.009,o,a-.013,.3]],u=[[r-.009,o+n*.012,a+.003],[r+.008,o+n*.012,a+.003],[r+.008,o+n*.012,a-.008],[r-.008,o+n*.012,a-.008]];i.join(wu,c,u),i.join(wu,u,u.map(([d,,f])=>[l+(d-r)*.18,o+n*h,f+.005,1.25]))}}function j_(i,t){const e=new Ye;let n;function s(f,g,_,m,p){const M=v=>[0,.185,.36,.55,.75,.91,1].map((b,T)=>[v*b*g,f+v*b*.007,_[T],m[T]]),x=[...M(-1).reverse(),...M(1).slice(1),[g,f,p*.58,.64],[g*.56,f,p,.76],[-g*.59,f,p,.7],[-g,f,p*.59,.58]];n?e.join(Cr,n,x):e.cap(Cr,x),n=x}s(.257,.116,[.087,.086,.084,.078,.073,.043,-.004],[.64,.63,.61,.59,.56,.58,.52],-.133),s(.194,.133,[.111,.108,.107,.101,.095,.073,.024],[.84,.85,.82,.83,.76,.79,.64],-.139),s(.161,.131,[.116,.114,.118,.119,.105,.069,.021],[1,1,1.1,1.13,1.19,.9,.72],-.13),s(.127,.128,[.115,.11,.081,.068,.091,.063,.01],[.91,.8,.41,.26,.56,.71,.64],-.126),s(.097,.125,[.122,.107,.066,.049,.075,.061,.012],[1,.74,.28,.13,.34,.72,.69],-.119),s(.063,.124,[.132,.11,.079,.068,.089,.073,.022],[1,.71,.56,.39,.61,.79,.74],-.114),s(.036,.134,[.144,.112,.105,.112,.109,.094,.038],[1,.81,.81,.89,1,1.1,.86],-.111),s(-.012,.118,[.159,.131,.112,.102,.087,.07,.022],[1,1,.75,.73,.68,.77,.71],-.089),s(-.036,.112,[.134,.124,.119,.097,.083,.061,.014],[.66,.68,.78,.72,.59,.55,.49],-.08),s(-.065,.11,[.128,.126,.121,.113,.095,.07,.01],[.87,.88,.86,.81,.61,.46,.39],-.073),s(-.087,.112,[.122,.121,.116,.107,.091,.063,.006],[.47,.54,.48,.56,.53,.44,.38],-.067);const r=[[-.093,-.104,.089],[-.059,-.082,.121],[.007,-.077,.13],[.066,-.085,.118],[.09,-.101,.09]];e.join(Bo,r,r.map(([f,g,_])=>[f*.96,g-.015,_-.001,.52]),!1),Tu(e,!1),$_(e),e.attach(i,t,"Впалые глазницы и фуражка");const o=new Ye,a=(f,g,_)=>[[-.089,f,.097,.55],[-.074,f,.081,_],[-.042,f,g,_],[.041,f,g,_],[.077,f,.083,_],[.09,f,.092,.59]];o.join(2232088,a(.006,.057,1),a(-.063,.025,.14),!1),o.join(2232088,a(-.063,.025,.14),a(-.135,.069,.88),!1);const h=(f,g,_)=>[[.089,f,.09,.48],[g,f,.044,.83],[g*.92,f,-.021,.76],[g*.63,f,_,.44],[-g*.58,f,_,.48],[-g*.94,f,-.021,.75],[-g,f,.045,.87],[-.089,f,.097,.56]];o.join(Cr,h(.001,.112,-.067),h(-.08,.109,-.061),!1),o.join(Cr,h(-.08,.109,-.061),h(-.125,.107,-.045),!1);for(const f of[-1,1]){const g=[[f*.074,-.005,.112],[f*.081,-.033,.101],[f*.075,-.061+f*.012,.102],[f*.087,-.084+f*.009,.098],[f*.071,-.116,.114],[f*.056,-.126,.123]],_=g.map(([m,p,M],x)=>[f*[.087,.097,.094,.1,.092,.084][x],p,M-.009,x%2?.82:.48]);o.join(Bo,g,_,!1)}const l=o.attach(i,t,"Зев");l.position.y=-.081;const c=new Ye;c.cut(Cr,[[-.198,.109,.078,0,.033,.41],[-.215,.111,.084,0,.034,.82],[-.253,.091,.067,-.004,.047,1],[-.27,.064,.043,-.003,.055,.73]]),c.cut(Bo,[[-.196,.094,.049,0,.074,.81],[-.215,.098,.051,0,.072,.63]]);const u=[[-.094,-.192,.096],[-.057,-.204,.125],[-.019,-.2,.127],[.031,-.206,.127],[.061,-.199,.122],[.088,-.187,.098]];c.join(Bo,u,u.map(([f,g,_],m)=>[f,g-.012-m%3*.005,_-.001,.62]),!1),Tu(c,!0);const d=c.attach(i,t,"Нижняя челюсть");return{mouth:l,jaw:d}}const aa=5199225,ti=2698312,Ji=11572068,jo=14604230,Au=3487827,cc=2236457,hc=8224893;function mn(i,t,e,n,s){const r=new pe;return r.name=t,r.position.set(e,n,s),i.add(r),r}function Q_(i,t){const e=new Ye;e.cut(aa,[[2.568,.087,.075,-.021,.028,1.3],[2.539,.208,.129,-.018,.034,1.24,.013],[2.466,.265,.16,-.016,.031,1.1,.008],[2.307,.223,.142,-.012,.045,1.04,-.011],[2.179,.185,.117,-.004,.037,.77,.023],[2.063,.149,.106,.005,.01,.64,-.016],[1.961,.157,.105,.006,.003,1.03,.024],[1.931,.151,.093,.003,.008,.54,.026],[1.865,.165,.11,0,0,.91,-.007],[1.825,.151,.103,0,0,.61],[1.743,.189,.119,.001,-.003,.98,.009],[1.71,.19,.12,.001,-.004,.58,.009]]),e.cut(jo,[[2.872,.068,.064,-.048,.214,.36],[2.77,.066,.059,-.048,.184,.71],[2.695,.056,.055,.013,.147,1.06],[2.631,.065,.063,.039,.096,.93],[2.573,.072,.077,.014,.049,.79],[2.506,.081,.074,-.005,.044,.46]]),e.cut(ti,[[2.613,.099,.098,.023,.086,1.2,.018],[2.522,.128,.112,-.007,.049,.78]]);const n=[[-.015,2.489,.197],[-.016,2.451,.199],[-.013,2.311,.192],[-.006,2.176,.162],[.006,2.067,.121],[.007,1.96,.115],[.004,1.929,.114],[0,1.86,.116],[0,1.721,.126]];e.strap(ti,.048,n),e.strap(hc,.009,n.map(([s,r,o])=>[s,r,o+.003])),e.strap(Ji,.016,[[-.015,2.462,.206],[-.023,2.411,.212,.72]]);for(const s of[-1,1]){const r=o=>o*s-.014;e.face(13223351,[r(0),2.52,.184],[r(.113),2.587,.169],[r(.087),2.431,.211],[r(.022),2.493,.207]),e.face(ti,[r(.11),2.556,.168],[r(.183),2.461,.187],[r(.076),2.329,.204]),e.face(aa,[r(.09),2.504,.185],[r(.171),2.447,.197],[r(.076),2.329,.204,1.26]),e.face(ti,[r(.048),2.31,.195],[r(.15),2.314,.191],[r(.136),2.216,.178],[r(.046),2.204,.179]),e.face(6317705,[r(.044),2.313,.201],[r(.152),2.318,.194],[r(.142),2.292,.196],[r(.099),2.279,.2]),e.face(6317705,[r(.044),2.313,.201],[r(.099),2.279,.2],[r(.047),2.289,.2]),e.face(Ji,[r(.087),2.299,.204],[r(.096),2.288,.204],[r(.106),2.299,.204],[r(.096),2.308,.205]),e.face(ti,[r(.09),2.566,.127],[r(.236),2.535,.129],[r(.253),2.504,.096],[r(.1),2.558,.061]),e.strap(ti,.022,[[s*.122,2.108,.111],[s*.07,1.967,.117]]),e.strap(6843272,.009,[[s*.134,2.108,.112],[s*.082,1.967,.119]]),e.strap(ti,.011,[[s*.138,2.48,-.131],[s*.104,2.285,-.101],[s*.069,1.95,-.106]])}e.face(Ji,[.043,2.367,.203],[.117,2.36,.2],[.115,2.341,.2],[.041,2.349,.202]),e.cut(cc,[[1.879,.172,.12,0,0,1.2],[1.812,.17,.119,0,0,.7]]),e.face(Ji,[-.05,1.874,.124],[.043,1.877,.124],[.046,1.816,.124,.68],[-.047,1.813,.124,.68]),e.face(cc,[-.036,1.865,.126],[.03,1.868,.126],[.031,1.825,.126],[-.034,1.822,.126]),e.face(hc,[-.005,1.852,.128],[.041,1.853,.128],[.041,1.843,.128],[-.005,1.842,.128]),e.attach(i,t,"Потёртый китель")}function Ru(i,t,e){const n=mn(i,"Бедро",.071*e,1.76,0);n.scale.x=.78;const s=new Ye;s.cut(Au,[[.036,.083,.086],[-.077,.087,.099,.003,-.006,.95,e*.009],[-.194,.091,.092,.008*e,-.013,.89,-e*.032],[-.447,.069,.073,.014*e,.011,.77,e*.02],[-.669,.057,.061,0,.013,.96,-e*.02],[-.712,.059,.054,.001,.005,.45,-e*.024],[-.773,.061,.072,0,.011,1.15],[-.812,.053,.058,0,.016,.68]]),s.strap(5658741,.009,[[0,-.116,.098],[e*.019,-.356,.09],[0,-.664,.077]]),s.attach(n,t,"Брюки");const r=mn(n,"Колено",0,-.785,0),o=new Ye;o.cut(Au,[[.044,.054,.061,0,.01,.98],[-.029,.064,.071,0,.006,.97,e*.013],[-.068,.057,.063,0,.002,.48,e*.012],[-.174,.062,.074,-e*.004,-.012,.95,-e*.019],[-.327,.057,.064,-e*.006,-.025,1.05],[-.564,.044,.041,0,-.015,.82],[-.639,.059,.054,0,-.009,1.13,e*.026],[-.671,.053,.047,0,-.014,.65,e*.02],[-.706,.062,.056,0,-.006,.94,-e*.017],[-.722,.065,.057,0,-.009,.61,-e*.017]]),o.cut(cc,[[-.659,.057,.047,0,-.009],[-.767,.071,.074,0,-.005,1.23],[-.792,.074,.135,.006*e,.055,1.39],[-.833,.081,.155,.009*e,.064,1.13],[-.852,.081,.155,.009*e,.064,.62]]),o.cut(3683381,[[-.848,.084,.158,.008*e,.065],[-.878,.085,.159,.008*e,.065,.58]]);for(let a=0;a<3;a++){const h=a*.033;o.face(6051666,[-.04,-.767-h*.24,.08+h],[.047,-.767-h*.24,.08+h],[.047,-.769-h*.24,.091+h],[-.04,-.769-h*.24,.091+h])}return o.attach(r,t,"Голень и ботинок"),{leg:n,shin:r}}function tv(i,t,e){const n=mn(i,"Кисть",0,-.805,.008),s=new Ye;s.cut(jo,[[.012,.029,.026,0,0,.49],[-.039,.044,.03,0,.009,.78],[-.094,.056,.027,0,.016,1.06],[-.124,.053,.02,0,.02,.79,-e*.004]]);for(let a=0;a<4;a++){const h=(a-1.5)*.026;s.strap(12236200,.006,[[h*.44,-.047,.042],[h,-.093,.045],[h,-.119,.043]])}s.attach(n,t,"Ладонь");const r=[],o=[[-.69,1],[.69,1],[1,-.28],[0,-1],[-1,-.28]];for(let a=0;a<5;a++){const h=a===4,l=h?-.042*e:(a-1.5)*.026,c=[.121,.157,.143,.116,.107][a],u=mn(n,"Палец",l,h?-.061:-.119,.019),d=h?-.64*e:(a-1.5)*.135,f=new Ye;f.cut(jo,[[.014,.014,.016,0,0,.69],[0,.013,.014,0,0,1.13],[-c*.45,.009,.011,0,0,.73],[-c*.55,.011,.011]],o),f.attach(u,t,"Костяшка");const g=mn(u,"Сгиб",0,-c*.51,0),_=new Ye;_.cut(jo,[[.008,.011,.011],[-c*.24,.009,.009,0,.002,.78],[-c*.4,.008,.008,0,.008,1],[-c*.48,.006,.005,0,.014,.77]],o),_.face(11905929,[-.006,-c*.31,-.004],[.006,-c*.31,-.004],[.004,-c*.52,.009],[0,-c*.59,.021,.39]),_.attach(g,t,"Ноготь"),r.push({base:u,tip:g,spread:d})}return{wrist:n,fingers:r}}function Cu(i,t,e){const n=mn(i,"Плечо",.211*e-.016,2.465,.074),s=new Ye;s.cut(aa,[[.071,.065,.065,.03*e,0,1.21,-e*.014],[.027,.1,.097,.054*e,0,1.16,-e*.022],[-.083,.095,.093,.081*e,-.012,.96,-e*.027],[-.206,.081,.074,.134*e,-.031,.93,-e*.021],[-.39,.068,.063,.168*e,-.068,.85,e*.034],[-.583,.057,.055,.137*e,-.047,.77,-e*.019],[-.681,.057,.05,.106*e,-.033,1.04,e*.032],[-.727,.05,.048,.095*e,-.029,.55,e*.029],[-.796,.061,.056,.091*e,-.021,1.09],[-.824,.05,.051,.091*e,-.021,.82]]);const r=(h,l,c)=>[h*e,l,c];s.face(ti,r(.178,-.083,.02),r(.175,-.082,-.055),r(.22,-.196,-.072),r(.216,-.196,.006)),s.face(Ji,r(.194,-.115,.013),r(.19,-.115,-.054),r(.197,-.133,-.054),r(.2,-.133,.01)),s.face(Ji,r(.205,-.149,.006),r(.201,-.149,-.052),r(.208,-.166,-.05),r(.212,-.166,.002)),s.attach(n,t,"Рукав с нашивкой");const o=mn(n,"Локоть",.091*e,-.79,-.021),a=new Ye;return a.cut(aa,[[.039,.054,.05,0,0,.87],[-.029,.063,.059,-e*.004,.009,1.07,e*.008],[-.104,.056,.051,-e*.026,.037,.57,e*.022],[-.221,.065,.059,-e*.057,.084,1.02,-e*.034],[-.411,.059,.053,-e*.077,.091,.88,-e*.014],[-.655,.045,.045,-e*.027,.033,.69,e*.023],[-.699,.054,.049,-e*.016,.026,1.04,-e*.017],[-.756,.047,.045,0,.009,.8]]),a.cut(ti,[[-.733,.057,.049,-.003*e,.015,1.3],[-.821,.053,.046,0,.01,.88]]),a.cut(Ji,[[-.752,.058,.051,-.002*e,.014],[-.763,.058,.051,-.002*e,.014,.76]]),a.cut(12236460,[[-.818,.047,.041,0,.009],[-.836,.046,.039,0,.009,.71]]),a.attach(o,t,"Манжета"),{arm:n,forearm:o,hand:tv(o,t,e)}}function ev(i,t){const e=mn(i,"Рукоять",.015,-.857,.056);e.rotation.x=Math.PI/2;const n=mn(e,"Фонарь",0,-.056,0),s=new Ye;s.cut(3487543,[[.228,.065,.065],[.178,.064,.064],[.153,.045,.045],[.017,.043,.043]]);for(const o of[.224,.193,.162,.083,.063,.042])s.cut(hc,[[o,.068,.068],[o-.01,.068,.068,0,0,.68]]);s.attach(n,t,"Корпус фонаря");const r=new Ye;return r.cut(14153215,[[.234,.053,.053],[.229,.057,.057]]),r.attach(n,new Rn({vertexColors:!0}),"Стекло"),e}function nv(){const i=f_(),t=new pe;t.name="Контролёр",t.scale.y=1.105;const e=mn(t,"Спина",0,1.76,0),n=mn(e,"Торс",0,-1.76,0);n.scale.x=.69,Q_(n,i);const s=mn(n,"Голова",-.049,2.818,.223);s.scale.x=1.16;const{mouth:r,jaw:o}=j_(s,i),a=Cu(n,i,-1),h=Cu(n,i,1),l=ev(h.forearm,i),c=Ru(t,i,-1),u=Ru(t,i,1);return{mesh:t,upper:e,chest:n,head:s,mouth:r,jaw:o,grip:l,arms:[a.arm,h.arm],hands:[a.hand,h.hand],forearms:[a.forearm,h.forearm],legs:[c.leg,u.leg],shins:[c.shin,u.shin]}}const ko=.29,Ho=.36,Go=.49,dl=.72,iv=new I(0,1,0),sv=new I(0,-1,0);function Vo(i,t){return Math.atan2(Math.sin(t-i),Math.cos(t-i))}class rv{constructor(t,e){J(this,"model",nv());J(this,"aim",new I);J(this,"handPosition",new I);J(this,"reachRotation",new os);J(this,"grab");J(this,"nextGrab",0);J(this,"scan",0);J(this,"scanTime",0);J(this,"patrolSteps",0);J(this,"motion",0);J(this,"pursuit",0);J(this,"detour");J(this,"replan",0);J(this,"beam",new Vc(11127256,18,12.5,.25,.62,1.7));J(this,"position",{x:0,z:0});J(this,"lastSeen",null);J(this,"route",[]);J(this,"direction",0);J(this,"nextPatrol",0);J(this,"memory",0);J(this,"turn",0);J(this,"stride",0);J(this,"protection",0);this.world=e,this.poseMouth(),t.add(this.model.mesh,this.beam,this.beam.target),this.hide()}hide(){this.model.mesh.visible=this.beam.visible=!1,this.lastSeen=null,this.memory=0,this.grab=void 0}spawn(){const t=this.world.plan;this.position=Tn(t.cells[t.stalker]),this.model.mesh.position.set(this.position.x,0,this.position.z),this.model.mesh.visible=this.beam.visible=!0,this.protection=13,this.lastSeen=null,this.route=[],this.nextPatrol=this.memory=this.turn=this.replan=0,this.detour=void 0,this.scan=1.25,this.scanTime=0,this.patrolSteps=0,this.motion=this.pursuit=0,this.stride=0,this.grab=void 0,this.nextGrab=0}giveSpace(){this.lastSeen=null,this.memory=0,this.protection=7,this.nextPatrol=0,this.route=[],this.grab=void 0,this.nextGrab=0}witnessedHiding(t){return this.memory>0&&Math.hypot(t.x-this.position.x,t.z-this.position.z)<4.4&&this.world.clearLine(this.position,t)}update(t,e){var T,A;const n=this.world.plan,s=Math.hypot(e.x-this.position.x,e.z-this.position.z),r=this.memory>0;this.protection=Math.max(0,this.protection-t),this.memory=Math.max(0,this.memory-t),this.turn-=t,this.replan-=t,this.nextGrab=Math.max(0,this.nextGrab-t),this.scan=Math.max(0,this.scan-t),this.scanTime+=t;const o=this.direction+this.model.head.rotation.y*.85,a=s<2.6||((e.x-this.position.x)*Math.sin(o)+(e.z-this.position.z)*Math.cos(o))/s>(e.torch?.28:.55),h=!e.safe&&!e.concealed&&this.protection<=0&&s<(e.torch?12:6.8)&&(a||r)&&this.world.clearLine(this.position,e),l=e.running&&!e.concealed&&!e.safe&&this.protection<=0&&s<8.5&&this.world.clearLine(this.position,e);(h||l)&&(this.scan=0,this.memory=h?7:Math.max(this.memory,3.8),this.lastSeen={x:e.x,z:e.z}),e.safe&&r&&this.giveSpace();const c=this.memory>0,u=this.world.at(this.position.x,this.position.z),d=R=>{var S;const y=n.cells[R].kind;return y==="hall"||y==="apartment"&&((S=this.world.doors.get(R))==null?void 0:S.open)===!0};let f;if(c&&this.lastSeen){const R=this.world.at(this.lastSeen.x,this.lastSeen.z);if(u>=0&&R>=0&&d(R)&&this.turn<=0){const y=this.world.apartmentEntry(u)??Tn(n.cells[u]),S=ac(n.cells,u,R,d);S.length&&this.route[0]===u&&Math.hypot(this.position.x-y.x,this.position.z-y.z)>.22&&S.unshift(u),this.route=S,this.turn=.24}h&&s<6.2&&this.world.clearLine(this.position,e,-1,0,.23)?f=e:this.route.length?f=this.world.apartmentEntry(this.route[0])??Tn(n.cells[this.route[0]]):u===R&&(f=this.lastSeen)}else{if(this.nextPatrol-=t,u>=0&&this.nextPatrol<=0&&!this.route.length){const R=n.cells.filter(S=>S.kind==="hall"&&S.id!==u&&Math.hypot(S.x-n.cells[u].x,S.z-n.cells[u].z)<5),y=R[Math.floor(Math.random()*R.length)];y&&(this.route=ac(n.cells,u,y.id,d)),this.nextPatrol=.65}this.route.length&&!this.scan&&(f=Tn(n.cells[this.route[0]]))}f&&((T=n.cells[u])==null?void 0:T.kind)==="apartment"&&!this.world.clearLine(this.position,f,-1,0,.25)?(this.replan<=0&&(this.detour=this.world.roomDetour(u,this.position,f),this.replan=.19),this.detour&&(f=this.detour)):this.detour=void 0;const g=Math.atan2(e.x-this.position.x,e.z-this.position.z);(!c||e.safe||e.concealed)&&(this.grab=void 0),this.grab&&(this.grab.age+=t,this.grab.age>dl&&(this.grab=void 0,this.nextGrab=.52));const _=c&&!this.grab&&!this.nextGrab&&h&&s<1.92&&(s<.51||Math.abs(Vo(this.direction,g))<.84);_&&(this.grab={age:0,heading:s<.08?this.direction:g});const m=((A=this.grab)==null?void 0:A.age)??0,p=!!(this.grab&&m>=ko&&m<=Go);if(this.grab){const{heading:R}=this.grab;this.direction+=Vo(this.direction,R)*Math.min(1,t*18),f=m<=Go&&s>.47?{x:this.position.x+Math.sin(R),z:this.position.z+Math.cos(R)}:void 0}let M=0;if(f){const R=f.x-this.position.x,y=f.z-this.position.z,S=Math.hypot(R,y);if(S<.17)this.route.length&&f!==this.detour&&this.route.shift(),!c&&++this.patrolSteps%3===0&&(this.scan=1.75+Math.random()*1.45,this.scanTime=0);else{const C=Math.atan2(R,y);this.direction+=Vo(this.direction,C)*Math.min(1,t*(c?9:5));const U=this.grab?p?4.1:2.15:c?3.12:1.61,z=Math.min(S,U*t),H=this.position.x,X=this.position.z;this.world.move(this.position,R/S*z,y/S*z,!0),M=Math.hypot(this.position.x-H,this.position.z-X),this.stride+=M*(c?2.69:3.79)}}this.motion=Yt.damp(this.motion,Math.min(1,M/Math.max(.001,t)/1.25),9,t),this.pursuit=Yt.damp(this.pursuit,c?1:0,c?9:4,t),this.pose(t,e,h,s,m),this.poseMouth(),this.model.mesh.updateMatrixWorld();const x=this.model.shins[0].localToWorld(this.aim.set(0,-.878,.066)).y,v=this.model.shins[1].localToWorld(this.aim.set(0,-.878,.066)).y,b=Math.min(x,v);return this.model.mesh.position.y-=Yt.clamp(b,-.15,.24),this.aimTorch(),{hunting:c,scream:c&&!r,grabStarted:_,caught:p&&m>=Ho&&!e.safe&&!e.concealed&&this.touches(e),threat:e.safe?0:1-Math.min(1,s/17)}}aimTorch(){const t=this.direction+this.model.head.rotation.y*.59;this.beam.target.position.set(this.position.x+Math.sin(t)*7,1.39+.045*Math.sin(this.stride)*this.motion,this.position.z+Math.cos(t)*7);const{grip:e,forearms:n}=this.model;e.position.set(.015+this.pursuit*.068,-.857+this.pursuit*.037,.056),n[1].worldToLocal(this.aim.copy(this.beam.target.position)),e.quaternion.setFromUnitVectors(iv,this.aim.sub(e.position).normalize()),e.localToWorld(this.beam.position.set(0,.194,0)),this.beam.intensity=(this.memory>0?23:15)+Math.sin(this.stride*5)*3.2}poseMouth(){const t=this.pursuit*(.078+Math.sin(this.scanTime*20)*.012);this.model.jaw.position.y=-t,this.model.mouth.scale.y=1+t/.134}pose(t,e,n,s,r){var M;const o=this.stride,a=Math.sin(o)*this.motion,h=this.pursuit,l=this.grab?Yt.smoothstep(r,ko,Ho)*(1-Yt.smoothstep(r,Go,dl)):0,c=(1-Math.cos(o*2))*this.motion*(.02+.025*h);this.model.mesh.position.set(this.position.x,c,this.position.z),this.model.mesh.rotation.y=this.direction,this.model.upper.rotation.set(.14+.2*h+.16*l,-.07*a*(1-h*.72),.046*a*(1-h*.71)),this.model.head.rotation.z=-.133+Math.sin(this.scanTime*1.9)*.05*(1-h)-a*.019;const u=n?Yt.clamp(Vo(this.direction,Math.atan2(e.x-this.position.x,e.z-this.position.z)),-.57,.57):Math.sin(this.scanTime*(this.scan?2.7:.74))*(this.scan?.93:.22);this.model.head.rotation.y=Yt.damp(this.model.head.rotation.y,u,5.8,t),this.model.head.rotation.x=-.09*h+.07*Math.sin(this.scanTime*2.3)*(this.scan?1:.1);const d=((M=this.grab)==null?void 0:M.heading)??this.direction,f=e.torsoY??1.55,g=this.grab?1.62:n?Math.max(1.7,Math.min(s,3.4)):2.65,_=this.grab?Yt.smoothstep(r,ko,Ho):0,m=Yt.lerp(.28,.095,_),p=this.grab?Yt.smoothstep(r,ko+.015,Ho+.035)*(1-Yt.smoothstep(r,Go,dl)):0;this.model.chest.updateWorldMatrix(!0,!1);for(let x=0;x<2;x++){const v=x===0?-1:1,b=(o/(Math.PI*2)+x*.5)%1,T=Yt.clamp((b-.54)/.46,0,1),A=b<.54?-.62+1.13*b/.54:.51-1.13*Yt.smoothstep(T,0,1),R=this.model.legs[x];R.rotation.x=this.motion*Yt.lerp(-v*Math.sin(o)*.32,A,h),this.model.shins[x].rotation.x=this.motion*Yt.lerp(Math.max(0,-v*a)*.36,.1+Math.sin(Math.PI*T)*1.08,h);const y=this.model.arms[x];y.rotation.set(x===0?-.17-a*.29:.035+a*.17,0,v*.048),this.aim.set(this.position.x+Math.sin(d)*g+Math.cos(d)*m*v,f+.12*(1-l),this.position.z+Math.cos(d)*g-Math.sin(d)*m*v),this.model.chest.worldToLocal(this.aim).sub(y.position).normalize(),this.reachRotation.setFromUnitVectors(sv,this.aim),y.quaternion.slerp(this.reachRotation,h),this.model.forearms[x].rotation.x=Yt.lerp(-.24-v*a*.105,-.025,h);const{wrist:S,fingers:C}=this.model.hands[x];S.rotation.set(-.04*h,v*(.23+.33*h),0);for(const{base:U,tip:z,spread:H}of C)U.rotation.z=H*(.39+.61*h-.72*p),U.rotation.x=-.27*(1-h)-.9*p,z.rotation.x=-.18*(1-h)-1.05*p}}touches(t){const e=Math.hypot(t.x-this.position.x,t.z-this.position.z);if(e>2.02||!this.world.clearLine(this.position,t))return!1;if(e<.48)return!0;for(const{wrist:n}of this.model.hands)if(n.localToWorld(this.handPosition.set(0,-.16,.025)),Math.abs(this.handPosition.y-(t.torsoY??1.55))<.65&&Math.hypot(this.handPosition.x-t.x,this.handPosition.z-t.z)<.48&&this.world.clearLine(this.handPosition,t))return!0;return!1}}const ov=["gust","rustle","running","pipes","plaster"];class av{constructor(t=Math.random){J(this,"fear",0);J(this,"chargeTime",0);J(this,"remaining",[]);J(this,"lastSound",null);this.random=t,this.reset()}reset(){this.fear=0,this.chargeTime=15+this.random()*11,this.remaining=[],this.lastSound=null}update(t,e,n,s=!0,r=0){if(!e||t<=0)return null;if(r>=.45)return this.fear=Math.min(this.fear,.8),null;if(this.fear+=t*(n?1:.55)*(s?1:1.24)/this.chargeTime,this.fear<1)return null;const o=l=>l!==this.lastSound&&(n||l!=="plaster");this.remaining.some(o)||(this.remaining=[...ov]);const a=this.remaining.filter(o),h=a[Math.floor(this.random()*a.length)];return this.remaining.splice(this.remaining.indexOf(h),1),this.fear=0,this.chargeTime=24+this.random()*19,this.lastSound=h,h}}const uc=3.42,Jr=13.3,zs=Math.sqrt(2*(uc-.065)/Jr),b0=Jr*zs*.18,Pu=2*b0/Jr;class lv{constructor(t,e=Math.random){J(this,"chips",[]);J(this,"fragments");J(this,"dust");J(this,"matrix",new me);J(this,"age",0);J(this,"impactPlayed",!1);J(this,"origin",{x:0,z:0});this.random=e;const n=new ma(1,0);this.fragments=new oi(n,new he({color:12037527,roughness:1,emissive:2630942,emissiveIntensity:.23}),10),this.dust=new oi(n,new Rn({color:12037527,transparent:!0,opacity:.14,depthWrite:!1}),14);for(const s of[this.fragments,this.dust])s.frustumCulled=!1,s.instanceMatrix.setUsage(Cc),t.add(s);for(let s=0;s<this.fragments.count;s++)this.fragments.setColorAt(s,new kt(s%3?16777215:9932930));this.clear()}get active(){return this.fragments.visible}clear(){this.fragments.visible=!1,this.dust.visible=!1,this.chips.length=0}drop(t){this.clear(),this.origin={...t},this.age=0,this.impactPlayed=!1;for(let e=0;e<this.fragments.count;e++)this.chips.push({delay:e===0?0:this.random()*.22,size:e<2?.105+this.random()*.034:.028+this.random()*.068,x:(this.random()-.5)*.37,z:(this.random()-.5)*.31,dx:(this.random()-.5)*.88,dz:(this.random()-.5)*.81,spin:(this.random()-.5)*12});this.fragments.visible=this.dust.visible=!0,this.update(0)}update(t){if(!this.active)return;if(this.age+=t,this.age>=7){this.clear();return}const e=1-Yt.smoothstep(this.age,5.4,7);for(const[n,s]of this.chips.entries()){const r=Math.max(0,this.age-s.delay),o=Yt.clamp(r-zs,0,Pu),a=r<zs?uc-Jr*r*r/2:.065+b0*o-Jr*o*o/2,h=Math.min(r,zs+Pu*.53);this.matrix.position.set(this.origin.x+s.x+s.dx*h,a,this.origin.z+s.z+s.dz*h),this.matrix.rotation.set(.19+h*s.spin,n+h*s.spin*.63,.81+h*s.spin*.86);const l=this.age<s.delay?0:s.size*e;this.matrix.scale.set(l*1.35,l*.49,l*.96),this.matrix.updateMatrix(),this.fragments.setMatrixAt(n,this.matrix.matrix)}if(this.fragments.instanceMatrix.needsUpdate=!0,this.dust.visible=this.age<1.46,this.dust.visible){this.dust.material.opacity=.16*(1-Yt.smoothstep(this.age,.42,1.46));for(let n=0;n<this.dust.count;n++){const s=n*2.399,r=Math.max(0,this.age-n*.016),o=n>=9,a=o?Math.max(0,r-zs):r,h=.1+a*(.17+n%3*.11),l=o?.067+Math.sin(Math.min(a,.7)*Math.PI)*.18:Math.max(.11,uc-r*(1.97+n%4*.31));this.matrix.position.set(this.origin.x+Math.cos(s)*h,l,this.origin.z+Math.sin(s)*h);const c=a>0?.024+n%4*.007+a*.052:0;this.matrix.scale.set(c*1.4,c,c*1.24),this.matrix.updateMatrix(),this.dust.setMatrixAt(n,this.matrix.matrix)}this.dust.instanceMatrix.needsUpdate=!0}if(!this.impactPlayed&&this.age>=zs)return this.impactPlayed=!0,this.origin}}function Ti(i,t){let e=-1/0;i.addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&n.pointerType!=="pen"||i.matches(":disabled")||(n.preventDefault(),e=performance.now(),t())}),i.addEventListener("click",n=>{const s=n.pointerType;s==="touch"||s==="pen"||!s&&n.detail>0&&performance.now()-e<900||t()})}const Lu="podezd.preferences.1";function cv(i,t,e){const n={volume:100,mouse:100,touch:100,sprint:t?"toggle":"hold"},s={...n},r=document.getElementById("overlay"),o={volume:document.getElementById("volume"),mouse:document.getElementById("mouse"),touch:document.getElementById("touch-sensitivity")},a=Object.keys(o),h=Array.from(r.querySelectorAll("input[name=sprint-mode]"));try{const g=JSON.parse(localStorage.getItem(Lu)||"{}");for(const _ of a){const m=o[_];Number.isInteger(g[_])&&g[_]>=+m.min&&g[_]<=+m.max&&(s[_]=g[_])}(g.sprint==="toggle"||g.sprint==="hold")&&(s.sprint=g.sprint)}catch{}function l(){try{localStorage.setItem(Lu,JSON.stringify(s))}catch{}}function c(){for(const g of a){const _=o[g];_.value=String(s[g]),_.style.setProperty("--level",(s[g]-+_.min)/(+_.max-+_.min)*100+"%");const m=s[g]+"%";_.setAttribute("aria-valuetext",m),_.parentElement.querySelector("output").textContent=m}for(const g of h)g.checked=g.value===s.sprint;i.setVolume(s.volume)}c();let u=-1/0;for(const g of a)o[g].addEventListener("input",()=>{s[g]=+o[g].value,c(),l(),g==="volume"&&s.volume&&performance.now()-u>230&&(u=performance.now(),i.start().then(()=>i.latch()).catch(()=>{}))});for(const g of h)g.addEventListener("change",()=>{g.checked&&(e(),s.sprint=g.value==="hold"?"hold":"toggle",l())});document.getElementById("defaults").addEventListener("click",()=>{e(),Object.assign(s,n),c(),l()});let d="home";function f(g){var M;if(d===g)return;const _=(M=document.activeElement)==null?void 0:M.matches(":focus-visible"),m=d;d=g,r.dataset.page=g,document.getElementById(m).hidden=!0,document.getElementById(g).hidden=!1;const p=g==="home"?document.getElementById("open-"+m):document.getElementById(g).querySelector("input,button");_&&(p==null||p.focus({preventScroll:!0}))}document.getElementById("open-settings").onclick=()=>f("settings"),document.getElementById("open-help").onclick=()=>f("help");for(const g of Array.from(r.querySelectorAll(".back")))g.onclick=()=>f("home");return{options:s,get page(){return d},home:()=>f("home")}}const Mn=i=>document.getElementById(i),Os=Mn("backpack"),Wo=Mn("bag-button"),pl=Mn("bag-close"),jn=Mn("bag-use"),hv=Mn("inventory"),Pr=[];let Dn=0;function uv(i,t,e){function n(h){Dn=h,a(),Pr[Dn].focus({preventScroll:!0})}for(let h=0;h<Si;h++){const l=document.createElement("button");l.type="button",l.innerHTML=`<span aria-hidden="true"></span><small>${h+1}</small>`,Ti(l,()=>n(h)),Pr.push(l),hv.append(l)}let s=[],r=100,o=100;function a(){Pr.forEach((c,u)=>{const d=s[u];c.dataset.item=d??"",c.setAttribute("aria-label",`Ячейка ${u+1}, ${d?oa(d):"пусто"}`),c.setAttribute("aria-pressed",String(u===Dn)),c.tabIndex=u===Dn?0:-1});for(const[c,u]of[[".food-level",r],[".water-level",o]]){const d=Os.querySelector(c);d.querySelector("strong").textContent=Math.ceil(u)+"%",d.querySelector("i").style.width=u+"%"}const h=s[Dn],l=h==="food"?r>=100:o>=100;if(Mn("bag-item").textContent=h?oa(h):s.some(Boolean)?"Пустая ячейка":"Рюкзак пуст",h){const c=E0([...s],Dn,r,o),u=h==="food"?c.hunger-r:c.thirst-o;Mn("bag-description").textContent=l?h==="food"?"Вы уже сыты.":"Вы не хотите пить.":(h==="food"?"Утоляет голод":"Утоляет жажду")+" на "+Math.ceil(u)+"%."}else Mn("bag-description").textContent=s.some(Boolean)?"Выберите ячейку с припасами.":"Ищите припасы в шкафах и аптечках.";jn.disabled=!h||l,jn.querySelector("span").textContent=h==="food"?"Съесть":"Выпить",jn.hidden=!h}return Ti(Wo,()=>i()),Ti(pl,t),Os.addEventListener("click",h=>{h.target===Os&&t()}),Ti(jn,()=>{jn.disabled||(e(Dn),Pr[Dn].focus({preventScroll:!0}))}),{sync(h,l,c){s=h,r=l,o=c;const u=s.filter(Boolean).length;Mn("bag-count").textContent=String(u),Mn("bag-count").hidden=!u,Wo.setAttribute("aria-label",`Открыть рюкзак. Занято ${u} из ${Si}`),Mn("bag-capacity").textContent=u+" / "+Si,Os.hidden||a()},show(h){Os.hidden=!1,Wo.setAttribute("aria-expanded","true"),n(h??Math.max(0,s.findIndex(Boolean)))},hide(){Os.hidden=!0,Wo.setAttribute("aria-expanded","false")},key(h){if(h.altKey||h.metaKey||h.ctrlKey||(h.preventDefault(),h.repeat))return;const l=h.code;if(["Escape","KeyI","KeyB"].includes(l))t();else if(/^Digit[1-6]$/.test(l))n(Number(l.at(-1))-1);else if(l==="KeyE")jn.click();else if(l==="Enter"||l==="Space")document.activeElement===pl?t():jn.click();else if(l==="Tab"){const c=[Pr[Dn],...jn.disabled?[]:[jn],pl];c[(c.indexOf(document.activeElement)+(h.shiftKey?-1:1)+c.length)%c.length].focus()}else{const c={ArrowRight:1,ArrowLeft:-1,ArrowUp:-3,ArrowDown:3};l in c&&n((Dn+c[l]+Si)%Si)}}}}const w0="podezd.checkpoint.3",ve=i=>document.getElementById(i),T0=ve("world"),fc=ve("overlay"),xa=ve("action"),Kc=ve("restore"),io=ve("hud"),Ei=ve("prompt"),A0=ve("notice"),fv=ve("blackout"),ss=ve("sprint"),$r=ve("hide-curtain"),R0=ve("flashlight"),dv=window.location.protocol==="podezd:"&&matchMedia("(any-pointer: fine)").matches,Di=!dv&&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(any-pointer: coarse)").matches),C0=matchMedia("(orientation: portrait)");document.body.classList.toggle("touch-ui",Di);function pv(){try{return new j2({antialias:!Di,powerPreference:"high-performance"})}catch(i){throw xa.hidden=Kc.hidden=!0,ve("subtitle").textContent="Не удалось запустить 3D. Проверьте поддержку WebGL 2 в браузере.",i}}const Vn=pv();Vn.setPixelRatio(Math.min(devicePixelRatio,Di?1.15:1.5));Vn.toneMapping=Fu;Vn.toneMappingExposure=1.02;T0.append(Vn.domElement);const dn=new Ed,mv=new kt(6518918),Jc=new kt(1383979),gv=new kt(526858);dn.background=Jc;const dc=new Ic(Jc,.037);dn.fog=dc;const we=new Je(67,1,.07,185);we.rotation.order="YXZ";const P0=new up(12898529,7828835,.67);dn.add(P0);const ei=new Vc(16772832,61,21,.56,.62,1.44);ei.visible=!1;dn.add(ei,ei.target);const pc=new Pi(10925239,.45,3.7,1.75);dn.add(pc);const zt=new Y_(dn),ir=new rv(dn,zt),ne=new K_,L0=new av,jr=new lv(dn),Nt={x:0,z:10.65},Ai={x:0,z:0},yn=new Set,Qi=new ct,la=new I,Lr=new I;let Li=Array(Si).fill(null),sr=_v(),Qr=0,mc=!1,Ne=0,ri=100,zn=100,Qo=0,se="menu",He=!1,gc=!1,mr=!1,Ma=!1,kr=!1,ya=!1,$e=!1,Hr=!1,$i=!1,rr=null,or=null,Nn=null,pn=0,ar=0,ji=0,bi=0,Ur=0,fn=0,sn=0,ml=0,lr=null,ca=0,to=0,I0=0,ha=!1,En=!1,eo=!1,Sa=0,Iu=performance.now();function _v(){try{const i=localStorage.getItem(w0),t=i??localStorage.getItem("podezd.checkpoint.2")??localStorage.getItem("podezd.checkpoint.1");if(!t)return null;const e=JSON.parse(t);return!i&&e&&(e.searched=[],e.doors=[]),!Number.isSafeInteger(e.seed)||!Number.isInteger(e.floor)||e.floor<2||e.floor>sa||!Number.isFinite(e.hunger)||!Number.isFinite(e.thirst)||!Array.isArray(e.inventory)||e.inventory.length!==Si||e.inventory.some(n=>n!==null&&n!=="food"&&n!=="water")||!Array.isArray(e.searched)||!Array.isArray(e.doors)?null:e}catch{return null}}const ts=cv(ne,Di,()=>{lr=null,us(!1)}),hs=ts.options;function Ea(){const i=Di&&C0.matches;i!==He&&ci(),He=i,ve("rotate").hidden=!He;const{clientWidth:t,clientHeight:e}=T0;we.aspect=t/Math.max(1,e),we.updateProjectionMatrix(),Vn.setSize(t,e,!1),gc=!0}window.addEventListener("resize",Ea);var Du;(Du=window.visualViewport)==null||Du.addEventListener("resize",Ea);C0.addEventListener("change",Ea);const vv=Q2(Di,Ea);function ci(){yn.clear(),lr=null,hs.sprint==="hold"&&us(!1),Qi.set(0,0),ve("stick").firstElementChild.removeAttribute("style"),rr=or=null,$i=!1,Ma=!1}function D0(){var t;if(Di)return;const i=Vn.domElement;try{i.requestPointerLock?(t=i.requestPointerLock())==null||t.catch(()=>{kr=!0}):kr=!0}catch{kr=!0}}function $c(i,t){se=i,ts.home(),fc.dataset.kind=i;const[e,n,s]={menu:["Подъезд","","Начать игру"],pause:["Пауза","","Продолжить"],dead:["Тишина",t??"Подъезд оставил вас у себя.","Новый забег"],complete:["Рассвет","Слышен город. Дверь на крышу тихо закрылась за вами.","Новый забег"]}[i];ve("heading").textContent=e,ve("subtitle").textContent=n,xa.querySelector("span").textContent=s,Kc.hidden=!sr||i!=="menu"&&!(i==="dead"&&sr.seed===Qr),fc.hidden=!1,io.hidden=!0,$r.hidden=!0}function ii(i,t=4){A0.textContent=i,I0=to+t}function cr(i){fv.classList.toggle("active",i)}function jc(){En=ha=eo=$e=Hr=!1,$r.hidden=!0,Sa=0,document.body.classList.remove("hunting")}function _c(i,t){ci(),cr(!1),$c(i,t),jr.clear(),ne.clearCorridorSounds(),i==="dead"&&ne.collapse(),jc(),document.pointerLockElement&&document.exitPointerLock()}function ba(){se==="play"&&(ne.ambience(!1,0,!1,!1),ci(),cr(!1),$c("pause"),document.pointerLockElement&&document.exitPointerLock())}function Qc(i){mr=i,R0.setAttribute("aria-pressed",String(i))}function us(i){ya=i,ss.setAttribute("aria-pressed",String(i))}function U0(){ve("floor-label").textContent=Ne?"ЭТАЖ":"ДВОР",ve("number").textContent=Ne?String(Ne).padStart(2,"0"):"—"}function th(){ve("hunger").value=ri,ve("thirst").value=zn}const wa=uv(N0,xv,Mv);function Ta(){wa.sync(Li,ri,zn)}function N0(i){se!=="play"||He||fn>0||sn>0||(se="bag",ci(),io.hidden=!0,document.pointerLockElement&&document.exitPointerLock(),Ta(),wa.show(i),ne.ambience(!1,0,!1,!1),ne.backpack(!0))}function xv(){se!=="bag"||He||(wa.hide(),se="play",io.hidden=!1,ne.backpack(!1),D0())}function Mv(i){if(se!=="bag"||He||!Li[i])return;const t=Li[i];({hunger:ri,thirst:zn}=E0(Li,i,ri,zn)),th(),Ta(),ne.found(),ii(t==="food"?"Вы поели.":"Вы выпили воду.",2)}function eh(i=null){He||ts.page!=="home"||(we.fov=67,we.updateProjectionMatrix(),se!=="pause"&&(Qr=(i==null?void 0:i.seed)??crypto.getRandomValues(new Uint32Array(1))[0],ri=(i==null?void 0:i.hunger)??100,zn=(i==null?void 0:i.thirst)??100,Li=i?[...i.inventory]:Array(Si).fill(null),to=Ur=ca=Qo=fn=sn=ji=bi=0,L0.reset(),jr.clear(),Ne=0,Ei.hidden=!0,Nn=null,jc(),Ta(),th(),Qc(!1),us(!1),i?vc(i.floor,i):(se!=="menu"&&zt.street(),ir.hide(),Nt.x=0,Nt.z=10.65,pn=0,ar=-.055,ii("Войдите в подъезд.",4))),ci(),se="play",fc.hidden=!0,io.hidden=!1,$r.hidden=!$e,U0(),cr(fn>0||sn>0),ne.start().catch(()=>{}),vv(),D0())}function vc(i,t){jc(),jr.clear(),ne.clearCorridorSounds(),bi=0,Ne=i,mc=!!t&&t.layout!==2;const e=t_(Qr,i,mc);zt.floor(e,Qr,i,t==null?void 0:t.searched);const n=e.cells[t?e.safe:e.start],s=!t&&e.safe>=0?n.links.indexOf(e.safe):n.links.findIndex(a=>a>=0),[r,o]=wi[s];if(Object.assign(Nt,Tn(n)),ar=0,pn=Math.atan2(-r,-o),t){for(const h of t.doors){const l=zt.doors.get(h);l&&zt.openDoor(l)}const a=zt.doors.get(e.safe);zt.openDoor(a),ha=En=!0,pn+=Math.PI}ir.spawn(),fn=.43,cr(!0),U0(),ii(t?"Сохранение загружено.":i===1?"Фонарик поможет найти лестницу наверх.":"Этаж "+i,4.2)}function yv(){ji=1.4,ci(),sr={layout:mc?void 0:2,seed:Qr,floor:Ne,hunger:ri,thirst:zn,inventory:[...Li],searched:[...zt.searched],doors:[...zt.doors.values()].filter(i=>i.open).map(i=>i.cell)};try{localStorage.setItem(w0,JSON.stringify(sr)),ii("Вы отдохнули. Игра сохранена.")}catch{ii("Вы отдохнули. Сохранение доступно до закрытия страницы.")}ne.safe()}function F0(){var i;if(!(se!=="play"||fn>0||sn>0||ji>0||He)){if($e){$e=Hr=!1,$r.hidden=!0,ne.latch();return}if(Nn){if(Nn.kind==="entrance")(i=zt.entry)!=null&&i.openDoor()&&ne.entry();else if(Nn.kind==="door")zt.openDoor(Nn.door),ne.latch();else{const t=Nn.fixture;if(t.kind==="couch"){En&&yv();return}if(t.kind==="hide"){$e=!0,Hr=ir.witnessedHiding(Nt),pn+=Math.PI,ar=0,$r.hidden=!1,ci(),ne.latch(),Hr&&ii("Контролёр видел, где вы спрятались.",2.1);return}if(t.supply){const e=Li.indexOf(null);if(e<0){ii("Нет свободной ячейки.");return}Li[e]=t.supply,Ta(),ii(oa(t.supply)+" в рюкзаке.",2.4),ne.found()}else ne.latch(),ii("Пусто.",1.75);zt.search(t)}Nn=null,Ei.hidden=!0}}}xa.addEventListener("click",()=>eh());Kc.addEventListener("click",()=>{sr&&eh(sr)});Ti(ve("pause"),ba);Ti(R0,()=>{se==="play"&&!He&&Qc(!mr)});Ti(Ei,F0);Ti(ss,()=>{hs.sprint==="toggle"&&se==="play"&&!He&&us(!ya)});ss.addEventListener("pointerdown",i=>{hs.sprint!=="hold"||se!=="play"||He||lr!==null||(lr=i.pointerId,document.pointerLockElement||ss.setPointerCapture(i.pointerId),us(!0))});function nh(i){i.pointerId===lr&&(lr=null,us(!1))}ss.addEventListener("pointerup",nh);ss.addEventListener("pointercancel",nh);ss.addEventListener("lostpointercapture",nh);window.addEventListener("keydown",i=>{if(!He){if(se==="bag")return wa.key(i);if(se!=="play"){if(i.repeat||ve("screen-guide").open)return;i.code==="Escape"?(i.preventDefault(),ts.page!=="home"?ts.home():se==="pause"&&eh()):ts.page==="home"&&i.code==="Enter"&&!(i.target instanceof HTMLButtonElement)&&xa.click();return}if(["KeyW","KeyA","KeyS","KeyD","KeyF","KeyE","Escape"].includes(i.code)&&i.preventDefault(),!i.repeat){if(i.code==="Escape"){ba();return}hs.sprint==="toggle"&&(i.code==="ShiftLeft"||i.code==="ShiftRight")&&!yn.has("ShiftLeft")&&!yn.has("ShiftRight")&&us(!ya),i.code==="KeyE"&&F0(),i.code==="KeyF"&&Qc(!mr);const t=/^Digit([1-6])$/.exec(i.code);if(!i.metaKey&&!i.ctrlKey&&(t||i.code==="KeyI"||i.code==="KeyB")){i.preventDefault(),N0(t?Number(t[1])-1:void 0);return}}yn.add(i.code)}});window.addEventListener("keyup",i=>yn.delete(i.code));document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!Di?ba():document.pointerLockElement&&se!=="play"&&document.exitPointerLock()});document.addEventListener("pointerlockerror",()=>{kr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&ba()});window.addEventListener("blur",ci);function O0(i,t,e){He||se!=="play"||fn>0||sn>0||$e||(pn-=i*e,ar=Yt.clamp(ar-t*e,-1.43,1.43))}Vn.domElement.addEventListener("pointerdown",()=>{Ma=!0});window.addEventListener("pointerup",()=>{Ma=!1});window.addEventListener("mousemove",i=>{(document.pointerLockElement===Vn.domElement||kr&&Ma)&&O0(i.movementX,i.movementY,.00235*hs.mouse/100)});const rs=ve("stick");function z0(i){const t=rs.getBoundingClientRect(),e=t.width*.4;Qi.set((i.clientX-t.left-t.width/2)/e,(i.clientY-t.top-t.height/2)/e).clampLength(0,1);const n=t.width*.25;rs.firstElementChild.style.transform=`translate(${Qi.x*n}px,${Qi.y*n}px)`}rs.addEventListener("pointerdown",i=>{He||se!=="play"||rr!==null||(rr=i.pointerId,document.pointerLockElement||rs.setPointerCapture(i.pointerId),z0(i))});rs.addEventListener("pointermove",i=>{i.pointerId===rr&&z0(i)});function Sv(i){i.pointerId===rr&&(rr=null,Qi.set(0,0),rs.firstElementChild.removeAttribute("style"))}for(const i of["pointerup","pointercancel","lostpointercapture"])rs.addEventListener(i,Sv);const ua=ve("look");let xc=0,Mc=0;ua.addEventListener("pointerdown",i=>{He||se!=="play"||i.pointerType==="mouse"||or!==null||(or=i.pointerId,document.pointerLockElement||ua.setPointerCapture(i.pointerId),xc=i.clientX,Mc=i.clientY)});ua.addEventListener("pointermove",i=>{i.pointerId===or&&(O0(i.clientX-xc,i.clientY-Mc,.005*hs.touch/100),xc=i.clientX,Mc=i.clientY)});for(const i of["pointerup","pointercancel","lostpointercapture"])ua.addEventListener(i,t=>{t.pointerId===or&&(or=null)});function Ev(){var n;if(Nn=null,Ei.hidden=!0,fn>0||sn>0)return;if($e){Ei.hidden=!1,Ei.querySelector("span").textContent="Выйти из укрытия";return}we.getWorldDirection(la);let i=1/0,t="";function e(s,r,o,a,h,l=2.18){Lr.set(r,o,a).sub(we.position);const c=Lr.length();if(c>l)return;s.kind==="fixture"&&s.fixture.kind==="couch"&&(Lr.y=Math.min(0,Lr.y+.57));const u=Lr.normalize().dot(la);if(u<.63)return;const d=En?(1-u)*12+c*.09:c+(1-u)*2.1;d>=i||(i=d,Nn=s,t=h)}if(Ne){const s=zt.at(Nt.x,Nt.z);for(const r of zt.doors.values())!r.open&&!r.sealed&&Math.hypot(r.barrier.x-Nt.x,r.barrier.z-Nt.z)<2.4&&zt.clearLine(Nt,r.barrier,r.cell)&&e({kind:"door",door:r},r.barrier.x,1.43,r.barrier.z,"Открыть дверь");for(const r of zt.fixtures)!zt.searched.has(r.id)&&zt.at(r.x,r.z)===s&&zt.clearLine(Nt,r,-1,r.kind==="loose"?.32:0)&&e({kind:"fixture",fixture:r},r.x,r.y,r.z,r.label,r.kind==="couch"?2.42:2.15)}else{if((n=zt.entry)!=null&&n.open)return;e({kind:"entrance"},.16,1.31,.91,"Открыть дверь",2.45),e({kind:"entrance"},-.975,1.38,.94,"Нажать кнопку домофона",1.62)}Nn&&(Ei.querySelector("span").textContent=t,Ei.hidden=!1)}function bv(i){const t=Nt.x,e=Nt.z,n=Number(yn.has("KeyW"))-Number(yn.has("KeyS"))-Qi.y,s=Number(yn.has("KeyD"))-Number(yn.has("KeyA"))+Qi.x,r=zt.stairPosition(Nt.x,Nt.z),o=ya||hs.sprint==="hold"&&(yn.has("ShiftLeft")||yn.has("ShiftRight")),a=(r.y>0?o?2.22:1.64:o?3.6:2.24)*i/Math.max(1,Math.hypot(n,s));zt.move(Nt,(-Math.sin(pn)*n+Math.cos(pn)*s)*a,(-Math.cos(pn)*n-Math.sin(pn)*s)*a),i>0&&(Ai.x=(Nt.x-t)/i,Ai.z=(Nt.z-e)/i);const h=Math.hypot(Nt.x-t,Nt.z-e);$i=o&&h>.008;const l=r.y>.1?.82:$i?1.1:1.23;Ur+=h,Ur>=l&&(Ur-=l,ne.step($i,r.y>.1)),ca=Yt.damp(ca,h>.001?Math.sin(Ur/l*Math.PI*2)*($i?.045:.018):0,9,i)}function Xo(i){const t=i.x-Nt.x,e=i.z-Nt.z,n=Math.hypot(t,e);return n>.05?(Math.cos(pn)*t-Math.sin(pn)*e)/n:0}function wv(i,t){var a;ne.trackCorridor(Xo);const e=jr.update(i),n=zt.plan,s=n.cells[t],r=(s==null?void 0:s.kind)==="hall"&&!$e&&!eo;if(e&&r){const h=Math.hypot(Nt.x-e.x,Nt.z-e.z)<1.45;h&&(bi=.23),ne.plasterImpact(Xo(e),h)}const o=L0.update(i,r,Math.hypot(Ai.x,Ai.z)>.45,mr,Sa);if(o)if(o==="plaster"){let h={...Nt};for(const l of[.56,.33,.16]){const c={x:Nt.x+Ai.x*l,z:Nt.z+Ai.z*l};if(((a=n.cells[zt.at(c.x,c.z)])==null?void 0:a.kind)==="hall"&&!zt.solid(c.x,c.z,.39)&&zt.clearLine(Nt,c)){h=c;break}}jr.drop(h),ne.corridorEvent(o,Xo(h))}else{const h=s.links.filter(u=>u>=0&&n.cells[u].kind==="hall"),l=h[Math.floor(Math.random()*h.length)],c=Tn(l!==void 0?n.cells[l]:s);ne.corridorEvent(o,Xo(c)*.83,c)}}function Tv(i){const t=zt.plan,e=zt.at(Nt.x,Nt.z),n=zt.doors.get(t.safe),s=e>=0&&e===t.safe;s&&!En&&(ha=!0,ne.safe()),!s&&ha&&(n!=null&&n.open)&&(n.barrier.hx<n.barrier.hz?Math.abs(Nt.x-n.barrier.x):Math.abs(Nt.z-n.barrier.z))>.39&&(zt.sealDoor(n.cell),ir.giveSpace(),ne.latch()),En=s,zt.animate(i,e),!En&&zt.rats.update(to,Nt,(a,h)=>zt.clearLine(a,h))&&ne.rat();const r=zt.stairPosition(Nt.x,Nt.z).y,o=ir.update(i,{...Nt,safe:En||r>1.4,torch:mr,running:$i,concealed:$e&&!Hr,torsoY:r+($e?1.21:1.48)});if(eo=o.hunting,Sa=o.threat,document.body.classList.toggle("hunting",eo),o.scream&&ne.scream(),o.grabStarted&&ne.grab(),o.caught){_c("dead","Контролёр схватил вас.");return}wv(i,e),!En&&(ri=Math.max(0,ri-i*.205),zn=Math.max(0,zn-i*.268),Qo=Math.max(0,Qo+(ri===0||zn===0?i:-2*i)),Qo>23&&_c("dead",zn===0?"Вы выбились из сил от жажды.":"Вы выбились из сил от голода."),th())}function Av(){zt.street(!0),ir.hide(),we.position.set(0,1.74,-4.66),we.lookAt(-.42,1.44,-20),_c("complete")}function Rv(i,t){ml=Yt.clamp(ml+(ts.page==="settings"?1:-1)*t/1.32,0,1);const e=Yt.smootherstep(ml,0,1),n=(o,a)=>Yt.lerp(o,a,e),s=Math.sin(i/7150),r=Math.atan(.44*we.aspect*Math.tan(25*Math.PI/180));we.fov=n(67,50),we.position.set(n(-9.45,4.4),n(1.05,1.27),n(7.7,9.6)),we.rotation.set(n(1.09,.071)+.002*s,n(.025,r-.38)-.17*Math.sin(e*Math.PI)+.005*s,0,"YXZ"),we.updateProjectionMatrix()}zt.street();$c("menu");function ta(i){var o,a,h,l;const t=Math.max(0,(i-Iu)/1e3),e=Math.min(t,.05);if(Iu=i,He){ne.ambience(!1,0,!1,!1),requestAnimationFrame(ta);return}if(se==="bag"){gc&&(Vn.render(dn,we),gc=!1),requestAnimationFrame(ta);return}if((se==="menu"||se==="play")&&((o=zt.entry)==null||o.animate(e),(a=zt.bench)==null||a.animate(e)),se==="menu")Rv(i,Math.min(.18,t));else if(se==="play"&&(to+=e,sn>0?(sn=Math.max(0,sn-e),sn||vc(1)):fn>0?(fn=Math.max(0,fn-e),fn||cr(!1)):($i=!1,Ai.x=Ai.z=0,bi=Math.max(0,bi-e),ji>0?ji=Math.max(0,ji-e):$e||bv(e),Ne&&Tv(e)),se==="play")){const c=zt.stairPosition(Nt.x,Nt.z);if(Ne&&c.complete?(ne.latch(),Ne===sa?Av():vc(Ne+1)):!Ne&&!sn&&zt.entered(Nt.x,Nt.z)&&(sn=.47,ci(),cr(!0)),io.hidden===!1){const u=$e?.29:.49*Math.sin(Math.PI*ji/1.4),d=!Ne&&Math.abs(Nt.x)<2.1?.12*(1-Yt.smoothstep(Nt.z,2.5,3)):0;we.position.set(Nt.x,1.61+d+zt.stairPosition(Nt.x,Nt.z).y+ca-u,Nt.z);const f=bi>0?Math.sin(bi*47)*bi*.12:0;we.rotation.set(ar+f,pn,f*.66,"YXZ"),Ev()}to>I0&&(A0.textContent="")}const n=se==="play"&&!fn&&!sn,s=Ne===0||se==="complete";dn.background=Ne?s?Jc:gv:mv,dc.color.copy(dn.background),dc.density=Ne?s?.026:.072:.021,P0.intensity=Ne?s?.96:En?.53:.12:.74,pc.intensity=s?0:.26,pc.position.copy(we.position),ei.visible=mr&&n&&!$e,ei.visible&&(we.getWorldDirection(la),ei.position.copy(we.position),ei.position.y-=.105,ei.target.position.copy(ei.position).add(la));const r=!$e&&((l=(h=zt.plan)==null?void 0:h.cells[zt.at(Nt.x,Nt.z)])==null?void 0:l.kind)==="hall";ne.ambience(n&&!s,Sa,eo,En,r),Vn.render(dn,we),requestAnimationFrame(ta)}requestAnimationFrame(ta);
