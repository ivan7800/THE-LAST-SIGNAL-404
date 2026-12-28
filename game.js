(()=>{var nh=0,Wc=1,ih=2;var cs=1,sh=2,Ks=3,Gi=0,an=1,ii=2,us=0,Qs=1,qc=2,Xc=3,jc=4,rh=5;var ds=100,ah=101,oh=102,lh=103,ch=104,uh=200,dh=201,hh=202,fh=203,Yc=204,Jc=205,ph=206,mh=207,gh=208,xh=209,_h=210,vh=211,yh=212,Mh=213,bh=214,ja=0,Ya=1,Ja=2,Bs=3,Za=4,$a=5,Ka=6,Qa=7,Lo=0,Sh=1,Th=2,si=0,Zc=1,$c=2,Kc=3,Qc=4,eu=5,tu=6,nu=7;var iu=300,Mi=301,Vi=302,qr=303,Xr=304,zs=1e3,Zn=1001,eo=1002,dt=1003,Do=1004;var jr=1005;var nn=1006,Ah=1007;var hs=1008;var fn=1009,su=1010,ru=1011,er=1012,No=1013,Wn=1014,on=1015,qn=1016,Uo=1017,Fo=1018,fs=1020,au=35902,ou=35899,lu=1021,cu=1022,In=1023,Kn=1026,ri=1027,uu=1028,Oo=1029,Hi=1030,Bo=1031;var zo=1033,Yr=33776,Jr=33777,Zr=33778,$r=33779,ko=35840,Go=35841,Vo=35842,Ho=35843,Wo=36196,qo=37492,Xo=37496,jo=37488,Yo=37489,Kr=37490,Jo=37491,Zo=37808,$o=37809,Ko=37810,Qo=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,ul=36492,dl=36494,hl=36495,fl=36283,pl=36284,Qr=36285,ml=36286;var vr=2300,to=2301,qa=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402;var Eh=3200;var gl=0,wh=1,bi="",Bt="srgb",yr="srgb-linear",Mr="linear",ct="srgb";var Xa=7680;var Ch=519,Rh=512,Ph=513,Ih=514,du=515,Lh=516,Dh=517,hu=518,fu=519,Nh=35044;var pu="300 es",Rn=2e3,ks=2001;function Np(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);function Fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uh(){let i=br("canvas");return i.style.display="block",i}var vd={},Gs=null;function mu(...i){let e="THREE."+i.shift();Gs?Gs("log",e,...i):console.log(e,...i)}function Fh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=Fh(i);let e="THREE."+i.shift();if(Gs)Gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Fh(i);let e="THREE."+i.shift();if(Gs)Gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $n(...i){let e=i.join(" ");e in vd||(vd[e]=!0,De(...i))}function Oh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bh={[ja]:ja,[Ja]:Ka,[Za]:Za,[Bs]:$a,[Ya]:Ya,[Ka]:Ja,[Qa]:Qa,[$a]:Bs},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,mr=Math.PI/180,rs=180/Math.PI;function ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function gu(i,e){return(i%e+e)%e}function Op(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bp(i,e,t){return i!==e?(t-i)/(e-i):0}function gr(i,e,t){return(1-t)*i+t*e}function zp(i,e,t,n){return gr(i,e,1-Math.exp(-t*n))}function kp(i,e=1){return e-Math.abs(gu(i,e*2)-e)}function Gp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wp(i,e){return i+Math.random()*(e-i)}function qp(i){return i*(.5-Math.random())}function Xp(i){i!==void 0&&(yd=i);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jp(i){return i*mr}function Yp(i){return i*rs}function Jp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $p(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),g=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),d=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*g,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*g,o*c);break;case"ZXZ":i.set(l*g,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*d,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*d,o*c);break;case"ZYZ":i.set(l*d,l*f,o*u,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xl={DEG2RAD:mr,RAD2DEG:rs,generateUUID:ps,clamp:Ze,euclideanModulo:gu,mapLinear:Op,inverseLerp:Bp,lerp:gr,damp:zp,pingpong:kp,smoothstep:Gp,smootherstep:Vp,randInt:Hp,randFloat:Wp,randFloatSpread:qp,seededRandom:Xp,degToRad:jp,radToDeg:Yp,isPowerOfTwo:Jp,ceilPowerOfTwo:Zp,floorPowerOfTwo:ea,setQuaternionFromProperEuler:$p,normalize:kh,denormalize:zh},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],g=n[s+3],h=r[a+0],f=r[a+1],d=r[a+2],y=r[a+3];if(g!==y||l!==h||c!==f||u!==d){let p=l*h+c*f+u*d+g*y;p<0&&(h=-h,f=-f,d=-d,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+h*o,c=c*m+f*o,u=u*m+d*o,g=g*m+y*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+d*o,g=g*m+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+g*g);l*=v,c*=v,u*=v,g*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],g=r[a],h=r[a+1],f=r[a+2],d=r[a+3];return e[t]=o*d+u*g+l*f-c*h,e[t+1]=l*d+u*h+c*g-o*f,e[t+2]=c*d+u*f+o*h-l*g,e[t+3]=u*d-o*g-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),g=o(r/2),h=l(n/2),f=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=h*u*g+c*f*d,this._y=c*f*g-h*u*d,this._z=c*u*d+h*f*g,this._w=c*u*g-h*f*d;break;case"YXZ":this._x=h*u*g+c*f*d,this._y=c*f*g-h*u*d,this._z=c*u*d-h*f*g,this._w=c*u*g+h*f*d;break;case"ZXY":this._x=h*u*g-c*f*d,this._y=c*f*g+h*u*d,this._z=c*u*d+h*f*g,this._w=c*u*g-h*f*d;break;case"ZYX":this._x=h*u*g-c*f*d,this._y=c*f*g+h*u*d,this._z=c*u*d-h*f*g,this._w=c*u*g+h*f*d;break;case"YZX":this._x=h*u*g+c*f*d,this._y=c*f*g+h*u*d,this._z=c*u*d-h*f*g,this._w=c*u*g-h*f*d;break;case"XZY":this._x=h*u*g-c*f*d,this._y=c*f*g-h*u*d,this._z=c*u*d+h*f*g,this._w=c*u*g+h*f*d;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],g=t[10],h=n+o+g;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>g){let f=2*Math.sqrt(1+n-o-g);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>g){let f=2*Math.sqrt(1+o-n-g);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+g-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*u,this.y=n+l*u+o*c-r*g,this.z=s+l*g+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new D,Md=new ei,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],g=n[7],h=n[2],f=n[5],d=n[8],y=s[0],p=s[3],m=s[6],v=s[1],b=s[4],M=s[7],E=s[2],S=s[5],x=s[8];return r[0]=a*y+o*v+l*E,r[3]=a*p+o*b+l*S,r[6]=a*m+o*M+l*x,r[1]=c*y+u*v+g*E,r[4]=c*p+u*b+g*S,r[7]=c*m+u*M+g*x,r[2]=h*y+f*v+d*E,r[5]=h*p+f*b+d*S,r[8]=h*m+f*M+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=u*a-o*c,h=o*l-u*r,f=c*r-a*l,d=t*g+n*h+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return e[0]=g*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(e,t)),this}rotate(e){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uc=new He,bd=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:e,whitePoint:n,transfer:Mr,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var Qe=Kp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,no=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=br("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qp=0,Vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dc(s[a].image)):r.push(dc(s[a]))}else r=dc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var em=0,hc=new D,sn=class i extends Qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=nn,a=hs,o=In,l=fn,c=i.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ps(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=iu;sn.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],g=l[8],h=l[1],f=l[5],d=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(g-y)<.01&&Math.abs(d-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(g+y)<.1&&Math.abs(d+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,E=(m+1)/2,S=(u+h)/4,x=(g+y)/4,_=(d+p)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=_/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=_/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-d)*(p-d)+(g-y)*(g-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-d)/v,this.y=(g-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,g,h,f,d,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,g,h,f,d,y,p)}set(e,t,n,s,r,a,o,l,c,u,g,h,f,d,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=g,m[14]=h,m[3]=f,m[7]=d,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*g,d=o*u,y=o*g;t[0]=l*u,t[4]=-l*g,t[8]=c,t[1]=f+d*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=d+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*g,d=c*u,y=c*g;t[0]=h+y*o,t[4]=d*o-f,t[8]=a*c,t[1]=a*g,t[5]=a*u,t[9]=-o,t[2]=f*o-d,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*g,d=c*u,y=c*g;t[0]=h-y*o,t[4]=-a*g,t[8]=d+f*o,t[1]=f+d*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*g,d=o*u,y=o*g;t[0]=l*u,t[4]=d*c-f,t[8]=h*c+y,t[1]=l*g,t[5]=y*c+h,t[9]=f*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,d=o*l,y=o*c;t[0]=l*u,t[4]=y-h*g,t[8]=d*g+f,t[1]=g,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*g+d,t[10]=h-y*g}else if(e.order==="XZY"){let h=a*l,f=a*c,d=o*l,y=o*c;t[0]=l*u,t[4]=-g,t[8]=c*u,t[1]=h*g+y,t[5]=a*u,t[9]=f*g-d,t[2]=d*g-f,t[6]=o*u,t[10]=y*g+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tm,e,nm)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ci.crossVectors(n,gn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ci.crossVectors(n,gn)),Ci.normalize(),ga.crossVectors(gn,Ci),s[0]=Ci.x,s[4]=ga.x,s[8]=gn.x,s[1]=Ci.y,s[5]=ga.y,s[9]=gn.y,s[2]=Ci.z,s[6]=ga.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],g=n[5],h=n[9],f=n[13],d=n[2],y=n[6],p=n[10],m=n[14],v=n[3],b=n[7],M=n[11],E=n[15],S=s[0],x=s[4],_=s[8],R=s[12],w=s[1],I=s[5],F=s[9],L=s[13],z=s[2],q=s[6],O=s[10],N=s[14],W=s[3],V=s[7],$=s[11],ae=s[15];return r[0]=a*S+o*w+l*z+c*W,r[4]=a*x+o*I+l*q+c*V,r[8]=a*_+o*F+l*O+c*$,r[12]=a*R+o*L+l*N+c*ae,r[1]=u*S+g*w+h*z+f*W,r[5]=u*x+g*I+h*q+f*V,r[9]=u*_+g*F+h*O+f*$,r[13]=u*R+g*L+h*N+f*ae,r[2]=d*S+y*w+p*z+m*W,r[6]=d*x+y*I+p*q+m*V,r[10]=d*_+y*F+p*O+m*$,r[14]=d*R+y*L+p*N+m*ae,r[3]=v*S+b*w+M*z+E*W,r[7]=v*x+b*I+M*q+E*V,r[11]=v*_+b*F+M*O+E*$,r[15]=v*R+b*L+M*N+E*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],g=e[6],h=e[10],f=e[14],d=e[3],y=e[7],p=e[11],m=e[15],v=l*f-c*h,b=o*f-c*g,M=o*h-l*g,E=a*f-c*u,S=a*h-l*u,x=a*g-o*u;return t*(y*v-p*b+m*M)-n*(d*v-p*E+m*S)+s*(d*b-y*E+m*x)-r*(d*M-y*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=e[9],h=e[10],f=e[11],d=e[12],y=e[13],p=e[14],m=e[15],v=t*o-n*a,b=t*l-s*a,M=t*c-r*a,E=n*l-s*o,S=n*c-r*o,x=s*c-r*l,_=u*y-g*d,R=u*p-h*d,w=u*m-f*d,I=g*p-h*y,F=g*m-f*y,L=h*m-f*p,z=v*L-b*F+M*I+E*w-S*R+x*_;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/z;return e[0]=(o*L-l*F+c*I)*q,e[1]=(s*F-n*L-r*I)*q,e[2]=(y*x-p*S+m*E)*q,e[3]=(h*S-g*x-f*E)*q,e[4]=(l*w-a*L-c*R)*q,e[5]=(t*L-s*w+r*R)*q,e[6]=(p*M-d*x-m*b)*q,e[7]=(u*x-h*M+f*b)*q,e[8]=(a*F-o*w+c*_)*q,e[9]=(n*w-t*F-r*_)*q,e[10]=(d*S-y*M+m*v)*q,e[11]=(g*M-u*S-f*v)*q,e[12]=(o*R-a*I-l*_)*q,e[13]=(t*I-n*R+s*_)*q,e[14]=(y*b-d*E-p*v)*q,e[15]=(u*E-g*b+h*v)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,g=o+o,h=r*c,f=r*u,d=r*g,y=a*u,p=a*g,m=o*g,v=l*c,b=l*u,M=l*g,E=n.x,S=n.y,x=n.z;return s[0]=(1-(y+m))*E,s[1]=(f+M)*E,s[2]=(d-b)*E,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(h+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(d+b)*x,s[9]=(p-v)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,u=1/o,g=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=g,On.elements[9]*=g,On.elements[10]*=g,t.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Rn,l=!1){let c=this.elements,u=2*r/(t-e),g=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),d,y;if(l)d=r/(a-r),y=a*r/(a-r);else if(o===Rn)d=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ks)d=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=g,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Rn,l=!1){let c=this.elements,u=2/(t-e),g=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),d,y;if(l)d=1/(a-r),y=a/(a-r);else if(o===Rn)d=-2/(a-r),y=-(a+r)/(a-r);else if(o===ks)d=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=g,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},As=new D,On=new at,tm=new D(0,0,0),nm=new D(1,1,1),Ci=new D,ga=new D,gn=new D,Td=new at,Ad=new ei,vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],g=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-g,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},im=0,Ed=new D,Es=new ei,fi=new at,xa=new D,ur=new D,sm=new D,rm=new ei,wd=new D(1,0,0),Cd=new D(0,1,0),Rd=new D(0,0,1),Pd={type:"added"},am={type:"removed"},ws={type:"childadded",child:null},fc={type:"childremoved",child:null},pc=!0,mc=!0,Ht=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new vi,n=new ei,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new He}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(wd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Rd,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(ur,xa,this.up):fi.lookAt(xa,ur,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(fi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),ws.child=e,this.dispatchEvent(ws),ws.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),g=a(e.shapes),h=a(e.skeletons),f=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc=e}};Ht.DEFAULT_UP=new D(0,1,0);var Ue=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],h=u.position.distanceTo(g.position),f=.02,d=.005;c.inputState.pinching&&h>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(om)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},es={h:0,s:0,l:0};function gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=gu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gc(a,r,e+1/3),this.g=gc(a,r,e),this.b=gc(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Qe.workingToColorSpace($t.copy(this),e),Math.round(Ze($t.r*255,0,255))*65536+Math.round(Ze($t.g*255,0,255))*256+Math.round(Ze($t.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=u<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Bt){Qe.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(es),Bn.s===0&&(Bn.h=es.h),es.s===0&&(es.h=Bn.h);let n=gr(Bn.h,es.h,t),s=gr(Bn.s,es.s,t),r=gr(Bn.l,es.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new qe;qe.NAMES=Gh;var Ar=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Er=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new D,pi=new D,xc=new D,mi=new D,Cs=new D,Rs=new D,Id=new D,_c=new D,vc=new D,yc=new D,Mc=new ft,bc=new ft,Sc=new ft,wr=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),pi.subVectors(n,t),xc.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(pi),l=zn.dot(xc),c=pi.dot(pi),u=pi.dot(xc),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let h=1/g,f=(c*l-o*u)*h,d=(a*u-o*l)*h;return r.set(1-f-d,d,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),Mc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),pi.subVectors(e,t),zn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),zn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Rs.subVectors(r,n),_c.subVectors(e,n);let l=Cs.dot(_c),c=Rs.dot(_c);if(l<=0&&c<=0)return t.copy(n);vc.subVectors(e,s);let u=Cs.dot(vc),g=Rs.dot(vc);if(u>=0&&g<=u)return t.copy(s);let h=l*g-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Cs,a);yc.subVectors(e,r);let f=Cs.dot(yc),d=Rs.dot(yc);if(d>=0&&f<=d)return t.copy(r);let y=f*c-l*d;if(y<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Rs,o);let p=u*d-f*g;if(p<=0&&g-u>=0&&f-d>=0)return Id.subVectors(r,s),o=(g-u)/(g-u+(f-d)),t.copy(s).addScaledVector(Id,o);let m=1/(p+y+h);return a=y*m,o=h*m,t.copy(n).addScaledVector(Cs,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(dr),va.subVectors(this.max,dr),Ps.subVectors(e.a,dr),Is.subVectors(e.b,dr),Ls.subVectors(e.c,dr),!Tc(lm,Ps,Is,Ls,va)))return!1;Ri.subVectors(Is,Ps),Pi.subVectors(Ls,Is),ts.subVectors(Ps,Ls);let t=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-ts.z,ts.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,ts.z,0,-ts.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-ts.y,ts.x,0];return Tc(t,Ps,Is,Ls,va)?(ya.crossVectors(Ri,Pi),t=[ya.x,ya.y,ya.z],Tc(t,Ps,Is,Ls,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new D,new D,new D,new D,new D,new D,new D,new D],kn=new D,_a=new Li,Ps=new D,Is=new D,Ls=new D,Ri=new D,Pi=new D,ts=new D,dr=new D,va=new D,ya=new D,ns=new D,lm=[1,0,0,0,1,0,0,0,1];function Tc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var It=new D,Ma=new Ee,cm=0,zt=class extends Qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?xu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kh(e,this.array)}};var Ws=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qs=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},um=new Li,hr=new D,Ac=new D,Di=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):um.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Ac)),this.expandByPoint(hr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dm=0,Cn=new at,Ec=new Ht,Ds=new D,xn=new Li,fr=new Li,Yn=new D,ba=new D,Sa=new D,wt=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Np(e)?qs:Ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ba.addVectors(this.boundingBox.min,xn.min),Sa.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ba),this.boundingBox.expandByPoint(Sa)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(ba.addVectors(xn.min,fr.min),Sa.addVectors(xn.max,fr.max),xn.expandByPoint(ba),xn.expandByPoint(Sa)):(xn.expandByPoint(fr.min),xn.expandByPoint(fr.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yn.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(e,c),Yn.add(Ds)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let u=new D,g=new D,h=new D,f=new Ee,d=new Ee,y=new Ee,p=new D,m=new D;function v(R,w,I){c[R]=c[w]=c[I]=1,u.fromBufferAttribute(n,R),g.fromBufferAttribute(n,w),h.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),y.fromBufferAttribute(r,I),g.sub(u),h.sub(u),d.sub(f),y.sub(f);let F=1/(d.x*y.y-y.x*d.y);isFinite(F)&&(p.copy(g).multiplyScalar(y.y).addScaledVector(h,-d.y).multiplyScalar(F),m.copy(h).multiplyScalar(d.x).addScaledVector(g,-y.x).multiplyScalar(F),o[R].add(p),o[w].add(p),o[I].add(p),l[R].add(m),l[w].add(m),l[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,w=b.length;R<w;++R){let I=b[R],F=I.start,L=I.count;for(let z=F,q=Math.min(e.count,F+L);z<q;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new D,E=new D,S=new D,x=new D;function _(R){S.fromBufferAttribute(s,R),x.copy(S);let w=o[R];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,w);let F=E.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,F)}for(let R=0,w=n.count;R<w;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,g=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){let d=e.getX(h+0),y=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,g=o.normalized,h=new c.constructor(l.length*u),f=0,d=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let m=0;m<u;m++)h[d++]=c[f++]}return new zt(h,u,g)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,g=c.length;u<g;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let g=0,h=c.length;g<h;g++){let f=c[g];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],g=r[c];for(let h=0,f=g.length;h<f;h++)u.push(g[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wc=new D,hm=new D,fm=new He,Gn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wc.subVectors(n,t).cross(hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fm.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pm=0,ti=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Qs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Jc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new D,Cc=new D,Ta=new D,Aa=new D,Xs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cc.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(Cc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ta),o=Aa.dot(this.direction),l=-Aa.dot(Ta),c=Aa.lengthSq(),u=Math.abs(1-a*a),g,h,f,d;if(u>0)if(g=a*l-o,h=a*o-l,d=r*u,g>=0)if(h>=-d)if(h<=d){let y=1/u;g*=y,h*=y,f=g*(g+a*h+2*o)+h*(a*g+h+2*l)+c}else h=r,g=Math.max(0,-(a*h+o)),f=-g*g+h*(h+2*l)+c;else h=-r,g=Math.max(0,-(a*h+o)),f=-g*g+h*(h+2*l)+c;else h<=-d?(g=Math.max(0,-(-a*r+o)),h=g>0?-r:Math.min(Math.max(-r,-l),r),f=-g*g+h*(h+2*l)+c):h<=d?(g=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(g=Math.max(0,-(a*r+o)),h=g>0?r:Math.min(Math.max(-r,-l),r),f=-g*g+h*(h+2*l)+c);else h=a>0?-r:r,g=Math.max(0,-(a*h+o)),f=-g*g+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Cc).addScaledVector(Ta,h),f}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-h.z)*g,l=(e.max.z-h.z)*g):(o=(e.max.z-h.z)*g,l=(e.min.z-h.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,g=e.x-a.x,h=e.y-a.y,f=e.z-a.z,d=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(u),x,_,R,w,I,F,L,z,q,O,N,W;if(M>=E&&M>=S?(R=l,F=g,q=d,W=m,l>=0?(x=c,_=u,w=h,I=f,L=y,z=p,O=v,N=b):(x=u,_=c,w=f,I=h,L=p,z=y,O=b,N=v)):E>=S?(R=c,F=h,q=y,W=v,c>=0?(x=u,_=l,w=f,I=g,L=p,z=d,O=b,N=m):(x=l,_=u,w=g,I=f,L=d,z=p,O=m,N=b)):(R=u,F=f,q=p,W=b,u>=0?(x=l,_=c,w=g,I=h,L=d,z=y,O=m,N=v):(x=c,_=l,w=h,I=g,L=y,z=d,O=v,N=m)),R===0)return null;let V=x/R,$=_/R,ae=1/R,oe=w-V*F,Ie=I-$*F,J=L-V*q,ue=z-$*q,be=O-V*W,Pe=N-$*W,de=be*ue-Pe*J,Ve=oe*Pe-Ie*be,_t=J*Ie-ue*oe;if(s){if(de<0||Ve<0||_t<0)return null}else if((de<0||Ve<0||_t<0)&&(de>0||Ve>0||_t>0))return null;let Ce=de+Ve+_t;if(Ce===0)return null;let rt=ae*(de*F+Ve*q+_t*W);return(Ce>0?rt<0:rt>0)?null:this.at(rt/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new at,is=new Xs,Ea=new Di,Dd=new D,wa=new D,Ca=new D,Ra=new D,Nd=new D,Ud=new D,Fd=new D,Pa=new Ee,Ia=new Ee,La=new Ee,Rc=new ft,Da=new ft,Od=new D,Na=new D,ke=class extends Ht{constructor(e=new wt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Da.setScalar(0);for(let c=0,u=a.length;c<u;c++){let g=l[c];g!==0&&(Rc.fromBufferAttribute(a[c],t),o?Da.addScaledVector(Rc,g):Da.addScaledVector(Rc.sub(n),g))}n.add(Da)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Ea.containsPoint(is.origin)===!1&&(is.intersectSphere(Ea,Dd)===null||is.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Ld.copy(r).invert(),is.copy(e.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,y=h.length;d<y;d++){let p=h[d],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=b;M<E;M+=3){let S=o.getX(M),x=o.getX(M+1),_=o.getX(M+2);s=Ua(this,m,e,n,c,u,g,S,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=d,m=y;p<m;p+=3){let v=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);s=Ua(this,a,e,n,c,u,g,v,b,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,y=h.length;d<y;d++){let p=h[d],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=b;M<E;M+=3){let S=M,x=M+1,_=M+2;s=Ua(this,m,e,n,c,u,g,S,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=d,m=y;p<m;p+=3){let v=p,b=p+1,M=p+2;s=Ua(this,a,e,n,c,u,g,v,b,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function mm(i,e,t,n,s,r,a,o){let l;if(e.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;Na.copy(o),Na.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Na);return c<t.near||c>t.far?null:{distance:c,point:Na.clone(),object:i}}function Ua(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,wa),i.getVertexAttribute("position",l,Ca),i.getVertexAttribute("position",c,Ra);let u=mm(i,e,t,n,wa,Ca,Ra,Od);if(u){let g=new D;wr.getBarycoord(Od,wa,Ca,Ra,g),s&&(i.getVertexAttribute("uv",o,Pa),i.getVertexAttribute("uv",l,Ia),i.getVertexAttribute("uv",c,La),u.uv=new Ee().addScaledVector(Pa,g.x).addScaledVector(Ia,g.y).addScaledVector(La,g.z)),r&&(i.getVertexAttribute("uv1",o,Pa),i.getVertexAttribute("uv1",l,Ia),i.getVertexAttribute("uv1",c,La),u.uv1=new Ee().addScaledVector(Pa,g.x).addScaledVector(Ia,g.y).addScaledVector(La,g.z)),a&&(i.getVertexAttribute("normal",o,Nd),i.getVertexAttribute("normal",l,Ud),i.getVertexAttribute("normal",c,Fd),u.normal=new D().addScaledVector(Nd,g.x).addScaledVector(Ud,g.y).addScaledVector(Fd,g.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};wr.getNormal(wa,Ca,Ra,h.normal),u.face=h,u.barycoord=g}return u}var js=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cr=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=dt,u=dt,g,h){super(null,a,o,l,c,u,s,r,g,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bd=new at,gm=new at,Rr=class i{constructor(e=[],t=[]){this.uuid=ps(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:gm;Bd.multiplyMatrices(o,t[r]),Bd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cr(t,e,e,In,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(De("Skeleton: No bone found with UUID:",r),a=new js),this.bones.push(a),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}};var ss=new Di,xm=new Ee(.5,.5),Fa=new D,Ni=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],g=r[5],h=r[6],f=r[7],d=r[8],y=r[9],p=r[10],m=r[11],v=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,m-d,E-v).normalize(),s[1].setComponents(c+a,f+u,m+d,E+v).normalize(),s[2].setComponents(c+o,f+g,m+y,E+b).normalize(),s[3].setComponents(c-o,f-g,m-y,E-b).normalize(),n)s[4].setComponents(l,h,p,M).normalize(),s[5].setComponents(c-l,f-h,m-p,E-M).normalize();else if(s[4].setComponents(c-l,f-h,m-p,E-M).normalize(),t===Rn)s[5].setComponents(c+l,f+h,m+p,E+M).normalize();else if(t===ks)s[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=xm.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fa.x=s.normal.x>0?e.max.x:e.min.x,Fa.y=s.normal.y>0?e.max.y:e.min.y,Fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new at,ro=class i{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(zd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ys=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ao=new D,oo=new D,kd=new at,pr=new Xs,Oa=new Di,Pc=new D,Gd=new D,lo=class extends Ht{constructor(e=new wt,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ao.fromBufferAttribute(t,s-1),oo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ao.distanceTo(oo);e.setAttribute("lineDistance",new et(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;kd.copy(s).invert(),pr.copy(e.ray).applyMatrix4(kd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let y=f,p=d-1;y<p;y+=c){let m=u.getX(y),v=u.getX(y+1),b=Ba(this,e,pr,l,m,v,y);b&&t.push(b)}if(this.isLineLoop){let y=u.getX(d-1),p=u.getX(f),m=Ba(this,e,pr,l,y,p,d-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let y=f,p=d-1;y<p;y+=c){let m=Ba(this,e,pr,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Ba(this,e,pr,l,d-1,f,d-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ba(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ao.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),t.distanceSqToSegment(ao,oo,Pc,Gd)>n)return;Pc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pc);if(!(c<e.near||c>e.far))return{distance:c,point:Gd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Vd=new D,Hd=new D,Pr=class extends lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vd.fromBufferAttribute(t,s),Hd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vd.distanceTo(Hd);e.setAttribute("lineDistance",new et(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Js=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new at,zc=new Xs,za=new Di,ka=new D,Ir=class extends Ht{constructor(e=new wt,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Wd.copy(s).invert(),zc.copy(e.ray).applyMatrix4(Wd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,g=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let d=h,y=f;d<y;d++){let p=c.getX(d);ka.fromBufferAttribute(g,p),qd(ka,p,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(g.count,a.start+a.count);for(let d=h,y=f;d<y;d++)ka.fromBufferAttribute(g,d),qd(ka,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qd(i,e,t,n,s,r,a){let o=zc.distanceSqToPoint(i);if(o<t){let l=new D;zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Lr=class extends sn{constructor(e=[],t=Mi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ui=class extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends sn{constructor(e,t,n=Wn,s,r,a,o=dt,l=dt,c,u=Kn,g=1){if(u!==Kn&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:g};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Dr=class extends yi{constructor(e,t=Wn,n=Mi,s,r,a=dt,o=dt,l,c=Kn){let u={width:e,height:e,depth:1},g=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Nr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],g=[],h=0,f=0;d("z","y","x",-1,-1,n,t,e,a,r,0),d("z","y","x",1,-1,n,t,-e,a,r,1),d("x","z","y",1,1,e,n,t,s,a,2),d("x","z","y",1,-1,e,n,-t,s,a,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(g,2));function d(y,p,m,v,b,M,E,S,x,_,R){let w=M/x,I=E/_,F=M/2,L=E/2,z=S/2,q=x+1,O=_+1,N=0,W=0,V=new D;for(let $=0;$<O;$++){let ae=$*I-L;for(let oe=0;oe<q;oe++){let Ie=oe*w-F;V[y]=Ie*v,V[p]=ae*b,V[m]=z,c.push(V.x,V.y,V.z),V[y]=0,V[p]=0,V[m]=S>0?1:-1,u.push(V.x,V.y,V.z),g.push(oe/x),g.push(1-$/_),N+=1}}for(let $=0;$<_;$++)for(let ae=0;ae<x;ae++){let oe=h+ae+q*$,Ie=h+ae+q*($+1),J=h+(ae+1)+q*($+1),ue=h+(ae+1)+q*$;l.push(oe,Ie,ue),l.push(Ie,J,ue),W+=6}o.addGroup(f,W,R),f+=W,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hn=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,u=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let g=0,h=3;g<=t;g++,h+=3){let f=n+g/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kt=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],g=[],h=[],f=[],d=0,y=[],p=n/2,m=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function v(){let M=new D,E=new D,S=0,x=(t-e)/n;for(let _=0;_<=r;_++){let R=[],w=_/r,I=w*(t-e)+e;for(let F=0;F<=s;F++){let L=F/s,z=L*l+o,q=Math.sin(z),O=Math.cos(z);E.x=I*q,E.y=-w*n+p,E.z=I*O,g.push(E.x,E.y,E.z),M.set(q,x,O).normalize(),h.push(M.x,M.y,M.z),f.push(L,1-w),R.push(d++)}y.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){let w=y[R][_],I=y[R+1][_],F=y[R+1][_+1],L=y[R][_+1];(e>0||R!==0)&&(u.push(w,I,L),S+=3),(t>0||R!==r-1)&&(u.push(I,F,L),S+=3)}c.addGroup(m,S,0),m+=S}function b(M){let E=d,S=new Ee,x=new D,_=0,R=M===!0?e:t,w=M===!0?1:-1;for(let F=1;F<=s;F++)g.push(0,p*w,0),h.push(0,w,0),f.push(.5,.5),d++;let I=d;for(let F=0;F<=s;F++){let z=F/s*l+o,q=Math.cos(z),O=Math.sin(z);x.x=R*O,x.y=p*w,x.z=R*q,g.push(x.x,x.y,x.z),h.push(0,w,0),S.x=q*.5+.5,S.y=O*.5*w+.5,f.push(S.x,S.y),d++}for(let F=0;F<s;F++){let L=E+F,z=I+F;M===!0?u.push(z,z+1,L):u.push(z+1,z,L),_+=3}c.addGroup(m,_,M===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fi=class i extends Kt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ur=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new D,M=new D,E=new D;for(let S=0;S<t.length;S+=3)f(t[S+0],b),f(t[S+1],M),f(t[S+2],E),l(b,M,E,v)}function l(v,b,M,E){let S=E+1,x=[];for(let _=0;_<=S;_++){x[_]=[];let R=v.clone().lerp(M,_/S),w=b.clone().lerp(M,_/S),I=S-_;for(let F=0;F<=I;F++)F===0&&_===S?x[_][F]=R:x[_][F]=R.clone().lerp(w,F/I)}for(let _=0;_<S;_++)for(let R=0;R<2*(S-_)-1;R++){let w=Math.floor(R/2);R%2===0?(h(x[_][w+1]),h(x[_+1][w]),h(x[_][w])):(h(x[_][w+1]),h(x[_+1][w+1]),h(x[_+1][w]))}}function c(v){let b=new D;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){let v=new D;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=p(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(M,1-E)}d(),g()}function g(){for(let v=0;v<a.length;v+=6){let b=a[v+0],M=a[v+2],E=a[v+4],S=Math.max(b,M,E),x=Math.min(b,M,E);S>.9&&x<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,b){let M=v*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function d(){let v=new D,b=new D,M=new D,E=new D,S=new Ee,x=new Ee,_=new Ee;for(let R=0,w=0;R<r.length;R+=9,w+=6){v.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),S.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),_.set(a[w+4],a[w+5]),E.copy(v).add(b).add(M).divideScalar(3);let I=p(E);y(S,w+0,v,I),y(x,w+2,b,I),y(_,w+4,M,I)}}function y(v,b,M,E){E<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},as=class i extends Ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new at;for(let f=0;f<=e;f++){let d=f/e;s[f]=this.getTangentAt(d,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),g=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,d))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends Pn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),g=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*g+this.aX,c=h*g+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},co=class extends Fr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,g){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+g)+(l-o)/g;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Xd=new D,jd=new D,Ic=new _u,Lc=new _u,Dc=new _u,Hn=class extends Pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(jd.subVectors(s[0],s[1]).add(s[0]),c=jd);let g=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(g),f),y=Math.pow(g.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),d<1e-4&&(d=y),p<1e-4&&(p=y),Ic.initNonuniformCatmullRom(c.x,g.x,h.x,u.x,d,y,p),Lc.initNonuniformCatmullRom(c.y,g.y,h.y,u.y,d,y,p),Dc.initNonuniformCatmullRom(c.z,g.z,h.z,u.z,d,y,p)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,g.x,h.x,u.x,this.tension),Lc.initCatmullRom(c.y,g.y,h.y,u.y,this.tension),Dc.initCatmullRom(c.z,g.z,h.z,u.z,this.tension));return n.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _m(i,e){let t=1-i;return t*t*e}function vm(i,e){return 2*(1-i)*i*e}function ym(i,e){return i*i*e}function xr(i,e,t,n){return _m(i,e)+vm(i,t)+ym(i,n)}function Mm(i,e){let t=1-i;return t*t*t*e}function bm(i,e){let t=1-i;return 3*t*t*i*e}function Sm(i,e){return 3*(1-i)*i*i*e}function Tm(i,e){return i*i*i*e}function _r(i,e,t,n,s){return Mm(i,e)+bm(i,t)+Sm(i,n)+Tm(i,s)}var uo=class extends Pn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(e,s.x,r.x,a.x,o.x),_r(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends Pn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(e,s.x,r.x,a.x,o.x),_r(e,s.y,r.y,a.y,o.y),_r(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Pn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Pn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Pn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(e,s.x,r.x,a.x),xr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends Pn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(e,s.x,r.x,a.x),xr(e,s.y,r.y,a.y),xr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Yd(o,l.x,c.x,u.x,g.x),Yd(o,l.y,c.y,u.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Am=Object.freeze({__proto__:null,ArcCurve:co,CatmullRomCurve3:Hn,CubicBezierCurve:uo,CubicBezierCurve3:ho,EllipseCurve:Fr,LineCurve:fo,LineCurve3:po,QuadraticBezierCurve:mo,QuadraticBezierCurve3:Or,SplineCurve:go});var rn=class i extends Ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Br=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,g=e/o,h=t/l,f=[],d=[],y=[],p=[];for(let m=0;m<u;m++){let v=m*h-a;for(let b=0;b<c;b++){let M=b*g-r;d.push(M,-v,0),y.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,M=v+c*(m+1),E=v+1+c*(m+1),S=v+1+c*m;f.push(b,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zr=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],g=new D,h=new D,f=[],d=[],y=[],p=[];for(let m=0;m<=n;m++){let v=[],b=m/n,M=a+b*o,E=e*Math.cos(M),S=Math.sqrt(e*e-E*E),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let R=_/t,w=s+R*r;g.x=-S*Math.cos(w),g.y=E,g.z=S*Math.sin(w),d.push(g.x,g.y,g.z),h.copy(g).normalize(),y.push(h.x,h.y,h.z),p.push(R+x,1-b),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let b=u[m][v+1],M=u[m][v],E=u[m+1][v],S=u[m+1][v+1];(m!==0||a>0)&&f.push(b,M,S),(m!==n-1||l<Math.PI)&&f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var os=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],g=[],h=new D,f=new D,d=new D;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(f,h).normalize(),u.push(d.x,d.y,d.z),g.push(m/s),g.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,b=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(m,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Oi=class i extends wt{constructor(e=new Or(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new Ee,u=new D,g=[],h=[],f=[],d=[];y(),this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function y(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),v(),m()}function p(b){u=e.getPointAt(b/t,u);let M=a.normals[b],E=a.binormals[b];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,_=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+_*E.x,l.y=R*M.y+_*E.y,l.z=R*M.z+_*E.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,g.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let E=(s+1)*(b-1)+(M-1),S=(s+1)*b+(M-1),x=(s+1)*b+M,_=(s+1)*(b-1)+M;d.push(E,S,_),d.push(S,x,_)}}function v(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Am[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Jd(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function Jd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Em(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Vh={clone:ms,merge:Qt},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xo=class extends ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var st=class extends ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_o=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,o=2*t-n;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:a=e,l=2*n-t;break;case Bc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,g=this._offsetNext,h=this._weightPrev,f=this._weightNext,d=(n-t)/(s-t),y=d*d,p=y*d,m=-h*p+2*h*y-h*d,v=(1+h)*p+(-1.5-2*h)*y+(-.5+h)*d+1,b=(-1-f)*p+(1.5+f)*y+.5*d,M=f*p-f*y;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+v*a[c+E]+b*a[l+E]+M*a[g+E];return r}},Mo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),g=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*g+a[l+h]*u;return r}},bo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},So=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let d=(n-t)/(s-t),y=1-d;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*d;return r}let h=o*2,f=e-1;for(let d=0;d!==o;++d){let y=a[c+d],p=a[l+d],m=f*h+d*2,v=g[m],b=g[m+1],M=e*h+d*2,E=u[M],S=u[M+1],x=Pm(n,t,v,E,s);r[d]=Hh(x,y,b,S,p)}return r}};function Hh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Rm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Hh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Rm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ga(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new So(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break;case Uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ga(this.settings)&&(Zd(this.settings.inTangents,e),Zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ga(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Fp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,h=g-n,f=g+n;for(let d=0;d!==n;++d){let y=t[g+d];if(y!==t[h+d]||y!==t[f+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[g+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $d(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=to;var zi=class extends vn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=vr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="color";var Ao=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="number";var Eo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},kr=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends vn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=vr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,g){return c.push(u,g),this},this.removeHandler=function(u){let g=c.indexOf(u);return g!==-1&&c.splice(g,2),this},this.getHandler=function(u){for(let g=0,h=c.length;g<h;g+=2){let f=c[g],d=c[g+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wh=new Co,Ro=class{constructor(e){this.manager=e!==void 0?e:Wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gr=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nc=new at,Kd=new D,Qd=new D,Vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kd),Qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Va=new D,Ha=new ei,Jn=new D,Hr=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Ha,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Va,Ha,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new D,eh=new Ee,th=new Ee,Vt=class extends Hr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kc=class extends Vr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Wr=class extends Zs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Gc=class extends Vr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},ls=class extends Zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Po=class extends Hr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Us=-90,Fs=1,$s=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Us,Fs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Us,Fs,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Us,Fs,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Us,Fs,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Us,Fs,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Us,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,g=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(g,h,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Io=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yu="\\[\\]\\.:\\/",Im=new RegExp("["+yu+"]","g"),Mu="[^"+yu+"]",Lm="[^"+yu.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",Mu),Nm=/(WCOD+)?/.source.replace("WCOD",Lm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Om=new RegExp("^"+Dm+Nm+Um+Fm+"$"),Bm=["material","materials","bones","map"],Wa=["__proto__","constructor","prototype"],Vc=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(e){let t=Om.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wa.includes(n)||Wa.includes(t.objectIndex)||Wa.includes(s)||Wa.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Vc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Hc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function bu(i,e,t,n){let s=zm(n);switch(t){case lu:return i*e;case uu:return i*e/s.components*s.byteLength;case Oo:return i*e/s.components*s.byteLength;case Hi:return i*e*2/s.components*s.byteLength;case Bo:return i*e*2/s.components*s.byteLength;case cu:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case zo:return i*e*4/s.components*s.byteLength;case Yr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case Ho:return Math.max(i,16)*Math.max(e,8)/4;case ko:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Wo:case qo:case jo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case Kr:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case dl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qr:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zm(i){switch(i){case fn:case su:return{byteLength:1,components:1};case er:case ru:case qn:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Wn:case No:case on:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ff(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jm(i){let e=new WeakMap;function t(l,c){let u=l.array,g=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,g),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let g=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,g);else{h.sort(s);let f=0;for(let d=1;d<h.length;d++){let y=h[f],p=h[d];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,h[f]=p)}h.length=f+1;for(let d=0,y=h.length;d<y;d++){let p=h[d];i.bufferSubData(u,p.start*g.BYTES_PER_ELEMENT,g,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x0=`#define PI 3.141592653589793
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
} // validated`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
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
#endif`,N0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,k0=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,q0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,X0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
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
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,yx=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,Ax=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Ym,alphahash_pars_fragment:Jm,alphamap_fragment:Zm,alphamap_pars_fragment:$m,alphatest_fragment:Km,alphatest_pars_fragment:Qm,aomap_fragment:e0,aomap_pars_fragment:t0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:a0,iridescence_fragment:o0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:h0,color_fragment:f0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,defaultnormal_vertex:_0,displacementmap_pars_vertex:v0,displacementmap_vertex:y0,emissivemap_fragment:M0,emissivemap_pars_fragment:b0,colorspace_fragment:S0,colorspace_pars_fragment:T0,envmap_fragment:A0,envmap_common_pars_fragment:E0,envmap_pars_fragment:w0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:z0,envmap_vertex:R0,fog_vertex:P0,fog_pars_vertex:I0,fog_fragment:L0,fog_pars_fragment:D0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:U0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:O0,lights_pars_begin:B0,lights_toon_fragment:k0,lights_toon_pars_fragment:G0,lights_phong_fragment:V0,lights_phong_pars_fragment:H0,lights_physical_fragment:W0,lights_physical_pars_fragment:q0,lights_fragment_begin:X0,lights_fragment_maps:j0,lights_fragment_end:Y0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:Q0,map_fragment:eg,map_pars_fragment:tg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:ag,morphcolor_vertex:og,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:ug,normal_fragment_begin:dg,normal_fragment_maps:hg,normal_pars_fragment:fg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:vg,iridescence_pars_fragment:yg,opaque_fragment:Mg,packing:bg,premultiplied_alpha_fragment:Sg,project_vertex:Tg,dithering_fragment:Ag,dithering_pars_fragment:Eg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ng,skinning_vertex:Ug,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:kg,transmission_fragment:Gg,transmission_pars_fragment:Vg,uv_pars_fragment:Hg,uv_pars_vertex:Wg,uv_vertex:qg,worldpos_vertex:Xg,background_vert:jg,background_frag:Yg,backgroundCube_vert:Jg,backgroundCube_frag:Zg,cube_vert:$g,cube_frag:Kg,depth_vert:Qg,depth_frag:ex,distance_vert:tx,distance_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ax,meshbasic_vert:ox,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:ux,meshmatcap_vert:dx,meshmatcap_frag:hx,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:vx,meshtoon_frag:yx,points_vert:Mx,points_frag:bx,shadow_vert:Sx,shadow_frag:Tx,sprite_vert:Ax,sprite_frag:Ex},ia=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:us});r.uniforms.tEquirect.value=t;let a=new ke(s,r),o=t.minFilter;return t.minFilter===hs&&(t.minFilter=nn),new $s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $s(1,10,null),this._boxMesh=new ke(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ml(i,e,t){return new ia(i,{minFilter:hs,generateMipmaps:e,type:qn,colorSpace:yr,depthBuffer:t})}function nr(i,e,t){return new ni({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:an,blending:us,depthTest:!1,depthWrite:!1})}function qh(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xh(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wx=256,jh=256,Cx=512,Au=class{constructor(e){this._cubeMapGenerator=new yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ea(6/r),16),wx),o=Math.min(2*a,jh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ml(a,!1,!1),n.texture.minFilter=nn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Rx());let h=this._blurMaterial.uniforms;return h.envMap.value=g.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(g.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Mi||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ea(s),jh),Cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Rx(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},oi={basic:{uniforms:Qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Qt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Qt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Qt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Qt([ve.points,ve.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Qt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Qt([ve.common,ve.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Qt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Qt([ve.sprite,ve.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Qt([ve.common,ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Qt([ve.lights,ve.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};oi.physical={uniforms:Qt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var _l={r:0,b:0,g:0},Px=new at,pf=new He;pf.set(-1,0,0,0,1,0,0,0,1);function Ix(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,u=null,g=0,h=null,f=new WeakMap,d=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Mi||x===Vi||x===qr||x===Xr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=e.get(S)}return S}function p(E){let S=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let _=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==_){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;d===null&&(d=new Au(i)),x.renderTarget=d.fromTexture(S,_,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=_}return x.renderTarget.texture}function m(E){let S=!1,x=y(E);x===null?b(a,o):x&&x.isColor&&(b(x,1),S=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new ke(new Vn(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:ms(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pf),c.material.toneMapped=Qe.getTransfer(x.colorSpace)!==ct,(u!==x||g!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,g=x.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ke(new Br(2,2),new ni({name:"BackgroundMaterial",uniforms:ms(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||g!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,g=x.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,S){E.getRGB(_l,vu(i)),t.buffers.color.setClear(_l.r,_l.g,_l.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:m,addToRenderList:v,dispose:M}}function Lx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(I,F,L,z,q){let O=!1,N=g(I,z,L,F);r!==N&&(r=N,c(r.object)),O=f(I,z,L,q),O&&d(I,z,L,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(I,F,L,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function g(I,F,L,z){let q=z.wireframe===!0,O=n[F.id];O===void 0&&(O={},n[F.id]=O);let N=I.isInstancedMesh===!0?I.id:0,W=O[N];W===void 0&&(W={},O[N]=W);let V=W[L.id];V===void 0&&(V={},W[L.id]=V);let $=V[q];return $===void 0&&($=h(l()),V[q]=$),$}function h(I){let F=[],L=[],z=[];for(let q=0;q<t;q++)F[q]=0,L[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:z,object:I,attributes:{},index:null}}function f(I,F,L,z){let q=r.attributes,O=F.attributes,N=0,W=L.getAttributes();for(let V in W)if(W[V].location>=0){let ae=q[V],oe=O[V];if(oe===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor)),ae===void 0||ae.attribute!==oe||oe&&ae.data!==oe.data)return!0;N++}return r.attributesNum!==N||r.index!==z}function d(I,F,L,z){let q={},O=F.attributes,N=0,W=L.getAttributes();for(let V in W)if(W[V].location>=0){let ae=O[V];ae===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));let oe={};oe.attribute=ae,ae&&ae.data&&(oe.data=ae.data),q[V]=oe,N++}r.attributes=q,r.attributesNum=N,r.index=z}function y(){let I=r.newAttributes;for(let F=0,L=I.length;F<L;F++)I[F]=0}function p(I){m(I,0)}function m(I,F){let L=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;L[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),q[I]!==F&&(i.vertexAttribDivisor(I,F),q[I]=F)}function v(){let I=r.newAttributes,F=r.enabledAttributes;for(let L=0,z=F.length;L<z;L++)F[L]!==I[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function b(I,F,L,z,q,O,N){N===!0?i.vertexAttribIPointer(I,F,L,q,O):i.vertexAttribPointer(I,F,L,z,q,O)}function M(I,F,L,z){y();let q=z.attributes,O=L.getAttributes(),N=F.defaultAttributeValues;for(let W in O){let V=O[W];if(V.location>=0){let $=q[W];if($===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let ae=$.normalized,oe=$.itemSize,Ie=e.get($);if(Ie===void 0)continue;let J=Ie.buffer,ue=Ie.type,be=Ie.bytesPerElement,Pe=ue===i.INT||ue===i.UNSIGNED_INT||$.gpuType===No;if($.isInterleavedBufferAttribute){let de=$.data,Ve=de.isInterleavedBuffer===!0?de.stride:de.itemSize,_t=$.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ce=0;Ce<V.locationSize;Ce++)m(V.location+Ce,de.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)p(V.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ce=0;Ce<V.locationSize;Ce++)b(V.location+Ce,oe/V.locationSize,ue,ae,Ve*be,(_t+oe/V.locationSize*Ce)*be,Pe)}else{if($.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)m(V.location+de,$.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let de=0;de<V.locationSize;de++)p(V.location+de);i.bindBuffer(i.ARRAY_BUFFER,J);for(let de=0;de<V.locationSize;de++)b(V.location+de,oe/V.locationSize,ue,ae,oe*be,oe/V.locationSize*de*be,Pe)}}else if(N!==void 0){let ae=N[W];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(V.location,ae);break;case 3:i.vertexAttrib3fv(V.location,ae);break;case 4:i.vertexAttrib4fv(V.location,ae);break;default:i.vertexAttrib1fv(V.location,ae)}}}}v()}function E(){R();for(let I in n){let F=n[I];for(let L in F){let z=F[L];for(let q in z){let O=z[q];for(let N in O)u(O[N].object),delete O[N];delete z[q]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let L in F){let z=F[L];for(let q in z){let O=z[q];for(let N in O)u(O[N].object),delete O[N];delete z[q]}}delete n[I.id]}function x(I){for(let F in n){let L=n[F];for(let z in L){let q=L[z];if(q[I.id]===void 0)continue;let O=q[I.id];for(let N in O)u(O[N].object),delete O[N];delete q[I.id]}}}function _(I){for(let F in n){let L=n[F],z=I.isInstancedMesh===!0?I.id:0,q=L[z];if(q!==void 0){for(let O in q){let N=q[O];for(let W in N)u(N[W].object),delete N[W];delete q[O]}delete L[z],Object.keys(L).length===0&&delete n[F]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function Dx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Nx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==In&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let _=x===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==fn&&x!==on&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(De("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:f,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:S}}function Ux(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,h){let f=g.length!==0||h||n!==0||s;return s=h,n=g.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,h){t=u(g,h,0)},this.setState=function(g,h,f){let d=g.clippingPlanes,y=g.clipIntersection,p=g.clipShadows,m=i.get(g);if(!s||d===null||d.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,b=v*4,M=m.clippingState||null;l.value=M,M=u(d,h,b,f);for(let E=0;E!==b;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(g,h,f,d){let y=g!==null?g.length:0,p=null;if(y!==0){if(p=l.value,d!==!0||p===null){let m=f+y*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,M=f;b!==y;++b,M+=4)a.copy(g[b]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Yh=256,Fx=3,Ox=20,mf=256,gf=16,Bx=3,zx=new D,kx=new qe,bl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=zx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(kx));let p=new $s(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=g,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=d,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yh,ea(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Vi?this._setSize(e.image.length===0?Yh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ml(e,!1,!1),n=Math.log2(e)-Fx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ml(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Vx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(mf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Gx(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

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
	`)}function Vx(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gf}},`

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
	`)}function Hx(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function Wx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===qr||f===Xr)if(e.has(h)){let d=e.get(h).texture;return o(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let y=new ia(d.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,d=f===qr||f===Xr,y=f===Mi||f===Vi;if(d||y){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new bl(i)),p=d?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return d&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new bl(i)),p=d?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===qr?h.mapping=Mi:f===Xr&&(h.mapping=Vi),h}function l(h){let f=0,d=6;for(let y=0;y<d;y++)h[y]!==void 0&&f++;return f===d}function c(h){let f=h.target;f.removeEventListener("dispose",c);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function qx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function Xx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let y=r.get(d);y&&(e.remove(y),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(d){let y=d.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function g(d){let y=d.index,p=d.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,b=p.count>=65535?qs:Ws,M=new b(Math.ceil(v/3)*6,1),E=M.array;if(y!==null){let x=y.array;m=y.version;for(let _=0,R=0;_<v;_+=3){let w=x[_+0],I=x[_+1],F=x[_+2];E[R++]=w,E[R++]=I,E[R++]=I,E[R++]=F,E[R++]=F,E[R++]=w}}else{m=p.version;for(let x=0,_=0;x<v;x+=3){let R=x+0,w=x+1,I=x+2;E[_++]=R,E[_++]=w,E[_++]=w,E[_++]=I,E[_++]=I,E[_++]=R}}M.version=m;let S=r.get(d);S&&e.remove(S),r.set(d,M)}function h(d){let y=r.get(d);if(y){let p=d.index;p!==null&&y.version<p.version&&g(d)}else g(d);return r.get(d)}function f(){for(let d in s){let y=s[d].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function jx(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,h){i.drawElements(n,h,r,g*a),t.update(h,n,1)}function c(g,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,g*a,f),t.update(h,n,f))}function u(g,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,g,0,f);let y=0;for(let p=0;p<f;p++)y+=h[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Yx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Jx(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==g){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),d===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*E*4*g),x=new Sr(S,M,E,g);x.type=on,x.needsUpdate=!0;let _=b*4;for(let w=0;w<g;w++){let I=p[w],F=m[w],L=v[w],z=M*E*4*w;for(let q=0;q<I.count;q++){let O=q*_;f===!0&&(s.fromBufferAttribute(I,q),S[z+O+0]=s.x,S[z+O+1]=s.y,S[z+O+2]=s.z,S[z+O+3]=0),d===!0&&(s.fromBufferAttribute(F,q),S[z+O+4]=s.x,S[z+O+5]=s.y,S[z+O+6]=s.z,S[z+O+7]=0),y===!0&&(s.fromBufferAttribute(L,q),S[z+O+8]=s.x,S[z+O+9]=s.y,S[z+O+10]=s.z,S[z+O+11]=L.itemSize===4?s.w:1)}}h={count:g,texture:x,size:new Ee(M,E)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let d=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Zx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,g=c.geometry,h=e.get(c,g);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var $x={[Zc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[tu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function Kx(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new wt;u.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new et([0,2,0,0,2,0],2));let g=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ke(u,g),f=new Po(-1,1,1,-1,0,1),d=null,y=null,p=!1,m,v=null,b=[],M=!1,E=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let _=0;_<b.length;_++){let R=b[_];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let x=a.width,_=a.height;b.length>0&&o===null&&(o=new _n(x,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(x,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new yi(x,_),r===!0&&(c.format=ri,c.type=fs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<b.length;w++){let I=b[w];I.setSize&&I.setSize(x,_),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,x){if(p||S.toneMapping===si&&b.length===0)return!1;if(v=x,x!==null){let _=x.width,R=x.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,p=!0;let x=performance.now(),_=(x-E)/1e3;E=x;let R=a,w=o;for(let I=0;I<b.length;I++){let F=b[I];F.enabled!==!1&&(F.render(S,w,R,_),F.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(d!==S.outputColorSpace||y!==S.toneMapping){d=S.outputColorSpace,y=S.toneMapping,g.defines={},Qe.getTransfer(d)===ct&&(g.defines.SRGB_TRANSFER="");let I=$x[y];I&&(g.defines[I]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(v),S.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),g.dispose()}}var xf=new sn,_f=new yi(1,1),vf=new Dr(1),yf=new Sr,Mf=new so,bf=new Lr,Jh=[],Zh=[],$h=new Float32Array(16),Kh=new Float32Array(9),Qh=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tl(i,e){let t=Zh[e];t===void 0&&(t=new Int32Array(e),Zh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Ft(t,n)}}function s_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),Ft(t,n)}}function r_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),Ft(t,n)}}function a_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function u_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Al(i){return i.version===0&&(i.compareFunction=fu,i.needsUpdate=!0),i}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Al(_f):r=xf,t.setTexture2D(e||r,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mf,s)}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Al(vf):r=bf,t.setTextureCube(e||r,s)}function x_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yf,s)}function __(i){switch(i){case 5126:return Qx;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return u_;case 36294:return d_;case 36295:return h_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}function v_(i,e){i.uniform1fv(this.addr,e)}function y_(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function M_(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function b_(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function S_(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T_(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A_(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E_(i,e){i.uniform1iv(this.addr,e)}function w_(i,e){i.uniform2iv(this.addr,e)}function C_(i,e){i.uniform3iv(this.addr,e)}function R_(i,e){i.uniform4iv(this.addr,e)}function P_(i,e){i.uniform1uiv(this.addr,e)}function I_(i,e){i.uniform2uiv(this.addr,e)}function L_(i,e){i.uniform3uiv(this.addr,e)}function D_(i,e){i.uniform4uiv(this.addr,e)}function N_(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Al(_f):a=xf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function U_(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mf,r[a])}function F_(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Al(vf):a=bf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function O_(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yf,r[a])}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return b_;case 35674:return S_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return E_;case 35667:case 35671:return w_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return P_;case 36294:return I_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}var Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=__(t.type)}},wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}},Cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function ef(i,e){i.seq.push(e),i.map[e.id]=e}function z_(i,e,t){let n=i.name,s=n.length;for(Su.lastIndex=0;;){let r=Su.exec(n),a=Su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ef(t,c===void 0?new Eu(o,i,e):new wu(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new Cu(o),ef(t,g)),t=g}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);z_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var k_=37297,G_=0;function V_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var nf=new He;function H_(i){Qe._getMatrix(nf,Qe.workingColorSpace,i);let e=`mat3( ${nf.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Mr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+V_(i.getShaderSource(e),o)}else return r}function W_(i,e){let t=H_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q_={[Zc]:"Linear",[$c]:"Reinhard",[Kc]:"Cineon",[Qc]:"ACESFilmic",[tu]:"AgX",[nu]:"Neutral",[eu]:"Custom"};function X_(i,e){let t=q_[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vl=new D;function j_(){Qe.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function J_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function na(i){return i!==""}function rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(i){return i.replace($_,K_)}function K_(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ru(t)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(i){return i.replace(Q_,e1)}function e1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var t1={[cs]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function n1(i){return t1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i1={[Vi]:"ENVMAP_MODE_REFRACTION"};function s1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r1={[Lo]:"ENVMAP_BLENDING_MULTIPLY",[Sh]:"ENVMAP_BLENDING_MIX",[Th]:"ENVMAP_BLENDING_ADD"};function a1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r1[i.combine]||"ENVMAP_BLENDING_NONE"}function o1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=n1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=s1(t),g=a1(t),h=Y_(t),f=J_(r),d=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(na).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(na).join(`
`),p.length>0&&(p+=`
`)):(y=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),p=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?Je.tonemapping_pars_fragment:"",t.toneMapping!==si?X_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,W_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=Ru(a),a=rf(a,t),a=af(a,t),o=Ru(o),o=rf(o,t),o=af(o,t),a=of(a),o=of(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,b=m+p+o,M=tf(s,s.VERTEX_SHADER,v),E=tf(s,s.FRAGMENT_SHADER,b);s.attachShader(d,M),s.attachShader(d,E),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",F=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(E)||"",z=I.trim(),q=F.trim(),O=L.trim(),N=!0,W=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,M,E);else{let V=sf(s,M,"vertex"),$=sf(s,E,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+V+`
`+$)}else z!==""?De("WebGLProgram: Program Info Log:",z):(q===""||O==="")&&(W=!1);W&&(w.diagnostics={runnable:N,programLog:z,vertexShader:{log:q,prefix:y},fragmentShader:{log:O,prefix:p}})}s.deleteShader(M),s.deleteShader(E),x=new tr(s,d),_=Z_(s,d)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(d,k_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=E,this}var l1=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=l1++,this.code=e,this.usedTimes=0}};function c1(i){return i===Hi||i===Kr||i===Qr}function u1(i,e,t,n,s,r){let a=new Tr,o=new Pu,l=new Set,c=[],u=new Map,g=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,_,R,w,I,F){let L=w.fog,z=I.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=e.get(x.envMap||q,O),W=h[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=$!==void 0?$.length:0,oe=0;z.morphAttributes.position!==void 0&&(oe=1),z.morphAttributes.normal!==void 0&&(oe=2),z.morphAttributes.color!==void 0&&(oe=3);let Ie,J,ue,be;if(W){let _e=oi[W];Ie=_e.vertexShader,J=_e.fragmentShader}else{Ie=x.vertexShader,J=x.fragmentShader;let _e=o.getVertexShaderStage(x),Ye=o.getFragmentShaderStage(x);o.update(x,_e,Ye),ue=_e.id,be=Ye.id}let Pe=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ve=I.isInstancedMesh===!0,_t=I.isBatchedMesh===!0,Ce=!!x.map,rt=!!x.matcap,Fe=!!N,Ne=Fe&&N.isPMREMTexture===!0,ut=!!x.aoMap,tt=!!x.lightMap,jt=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,Nn=!!x.displacementMap,Gt=!!x.emissiveMap,mn=!!x.metalnessMap,An=!!x.roughnessMap,En=x.anisotropy>0,B=x.clearcoat>0,wn=x.diffuseRoughness>0,bt=x.dispersion>0,St=x.retroreflectivity>0,he=x.iridescence>0,Dt=x.sheen>0,Oe=x.transmission>0,We=En&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,k=B&&!!x.clearcoatRoughnessMap,te=wn&&!!x.diffuseRoughnessMap,ee=he&&!!x.iridescenceMap,le=he&&!!x.iridescenceThicknessMap,fe=Dt&&!!x.sheenColorMap,K=Dt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ce=!!x.specularColorMap,Se=!!x.specularIntensityMap,P=Oe&&!!x.transmissionMap,Z=Oe&&!!x.thicknessMap,ne=!!x.gradientMap,re=!!x.alphaMap,ge=x.alphaTest>0,xe=!!x.alphaHash,Be=!!x.extensions,ie=si;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ie=i.toneMapping);let je=Ne?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Re={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:J,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:_t,batchingColor:_t&&I._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&I.instanceColor!==null,instancingMorph:Ve&&I.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:rt,envMap:Fe,envMapMode:Fe&&N.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?je.length-1:null,envMapSize:Ne?je[0].width:null,aoMap:ut,lightMap:tt,bumpMap:jt,normalMap:Mt,displacementMap:Nn,emissiveMap:Gt,normalMapObjectSpace:Mt&&x.normalMapType===wh,normalMapTangentSpace:Mt&&x.normalMapType===gl,packedNormalMap:Mt&&x.normalMapType===gl&&c1(x.normalMap.format),metalnessMap:mn,roughnessMap:An,anisotropy:En,anisotropyMap:We,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:wn,diffuseRoughnessMap:te,dispersion:bt,retroreflection:St,iridescence:he,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:Dt,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ce,specularIntensityMap:Se,transmission:Oe,transmissionMap:P,thicknessMap:Z,gradientMap:ne,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:ge,alphaHash:xe,combine:x.combine,mapUv:Ce&&f(x.map.channel),aoMapUv:ut&&f(x.aoMap.channel),lightMapUv:tt&&f(x.lightMap.channel),bumpMapUv:jt&&f(x.bumpMap.channel),normalMapUv:Mt&&f(x.normalMap.channel),displacementMapUv:Nn&&f(x.displacementMap.channel),emissiveMapUv:Gt&&f(x.emissiveMap.channel),metalnessMapUv:mn&&f(x.metalnessMap.channel),roughnessMapUv:An&&f(x.roughnessMap.channel),anisotropyMapUv:We&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ce&&f(x.specularColorMap.channel),specularIntensityMapUv:Se&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:re&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Mt||En),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Ce||re),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:oe,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===ct,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ii,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&x.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function y(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)_.push(R),_.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(_,x),m(_,x)),_.push(x.customProgramCacheKey),_.join()}function p(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function m(x,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let _=h[x.type],R;if(_){let w=oi[_];R=Vh.clone(w.uniforms)}else R=x.uniforms;return R}function b(x,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new o1(i,_,x,s),c.push(R),u.set(_,R)),R}function M(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function S(){o.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function d1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function h1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,d,y,p,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:d,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:p,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=d,v.materialVariant=a(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=p,v.group=m),e++,v}function l(h,f,d,y,p,m,v){v.reversedDepth===!0&&(p=-p);let b=o(h,f,d,y,p,m);d.transmission>0?n.push(b):d.transparent===!0?s.push(b):t.push(b)}function c(h,f,d,y,p,m){let v=o(h,f,d,y,p,m);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||h1),n.length>1&&n.sort(f||cf),s.length>1&&s.sort(f||cf)}function g(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:u}}function f1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new uf,i.set(n,[a])):s>=r.length?(a=new uf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function p1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new qe};break;case"SpotLight":t={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function m1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var g1=0;function x1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _1(i){let e=new p1,t=m1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new at,a=new at;function o(c){let u=0,g=0,h=0,f=0,d=0,y=0,p=0,m=0,v=0,b=0,M=0,E=0,S=0,x=0,_=0,R=0;c.sort(x1);for(let I=0,F=c.length;I<F;I++){let L=c[I],z=L.color,q=L.intensity,O=L.distance,N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Hi?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*q,g+=z.g*q,h+=z.b*q;else if(L.isSunLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[d]=$,n.sunShadowMap[d]=N;let ae=V.getViewportCount();for(let oe=0;oe<ae;oe++)n.sunShadowMatrix[y+oe]=V.getMatrix(oe),n.sunShadowCascade[y+oe]=V._cascadeData[oe];y+=ae,d++}n.sun[f]=W,f++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=L.shadow.matrix,E++}n.directional[p]=W,p++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(z).multiplyScalar(q),W.distance=O,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[v]=W;let V=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,V.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let $=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=N,x++}v++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(z).multiplyScalar(q),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=W,b++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=W,m++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(q),W.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[M]=W,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=h;let w=n.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==d||w.numDirectionalShadows!==E||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,w.sunLength=f,w.directionalLength=p,w.pointLength=m,w.spotLength=v,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=d,w.numDirectionalShadows=E,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=_,n.version=g1++)}function l(c,u){let g=0,h=0,f=0,d=0,y=0,p=0,m=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let E=n.sun[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}else if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(M.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function df(i){let e=new _1(i),t=[],n=[],s=[];function r(g){u.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,h)=>g.priority-h.priority||g.id-h.id)}function c(g){e.setupView(t,g)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function v1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new df(i),e.set(s,[o])):r>=a.length?(o=new df(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],S1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],hf=new at,ta=new D,Tu=new D;function T1(i,e,t){let n=new Ni,s=new Ee,r=new Ee,a=new ft,o=new _o,l=new vo,c={},u=t.maxTextureSize,g={[Gi]:an,[an]:Gi,[ii]:ii},h=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:y1,fragmentShader:M1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let d=new wt;d.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ke(d,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let m=this.type;this.render=function(S,x,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===sh&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(us),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(q=>q.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,q=S.length;z<q;z++){let O=S[z],N=O.shadow;if(N===void 0){De("WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let W=N.getFrameExtents();s.multiply(W),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,N.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=V,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ks){if(O.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new _n(s.x,s.y,{format:Hi,type:qn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),N.map.texture.name=O.name+".shadowMap",N.map.depthTexture=new yi(s.x,s.y,on),N.map.depthTexture.name=O.name+".shadowMapDepth",N.map.depthTexture.format=Kn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=dt,N.map.depthTexture.magFilter=dt}else O.isPointLight?(N.map=new ia(s.x),N.map.depthTexture=new Dr(s.x,Wn)):(N.map=new _n(s.x,s.y),N.map.depthTexture=new yi(s.x,s.y,Wn)),N.map.depthTexture.name=O.name+".shadowMap",N.map.depthTexture.format=Kn,this.type===cs?(N.map.depthTexture.compareFunction=V?hu:du,N.map.depthTexture.minFilter=nn,N.map.depthTexture.magFilter=nn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=dt,N.map.depthTexture.magFilter=dt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let $=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();O.isPointLight!==!0&&N.updateMatrices(O,_);let ae=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:_.layers;for(let oe=0;oe<$;oe++){let Ie=N.getCamera(oe);if(O.isPointLight){let J=N.camera,ue=N.matrix,be=O.distance||J.far;be!==J.far&&(J.far=be,J.updateProjectionMatrix()),ta.setFromMatrixPosition(O.matrixWorld),J.position.copy(ta),Tu.copy(J.position),Tu.add(b1[oe]),J.up.copy(S1[oe]),J.lookAt(Tu),J.updateMatrixWorld(),ue.makeTranslation(-ta.x,-ta.y,-ta.z),hf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N._frustum.setFromProjectionMatrix(hf,J.coordinateSystem,J.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(N.map),i.clear());let J=N.getViewport(oe);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}n=N.getFrustum(oe),M(x,_,Ie,O,ae,this.type)}N.isPointLightShadow!==!0&&this.type===Ks&&v(N,_),N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(R,w,I)};function v(S,x){let _=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:Hi,type:qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,_,h,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,_,f,y,null)}function b(S,x,_,R){let w=null,I=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)w=I;else if(w=_.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=w.uuid,L=x.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let q=z[L];q===void 0&&(q=w.clone(),z[L]=q,x.addEventListener("dispose",E)),w=q}if(w.visible=x.visible,w.wireframe=x.wireframe,R===Ks?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:g[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,_.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=_}return w}function M(S,x,_,R,w,I){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ks)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let z=e.update(S),q=S.material;if(Array.isArray(q)){let O=z.groups;for(let N=0,W=O.length;N<W;N++){let V=O[N],$=q[V.materialIndex];if($&&$.visible){let ae=b(S,$,R,I);S.onBeforeShadow(i,S,x,_,z,ae,V),i.renderBufferDirect(_,null,z,ae,S,V),S.onAfterShadow(i,S,x,_,z,ae,V)}}}else if(q.visible){let O=b(S,q,R,I);S.onBeforeShadow(i,S,x,_,z,O,null),i.renderBufferDirect(_,null,z,O,S,null),S.onAfterShadow(i,S,x,_,z,O,null)}}let L=S.children;for(let z=0,q=L.length;z<q;z++)M(L[z],x,_,R,w,I)}function E(S){S.target.removeEventListener("dispose",E);for(let _ in c){let R=c[_],w=S.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function A1(i,e){function t(){let P=!1,Z=new ft,ne=null,re=new ft(0,0,0,0);return{setMask:function(ge){ne!==ge&&!P&&(i.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){P=ge},setClear:function(ge,xe,Be,ie,je){je===!0&&(ge*=ie,xe*=ie,Be*=ie),Z.set(ge,xe,Be,ie),re.equals(Z)===!1&&(i.clearColor(ge,xe,Be,ie),re.copy(Z))},reset:function(){P=!1,ne=null,re.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,ne=null,re=null,ge=null;return{setReversed:function(xe){if(Z!==xe){let Be=e.get("EXT_clip_control");xe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Z=xe;let ie=ge;ge=null,this.setClear(ie)}},getReversed:function(){return Z},setTest:function(xe){xe?de(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(xe){ne!==xe&&!P&&(i.depthMask(xe),ne=xe)},setFunc:function(xe){if(Z&&(xe=Bh[xe]),re!==xe){switch(xe){case ja:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=xe}},setLocked:function(xe){P=xe},setClear:function(xe){ge!==xe&&(ge=xe,Z&&(xe=1-xe),i.clearDepth(xe))},reset:function(){P=!1,ne=null,re=null,ge=null,Z=!1}}}function s(){let P=!1,Z=null,ne=null,re=null,ge=null,xe=null,Be=null,ie=null,je=null;return{setTest:function(Re){P||(Re?de(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Re){Z!==Re&&!P&&(i.stencilMask(Re),Z=Re)},setFunc:function(Re,_e,Ye){(ne!==Re||re!==_e||ge!==Ye)&&(i.stencilFunc(Re,_e,Ye),ne=Re,re=_e,ge=Ye)},setOp:function(Re,_e,Ye){(xe!==Re||Be!==_e||ie!==Ye)&&(i.stencilOp(Re,_e,Ye),xe=Re,Be=_e,ie=Ye)},setLocked:function(Re){P=Re},setClear:function(Re){je!==Re&&(i.clearStencil(Re),je=Re)},reset:function(){P=!1,Z=null,ne=null,re=null,ge=null,xe=null,Be=null,ie=null,je=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},g={},h={},f=new WeakMap,d=[],y=null,p=!1,m=null,v=null,b=null,M=null,E=null,S=null,x=null,_=new qe(0,0,0),R=0,w=!1,I=null,F=null,L=null,z=null,q=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=W>=2);let $=null,ae={},oe=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),J=new ft().fromArray(oe),ue=new ft().fromArray(Ie);function be(P,Z,ne,re){let ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(P,xe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ne;Be++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Z+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}let Pe={};Pe[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Bs),Mt(!1),Nn(Wc),de(i.CULL_FACE),tt(us);function de(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Ve(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function _t(P,Z){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[P]===Z?!1:(i.bindFramebuffer(P,Z),h[P]=Z,!0)}function Ce(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function rt(P,Z){let ne=d,re=!1;if(P){ne=f.get(Z),ne===void 0&&(ne=[],f.set(Z,ne));let ge=P.textures;if(ne.length!==ge.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Be=ge.length;xe<Be;xe++)ne[xe]=i.COLOR_ATTACHMENT0+xe;ne.length=ge.length,re=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,re=!0);re&&i.drawBuffers(ne)}function Fe(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let Ne={[ds]:i.FUNC_ADD,[ah]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};Ne[lh]=i.MIN,Ne[ch]=i.MAX;let ut={[uh]:i.ZERO,[dh]:i.ONE,[hh]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[gh]:i.DST_COLOR,[ph]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[xh]:i.ONE_MINUS_DST_COLOR,[mh]:i.ONE_MINUS_DST_ALPHA,[vh]:i.CONSTANT_COLOR,[yh]:i.ONE_MINUS_CONSTANT_COLOR,[Mh]:i.CONSTANT_ALPHA,[bh]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(P,Z,ne,re,ge,xe,Be,ie,je,Re){if(P===us){p===!0&&(Ve(i.BLEND),p=!1);return}if(p===!1&&(de(i.BLEND),p=!0),P!==rh){if(P!==m||Re!==w){if((v!==ds||E!==ds)&&(i.blendEquation(i.FUNC_ADD),v=ds,E=ds),Re)switch(P){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}b=null,M=null,S=null,x=null,_.set(0,0,0),R=0,m=P,w=Re}return}ge=ge||Z,xe=xe||ne,Be=Be||re,(Z!==v||ge!==E)&&(i.blendEquationSeparate(Ne[Z],Ne[ge]),v=Z,E=ge),(ne!==b||re!==M||xe!==S||Be!==x)&&(i.blendFuncSeparate(ut[ne],ut[re],ut[xe],ut[Be]),b=ne,M=re,S=xe,x=Be),(ie.equals(_)===!1||je!==R)&&(i.blendColor(ie.r,ie.g,ie.b,je),_.copy(ie),R=je),m=P,w=!1}function jt(P,Z){P.side===ii?Ve(i.CULL_FACE):de(i.CULL_FACE);let ne=P.side===an;Z&&(ne=!ne),Mt(ne),P.blending===Qs&&P.transparent===!1?tt(us):tt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let re=P.stencilWrite;o.setTest(re),re&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),mn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(P){I!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),I=P)}function Nn(P){P!==nh?(de(i.CULL_FACE),P!==F&&(P===Wc?i.cullFace(i.BACK):P===ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),F=P}function Gt(P){P!==L&&(N&&i.lineWidth(P),L=P)}function mn(P,Z,ne){P?(de(i.POLYGON_OFFSET_FILL),(z!==Z||q!==ne)&&(z=Z,q=ne,a.getReversed()&&(Z=-Z,ne=-ne),i.polygonOffset(Z,ne))):Ve(i.POLYGON_OFFSET_FILL)}function An(P){P?de(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function En(P){P===void 0&&(P=i.TEXTURE0+O-1),$!==P&&(i.activeTexture(P),$=P)}function B(P,Z,ne){ne===void 0&&($===null?ne=i.TEXTURE0+O-1:ne=$);let re=ae[ne];re===void 0&&(re={type:void 0,texture:void 0},ae[ne]=re),(re.type!==P||re.texture!==Z)&&($!==ne&&(i.activeTexture(ne),$=ne),i.bindTexture(P,Z||Pe[P]),re.type=P,re.texture=Z)}function wn(){let P=ae[$];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function he(){try{i.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function k(){try{i.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function te(){try{i.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ee(P){return g[P]!==void 0?g[P]:i.getParameter(P)}function le(P,Z){g[P]!==Z&&(i.pixelStorei(P,Z),g[P]=Z)}function fe(P){J.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function K(P){ue.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ue.copy(P))}function Q(P,Z){let ne=c.get(Z);ne===void 0&&(ne=new WeakMap,c.set(Z,ne));let re=ne.get(P);re===void 0&&(re=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,re,re),ne.set(P,re))}function ce(P,Z,ne){let ge=c.get(Z).get(P);l[ge]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ne),l[ge]=ne)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},$=null,ae={},h={},l={},f=new WeakMap,d=[],y=null,p=!1,m=null,v=null,b=null,M=null,E=null,S=null,x=null,_=new qe(0,0,0),R=0,w=!1,I=null,F=null,L=null,z=null,q=null,J.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ve,bindFramebuffer:_t,getBoundFramebuffer:Ce,drawBuffers:rt,useProgram:Fe,setBlending:tt,setMaterial:jt,setFlipSided:Mt,setCullFace:Nn,setLineWidth:Gt,setPolygonOffset:mn,setScissorTest:An,activeTexture:En,bindTexture:B,unbindTexture:wn,compressedTexImage2D:bt,compressedTexImage3D:St,texImage2D:k,texImage3D:te,pixelStorei:le,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:ce,texStorage2D:C,texStorage3D:T,texSubImage2D:he,texSubImage3D:Dt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:We,scissor:fe,viewport:K,reset:Se}}function E1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap,g=new Set,h,f=new WeakMap,d=new Set,y=new FinalizationRegistry(C=>d.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return p?new OffscreenCanvas(C,T):br("canvas")}function v(C,T,k){let te=1,ee=We(C);if((ee.width>k||ee.height>k)&&(te=k/Math.max(ee.width,ee.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(te*ee.width),fe=Math.floor(te*ee.height);h===void 0&&(h=m(le,fe));let K=T?m(le,fe):h;return K.width=le,K.height=fe,K.getContext("2d").drawImage(C,0,0,le,fe),De("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+fe+")."),K}else return"data"in C&&De("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function b(C){return C.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,T,k,te,ee,le=!1){if(C!==null){if(i[C]!==void 0)return i[C];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),k===i.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),T===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),k===i.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),k===i.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let Q=le?Mr:Qe.getTransfer(ee);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=Q===ct?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),k===i.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(C,T){let k;return C?T===null||T===Wn||T===fs?k=i.DEPTH24_STENCIL8:T===on?k=i.DEPTH32F_STENCIL8:T===er&&(k=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wn||T===fs?k=i.DEPTH_COMPONENT24:T===on?k=i.DEPTH_COMPONENT32F:T===er&&(k=i.DEPTH_COMPONENT16),k}function _(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==dt&&C.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,d.add(T),y.register(C,T,T)}function w(C){let T=n.get(C).__ref;T!==void 0&&(d.delete(T),y.unregister(T))}function I(C){L(C.target)}function F(C){z(C.target)}function L(C){C.removeEventListener("dispose",I),w(C),O(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&g.delete(C)}function z(C){C.removeEventListener("dispose",F),w(C),W(C)}function q(){for(let C of d){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):L(T))}d.clear(),g.clear()}function O(C){let T=n.get(C);if(T.__webglInit===void 0)return;let k=C.source,te=f.get(k);if(te){let ee=te[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&N(C),Object.keys(te).length===0&&f.delete(k)}n.remove(C)}function N(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let k=C.source,te=f.get(k);delete te[T.__cacheKey],a.memory.textures--}function W(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&L(k),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let le=0;le<T.__webglFramebuffer[ee].length;le++)i.deleteFramebuffer(T.__webglFramebuffer[ee][le]);else i.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)i.deleteFramebuffer(T.__webglFramebuffer[ee]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let te=C.textures;for(let ee=0,le=te.length;ee<le;ee++){let fe=n.get(te[ee]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(te[ee])}n.remove(C)}let V=0;function $(){V=0}function ae(){return V}function oe(C){V=C}function Ie(){let C=V;return C>=s.maxTextures&&De("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function J(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ue(C,T){let k=n.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let te=C.image;if(te===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(k,C,T);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function be(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){tt(k,C,T);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function Pe(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){tt(k,C,T);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function de(C,T){let k=n.get(C);if(C.version>0&&k.__version!==C.version){jt(k,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}let Ve={[zs]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},_t={[dt]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Ah]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Ce={[Rh]:i.NEVER,[fu]:i.ALWAYS,[Ph]:i.LESS,[du]:i.LEQUAL,[Ih]:i.EQUAL,[hu]:i.GEQUAL,[Lh]:i.GREATER,[Dh]:i.NOTEQUAL};function rt(C,T){let k=T.magFilter,te=T.minFilter;if(T.type===on&&T.format!==Kn&&T.format!==ri&&e.has("OES_texture_float_linear")===!1&&((k!==dt||te!==dt&&te!==Do)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=dt,te=te!==dt&&te!==nn&&T.mipmaps.length>0?Do:dt),i.texParameteri(C,i.TEXTURE_WRAP_S,Ve[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ve[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ve[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,_t[k]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,_t[te]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dt||T.minFilter!==jr&&T.minFilter!==hs||T.type===on&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Fe(C,T){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let te=T.source,ee=f.get(te);ee===void 0&&(ee={},f.set(te,ee));let le=J(T);if(le!==C.__cacheKey){ee[le]===void 0&&(ee[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[le].usedTimes++;let fe=ee[C.__cacheKey];fe!==void 0&&(ee[C.__cacheKey].usedTimes--,fe.usedTimes===0&&N(T)),C.__cacheKey=le,C.__webglTexture=ee[le].texture}return k}function Ne(C,T,k){return Math.floor(Math.floor(C/k)/T)}function ut(C,T,k,te){let le=C.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,te,T.data);else{le.sort((Se,P)=>Se.start-P.start);let fe=0;for(let Se=1;Se<le.length;Se++){let P=le[fe],Z=le[Se],ne=P.start+P.count,re=Ne(Z.start,T.width,4),ge=Ne(P.start,T.width,4);Z.start<=ne+1&&re===ge&&Ne(Z.start+Z.count-1,T.width,4)===re?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++fe,le[fe]=Z)}le.length=fe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Se=0,P=le.length;Se<P;Se++){let Z=le[Se],ne=Math.floor(Z.start/4),re=Math.ceil(Z.count/4),ge=ne%T.width,xe=Math.floor(ne/T.width),Be=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,ge,xe,Be,ie,k,te,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function tt(C,T,k){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);let ee=Fe(C,T),le=T.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+k);let fe=n.get(le);if(le.version!==fe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ie=Qe.getPrimaries(Qe.workingColorSpace),je=T.colorSpace===bi?null:Qe.getPrimaries(T.colorSpace),Re=T.colorSpace===bi||ie===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=v(T.image,!1,s.maxTextureSize);Q=Oe(T,Q);let ce=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),P=S(T.internalFormat,ce,Se,T.normalized,T.colorSpace,T.isVideoTexture);rt(te,T);let Z,ne=T.mipmaps,re=T.isVideoTexture!==!0,ge=fe.__version===void 0||ee===!0,xe=le.dataReady,Be=_(T,Q);if(T.isDepthTexture)P=x(T.format===ri,T.type),ge&&(re?t.texStorage2D(i.TEXTURE_2D,1,P,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,ce,Se,null));else if(T.isDataTexture)if(ne.length>0){re&&ge&&t.texStorage2D(i.TEXTURE_2D,Be,P,ne[0].width,ne[0].height);for(let ie=0,je=ne.length;ie<je;ie++)Z=ne[ie],re?xe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,Se,Z.data):t.texImage2D(i.TEXTURE_2D,ie,P,Z.width,Z.height,0,ce,Se,Z.data);T.generateMipmaps=!1}else re?(ge&&t.texStorage2D(i.TEXTURE_2D,Be,P,Q.width,Q.height),xe&&ut(T,Q,ce,Se)):t.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,ce,Se,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,P,ne[0].width,ne[0].height,Q.depth);for(let ie=0,je=ne.length;ie<je;ie++)if(Z=ne[ie],T.format!==In)if(ce!==null)if(re){if(xe)if(T.layerUpdates.size>0){let Re=bu(Z.width,Z.height,T.format,T.type);for(let _e of T.layerUpdates){let Ye=Z.data.subarray(_e*Re/Z.data.BYTES_PER_ELEMENT,(_e+1)*Re/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,_e,Z.width,Z.height,1,ce,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,Q.depth,ce,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,P,Z.width,Z.height,Q.depth,0,Z.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,Q.depth,ce,Se,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,P,Z.width,Z.height,Q.depth,0,ce,Se,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{re&&ge&&t.texStorage2D(i.TEXTURE_2D,Be,P,ne[0].width,ne[0].height);for(let ie=0,je=ne.length;ie<je;ie++)Z=ne[ie],T.format!==In?ce!==null?re?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,P,Z.width,Z.height,0,Z.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?xe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,Se,Z.data):t.texImage2D(i.TEXTURE_2D,ie,P,Z.width,Z.height,0,ce,Se,Z.data)}else if(T.isDataArrayTexture)if(re){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,P,Q.width,Q.height,Q.depth),xe)if(T.layerUpdates.size>0){let ie=bu(Q.width,Q.height,T.format,T.type);for(let je of T.layerUpdates){let Re=Q.data.subarray(je*ie/Q.data.BYTES_PER_ELEMENT,(je+1)*ie/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,Q.width,Q.height,1,ce,Se,Re)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,Se,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,ce,Se,Q.data);else if(T.isData3DTexture)re?(ge&&t.texStorage3D(i.TEXTURE_3D,Be,P,Q.width,Q.height,Q.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,Se,Q.data)):t.texImage3D(i.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,ce,Se,Q.data);else if(T.isFramebufferTexture){if(ge)if(re)t.texStorage2D(i.TEXTURE_2D,Be,P,Q.width,Q.height);else{let ie=Q.width,je=Q.height;for(let Re=0;Re<Be;Re++)t.texImage2D(i.TEXTURE_2D,Re,P,ie,je,0,ce,Se,null),ie>>=1,je>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ie){ie.appendChild(Q),g.add(T),ie.onpaint=Ye=>{let Pt=Ye.changedElements;for(let Un of g)Pt.includes(Un.image)&&(Un.needsUpdate=!0)},ie.requestPaint();return}let je;try{je=ie.getElementImageDefaultSize(Q)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;ie.requestPaint();return}let Re=Math.ceil(je.width),_e=Math.ceil(je.height);if(Re===0||_e===0)return;(ge||C.__width!==Re||C.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Re,C.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Re,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&ge){let ie=We(ne[0]);t.texStorage2D(i.TEXTURE_2D,Be,P,ie.width,ie.height)}for(let ie=0,je=ne.length;ie<je;ie++)Z=ne[ie],re?xe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ce,Se,Z):t.texImage2D(i.TEXTURE_2D,ie,P,ce,Se,Z);T.generateMipmaps=!1}else if(re){if(ge){let ie=We(Q);t.texStorage2D(i.TEXTURE_2D,Be,P,ie.width,ie.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Se,Q)}else t.texImage2D(i.TEXTURE_2D,0,P,ce,Se,Q);b(T)&&T.mipmapsAutoUpdate===!0&&M(te),fe.__version=le.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function jt(C,T,k){if(T.image.length!==6)return;let te=Fe(C,T),ee=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let le=n.get(ee);if(ee.version!==le.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let fe=Qe.getPrimaries(Qe.workingColorSpace),K=T.colorSpace===bi?null:Qe.getPrimaries(T.colorSpace),Q=T.colorSpace===bi||fe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ce=T.isCompressedTexture||T.image[0].isCompressedTexture,Se=T.image[0]&&T.image[0].isDataTexture,P=[];for(let _e=0;_e<6;_e++)!ce&&!Se?P[_e]=v(T.image[_e],!0,s.maxCubemapSize):P[_e]=Se?T.image[_e].image:T.image[_e],P[_e]=Oe(T,P[_e]);let Z=P[0],ne=r.convert(T.format,T.colorSpace),re=r.convert(T.type),ge=S(T.internalFormat,ne,re,T.normalized,T.colorSpace),xe=T.isVideoTexture!==!0,Be=le.__version===void 0||te===!0,ie=ee.dataReady,je=_(T,Z);rt(i.TEXTURE_CUBE_MAP,T);let Re;if(T.isDepthTexture){if(ge=x(T.format===ri,T.type),Be)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ge,Z.width,Z.height,0,ne,re,null)}else if(ce){xe&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,ge,Z.width,Z.height);for(let _e=0;_e<6;_e++){Re=P[_e].mipmaps;for(let Ye=0;Ye<Re.length;Ye++){let Pt=Re[Ye];T.format!==In?ne!==null?xe?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Pt.width,Pt.height,ne,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,ge,Pt.width,Pt.height,0,Pt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Pt.width,Pt.height,ne,re,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,ge,Pt.width,Pt.height,0,ne,re,Pt.data)}}}else{if(Re=T.mipmaps,xe&&Be){Re.length>0&&je++;let _e=We(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,ge,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Se){xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,P[_e].width,P[_e].height,ne,re,P[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ge,P[_e].width,P[_e].height,0,ne,re,P[_e].data);for(let Ye=0;Ye<Re.length;Ye++){let Un=Re[Ye].image[_e].image;xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,Un.width,Un.height,ne,re,Un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,ge,Un.width,Un.height,0,ne,re,Un.data)}}else{xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne,re,P[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ge,ne,re,P[_e]);for(let Ye=0;Ye<Re.length;Ye++){let Pt=Re[Ye];xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,ne,re,Pt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,ge,ne,re,Pt.image[_e])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),le.__version=ee.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Mt(C,T,k,te,ee,le){let fe=r.convert(k.format,k.colorSpace),K=r.convert(k.type),Q=S(k.internalFormat,fe,K,k.normalized,k.colorSpace),ce=n.get(T),Se=n.get(k);if(Se.__renderTarget=T,!ce.__hasExternalTextures){let P=Math.max(1,T.width>>le),Z=Math.max(1,T.height>>le);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,Q,P,Z,T.depth,0,fe,K,null):t.texImage2D(ee,le,Q,P,Z,0,fe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ee,Se.__webglTexture,0,St(T)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ee,Se.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(C,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let te=T.depthTexture,ee=te&&te.isDepthTexture?te.type:null,le=x(T.stencilBuffer,ee),fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(T),le,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(T),le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,C)}else{let te=T.textures;for(let ee=0;ee<te.length;ee++){let le=te[ee],fe=r.convert(le.format,le.colorSpace),K=r.convert(le.type),Q=S(le.internalFormat,fe,K,le.normalized,le.colorSpace);he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(T),Q,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(T),Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(C,T,k){let te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(T.depthTexture);ee.__renderTarget=T;let le=te?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),te?de(T.depthTexture,0):ue(T.depthTexture,0);let fe=ee.__webglTexture,K=St(T),Q=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ce=T.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Kn)he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Q,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Q,fe,0);else if(T.depthTexture.format===ri)he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Q,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Q,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(C){let T=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",ee)};te.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=te}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Gt(T.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?Gt(T.__webglFramebuffer[0],C,0):Gt(T.__webglFramebuffer,C,0);else if(k){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),Nn(T.__webglDepthbuffer[te],C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Nn(T.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function An(C,T,k){let te=n.get(C);T!==void 0&&Mt(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&mn(C)}function En(C){let T=C.texture,k=n.get(C),te=n.get(T);C.addEventListener("dispose",F),R(C);let ee=C.textures,le=C.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,a.memory.textures++),le){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Q=0;Q<T.mipmaps.length;Q++)k.__webglFramebuffer[K][Q]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(fe)for(let K=0,Q=ee.length;K<Q;K++){let ce=n.get(ee[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&he(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let Q=ee[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let ce=r.convert(Q.format,Q.colorSpace),Se=r.convert(Q.type),P=S(Q.internalFormat,ce,Se,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),Z=St(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Nn(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Mt(k.__webglFramebuffer[K][Q],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Mt(k.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,Q=ee.length;K<Q;K++){let ce=ee[K],Se=n.get(ce),P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Se.__webglTexture),rt(P,ce),Mt(k.__webglFramebuffer,C,ce,i.COLOR_ATTACHMENT0+K,P,0),b(ce)&&M(P)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),rt(K,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Mt(k.__webglFramebuffer[Q],C,T,i.COLOR_ATTACHMENT0,K,Q);else Mt(k.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,K,0);b(T)?M(K):T.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&mn(C)}function B(C){let T=C.textures;for(let k=0,te=T.length;k<te;k++){let ee=T[k];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let le=E(C),fe=n.get(ee).__webglTexture;t.bindTexture(le,fe),M(le),t.unbindTexture()}}}let wn=[];function bt(C){if(C.samples>0){if(he(C)===!1){let T=C.textures,k=C.width,te=C.height,ee=i.COLOR_BUFFER_BIT,le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(C),K=T.length>1;if(K)for(let ce=0;ce<T.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ce=0;ce<T.length;ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let Se=n.get(T[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,ee,i.NEAREST),l===!0&&(wn.length=0,wn.push(i.COLOR_ATTACHMENT0+ce),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&wn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<T.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let Se=n.get(T[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function St(C){return Math.min(s.maxSamples,C.samples)}function he(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Dt(C){let T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Oe(C,T){let k=C.colorSpace,te=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==yr&&k!==bi&&(Qe.getTransfer(k)===ct?(te!==In||ee!==fn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",k)),T}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=$,this.getTextureUnits=ae,this.setTextureUnits=oe,this.setTexture2D=ue,this.setTexture2DArray=be,this.setTexture3D=Pe,this.setTextureCube=de,this.rebindTextures=An,this.setupRenderTarget=En,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=he,this.dispose=q}function w1(i,e){function t(n,s=bi){let r,a=Qe.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===No)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===cu)return i.RGB;if(n===In)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===uu)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Bo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===Yr||n===Jr||n===Zr||n===$r)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Go||n===Vo||n===Ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===qo||n===Xo||n===jo||n===Yo||n===Kr||n===Jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===qo)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jo)return r.COMPRESSED_R11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kr)return r.COMPRESSED_RG11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zo||n===$o||n===Ko||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===dl||n===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===Qr||n===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var C1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ni({vertexShader:C1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends Qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,g=null,h=null,f=null,d=null,y=typeof XRWebGLBinding<"u",p=new Lu,m={},v=t.getContextAttributes(),b=null,M=null,E=[],S=[],x=new Ee,_=null,R=null,w=new Vt;w.viewport=new ft;let I=new Vt;I.viewport=new ft;let F=[w,I],L=new Io,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ue=E[J];return ue===void 0&&(ue=new Hs,E[J]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(J){let ue=E[J];return ue===void 0&&(ue=new Hs,E[J]=ue),ue.getGripSpace()},this.getHand=function(J){let ue=E[J];return ue===void 0&&(ue=new Hs,E[J]=ue),ue.getHandSpace()};function O(J){let ue=S.indexOf(J.inputSource);if(ue===-1)return;let be=E[ue];be!==void 0&&(be.update(J.inputSource,J.frame,c||a),be.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",W);for(let J=0;J<E.length;J++){let ue=S[J];ue!==null&&(S[J]=null,E[J].disconnect(ue))}z=null,q=null,p.reset();for(let J in m)delete m[J];if(e.setRenderTarget(b),f=null,h=null,g=null,s=null,M=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),R!==null){let J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Pe=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?ri:Kn,Pe=v.stencil?fs:Wn);let Ve={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};g=this.getBinding(),h=g.createProjectionLayer(Ve),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new _n(h.textureWidth,h.textureHeight,{format:In,type:fn,depthTexture:new yi(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _n(f.framebufferWidth,f.framebufferHeight,{format:In,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(J){for(let ue=0;ue<J.removed.length;ue++){let be=J.removed[ue],Pe=S.indexOf(be);Pe>=0&&(S[Pe]=null,E[Pe].disconnect(be))}for(let ue=0;ue<J.added.length;ue++){let be=J.added[ue],Pe=S.indexOf(be);if(Pe===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=S.length){S.push(be),Pe=Ve;break}else if(S[Ve]===null){S[Ve]=be,Pe=Ve;break}if(Pe===-1)break}let de=E[Pe];de&&de.connect(be)}}function V(J,ue){ue===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ue.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ue=J.near,be=J.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(be=p.depthFar)),L.near=I.near=w.near=ue,L.far=I.far=w.far=be,(z!==L.near||q!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,q=L.far),L.layers.mask=J.layers.mask|6,w.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Pe=J.parent,de=L.cameras;V(L,Pe);for(let Ve=0;Ve<de.length;Ve++)V(de[Ve],Pe);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),$(J,L,Pe)};function $(J,ue,be){be===null?J.matrix.copy(ue.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(ue.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ue.projectionMatrix),J.projectionMatrixInverse.copy(ue.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=rs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let ae=null;function oe(J,ue){if(u=ue.getViewerPose(c||a),d=ue,u!==null){let be=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Pe=!1;be.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let Ce=0;Ce<be.length;Ce++){let rt=be[Ce],Fe=null;if(f!==null)Fe=f.getViewport(rt);else{let ut=g.getViewSubImage(h,rt);Fe=ut.viewport,Ce===0&&(e.setRenderTargetTextures(M,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(M))}let Ne=F[Ce];Ne===void 0&&(Ne=new Vt,Ne.layers.enable(Ce),Ne.viewport=new ft,F[Ce]=Ne),Ne.matrix.fromArray(rt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(rt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ce===0&&(L.matrix.copy(Ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(Ne)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){g=n.getBinding();let Ce=g.getDepthInformation(be[0]);Ce&&Ce.isValid&&Ce.texture&&p.init(Ce,s.renderState)}if(de&&de.includes("camera-access")&&y){e.state.unbindTexture(),g=n.getBinding();for(let Ce=0;Ce<be.length;Ce++){let rt=be[Ce].camera;if(rt){let Fe=m[rt];Fe||(Fe=new Nr,m[rt]=Fe);let Ne=g.getCameraImage(rt);Fe.sourceTexture=Ne}}}}for(let be=0;be<E.length;be++){let Pe=S[be],de=E[be];Pe!==null&&de!==void 0&&de.update(Pe,ue,c||a)}ae&&ae(J,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),d=null}let Ie=new ff;Ie.setAnimationLoop(oe),this.setAnimationLoop=function(J){ae=J},this.dispose=function(){}}},P1=new at,Sf=new He;Sf.set(-1,0,0,0,1,0,0,0,1);function I1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,vu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),g(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),d(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===an&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===an&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,M=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function g(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L1(i,e,t,n){let s={},r={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,b){let M=s[v.id];M===void 0&&(d(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(v,E);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,x=M.length;S<x;S++){let _=M[S];if(Array.isArray(_))for(let R=0,w=_.length;R<w;R++)u(_[R],S,R,E);else u(_,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,M,E){if(h(v,b,M,E)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let _=0;for(let R=0;R<x.length;R++){let w=x[R],I=y(w,!0);g(w,v.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function g(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function h(v,b,M,E){let S=v.value,x=b+"_"+M;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let _=E[x],R=!1;for(let w=0;w<S.length;w++)f(S[w],_,w)===!0&&(R=!0);return R}return f(S,E,x)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let E=b[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function d(v){let b=v.uniforms,M=0,E=16;for(let x=0,_=b.length;x<_;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,I=R.length;w<I;w++){let F=R[w],L=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(b[x])||Array.isArray(F.value),q=M;for(let N=0,W=L.length;N<W;N++){let V=L[N],$=y(V,z),ae=M%E,oe=ae%$.boundary,Ie=ae+oe;M+=oe,Ie!==0&&E-Ie<$.storage&&(M+=E-Ie),N===0&&(q=M),M+=$.storage}let O=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new O((M-q)/Float32Array.BYTES_PER_ELEMENT),F.__offset=q}}let S=M%E;return S>0&&(M+=E-S),v.__size=M,v.__cache={},this}function y(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let b=v.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var D1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function N1(){return ai===null&&(ai=new Cr(D1,16,16,Hi,qn),ai.name="DFG_LUT",ai.minFilter=nn,ai.magFilter=nn,ai.wrapS=Zn,ai.wrapT=Zn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Sl=class{constructor(e={}){let{canvas:t=Uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:h=!1,outputBufferType:f=fn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let y=f,p=new Set([zo,Bo,Oo]),m=new Set([fn,Wn,er,fs,Uo,Fo]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,F=null,L=null,z=null,q=null;this._outputColorSpace=Bt;let O=0,N=0,W=null,V=-1,$=null,ae=new ft,oe=new ft,Ie=null,J=new qe(0),ue=0,be=t.width,Pe=t.height,de=1,Ve=null,_t=null,Ce=new ft(0,0,be,Pe),rt=new ft(0,0,be,Pe),Fe=!1,Ne=new Ni,ut=new ro,tt=!1,jt=!1,Mt=new at,Nn=new D,Gt=new ft,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function En(){return W===null?de:1}let B=n;function wn(A,U){return t.getContext(A,U)}let bt,St,he,Dt,Oe,We,C,T,k,te,ee,le,fe,K,Q,ce,Se,P,Z,ne,re,ge,xe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){let U="webgl2";if(B=wn(U,A),B===null)throw wn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(A){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ze("WebGLRenderer: "+A.message),A}function Be(){bt=new qx(B),bt.init(),re=new w1(B,bt),St=new Nx(B,bt,e,re),he=new A1(B,bt),St.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),L=B.createFramebuffer(),z=B.createFramebuffer(),q=B.createFramebuffer(),Dt=new Yx(B),Oe=new d1,We=new E1(B,bt,he,Oe,St,re,Dt),C=new Wx(w),T=new jm(B),ge=new Lx(B,T),k=new Xx(B,T,Dt,ge),te=new Zx(B,k,T,ge,Dt),P=new Jx(B,St,We),Q=new Ux(Oe),ee=new u1(w,C,bt,St,ge,Q),le=new I1(w,Oe),fe=new f1,K=new v1(bt),Se=new Ix(w,C,he,te,d,l),ce=new T1(w,te,St),xe=new L1(B,Dt,St,he),Z=new Dx(B,bt,Dt),ne=new jx(B,bt,Dt),Dt.programs=ee.programs,w.capabilities=St,w.extensions=bt,w.properties=Oe,w.renderLists=fe,w.shadowMap=ce,w.state=he,w.info=Dt}y!==fn&&(R=new Kx(y,t.width,t.height,o,s,r));let ie=new Du(w,B);this.xr=ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=bt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=bt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A===void 0||A===de||(de=A,this.setSize(be,Pe,!1))},this.getSize=function(A){return A.set(be,Pe)},this.setSize=function(A,U,j=!0){if(ie.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}be=A,Pe=U,t.width=Math.floor(A*de),t.height=Math.floor(U*de),j===!0&&(t.style.width=A+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(be*de,Pe*de).floor()},this.setDrawingBufferSize=function(A,U,j){be=A,Pe=U,de=j,t.width=Math.floor(A*j),t.height=Math.floor(U*j),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(y===fn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ae)},this.getViewport=function(A){return A.copy(Ce)},this.setViewport=function(A,U,j,G){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,U,j,G),he.viewport(ae.copy(Ce).multiplyScalar(En()).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,U,j,G){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,U,j,G),he.scissor(oe.copy(rt).multiplyScalar(En()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){he.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,j=!0){let G=0;if(A){let H=!1;if(W!==null){let pe=W.texture.format;H=p.has(pe)}if(H){let pe=W.texture.type,Te=m.has(pe),me=Se.getClearColor(),ye=Se.getClearAlpha(),Le=me.r,Ge=me.g,Ke=me.b;Te?(v[0]=Le,v[1]=Ge,v[2]=Ke,v[3]=ye,B.clearBufferuiv(B.COLOR,0,v)):(b[0]=Le,b[1]=Ge,b[2]=Ke,b[3]=ye,B.clearBufferiv(B.COLOR,0,b))}else G|=B.COLOR_BUFFER_BIT}U&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R!==null&&R.dispose(),Se.dispose(),fe.dispose(),K.dispose(),We.dispose(),Oe.dispose(),C.dispose(),te.dispose(),k.dispose(),ge.dispose(),xe.dispose(),ee.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",cd),ie.removeEventListener("sessionend",ud),$i.stop()};function je(A){A.preventDefault(),mu("WebGLRenderer: Context Lost."),I=!0}function Re(){mu("WebGLRenderer: Context Restored."),I=!1;let A=Dt.autoReset,U=ce.enabled,j=ce.autoUpdate,G=ce.needsUpdate,H=ce.type;Be(),Dt.autoReset=A,ce.enabled=U,ce.autoUpdate=j,ce.needsUpdate=G,ce.type=H}function _e(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ye(A){let U=A.target;U.removeEventListener("dispose",Ye),Pt(U)}function Pt(A){Un(A),Oe.remove(A)}function Un(A){let U=Oe.get(A).programs;U!==void 0&&(U.forEach(function(j){ee.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,j,G,H,pe){U===null&&(U=mn);let Te=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=Ip(A,U,j,G,H);he.setMaterial(G,Te);let ye=j.index,Le=1;if(G.wireframe===!0){if(ye=k.getWireframeAttribute(j),ye===void 0)return;Le=2}let Ge=j.drawRange,Ke=j.attributes.position,we=Ge.start*Le,$e=(Ge.start+Ge.count)*Le;pe!==null&&(we=Math.max(we,pe.start*Le),$e=Math.min($e,(pe.start+pe.count)*Le)),ye!==null?(we=Math.max(we,0),$e=Math.min($e,ye.count)):Ke!=null&&(we=Math.max(we,0),$e=Math.min($e,Ke.count));let Et=$e-we;if(Et<0||Et===1/0)return;ge.setup(H,G,me,j,ye);let mt,ht=Z;if(ye!==null&&(mt=T.get(ye),ht=ne,ht.setIndex(mt)),H.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*En()),ht.setMode(B.LINES)):ht.setMode(B.TRIANGLES);else if(H.isLine){let Yt=G.linewidth;Yt===void 0&&(Yt=1),he.setLineWidth(Yt*En()),H.isLineSegments?ht.setMode(B.LINES):H.isLineLoop?ht.setMode(B.LINE_LOOP):ht.setMode(B.LINE_STRIP)}else H.isPoints?ht.setMode(B.POINTS):H.isSprite&&ht.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))ht.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Yt=H._multiDrawStarts,Ae=H._multiDrawCounts,tn=H._multiDrawCount,lt=ye?T.get(ye).bytesPerElement:1,Ki=Oe.get(G).currentProgram.getUniforms();for(let Jt=0;Jt<tn;Jt++)Ki.setValue(B,"_gl_DrawID",Jt),ht.render(Yt[Jt]/lt,Ae[Jt])}else if(H.isInstancedMesh)ht.renderInstances(we,Et,H.count);else if(j.isInstancedBufferGeometry){let Yt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ae=Math.min(j.instanceCount,Yt);ht.renderInstances(we,Et,Ae)}else ht.render(we,Et)};function ld(A,U,j,G){F!==null&&A.isNodeMaterial&&F.setObject(G,A),tt===!0&&Q.setState(A,j,!1),A.transparent===!0&&A.side===ii&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,cr(A,U,G),A.side=Gi,A.needsUpdate=!0,cr(A,U,G),A.side=ii):cr(A,U,G)}this.compile=function(A,U,j=null){j===null&&(j=A),F!==null&&F.renderStart(A,U,j),S=K.get(j),S.init(U),_.push(S),j.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),A!==j&&A.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),jt=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,jt),tt===!0&&Q.setGlobalState(this.clippingPlanes,U),F!==null&&ce.render(S.state.shadowsArray,j,U);let G=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){let me=pe[Te];ld(me,j,U,H),G.add(me)}else ld(pe,j,U,H),G.add(pe)}),S=_.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(A,U,j=null){let G=this.compile(A,U,j);return new Promise(H=>{function pe(){if(G.forEach(function(Te){let ye=Oe.get(Te).currentProgram;(ye===void 0||ye.isReady())&&G.delete(Te)}),G.size===0){H(A);return}setTimeout(pe,10)}bt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let oc=null;function Rp(A){oc&&oc(A)}function cd(){$i.stop()}function ud(){$i.start()}let $i=new ff;$i.setAnimationLoop(Rp),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(A){oc=A,ie.setAnimationLoop(A),A===null?$i.stop():$i.start()},ie.addEventListener("sessionstart",cd),ie.addEventListener("sessionend",ud),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(A,U);let j=ie.enabled===!0&&ie.isPresenting===!0,G=R!==null&&(W===null||j)&&R.begin(w,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,U,W),S=K.get(A,_.length),S.init(U),S.state.textureUnits=We.getTextureUnits(),_.push(S),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ut.setFromArrayCamera(U):Ne.setFromProjectionMatrix(Mt,Rn,U.reversedDepth),jt=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,jt),E=fe.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Te=w.xr.getDepthSensingMesh();Te!==null&&lc(Te,U,-1/0,w.sortObjects)}lc(A,U,0,w.sortObjects),E.finish(),F!==null&&F.updateLights(S.state.lightsArray),w.sortObjects===!0&&E.sort(Ve,_t),An=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,An&&Se.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Q.beginShadows();let H=S.state.shadowsArray;if(ce.render(H,A,U),tt===!0&&Q.endShadows(),(G&&R.hasRenderPass())===!1){let Te=E.opaque,me=E.transmissive;if(S.setupLights(),U.isArrayCamera){let ye=U.cameras;if(me.length>0)for(let Le=0,Ge=ye.length;Le<Ge;Le++){let Ke=ye[Le];hd(Te,me,A,Ke)}An&&Se.render(A);for(let Le=0,Ge=ye.length;Le<Ge;Le++){let Ke=ye[Le];dd(E,A,Ke,Ke.viewport)}}else me.length>0&&hd(Te,me,A,U),An&&Se.render(A),dd(E,A,U)}W!==null&&N===0&&(We.updateMultisampleRenderTarget(W),We.updateRenderTargetMipmap(W)),G&&R.end(w),A.isScene===!0&&A.onAfterRender(w,A,U),ge.resetDefaultState(),V=-1,$=null,_.pop(),_.length>0?(S=_[_.length-1],We.setTextureUnits(S.state.textureUnits),tt===!0&&Q.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function lc(A,U,j,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Te=U.isArrayCamera?ut:Ne;if(!A.frustumCulled||A.intersectsFrustum(Te)){G&&Gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);let me=te.update(A),ye=A.material;ye.visible&&E.push(A,me,ye,j,Gt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Te=U.isArrayCamera?ut:Ne;if(!A.frustumCulled||A.intersectsFrustum(Te)){let me=te.update(A),ye=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Gt.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Gt.copy(me.boundingSphere.center)),Gt.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(ye)){let Le=me.groups;for(let Ge=0,Ke=Le.length;Ge<Ke;Ge++){let we=Le[Ge],$e=ye[we.materialIndex];$e&&$e.visible&&E.push(A,me,$e,j,Gt.z,we,U)}}else ye.visible&&E.push(A,me,ye,j,Gt.z,null,U)}}}let pe=A.children;for(let Te=0,me=pe.length;Te<me;Te++)lc(pe[Te],U,j,G)}function dd(A,U,j,G){let{opaque:H,transmissive:pe,transparent:Te}=A;S.setupLightsView(j),tt===!0&&Q.setGlobalState(w.clippingPlanes,j),G&&he.viewport(ae.copy(G)),H.length>0&&pa(H,U,j),pe.length>0&&pa(pe,U,j),Te.length>0&&pa(Te,U,j),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function hd(A,U,j,G){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let we=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new _n(1,1,{generateMipmaps:!0,type:we?qn:fn,minFilter:hs,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let pe=S.state.transmissionRenderTarget[G.id],Te=G.viewport||ae;pe.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let me=w.getRenderTarget(),ye=w.getActiveCubeFace(),Le=w.getActiveMipmapLevel();w.setRenderTarget(pe),w.getClearColor(J),ue=w.getClearAlpha(),ue<1&&w.setClearColor(16777215,.5),w.clear(),An&&Se.render(j);let Ge=w.toneMapping;w.toneMapping=si;let Ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),tt===!0&&Q.setGlobalState(w.clippingPlanes,G),pa(A,j,G),We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe),bt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let $e=0,Et=U.length;$e<Et;$e++){let mt=U[$e],{object:ht,geometry:Yt,material:Ae,group:tn}=mt;if(Ae.side===ii&&ht.layers.test(G.layers)){let lt=Ae.side;Ae.side=an,Ae.needsUpdate=!0,fd(ht,j,G,Yt,Ae,tn),Ae.side=lt,Ae.needsUpdate=!0,we=!0}}we===!0&&(We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe))}w.setRenderTarget(me,ye,Le),w.setClearColor(J,ue),Ke!==void 0&&(G.viewport=Ke),w.toneMapping=Ge}function pa(A,U,j){let G=U.isScene===!0?U.overrideMaterial:null;for(let H=0,pe=A.length;H<pe;H++){let Te=A[H],{object:me,geometry:ye,group:Le}=Te,Ge=Te.material;Ge.allowOverride===!0&&G!==null&&(Ge=G),me.layers.test(j.layers)&&fd(me,U,j,ye,Ge,Le)}}function fd(A,U,j,G,H,pe){F!==null&&H.isNodeMaterial&&F.setObject(A,H),A.onBeforeRender(w,U,j,G,H,pe),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(w,U,j,G,A,pe),H.transparent===!0&&H.side===ii&&H.forceSinglePass===!1?(H.side=an,H.needsUpdate=!0,w.renderBufferDirect(j,U,G,H,A,pe),H.side=Gi,H.needsUpdate=!0,w.renderBufferDirect(j,U,G,H,A,pe),H.side=ii):w.renderBufferDirect(j,U,G,H,A,pe),A.onAfterRender(w,U,j,G,H,pe)}function pd(A){let U=0;for(let j of A)j.texture!==null&&U++;return U}function cr(A,U,j){U.isScene!==!0&&(U=mn);let G=Oe.get(A),H=S.state.lights,pe=S.state.shadowsArray,Te=H.state.version,me=ee.getParameters(A,H.state,pe,U,j,S.state.lightProbeGridArray),ye=ee.getProgramCacheKey(me),Le=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Ge=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=C.get(A.envMap||G.environment,Ge),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",Ye),Le=new Map,G.programs=Le,G.programVariants=new Map);let Ke=Le.get(ye);if(Ke!==void 0){if(G.currentProgram===Ke&&G.lightsStateVersion===Te)return gd(A,me),Ke}else me.uniforms=ee.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,j,me),A.onBeforeCompile(me,w),Ke=ee.acquireProgram(me,ye),Le.set(ye,Ke),G.uniforms=me.uniforms;let we=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(we.clippingPlanes=Q.uniform),gd(A,me),G.needsLights=Dp(A),G.lightsStateVersion=Te,G.needsLights&&(we.ambientLightColor.value=H.state.ambient,we.sunLights.value=H.state.sun,we.sunLightShadows.value=H.state.sunShadow,we.directionalLights.value=H.state.directional,we.directionalLightShadows.value=H.state.directionalShadow,we.spotLights.value=H.state.spot,we.spotLightShadows.value=H.state.spotShadow,we.rectAreaLights.value=H.state.rectArea,we.ltc_1.value=H.state.rectAreaLTC1,we.ltc_2.value=H.state.rectAreaLTC2,we.pointLights.value=H.state.point,we.pointLightShadows.value=H.state.pointShadow,we.hemisphereLights.value=H.state.hemi,we.sunShadowMatrix.value=H.state.sunShadowMatrix,we.sunShadowCascade.value=H.state.sunShadowCascade,we.directionalShadowMatrix.value=H.state.directionalShadowMatrix,we.spotLightMatrix.value=H.state.spotLightMatrix,we.spotLightMap.value=H.state.spotLightMap,we.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=pd(S.state.lightProbeGridArray),G.currentProgram=Ke,G.uniformsList=null,Ke}function Pp(A,U,j,G,H){let pe=Oe.get(A),Te=pe.currentProgram.id+","+G+","+H,me=pe.programVariants.get(Te);return me===void 0?(me=cr(A,U,j),pe.programVariants.set(Te,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=G,pe.toneMapping=H),me}function md(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=tr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function gd(A,U){let j=Oe.get(A);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Ip(A,U,j,G,H){U.isScene!==!0&&(U=mn),We.resetTextureUnits();let pe=U.fog,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,me=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Qe.workingColorSpace,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=C.get(G.envMap||Te,ye),Ge=G.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ke=!!j.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!j.morphAttributes.position,$e=!!j.morphAttributes.normal,Et=!!j.morphAttributes.color,mt=si;G.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(mt=w.toneMapping);let ht=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Yt=ht!==void 0?ht.length:0,Ae=Oe.get(G),tn=S.state.lights;if(tt===!0&&(jt===!0||A!==$)){let vt=A===$&&G.id===V;Q.setState(G,A,vt)}let lt=!1,Ki=!1;G.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==tn.state.version||H.isBatchedMesh&&Ae.batching===!1||!H.isBatchedMesh&&Ae.batching===!0||H.isBatchedMesh&&Ae.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ae.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ae.instancing===!1||!H.isInstancedMesh&&Ae.instancing===!0||H.isSkinnedMesh&&Ae.skinning===!1||!H.isSkinnedMesh&&Ae.skinning===!0||H.isInstancedMesh&&Ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ae.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ae.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ae.instancingMorph===!1&&H.morphTexture!==null||Ae.envMap!==Le||G.fog===!0&&Ae.fog!==pe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==Ke||Ae.morphTargets!==we||Ae.morphNormals!==$e||Ae.morphColors!==Et||Ae.morphTargetsCount!==Yt||Ae.numLightProbeGrids!==pd(S.state.lightProbeGridArray)?lt=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==mt)&&(Ki=!0):(lt=!0,Ae.__version=G.version);let Jt=Ae.currentProgram;(lt===!0||Ki===!0)&&(Jt=Ki===!0?Pp(G,U,H,me,mt):cr(G,U,H),F&&G.isNodeMaterial&&F.onUpdateProgram(G,Jt,Ae));let ma=!1,wi=!1,Qi=!1,it=Jt.getUniforms(),Ot=Ae.uniforms;if(he.useProgram(Jt.program)&&(ma=!0,wi=!0,Qi=!0),G.id!==V&&(V=G.id,wi=!0),ma||$!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),it.setValue(B,"projectionMatrix",A.projectionMatrix),it.setValue(B,"viewMatrix",A.matrixWorldInverse);let Nt=it.map.cameraPosition;Nt!==void 0&&Nt.setValue(B,Nn.setFromMatrixPosition(A.matrixWorld)),St.logarithmicDepthBuffer&&it.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&it.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,wi=!0,Qi=!0)}if(Ae.needsLights&&(tn.state.sunShadowMap.length>0&&it.setValue(B,"sunShadowMap",tn.state.sunShadowMap,We),tn.state.directionalShadowMap.length>0&&it.setValue(B,"directionalShadowMap",tn.state.directionalShadowMap,We),tn.state.spotShadowMap.length>0&&it.setValue(B,"spotShadowMap",tn.state.spotShadowMap,We),tn.state.pointShadowMap.length>0&&it.setValue(B,"pointShadowMap",tn.state.pointShadowMap,We)),H.isSkinnedMesh){it.setOptional(B,H,"bindMatrix"),it.setOptional(B,H,"bindMatrixInverse");let vt=H.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),it.setValue(B,"boneTexture",vt.boneTexture,We))}H.isBatchedMesh&&(it.setOptional(B,H,"batchingTexture"),it.setValue(B,"batchingTexture",H._matricesTexture,We),it.setOptional(B,H,"batchingIdTexture"),it.setValue(B,"batchingIdTexture",H._indirectTexture,We),it.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&it.setValue(B,"batchingColorTexture",H._colorsTexture,We));let Fn=j.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&P.update(H,j,Jt),(wi||Ae.receiveShadow!==H.receiveShadow)&&(Ae.receiveShadow=H.receiveShadow,it.setValue(B,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Ot.envMapIntensity.value=U.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=N1()),wi){if(it.setValue(B,"toneMappingExposure",w.toneMappingExposure),Ae.needsLights&&Lp(Ot,Qi),pe&&G.fog===!0&&le.refreshFogUniforms(Ot,pe),le.refreshMaterialUniforms(Ot,G,de,Pe,S.state.transmissionRenderTarget[A.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let vt=M,Nt=0;for(let jn of S.state.lightProbeGridArray)jn.texture!==null&&(vt.textures[Nt]=jn.texture,vt.min[Nt]=jn.boundingBox.min,vt.max[Nt]=jn.boundingBox.max,vt.resolution[Nt]=jn.resolution,vt.intensity[Nt]=jn.intensity,Nt++);for(let jn in vt)vt[jn].length=Nt;Ot.probesSH.value=vt.textures,Ot.probesMin.value=vt.min,Ot.probesMax.value=vt.max,Ot.probesResolution.value=vt.resolution,Ot.probesIntensity.value=vt.intensity}tr.upload(B,md(Ae),Ot,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(tr.upload(B,md(Ae),Ot,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&it.setValue(B,"center",H.center),it.setValue(B,"modelViewMatrix",H.modelViewMatrix),it.setValue(B,"normalMatrix",H.normalMatrix),it.setValue(B,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let vt=G.uniformsGroups;for(let Nt=0,jn=vt.length;Nt<jn;Nt++){let _d=vt[Nt];xe.update(_d,Jt),xe.bind(_d,Jt)}}return Jt}function Lp(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Dp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,U,j){let G=Oe.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=U,Oe.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:j,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let j=Oe.get(A);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,j=0){W=A,O=U,N=j;let G=null,H=!1,pe=!1;if(A){let me=Oe.get(A);if(me.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(B.FRAMEBUFFER,me.__webglFramebuffer),ae.copy(A.viewport),oe.copy(A.scissor),Ie=A.scissorTest,he.viewport(ae),he.scissor(oe),he.setScissorTest(Ie),V=-1;return}else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(me.__hasExternalTextures)We.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(me.__boundDepthTexture!==Ge){if(Ge!==null&&Oe.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let ye=A.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);let Le=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?G=Le[U][j]:G=Le[U],H=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?G=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?G=Le[j]:G=Le,ae.copy(A.viewport),oe.copy(A.scissor),Ie=A.scissorTest}else ae.copy(Ce).multiplyScalar(de).round(),oe.copy(rt).multiplyScalar(de).round(),Ie=Fe;if(j!==0&&(G=L),he.bindFramebuffer(B.FRAMEBUFFER,G)&&he.drawBuffers(A,G),he.viewport(ae),he.scissor(oe),he.setScissorTest(Ie),H){let me=Oe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,j)}else if(pe){let me=U;for(let ye=0;ye<A.textures.length;ye++){let Le=Oe.get(A.textures[ye]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ye,Le.__webglTexture,j,me)}}else if(A!==null&&j!==0){let me=Oe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,me.__webglTexture,j)}V=-1};function xd(A){let U=Oe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=St.textureFormatReadable(A.format),U.__typeReadable=St.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,j,G,H,pe,Te,me=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),Array.isArray(ye)&&(ye=ye[0]),ye){let Le=he.getBoundFramebuffer(B.READ_FRAMEBUFFER);he.bindFramebuffer(B.READ_FRAMEBUFFER,ye);try{let Ge=A.textures[me],Ke=Ge.format,we=Ge.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);let $e=xd(Ge);if($e.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&j>=0&&j<=A.height-H&&B.readPixels(U,j,G,H,re.convert(Ke),re.convert(we),pe)}finally{he.bindFramebuffer(B.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,U,j,G,H,pe,Te,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),Array.isArray(ye)&&(ye=ye[0]),ye)if(U>=0&&U<=A.width-G&&j>=0&&j<=A.height-H){let Le=he.getBoundFramebuffer(B.READ_FRAMEBUFFER);he.bindFramebuffer(B.READ_FRAMEBUFFER,ye);let Ge=A.textures[me],Ke=Ge.format,we=Ge.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);let $e=xd(Ge);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.bufferData(B.PIXEL_PACK_BUFFER,pe.byteLength,B.STREAM_READ),B.readPixels(U,j,G,H,re.convert(Ke),re.convert(we),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(B.READ_FRAMEBUFFER,Le);let mt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Oh(B,mt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Et),B.deleteSync(mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,j=0){let G=Math.pow(2,-j),H=Math.floor(A.image.width*G),pe=Math.floor(A.image.height*G),Te=U!==null?U.x:0,me=U!==null?U.y:0;We.setTexture2D(A,0),he.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Te,me,H,pe),he.unbindTexture()},this.copyTextureToTexture=function(A,U,j=null,G=null,H=0,pe=0){let Te,me,ye,Le,Ge,Ke,we,$e,Et,mt=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(j!==null)Te=j.max.x-j.min.x,me=j.max.y-j.min.y,ye=j.isBox3?j.max.z-j.min.z:1,Le=j.min.x,Ge=j.min.y,Ke=j.isBox3?j.min.z:0;else{let it=Math.pow(2,-H);Te=Math.floor(A.width*it),me=Math.floor(A.height*it),A.isDataArrayTexture?ye=mt.depth:A.isData3DTexture?ye=Math.floor(mt.depth*it):ye=1,Le=0,Ge=0,Ke=0}G!==null?(we=G.x,$e=G.y,Et=G.z):(we=0,$e=0,Et=0);let ht=re.convert(U.format),Yt=re.convert(U.type),Ae;U.isData3DTexture?(We.setTexture3D(U,0),Ae=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),Ae=B.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),Ae=B.TEXTURE_2D),he.activeTexture(B.TEXTURE0),he.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),he.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),he.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let tn=he.getParameter(B.UNPACK_ROW_LENGTH),lt=he.getParameter(B.UNPACK_IMAGE_HEIGHT),Ki=he.getParameter(B.UNPACK_SKIP_PIXELS),Jt=he.getParameter(B.UNPACK_SKIP_ROWS),ma=he.getParameter(B.UNPACK_SKIP_IMAGES);he.pixelStorei(B.UNPACK_ROW_LENGTH,mt.width),he.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt.height),he.pixelStorei(B.UNPACK_SKIP_PIXELS,Le),he.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),he.pixelStorei(B.UNPACK_SKIP_IMAGES,Ke);let wi=A.isDataArrayTexture||A.isData3DTexture,Qi=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let it=Oe.get(A),Ot=Oe.get(U),Fn=Oe.get(it.__renderTarget),vt=Oe.get(Ot.__renderTarget);he.bindFramebuffer(B.READ_FRAMEBUFFER,Fn.__webglFramebuffer),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Nt=0;Nt<ye;Nt++)wi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,H,Ke+Nt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(U).__webglTexture,pe,Et+Nt)),B.blitFramebuffer(Le,Ge,Le+Te,Ge+me,we,$e,we+Te,$e+me,B.DEPTH_BUFFER_BIT,B.NEAREST);he.bindFramebuffer(B.READ_FRAMEBUFFER,null),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Oe.has(A)){let it=Oe.get(A),Ot=Oe.get(U);he.bindFramebuffer(B.READ_FRAMEBUFFER,z),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Fn=0;Fn<ye;Fn++)wi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,it.__webglTexture,H,Ke+Fn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,it.__webglTexture,H),Qi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.__webglTexture,pe,Et+Fn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,pe),H!==0?B.blitFramebuffer(Le,Ge,Le+Te,Ge+me,we,$e,we+Te,$e+me,B.COLOR_BUFFER_BIT,B.NEAREST):Qi?B.copyTexSubImage3D(Ae,pe,we,$e,Et+Fn,Le,Ge,Te,me):B.copyTexSubImage2D(Ae,pe,we,$e,Le,Ge,Te,me);he.bindFramebuffer(B.READ_FRAMEBUFFER,null),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Qi?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ae,pe,we,$e,Et,Te,me,ye,ht,Yt,mt.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ae,pe,we,$e,Et,mt.width,mt.height,ye,ht,mt.data):B.texSubImage3D(Ae,pe,we,$e,Et,Te,me,ye,ht,Yt,mt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,pe,we,$e,Te,me,ht,Yt,mt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,pe,we,$e,mt.width,mt.height,ht,mt.data):B.texSubImage2D(B.TEXTURE_2D,pe,we,$e,Te,me,ht,Yt,mt);he.pixelStorei(B.UNPACK_ROW_LENGTH,tn),he.pixelStorei(B.UNPACK_IMAGE_HEIGHT,lt),he.pixelStorei(B.UNPACK_SKIP_PIXELS,Ki),he.pixelStorei(B.UNPACK_SKIP_ROWS,Jt),he.pixelStorei(B.UNPACK_SKIP_IMAGES,ma),pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Ae),he.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){O=0,N=0,W=null,he.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};function El(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let g=i[u],h=0,f=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in g.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(g.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in g.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(g.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=g.index.count;else if(g.attributes.position!==void 0)d=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,g=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let d=0;d<f.count;++d)g.push(f.getX(d)+u);u+=i[h].attributes.position.count}l.setIndex(g)}for(let u in r){let g=Tf(r[u]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,g)}for(let u in a){let g=a[u][0].length;if(g!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<g;++h){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][h]);let d=Tf(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function Tf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let g=u.isInterleavedBufferAttribute?on:u.gpuType;if(s===-1&&(s=g),s!==g)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new zt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let g=l/t;for(let h=0,f=u.count;h<f;h++)for(let d=0;d<t;d++){let y=u.getComponent(h,d);o.setComponent(h+g,d,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var U1=new Float64Array(1),Fb=new Int32Array(U1.buffer);function Af(i,e){for(let t of i){let n=t.children.filter(a=>a.isMesh&&a.material.isMeshLambertMaterial&&!a.material.map&&!e.has(a));if(n.length<2)continue;let s=n.map(a=>{a.updateMatrix();let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();o.applyMatrix4(a.matrix),a.material.flatShading&&o.computeVertexNormals();let l=o.attributes.position.count,c=new Float32Array(l*3);for(let u=0;u<l;u++)a.material.color.toArray(c,3*u);return o.setAttribute("color",new zt(c,3)),o.deleteAttribute("uv"),o}),r=El(s);r&&(t.remove(...n),t.add(new ke(r,new st({vertexColors:!0})))),s.forEach(a=>a.dispose())}}function Ef(i,e){let t=o=>{let l=Math.max(0,Math.min(1,o));return l*l*(3-2*l)},n=(o,l)=>t((i-o)/.65)*t((l-i)/.85),s=n(.22,2.85),r=n(3.2,5.6),a=n(1,2.15)-.34*n(2,2.8);switch(e){case"operator":return[s*1.04+r*.32,1.76,.03,-.21*s,.12*a];case"miner":return[s*.68+r*.44,.65,-.33,.26*r,.28*a];case"rail":return[s*.5+r*.71,1.12,.32,-.34*r,.16*a];case"shore":return[r*.57,.58,-.16,.54*s,.19*s];default:return[s*.74+r*.23,1.29,.35,.15*r,.11*a]}}var wl=[[-3,5],[-6,-4],[6,-4],[4,4],[-4,-7],[0,-3],[0,8]];function wf(i,e){let t=i-210;return Math.abs(t)<8.7&&Math.abs(e)<8.7&&!(Math.abs(t)<2.78&&Math.abs(e)<2.78)&&!wl.some(([n,s])=>Math.abs(t-n)<.7&&Math.abs(e-s)<.68)}function Cf(i,e,t,n,s,r,a,o){let u=(b,M,E,S,x,_,R)=>e(210+b,M,E,S,x,_,R);for(let b=-8;b<=8;b+=2){for(let M=-8;M<=8;M+=2)Math.abs(b)<3&&Math.abs(M)<3||u(b,-.09,M,2,.18,2,a);for(let M of[-1,1])u(b,1,M*9,2,2,.25,r),u(M*9,1,b,.25,2,2,r),u(b,2.1,M*9,2,.08,.28,3162442),u(M*9,2.1,b,.28,.08,2,3162442)}let g=u(0,-.17,0,6,.12,6,o);for(let b of[-1,1])u(b*2.9,-.85,0,.2,1.7,6,r),u(0,-.85,b*2.9,6,1.7,.2,r);for(let b of[-1,1]){u(b*2.7,-.08,0,.62,.16,6,a),u(0,-.08,b*2.7,6,.16,.62,a);for(let M of[-2.4,0,2.4])u(b*2.4,.51,M,.085,1.04,.085,8601128),u(M,.51,b*2.4,.085,1.04,.085,8601128);for(let M of[.5,1.02])u(b*2.4,M,0,.079,.063,4.9,3162442),u(0,M,b*2.4,4.9,.063,.079,3162442);for(let M=-5;M<=5;M++){let E=3+Math.abs(Math.sin(M*17+b))*6,S=new ke(new Fi(5,E,5),new Wt({color:1383979}));S.position.set(210+M*3,E*.5,b*13),i.add(S)}u(6*b,.63,-4,1.05,1.26,.94,3162442),u(6*b,1.43,-4,1.04,.58,.68,8601128),u(6*b,2.57,-4,2.68,.17,2.55,3162442),t(210+6*b,2.3,-2.91,2,.45,b<0?"OESTE  /  A":"ESTE  /  B",b<0?"#16525e":"#8c341d");for(let M of[-1,1])u(6*b+M,1.26,-5,.102,2.53,.1,3162442),e(210+6*b+M*.27,1.5,-3.641,.17,.1,.041,b<0?9367039:16748621,i,!0);for(let M=-1;M<2;M++)u(b*7.9,.21,2.8+M*.35,.27,.39,8,3162442);n([[210+b*6,2.61,-4],[210+b*4,2.99,-5],[210,4.92,-8]],1117715,.045)}u(-3,1,5,1.24,2,.18,3162442),t(207,1.59,5.13,1.16,.41,"COTA  404"),t(207,1.04,5.13,1.14,.28,"A   /   B","#b9ac84","#241d18"),u(-4,.85,-7,1.26,1.7,.76,8601128),t(206,1.42,-6.59,1.21,.38,"REPETIDOR");for(let b=0;b<3;b++)s(205.64+b*.36,.96,-6.6,.128,13604939);u(0,.92,-3,1,1.84,.49,3162442),s(210,1.23,-3.28,.315,8601128),t(210,1.72,-3.3,.96,.26,"DESAG\xDCE").rotation.y=Math.PI,u(0,1.52,8.52,2.7,3.04,.7,r),u(0,1.19,8.1,1.6,2.38,.16,3162442),t(210,2.63,8.04,1.69,.45,"CONTROL","#183d33").rotation.y=Math.PI,t(210,1.45,7.99,.5,.5,"\u25B2","#1f694f").rotation.y=Math.PI;for(let b=0;b<9;b++){let M=b*.83+.42;for(let E of[-1,1])u(E*.45,M,-8,.083,.9,.09,8601128),u(0,M,-8,.065,1.23,.07,3162442).rotation.z=E*.82}let h=new Ue;i.add(h),h.position.x=210;let f=e(0,7.7,-8,.32,.4,.32,16464930,h,!0),d=new Float32Array(400*6),y=new wt,p=new zt(d,3);y.setAttribute("position",p);let m=new Pr(y,new Ys({color:10997732,transparent:!0,opacity:.38}));m.frustumCulled=!1,h.add(m);let v=new Ue;h.add(v);for(let b=-2;b<=2;b++){let M=new ke(new rn(.2,1),new st({color:12101517}));M.position.set(b*.53,0,.46*Math.sin(b*4)),v.add(M);for(let E of[-1,1])e(b*.53+E*.074,.026,M.position.z-.17,.04,.021,.015,2299675,v)}return(b,M,E)=>{if(h.visible=b>=29,!!h.visible){f.material.color.setHex(Math.sin(M*2)>.4?16730408:8527641),o.offset.y=M*.043,m.visible=E!==!1,g.position.y=E?-1.5:E===!1?-.07:-.17,v.visible=b>=34&&!E,v.position.y=.046+.095*Math.sin(M*2);for(let S=0;S<400;S++){let x=S*41.637%18-9,_=S*73.836%18-9,R=6-(M*6.8+S*1.738)%6,w=S*6;d[w]=x,d[w+1]=R,d[w+2]=_,d[w+3]=x+.048,d[w+4]=R-.22,d[w+5]=_}p.needsUpdate=!0}}}var Cl=[{stage:0,x:0,z:4.8,title:"El turno de noche",location:"Control"},{stage:7,x:20,z:4.8,title:"El parte de bajas",location:"Bombas"},{stage:13,x:40,z:4.8,title:"Nueve minutos",location:"Dormitorio"},{stage:9,x:20,z:-4.38,title:"La prueba",location:"Archivo"},{stage:19,x:70,z:6,title:"El tren de las seis",location:"And\xE9n 2"},{stage:22,x:110,z:5,title:"Bajo la pasarela",location:"Drenaje"},{stage:25,x:160,z:5,title:"La \xFAltima operadora",location:"Planta 0"},{stage:29,x:210,z:7,title:"El patio de la lluvia",location:"Dep\xF3sito"},{stage:12,x:0,z:4.8,title:"La llamada",location:"Control"}],Nu=[{shot:"prologueMine",title:"9 de abril de 1998",body:`En la galer\xEDa hay un tel\xE9fono para pedir auxilio. Cuando cedi\xF3 el techo, alguien lo descolg\xF3.

En la grabaci\xF3n se oye a un hombre pedirle a otro que deje de contar.`},{shot:"prologueWard",title:"Seis meses despu\xE9s",body:`J\xFAlia te cose el nombre en el interior del pijama. Le preguntas por qu\xE9 hace falta, si eres el \xFAnico paciente.

\u2014Porque ayer te lo quitaste y segu\xEDas dentro.`},{shot:"prologueCall",title:"Vallfosca   /   03:16",body:`El tel\xE9fono rojo lleva seis meses sin cable. En un minuto va a sonar.

Esta vez has dejado una nota junto al auricular. \xABPau, cuando te pregunten cu\xE1ntos bajasteis, mira primero qui\xE9n est\xE1 a tu lado\xBB.`}],F1=[[0,1,2,3,4,5,6],[7,8],[13,14,15,16,17,18],[9,10,11],[19,20,21],[22,23,24],[25,26,27,28],[29,30,31,32,33,34,35],[12]],O1=new Map(F1.flatMap((i,e)=>i.map(t=>[t,e])));function Rf(i){return O1.get(i)}var If=["Rendimiento","Cl\xE1sico","Detalle"],B1=[.7,1,1.4,1.8],Uu=[.1,.16,.24,.32],Ct={profile:1,sensitivity:1,dead:1,inverted:0,still:0};try{let i=JSON.parse(localStorage.getItem("tls404.video")||"{}");for(let e of Object.keys(Ct)){let t=i[e],n=e==="profile"?3:e==="inverted"||e==="still"?2:4;Number.isInteger(t)&&t>=0&&t<n&&(Ct[e]=t)}}catch{}function Si(i){let e=document.getElementById("notice");e.textContent=i,setTimeout(()=>{e.textContent===i&&(e.textContent="")},5500)}function Lf(i,e){Ct[i]=(Ct[i]+1)%e;try{localStorage.setItem("tls404.video",JSON.stringify(Ct))}catch{Si("No se han podido guardar las preferencias.")}window.dispatchEvent(new Event("resize"))}var Rl=()=>Ct.inverted?-1:1,Wi=()=>B1[Ct.sensitivity];function Df(i,e){let t=i?.axes[e]||0;return Math.abs(t)>Uu[Ct.dead]?t:0}function Pf(i){document.exitPointerLock?.(),document.body.innerHTML="<main><small>VALLFOSCA / DIAGN\xD3STICO</small><h2>"+i+'</h2><p>El juego necesita WebGL 2. Comprueba la aceleraci\xF3n gr\xE1fica del navegador y rein\xEDcialo. Si persiste, prueba otro navegador compatible. Las partidas locales se conservan en este navegador.</p><div><button>Reintentar</button><a style="color:#ffbfa2" href="./comprobar.html">Diagn\xF3stico</a></div></main>',document.querySelector("button").onclick=()=>location.reload()}function Nf(){let i=new Er,e=new Vt(68,1,.04,36),t;try{t=new Sl({antialias:!1,powerPreference:"high-performance"})}catch(s){throw Pf("WebGL 2 no est\xE1 disponible"),s}document.body.prepend(t.domElement),t.domElement.addEventListener("webglcontextlost",()=>Pf("Se perdi\xF3 la conexi\xF3n con la GPU"));function n(){let s=[240,320,480][Ct.profile];e.aspect=innerWidth/Math.max(1,innerHeight),e.updateProjectionMatrix(),t.setSize(Math.max(1,Math.round(s*e.aspect)),s,!1),t.shadowMap.enabled=Ct.profile!==0}return addEventListener("resize",n),n(),{scene:i,cam:e,r:t}}async function Fu(){try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():Si("Pantalla completa no disponible. Prueba A\xF1adir a pantalla de inicio.")}catch{Si("El navegador no ha permitido cambiar a pantalla completa.")}}var sr="tls404.2",Uf=sr+".previous";function z1(i){if(!Array.isArray(i)||i.length<6||!i.slice(0,5).every(Number.isFinite)||!Number.isInteger(i[0])||i[0]<0||i[0]>35)return!1;let e=i[8];return e?typeof e.full!="boolean"||!Number.isFinite(e.elapsed)||!e.entries||typeof e.entries!="object"?!1:Object.values(e.entries).every(t=>t&&Array.isArray(t.history)&&t.history.length>0&&t.history.every(n=>typeof n=="string")&&[t.read,t.order].every(n=>Array.isArray(n)&&n.every(s=>Number.isInteger(s)&&s>=0&&s<4))):i.length<9}function Pl(i){try{let e=JSON.parse(i||"null");return z1(e)?e:null}catch{return null}}function Il(i=!1){try{return!i&&Pl(localStorage.getItem(sr))||Pl(localStorage.getItem(Uf))}catch{return null}}function Ou(i,e=!1){try{let t=localStorage.getItem(sr),n=Pl(t);n&&(e||n[0]!==i[0])&&localStorage.setItem(Uf,t),localStorage.setItem(sr,JSON.stringify(i))}catch{Si("No se pudo guardar. Comprueba el espacio y los permisos del navegador.")}}function Ff(){let i=Il(!0);return i&&Ou(i,!0),i}var k1=sr+".replay";function Of(i){return i===void 0?k1:sr+".chapter."+i}function Bu(i){try{return Pl(localStorage.getItem(Of(i)))}catch{return null}}function zu(i,e){try{localStorage.setItem(Of(e),JSON.stringify(i))}catch{Si("No hay espacio para guardar el cap\xEDtulo. La partida principal est\xE1 intacta.")}}function zf(i,e,t,n,s,r,a){let u=(p,m,v,b,M,E,S)=>e(160+p,m,v,b,M,E,S);for(let p=6;p>=-20;p-=2){u(0,-.08,p,6,.16,2,p<-9?a:s),u(0,3.54,p,6,.14,2,2169889);for(let m of[-1,1])u(m*3,1.77,p,.14,3.54,2,r),u(m*2.88,.64,p,.12,1.28,2,s),u(m*2.76,1.31,p,.14,.08,2,11832401),u(m*2.73,2.8,p,.16,.13,2,5977127);p%6===0&&(u(0,3.21,p,.03,.64,.03,2169889),u(0,2.94,p,.74,.15,.46,5977127),e(160,2.84,p,.58,.06,.33,16766609,i,!0))}for(let p of[7,-3,-9,-15,-21]){for(let m of[-1,1])u(m*2,1.74,p,2,3.5,.18,s),u(m,1.4,p,.1,2.8,.22,11832401);u(0,3.03,p,2.1,1,.21,5977127),p===7||p===-21?u(0,1.3,p,2,2.6,.19,2169889):t(160,2.87,p+.13,1.82,.45,p===-3?"TELEFONISTAS":p===-9?"ENLACES":"ASCENSOR","#153331")}u(-1.48,1.25,-.17,1.36,2.5,.31,5977127),t(158.52,1.97,.018,1.13,.37,"T. VIDAL","#251f1e"),t(158.52,1.52,.018,1.13,.39,"1929 \u2013 1972","#ddd1ab","#261f1d");for(let p=0;p<5;p++)u(-1.91+.215*p,1.08,.04,.055,.064,.13,11832401);u(-1.46,.92,.19,1.31,.064,.47,5977127);let g=new ke(new Kt(.098,.063,.18,12),new st({color:12297866}));g.position.set(158.93,1.039,.23),i.add(g);let h=new ke(new hn(.084,12),new Wt({color:4793625}));h.position.set(158.93,1.13,.23),h.rotation.x=-Math.PI/2,i.add(h),n([[158.59,1.09,.065],[158.53,.76,.53],[158.66,.036,.75],[159.28,.031,.66],[159.48,.028,-.22],[159.94,.027,-1.62],[160.05,.025,-3.3],[160.89,.025,-4.36],[161.45,.025,-5.75],[162.12,.032,-6.14],[162.31,1.27,-6.49]],11615265,.028);for(let p=0;p<4;p++){let m=-4.05-p*1.28;u(-2.31,.45,m,.88,.88,1.1,5977127),u(-2.31,1.31,m,.72,.86,1.08,Bf);for(let v=0;v<4;v++)u(-1.93,1.13+v*.15,m,.05,.083,.9,2169889);n([[-1.95,1.72,m],[-1.69,2.27,m+.27],[-2.63,2.82,m+.4]].map(([v,b,M])=>[160+v,b,M]),2169889,.026)}u(2.33,.5,-6,1,1,3.7,s),u(2.31,1.23,-6.49,.62,.48,.62,2169889);let f=new Ue;i.add(f),f.position.set(161.37,0,-6);for(let p of[-.21,.21])for(let m of[-.21,.21])e(p,.24,m,.038,.48,.038,5977127,f);e(0,.49,0,.56,.091,.55,6957628,f),e(0,.83,-.25,.53,.67,.07,s,f);for(let p of[-1,1])e(p*.12,.59,0,.09,.13,.16,2169889,f);n([[-.12,.62,0],[0,.65,-.18],[.12,.62,0]],2169889,.022,f),u(-1.34,.94,-12.33,1.66,1.89,.5,5977127),u(-1.34,.86,-11.98,1.77,.13,.82,s),t(158.66,2.11,-12.11,1.34,.37,"L\xCDNEA  0");let d=new Ue;i.add(d);let y=[];for(let p=0;p<8;p++){let m=158.04+p*.177;for(let v=0;v<4;v++)e(m,1.11+v*.15,-12.034,.105,.093,.08,11832401);y.push(e(m,1.74,-12.025,.084,.085,.064,16757576,d,!0)),n([[m,1.14,-11.96],[m,.79,-11.43],[m+.09,.49-p%3*.1,-11.5],[m+.11,1.46,-11.96]],p%2?9517608:2169889,.022)}for(let p=0;p<7;p++){u(2.1,.26+p*.47,-12.13,1.15,.078,4.36,5977127);for(let m=0;m<8;m++)u(2.09,.49+p*.47,-10.3-m*.51,1.04,.34,.45,(p+m)%3?9007442:6115390)}for(let p=0;p<2;p++)u(p-.5,1.3,-20.71,.97,2.6,.11,Bf);return t(160,2.89,-20.55,1.8,.44,"CONTROL"),u(.9,1.26,-19.35,.43,1.96,.29,5977127),t(160.9,1.5,-19.16,.33,.32,"\u25B2","#164332"),(p,m,v)=>{f.visible=p===28||p===27&&v>0,d.visible=p>=25,d.visible&&y.forEach((b,M)=>b.visible=p===28||M<v*2||M===Math.floor(m*3)%8)}}var Bf=3625040;function Ln(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=814;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}function r(o,l,c,u,g){t.fillStyle=g,t.fillRect(Math.floor(o),Math.floor(l),Math.ceil(c),Math.ceil(u))}if(r(0,0,128,128,{tread:"#545758",seep:"#58534e",water:"#133236",shell:"#a4836b",wood:"#80543c",ceramic:"#84928b",slate:"#4a3836"}[i]),i==="wood"){for(let o=0;o<320;o++)r(s()*128,s()*128,s()*50,s()*2,o%2?"#39181044":"#dca56644");for(let o=0;o<128;o+=32){r(0,o,128,2,"#231c1b"),r(0,o+2,128,1,"#ac7553");for(let l of[4,121])r(l,o+6,3,3,"#211b1b")}}if(i==="ceramic")for(let o=0;o<128;o+=32)for(let l=0;l<128;l+=32)r(o,l,31,31,s()>.5?"#26555933":"#ddceaa22"),r(o,l,32,1,"#303836"),r(o,l,1,32,"#303836"),r(o+1,l+1,30,1,"#d7caa8"),r(o+1,l+1,1,30,"#c7c5ad");if(i==="slate")for(let o=0;o<26;o++){let l=0,c=s()*128;for(let u=0;u<64;u++)r(l,c,3,3,"#24151677"),r(l,c-1,3,1,"#b17f5866"),l+=2,c+=Math.sin(o)*.45+s()*2-1}if(i==="tread"){for(let o=0;o<128;o+=8)for(let l=0;l<128;l+=8)for(let c=0;c<5;c++){let u=l+1+((l+o)/8%2?c:4-c);r(u,o+c+2,2,2,"#262225"),r(u,o+c+1,2,1,"#96897b")}for(let o of[0,64]){r(o,0,2,128,"#241e1b"),r(o,0,64,2,"#261e20");for(let l of[5,57])for(let c of[5,120])r(o+l-2,c-2,5,5,"#352623"),r(o+l-1,c-1,3,3,"#ae8662")}}if(i==="seep"){for(let o=0;o<128;o+=16){r(0,o,128,1,"#2e2927"),r(0,o+1,128,1,"#776957");for(let l=o/16%2*16;l<128;l+=32)r(l,o,1,16,"#342b26")}for(let o=0;o<64;o++){let l=s()*128,c=s()*48;r(l,c,s()*7,s()*84,"#14231e42"),r(l,c,1,s()*62,"#19131a52")}for(let o=0;o<270;o++)r(s()*128,128-s()**3*40,s()*10,s()*8,"#16251866")}if(i==="shell")for(let o=0;o<24;o++){let l=s()*128,c=s()*128;for(let u=0;u<40;u++)r(l,c,2,2,"#5b172553"),l+=s()*4-2,c+=s()*2}if(i==="water")for(let o=0;o<330;o++)r(s()*128,s()*128,s()*15,1,o%3?"#07151b8c":"#44827e6a");else for(let o=0;o<300;o++)r(s()*128,s()*128,s()*4,s()*4,o%2?"#9b3b1636":"#2510193b");for(let o=0;o<4800;o++)r(s()*128,s()*128,1,1,o%2?"#fff1":"#0002");let a=new Ui(e);return a.colorSpace=Bt,a.magFilter=dt,a.minFilter=jr,a.wrapS=a.wrapT=zs,a}function kf(i,e,t,n,s){let l=new Ue;i.add(l);for(let f of[-50,-56,-62])e(f,-.11,0,5,.2,4,s),e(f,1,-1.7,5,2,.1,2301473);function c(f,d,y,p,m,v,b){let M=t(f,.053,d,y,p,m,v,b),E=M.material.map.image,S=E.getContext("2d");return S.fillStyle=v,S.fillRect(0,0,128,128),m==="03:16"?(S.strokeStyle=b,S.lineWidth=3.5,S.lineCap="round",S.beginPath(),S.ellipse(20,66,8,28,.04,0,2*Math.PI),S.moveTo(35,44),S.quadraticCurveTo(58,18,41,63),S.quadraticCurveTo(58,58,39,94),S.lineTo(34,90),S.moveTo(60,55),S.lineTo(60,58),S.moveTo(59,79),S.lineTo(59,82),S.moveTo(71,56),S.lineTo(82,36),S.lineTo(78,93),S.moveTo(111,35),S.quadraticCurveTo(94,42,96,80),S.bezierCurveTo(96,107,117,90,110,66),S.quadraticCurveTo(105,54,96,75),S.stroke()):(S.fillStyle=b,S.font="bold 77px monospace",S.textAlign="center",S.fillText(m,64,90,120)),M.material.map.needsUpdate=!0,M.rotation.x=-Math.PI/2,M}e(-50,.01,0,1.56,.055,1.04,2442824),e(-50,.032,0,1.48,.018,.96,15125654);for(let f=0;f<11;f++)e(-50.37,.043,-.39+f*.078,.65,.002,.006,10059104);e(-50,.044,0,.022,.005,.96,7955536),c(-49.64,-.25,.62,.18,"SERRA, P.","#e6cc96","#453128"),c(-49.64,.01,.58,.29,"03:16","#e6cc96","#8b281c");for(let f of[-1,1])n(-50,.074,.28*f,.09,5797236).rotation.y=Math.PI/2;let u=e(-50.3,.085,0,.056,.055,.83,10824473,l);u.rotation.y=-.36,e(-56,.08,0,1.46,.16,.9,5797236),e(-56,.167,0,1.37,.02,.81,2694682),e(-56,.181,0,1.31,.023,.75,10184250);for(let f=0;f<5;f++){let d=new ke(new rn(.049,0),new st({color:f%2?7500858:5660708}));d.position.set(-56.58+f%3*.156,.217,-.14+Math.floor(f/3)*.204+.051*Math.sin(f)),l.add(d)}e(-55.72,.224,0,.61,.05,.69,15125654);let g=c(-55.72,0,.54,.26,"03:16","#e6cc96","#402520");g.position.y=.257,e(-62,.011,0,1.49,.044,.76,15125654),c(-62.19,-.18,.88,.17,"VALLFOSCA","#e6cc96","#302420"),c(-62.19,.075,.65,.31,"03:16","#e6cc96","#8b271c");for(let f=0;f<10;f++)e(-61.65,.04,-.35+f*.077,.01,.008,.039,2694682);for(let f=0;f<4;f++){let d=new ke(new hn(.051,10),new Wt({color:2694682}));d.rotation.x=-Math.PI/2,d.position.set(-61.48,.041,-.23+.15*f),l.add(d)}let h=new Ue;return l.add(h),h.position.set(-60.98,.086,.165),e(-.23,0,0,.55,.09,.11,5797236,h),e(-.48,-.045,0,.065,.09,.078,2694682,h),e(.14,0,0,.37,.11,.14,7350036,h),(f,d,y)=>{if(l.visible=["register","tin","returnTicket"].includes(f),!l.visible)return;let p=y?1.55:d;u.position.x=-50.35+.18*Math.min(1,p/3),h.rotation.z=-.42*(1-Math.min(1,p/1.6))}}var ku=[{title:"J\xFAlia   /   El libro de guardia",question:`J\xFAlia abre el libro por la p\xE1gina de tu ingreso.

\u2014Tu madre me llam\xF3 para saber si hab\xEDas sufrido. Ten\xEDa la olla al fuego. O\xEDa la tapa dando saltos mientras yo buscaba una manera de decirle que s\xED.

Pasa el dedo por una hora escrita a l\xE1piz rojo.

\u2014Le regal\xE9 un minuto, Pau. Le dije que a las tres y diecis\xE9is ya estabas dormido. Desde entonces me llama cada noche para que le cuente ese minuto.`,labels:["Pedirle que conteste","Pedirle que descanse"],after:["J\xFAlia se lleva el tel\xE9fono a casa. La primera noche tu madre le pregunta qu\xE9 ha cenado.","J\xFAlia duerme ocho horas seguidas. Al despertar encuentra una receta de caldo en el contestador."]},{title:"Miquel   /   La fiambrera",question:`Miquel levanta la tapa. Debajo del pur\xE9 quedan cinco guisantes. En la servilleta, una hora escrita con l\xE1piz rojo.

\u2014Laia me pregunt\xF3 una vez qu\xE9 hac\xEDa yo cuando se quedaba dormida. Le dije que le calentaba el lado fr\xEDo de la cama con la mano. Desde entonces me deja un hueco.

Te ofrece la servilleta. El papel est\xE1 caliente.

\u2014Si subes antes que yo, \xBFpuedes llev\xE1rsela?`,labels:["Guardarla para Laia","Dejarla con Miquel"],after:["Laia dobla la servilleta y la mete bajo la almohada. Esa noche duerme atravesada, como antes.","Miquel envuelve en la servilleta los cinco guisantes. Por la ma\xF1ana han echado ra\xEDces."]},{title:"Ferran   /   La vuelta",question:`Ferran busca el billete de vuelta en el forro de su gorra.

\u2014Mi mujer me arreglaba los bolsillos. Cuando muri\xF3, tard\xE9 tres meses en darme cuenta de que llevaba los dos cosidos por dentro.

Las cuatro perforaciones tienen el tama\xF1o de las marcas de su mano. En el anverso lees las tres y diecis\xE9is. Al dorso, con la letra de tu madre, \xABD\xE9jelo dormir hasta la siguiente\xBB.

\u2014Ya hemos dado toda la vuelta, Pau. \xBFQu\xE9 hago?`,labels:["Picar el billete","Dejar dormir al pasajero"],after:["Ferran abre la mano. Esta vez caen cinco c\xEDrculos de papel.","En el \xFAltimo coche hay una luz encendida. Ferran lee junto al ni\xF1o hasta que amanece."]}];function G1(){let i=5;return{reset(e){i=Math.min(6,e+4.5)},get position(){return i},advance(e,t){return i-=Math.max(0,e)*1.95,i-t<.84}}}function Gf(i,e,t,n,s,r){let a=i.createPanner();a.panningModel="HRTF",a.refDistance=2,a.positionX.value=t*Math.cos(s)-n*Math.sin(s),a.positionZ.value=t*Math.sin(s)+n*Math.cos(s);let o=i.createBufferSource(),l=i.createBiquadFilter(),c=i.createGain(),u=i.createBuffer(1,Math.floor(i.sampleRate*.36),i.sampleRate),g=u.getChannelData(0);for(let f=0;f<g.length;f++)g[f]=Math.random()*2-1;o.buffer=u,l.type="bandpass",l.frequency.value=r?1450:260,l.Q.value=r?6:1;let h=i.currentTime;c.gain.setValueAtTime(.001,h),c.gain.exponentialRampToValueAtTime(3,h+.02),c.gain.exponentialRampToValueAtTime(.001,h+.35),o.connect(l).connect(c).connect(a).connect(e),o.onended=()=>a.disconnect(),o.start(h)}function Vf(i,e,t,n,s){let r=Ln("tread"),a=Ln("seep"),o=Ln("water"),l=Ln("shell"),c=10302495,u=4405305,g=13285018,h=(O,N,W,V,$,ae,oe)=>e(110+O,N,W,V,$,ae,oe);for(let O=6;O>=-26;O-=2){h(0,-.08,O,3.2,.16,2,r),h(0,-.5,O,6,.12,2,o),h(0,3.75,O,6,.25,2,s);for(let N of[-1,1])h(N*3,1.58,O,.18,4.2,2,a),h(N*1.52,.46,O,.066,.98,.066,u),h(N*1.52,.94,O,.08,.08,2,12946245),h(N*2.7,1.44,O,.31,.31,2,c),h(N*1.35,.012,O,.058,.022,2,g),O%4===0&&(h(N*2.41,1.61,O,.24,4,.21,s),h(N*1.92,3.05,O,.2,1.59,.23,u).rotation.z=-N*.78,e(110+N*1.5,2.77,O,.2,.39,.2,N===1?16362071:9890785,i,!0))}h(0,1.6,7,6,4,.23,s),h(0,1.6,-27,6,4,.23,s),h(-1.28,1,0,.43,2,.34,s);let f=n(108.78,1.32,.24,.372,c);for(let O=0;O<3;O++)e(0,0,0,.065,.75,.057,c,f).rotation.z=O*Math.PI/3;t(108.8,2,.18,1.25,.36,"PURGA  04"),t(110,2.91,-17.91,2.65,.53,"CIERRE   /   B3","#04443a");for(let O of[-1,1]){e(110+O*1.03,1.37,-17.74,.092,2.52,.07,6881233,i,!0);for(let N of[-5,-9,-13,-16])for(let W of[-1,1]){let V=e(110+O*1.13,.027,N,.063,.02,.46,8978382,i,!0);V.position.x+=W*.12,V.rotation.y=W*.58}}for(let O of[-1,1])h(1.95*O,1.53,-18,2.05,3.9,.45,s);let d=new Ue;i.add(d);for(let O=-5;O<=5;O++)e(O*.18,1.36,0,.11,2.78,.11,u,d);e(0,1.39,.08,1.86,.19,.09,c,d),d.position.set(110,0,-18),h(.89,.99,-17.46,.42,1.98,.44,c),t(110.89,1.47,-17.21,.38,.35,"\u25BC","#b02f14"),t(110,1.7,-26.85,2.55,.76,"CONTROL"),h(0,.84,-25.5,1.33,1.68,.64,s),t(110,1.38,-25.15,.88,.38,"SUBIR");let y=new Ue;i.add(y);let p=[],m=[],v=[],b=new Ue;i.add(b),b.position.set(109.72,.69,-18),e(0,0,0,.135,.14,1.45,8209977,b);let M=n(0,0,-.36,.119,16170066,b);for(let O of[-1,1])e(O*.061,0,-.74,.07,.07,.35,g,b).rotation.y=-O*.32;let E=[-2,-8,-14,-21].map((O,N)=>{let W=110+(N%2?2:-2),V=e(W,2,O,.031,.15,.031,8697778,new Ue,!0);i.add(V.parent);let $=n(W,-.426,O,.15,8964287);return $.rotation.x=Math.PI/2,{drop:V,ripple:$}});function S(O,N,W,V,$,ae,oe,Ie){let J=new ke(new rn(1,0),new st({color:Ie,flatShading:!0}));return J.position.set(N,W,V),J.scale.set($,ae,oe),O.add(J),J}for(let O=0;O<8;O++){m.push(S(y,0,.89+.18*Math.sin(O*.62),O*.265,.47-O*.036,.48-O*.033,.38,O%2?7418409:4596521));for(let N of[-1,1]){let W=new Ue;y.add(W),W.position.set(0,.84,O*.265),e(N*.48,.18,0,.99,.102,.127,g,W).rotation.z=N*.48;let V=new Ue;W.add(V),V.position.set(N*.91,.41,0),e(N*.06,-.63,0,.108,1.29,.094,9326914,V).rotation.z=N*.096,e(N*.12,-1.23,-.063,.09,.075,.22,g,V);let $=n(N*.06,-.63,0,.088,16170066,V);$.rotation.x=Math.PI/2,$.rotation.y=N*.19,p.push({joint:W,knee:V,s:N,i:O})}}let x=S(y,0,1,-.28,.47,.59,.42,16772832);x.material.map=l,S(y,0,.9,-.54,.29,.41,.19,2166553);for(let O=0;O<2;O++){let N=O?13:19;for(let W=0;W<N;W++){let V=(W+O*.5)*2*Math.PI/N+.044*Math.sin(W*17),$=(O?.063:.115)+.046*Math.sin(1+W*8),ae=new ke(new Fi(O?.018:.034,$,4),new st({color:O?10113346:g,flatShading:!0}));y.add(ae),ae.rotation.z=V+Math.PI/2+.18*Math.cos(W*2.7),v.push({tooth:ae,a:V,row:O})}}for(let O of[-1,1]){S(y,O*.145,1.26,-.553,.11,.08,.059,2691610);for(let N=0;N<3;N++)S(y,O*(.108+.046*N),1.275-.021*N,-.609,.024,.021,.017,15704914).material.emissive.setHex(11754517);for(let N=0;N<3;N++){let W=new ke(new Fi(.047,.44-N*.058,5),new st({color:6762794}));y.add(W),W.position.set(O*(.29+.045*N),1.28-N*.119,-.37),W.rotation.z=-O*(.55+N*.42)}}let _=[-1,1].map(O=>{let N=new Ue;i.add(N);for(let W=0;W<6;W++)S(N,0,.1*Math.sin(W),W*.17,.14,.13,.16,11301984);return e(0,.065,-.14,.11,.033,.036,16768909,N,!0),N}),R=G1(),w=!1,I=0,F=0,L=1,z=-1,q;return(O,N,W,V,$,ae,oe,Ie,J,ue,be)=>{let Pe=N>=22&&N<=24,de=V&&J==="shutter",Ve=V&&J==="purge",_t=be?1.55:ue;if(de||(w=!1),de&&!w&&_t>=.76&&(w=!0,Ie(0,-1,0,!0)),b.visible=de||N===24,E.forEach(({drop:Fe,ripple:Ne})=>{Fe.visible=Ne.visible=Pe}),y.visible=Pe&&N!==24,_.forEach(Fe=>Fe.visible=Pe),(N!==z||O!==q)&&(R.reset(ae),I=F=0,z=N,q=O),!Pe)return!1;V||(I+=W,F-=W);let Ce=I+((de||Ve)&&!be?_t:0);o.offset.y=Ce*.055,E.forEach(({drop:Fe,ripple:Ne},ut)=>{let tt=(Ce*.73+ut*.319)%1;Fe.position.y=3.12-3.57*Math.min(1,tt/.68)**2,Ne.scale.setScalar(Math.max(.001,(tt-.68)*5))}),f.rotation.z=N===22?Ve?1.55*Math.min(1,_t*.85):0:1.55,d.position.y=de?2.96*(1-Math.min(1,_t/.76)**2):N===23?2.96:0,b.rotation.x=.07*Math.sin(Ce*4),M.rotation.y=.23*Math.sin(Ce*5),M.position.z=-.42+.07*Math.sin(Ce*3),y.rotation.y=N===22?Math.PI:0,y.position.set(110+.19*Math.sin(I*3),.065*Math.sin(I*6),N===22?Ve?-5.3:-5.3+.68*Math.sin(I):de?-16.59:R.position);let rt=Ce*(N===23?8.2:3.2);m.forEach((Fe,Ne)=>Fe.position.x=.074*Math.sin(rt-Ne*.79));for(let{joint:Fe,knee:Ne,s:ut,i:tt}of p){let jt=rt-tt*.79+(ut<0?Math.PI:0);Fe.position.x=m[tt].position.x,Fe.rotation.y=ut*.37*Math.cos(jt),Fe.rotation.z=ut*.13*Math.max(0,Math.sin(jt)),Ne.rotation.x=-.41*Math.max(0,Math.sin(jt))}for(let{tooth:Fe,a:Ne,row:ut}of v){let tt=(ut?.55:1)*(.87+.13*Math.sin(Ce*4+Ne*2));Fe.position.set(.205*tt*Math.cos(Ne),.91+.28*tt*Math.sin(Ne),ut?-.733:-.707)}if(_.forEach((Fe,Ne)=>{Fe.position.set(110+(Ne?1:-1)*1.96,.14+.32*Math.sin(I*2+Ne),-3-Ne*8+2*Math.cos(I*1.3+Ne)),Fe.children.slice(0,6).forEach((ut,tt)=>{ut.position.x=.09*Math.sin(Ce*5-tt*.82),ut.position.y=.12*Math.cos(Ce*5-tt*.82)}),Fe.children[6].position.copy(Fe.children[0].position),Fe.children[6].position.z=-.14}),V)return!1;if(F<=0){L*=-1;let Fe=N===23;Ie(Fe?y.position.x-$+L*.8:110+L*2.5-$,Fe?R.position-ae:-2,oe,!Fe),F=Fe?.39:1.4}return N===23&&R.advance(W,ae)}}var Ll=[{stage:5,x:1.13,z:-6.51,title:"El impermeable"},{stage:9,x:18.91,z:-7.28,title:"El retrato"},{stage:21,x:68.96,z:-13.38,title:"El and\xE9n vac\xEDo"}];function Dl(i){return Ll.flatMap(({stage:e,title:t},n)=>{let s=i.seen?.[e];if(s!=="look"&&s!=="pass")return[];let r=i.full?[i.entries[0]?.answer===1?"Colgu\xE9 el tel\xE9fono. La ni\xF1a se qued\xF3 con el auricular pegado a la oreja hasta que le dej\xF3 una marca.":"Dej\xE9 el tel\xE9fono descolgado para que la ni\xF1a pudiera o\xEDr c\xF3mo me acercaba.",i.entries[8]?.answer===1?"Mir\xE9 detr\xE1s del cristal. Alguien hab\xEDa dejado un taburete de mi altura en el lado de los que miran.":"Al sacar la foto del bolsillo se me cay\xF3 un diente de leche. En el reverso aparec\xEDa la fecha de ma\xF1ana.",i.ticket==="Pau"?"Le di el asiento al ni\xF1o. Recuerdo haberme sentado y notar que los pies ya no me llegaban al suelo.":"Le di el asiento a Miquel. Se quit\xF3 el casco para dormir y lo puso en mis rodillas."][n]:["Yo era el \xFAnico ni\xF1o en aquella planta. Sin embargo, hab\xEDa dos pares de botas bajo la cama.","Mi padre nunca me dejaba salir en las fotos del turno. Dec\xEDa que luego hab\xEDa que explicar mi edad."][n],a=(s==="look"?["Al volver la cabeza vi mis iniciales cosidas al cuello del impermeable. Mi madre siempre hac\xEDa la S del rev\xE9s.","Me volv\xED justo a tiempo de ver el fogonazo. El hombre detr\xE1s de la c\xE1mara ten\xEDa mis manos.","Mir\xE9 al ni\xF1o a los ojos. Me pidi\xF3 el billete con la voz de Ferran."]:["Segu\xED andando. Durante tres pasos me acompa\xF1\xF3 el roce de unas botas de agua que se me quedaron peque\xF1as en 1972.","Segu\xED hacia la bobina. A mi espalda, el fot\xF3grafo pidi\xF3 que el del centro dejara de llorar.","Pas\xE9 sin mirar. Desde el tren, alguien me llam\xF3 por el nombre que solo usaba mi madre."])[n];return[{stage:e,title:t,body:r+`

`+a,trust:i.trust?.[e]}]})}function Hf(i,e,t,n,s){let r=new Ue;i.add(r);let a=1446685,o=10893348;function l(m,v,b,M,E,S,x,_,R=!1){return t(v,b,M,E,S,x,_,m,R)}let c=new ke(new rn(.255,1),new st({color:o}));c.position.y=1.27,r.add(c),l(r,0,1.26,.211,.31,.31,.101,a),l(r,0,1.19,.265,.069,.009,.009,6832185);for(let m=0;m<4;m++)l(r,0,1.02-m*.14,.192+m*.031,.028,.028,.02,12624502);let u=new ke(new Kt(.166,.32,.69,8),new st({color:o,flatShading:!0}));u.position.y=.79,r.add(u);for(let m of[-1,1])l(r,.072*m,1.28,.268,.036,.014,.014,16768437,!0),l(r,.109*m,.266,0,.117,.52,.143,a),l(r,.109*m,.093,.041,.163,.18,.27,13732903),l(r,.245*m,.83,.03,.118,.5,.16,o).rotation.z=m*.21;let g=Ll.map(({x:m,z:v},b)=>{let M=new Ue;if(i.add(M),M.position.set(m,0,v),b===0)for(let E of[-1,1])l(M,E*.12,.16,0,.16,.32,.18,13732903),l(M,E*.12,.07,-.09,.16,.135,.29,13732903),l(M,E*.12,.32,0,.13,.01,.14,a);else if(b===1)for(let E=0;E<5;E++){let S=(E-2)*.24;l(M,S,1.92,-.1,.207,.28,.018,14929068),l(M,S,1.942,-.083,.177,.196,.012,2169892),E!==2&&l(M,S,1.95,-.073,.074,.11,.015,12224103),l(M,S,2.54,-.1,.008,1.12,.008,9600097)}else for(let E=0;E<10;E++)l(M,.54+Math.sin(E)*.19,.023,-E*.33,.235,.009,.129,16767912).rotation.y=E*1.6;return M}),h=new D,f=!1,d=0,y,p=-1;return(m,v,b,M)=>{(m!==y||v!==p)&&(f=!1,d=0,y=m,p=v),r.visible=!1,g.forEach((L,z)=>L.visible=v===Ll[z].stage&&!!m.seen?.[v]);let E=Ll.find(L=>L.stage===v);if(!E||b||m.seen?.[v])return"";let{x:S,z:x}=E,_=Math.hypot(e.position.x-S,e.position.z-x);e.updateMatrixWorld(),h.set(S,1.26,x).project(e);let R=Math.abs(h.x),w=h.z<1&&h.z>0&&Math.abs(h.y)<.96,I=Object.values(m.trust||{}).filter(L=>L===!1).length;if(!f&&w&&_<4.2&&R>.48&&R<.96&&(f=!0,s(116)),!f)return"";d+=M;let F=w&&R<.3;return F||!w||R>1.17||d>3-.65*I||_<.92?(f=!1,(m.seen??={})[v]=F?"look":"pass",n(),s(F?181:74),""):(r.position.set(S,0,x),r.rotation.y=Math.atan2(e.position.x-S,e.position.z-x),r.visible=!0,"periferia")}}function Wf(i,e,t,n,s){let l=new Ue;l.position.set(1.66,2.64,-1.78),i.add(l);let c=new ke(new hn(.435,32),new Wt({color:13944221}));l.add(c),s(0,0,0,.446,2366753,l);for(let v=0;v<12;v++){let b=v*Math.PI/6;e(.36*Math.sin(b),.36*Math.cos(b),.012,.025,v%3?.053:.104,.01,2366753,l,!0).rotation.z=-b}function u(v,b,M){let E=new Ue;return l.add(E),e(0,v*.4,M,.026,v,.01,b,E,!0),E}let g=u(.24,2366753,.03),h=u(.33,2366753,.045),f=u(.406,8468258,.06);e(-1.27,1.19,-6.49,.033,2.38,.033,9016199),e(-1.46,2.36,-6.49,.42,.035,.035,9016199),s(-1.57,2.28,-6.49,.072,2366753),e(-1.57,2.02,-6.49,.31,.43,.075,13944221),e(-1.57,1.94,-6.445,.27,.25,.02,7873577),t(-1.57,2.15,-6.435,.26,.098,"O NEG");let d=new Hn([[-1.57,1.8,-6.49],[-1.43,1.44,-6.47],[-1.52,1.18,-6.99],[-1.81,1.16,-7.3]].map(([v,b,M])=>new D(v,b,M)));n(d.points.map(v=>v.toArray()),10193264,.016);let y=Array.from({length:5},()=>e(0,0,0,.042,.065,.042,11741990,p(),!0));function p(){let v=new Ue;return i.add(v),v}for(let v=0;v<3;v++){let b=1.52+v*.48;e(18.5,b,-6.19,1.44,.048,.29,4665382);for(let M=0;M<10;M++){let E=17.9+M*.132;e(E,b+.22,-6.18,.117,.4,.24,[5783599,3356215,5714986][(M+v)%3]),e(E,b+.29,-6.054,.073,.15,.012,13944221),e(E,b+.097,-6.054,.047,.045,.012,2366753)}}t(18.52,3.12,-6.06,1.35,.32,"1989 \u2014 1998");let m=Array.from({length:12},(v,b)=>{let M=p();e(0,0,0,.29,.008,.38,b%3?13944221:10052691,M);for(let E=0;E<4;E++)e(0,.006,-.1+E*.043,.2,.003,.009,2366753,M);return e(.07,.006,.11,.08,.003,.045,8468258,M),M});return(v,b,M,E)=>{let S=b===12,x=197-(S?Math.floor(v):0);g.rotation.z=-x*Math.PI/360,h.rotation.z=-x*Math.PI/30,f.rotation.z=(S?1:-1)*Math.floor(v)*Math.PI/30,y.forEach((R,w)=>{let I=(w*.2+v*.34)%1;R.position.copy(d.getPoint(b>=5?1-I:I))});let _=b===11?Math.max(0,1-Math.abs(M+5.7)/6):0;return m.forEach((R,w)=>{let I=v*.66+w*2.4,F=E?0:_;R.position.set(18.24+w%3*.3+F*(.61+.56*Math.sin(I)),.936+w*.01+F*(1.12+.97*Math.sin(I*.81)),-5.56+w%2*.18+F*1.22*Math.cos(I)),R.rotation.set(F*Math.cos(I),w*.37+F*v,F*Math.sin(I))}),_}}function qf(i,e,t,n,s,r){let a=(d,y,p,m,v,b,M)=>e(70+d,y,p,m,v,b,M);for(let d=6;d>=-18;d-=2)a(0,-.12,d,5,.24,2,n);a(0,2,7,5,4,.2,s);for(let d=6;d>=-18;d-=2)a(-2.54,2,d,.2,4,2,r);a(0,2,-19,5,4,.2,s),a(2.15,.011,-6,.16,.022,26,15052354),a(4,-.92,-6,3,.18,60,s);for(let d of[3.3,4.7])a(d,-.62,-6,.095,.15,60,s);for(let d=6;d>=-18;d-=2){a(0,3.8,d,5,.15,2,s),a(0,3.6,d,5,.24,.14,6567722),a(-2.38,1,d,.1,.36,2,9318436);for(let y of[0,1])a(4,-.77,d+y,2.6,.12,.19,6567722);d%4===0&&(a(2.33,1.8,d,.16,3.6,.16,s),e(70,3.42,d,1.5,.07,.17,16766872,i,!0),t(67.59,2.21,d,2.7,.64,"VALLFOSCA","#193539","#ffebb2").rotation.y=Math.PI/2)}for(let d of[-5,-16]){for(let y=0;y<5;y++)a(-1.85+y*.11,.48,d,.09,.08,2.4,6567722);for(let y=0;y<4;y++)a(-1.96,.68+y*.126,d,.08,.102,2.4,6567722);for(let y of[-1,1])a(-1.65,.23,d+y,.49,.46,.08,s)}a(-1.48,.78,0,.62,1.56,.54,9318436),a(-1.48,1.33,.285,.44,.066,.04,1380375),a(-1.48,1.31,.37,.28,.01,.22,16770749),t(68.52,1.05,.29,.56,.18,"VALIDAR"),t(70,2.83,0,3.7,.66,"ANDANA  2   /   06.24");for(let d of[-1,1])a(d*1.82,1.7,-11,1.36,3.4,.28,s),a(d*1.14,1.7,-10.84,.045,3.4,.07,11698761);t(70,2.85,-10.81,2.54,.56,"SORTIDA"),a(0,1.24,-18.81,2.6,2.48,.2,6567722);for(let d=-3;d<=3;d++)a(d*.31,1.64,-18.68,.22,.93,.04,2366753);t(70,2.83,-18.8,2.6,.54,"CONTROL  /  03.17"),a(0,.98,-17.35,1.25,1.96,.62,s),t(70,1.65,-17.02,1.04,.34,"PASO");let u=new Ue;u.position.x=70,i.add(u);let g=(d,y,p,m,v,b,M,E=!1)=>e(d,y,p,m,v,b,M,u,E);g(4,.3,0,2.7,1.24,29,9318436),g(4,2.47,0,2.7,.86,29,s),g(4,.85,0,2.76,.08,29,11698761);for(let d=-7;d<=7;d++){let y=d*1.91;g(2.72,1.49,y,.08,1.12,1.7,16102513,!0),g(2.7,1.46,y+.89,.21,1.24,.23,6567722),g(2.61,1.03,y,.06,.36,.66,1380888,!0),g(2.61,1.42,y,.06,.49,.34,1380888,!0),g(2.55,1.5,y+.07,.04,.04,.05,16768909,!0)}let h=new ls(16751184,0,8,1.6);i.add(h);let f=-1;return(d,y,p,m)=>{y!==20&&(f=-1),y===20&&p<0&&f<0&&(f=d,m(87)),u.visible=f>=0&&d-f<7,u.position.z=16-(d-f)*7.8,h.position.set(71.6,2,p),h.intensity=u.visible?6+3*Math.sin((d-f)*25):0}}var Xf={shore:[[212.74,1.66,5.63],[213.42,1.61,4.87],[214,1.54,4]],operator:[[160.44,1.58,-4.41],[160.89,1.62,-5.1],[161.37,1.52,-6]],switchboard:[[159.86,1.69,-10.51],[159.17,1.43,-11.01],[158.66,1.38,-12]],register:[[-50.26,1.52,1.04],[-49.98,1.12,.56],[-49.83,.04,0]],tin:[[-56.48,1.81,1.15],[-56.03,1.3,.81],[-55.94,.13,0]],returnTicket:[[-62.41,1.45,1.03],[-62.01,1.14,.59],[-61.94,.05,0]],valve:[[109.68,1.57,1.64],[109.24,1.35,1.12],[108.78,1.35,.24]],maw:[[109.52,.68,-2.36],[109.92,1.08,-3.22],[110,1,-4.75]],shutter:[[110.43,1.14,-20.3],[110.03,.86,-19.58],[109.72,.69,-18.46]],incoming:[[-.98,1.67,1.7],[-.44,1.28,1.12],[-.675,1.06,.58]],lift:[[.84,1.36,3.04],[.06,1.86,3.88],[0,1.56,5.75]],face:[[20.62,1.58,2.1],[21,1.61,1.89],[21.54,1.62,1.1]],lock:[[-1.95,1.34,-11.54],[-2.25,1.37,-11.91],[-2.31,1.42,-12.58]],ward:[[-1.78,1.37,-8.01],[-1.64,1.63,-8.53],[-1.69,1.71,-9.41]],mine:[[40.12,1.28,-19.58],[40.72,1.43,-20.71],[41.47,1.52,-22]],collapse:[[40.58,1.2,-26.44],[39.86,1.92,-29.54],[40,1.69,-32.82]],pit:[[39.78,1.72,-30.4],[40.32,2.04,-31.26],[40,2.18,-33]],record:[[19.91,1.74,-14.5],[20.41,1.31,-15.08],[20,1.4,-16.31]],reel:[[-1.34,1.68,-11.1],[-1.7,1.32,-11.74],[-1.95,1.32,-12.5]],returnWard:[[-1.15,1.73,-7.42],[-1.4,1.58,-7.68],[-2,1.14,-8.4]],disconnected:[[-.36,1.38,1.36],[-.55,1.26,1.09],[-.68,1.04,.59]],shaft:[[.48,1.23,3.37],[.02,1.34,4.27],[0,1.43,5.73]]},V1={purge:["valve",2.45,"maw"],lift:["lift",4,"line"],tape:["tape",3.3,"lock"],bed:["bed",4,"ward"],worker:["worker",4.2,"face"],line:["incoming",4.3,"line"],collapse:["collapse",3.9,"pit"],void:["void",4.5,"record"],reel:["reel",3.2,"bed"],returnWard:["returnWard",3.8,"ward"],shaft:["shaft",4.8,"disconnected"],disconnected:["disconnected",4,"home"]};function jf(i,e,t){let[n,s,r]=V1[i]||[i,0];return t?{name:n,time:1.55}:r&&e>=s?{name:r,time:e-s}:{name:n,time:e}}function Yf(i){return i.endsWith("/   El libro de guardia")?"register":i.endsWith("/   La fiambrera")?"tin":i.endsWith("/   La vuelta")?"returnTicket":i.startsWith("Teresa   /")?"operator":i.startsWith("L\xEDnea 0   /")?"switchboard":i.startsWith("Purga   /")?"purge":i.startsWith("Cierre   /")?"shutter":i.startsWith("II   /   El parte")?"lift":i.startsWith("Galer\xEDa   /")?"mine":i.startsWith("Cavidad   /")?"collapse":i.startsWith("Transcripci\xF3n   /")?"reel":i.endsWith("/   Alta m\xE9dica")?"returnWard":i.endsWith("/   Relevo")?"shaft":i.endsWith("/   L\xEDnea muerta")?"disconnected":""}function Jf(i,e,t){let n=(v=i)=>{let b=new Ue;return v.add(b),b},s=n(),r=n(s);s.position.set(-.68,.928,.56),e(0,.055,0,.397,.11,.39,6428696,s),e(0,.11,-.03,.37,.075,.32,11351076,s);let a=n(s);a.position.set(0,.155,.037),a.rotation.x=.15;function o(v,b,M,E,S,x,_){let R=new ke(new Kt(S,S,x,18),new st({color:_}));R.position.set(b,M,E),v.add(R)}o(a,0,0,0,.132,.029,1841434),o(a,0,.02,0,.052,.008,15060120);for(let v=0;v<10;v++)o(a,.096*Math.cos(v*.552),.017,.096*Math.sin(v*.552),.018,.006,13942663);for(let v of[-1,1])e(v*.122,.164,-.113,.048,.095,.074,4855061,s),o(r,v*.174,0,0,.069,.081,9183001),o(r,v*.174,-.049,0,.073,.02,2365210);t([[-.17,.026,0],[-.095,.071,0],[.095,.071,0],[.17,.026,0]],11809569,.036,r);let l=[];for(let v=0;v<=72;v++){let b=v/72;l.push(new D(-.2-.038*Math.sin(b*Math.PI)+.016*Math.cos(b*55),.22-.21*Math.sin(b*Math.PI)+.018*Math.sin(b*55),-.12+.27*b))}s.add(new ke(new Oi(new Hn(l),100,.007,5,!1),new st({color:2298648})));let c=[-1,1].map(v=>{let b=n();e(0,1.22,5.79,.93,2.44,.08,4607566,b);for(let M=0;M<7;M++)e(-.39+.13*M,1.24,5.734,.046,2.38,.05,2567469,b);for(let M of[.35,1.03,1.91])e(0,M,5.71,.91,.086,.04,9728323,b);return b}),u=n();e(0,1.26,5.862,1.85,2.52,.012,525830,u);for(let v=0;v<5;v++)e(-.66+v*.328,.99,5.83,.24,1.91,.033,8942954,u),e(-.66+v*.328,1.65,5.802,.15,.25,.02,12564380,u);let g=n(),h=Array.from({length:48},(v,b)=>{let M=new ke(new as(.025+.085*(b%9)/9),new st({color:b%3===0?8405810:4994360}));return g.add(M),M}),f={tape:["magnetofono",.63],reel:["magnetofono",.56],line:["llamada",.74],lift:["ascensor",.9],shaft:["ascensor",.9],collapse:["derrumbe",.42],void:["derrumbe",.29]},d;function y(){d&&(d.pause(),d=void 0)}function p(v,b){y();let M=f[v];!M||b||(d=new Audio(M[0]+".mp3"),d.volume=M[1],d.play().catch(()=>{}))}function m(v,b,M){let E=v==="line"&&b<4.2&&!M;if(r.position.set(0,.222+(E?.008*Math.abs(Math.sin(b*46)):0),-.117),r.rotation.z=E?.027*Math.sin(b*56):0,v==="disconnected"){let R=M?1:Math.min(b*.83,1);r.position.x=.092*R,r.position.z+=R*.34,r.rotation.z=.42*R}u.visible=v==="shaft";let S=Math.min(1,Math.max(0,(b-.4)/2.75)),x=S*S*(3-2*S),_=v==="lift"?M?.45:1-x:v==="shaft"?M?1:x:0;c.forEach((R,w)=>R.position.x=(w===0?-1:1)*(.473+.88*_)),g.visible=v==="collapse"&&!M&&b<5,g.visible&&h.forEach((R,w)=>{let I=b-.34-w%13*.173;R.visible=I>0&&I<1.6,R.visible&&(R.position.set(40+Math.sin(7*w)*(1+I*.42),3.88-4.9*I*I,-32.42+w%6*.37),R.rotation.set(w+I*3,w*2,I*5))})}return{cue:p,animate:m,stop:y}}function Zf(i,e){let t=new Ue;i.add(t);function n(d,y,p,m,v,b,M=!1){let E=M?new Wt({color:b}):new st({color:b}),S=new ke(v,E);return S.position.set(y,p,m),d.add(S),S}let s=new Ue;t.add(s),n(s,0,0,0,new zr(.154,10,7),12137248);for(let d of[-.8,.8]){let y=n(s,0,0,0,new os(.154,.009,5,16),15848353);y.rotation.y=d}let r=[-1,0,1].map((d,y)=>{let p=new Ue;t.add(p),p.position.set(d*.55,0,0),p.scale.setScalar(y===1?.62:1),n(p,0,1,0,new Kt(.235,.15,.91,8),1118230),n(p,0,1.66,0,new rn(.22,0),2365721);for(let m of[-1,1])n(p,m*.096,.33,0,new Vn(.145,.75,.19),1052438),n(p,m*.28,1.05,0,new Kt(.062,.04,.86,6),1643288).rotation.z=m*.16,n(p,m*.075,1.68,-.182,new Vn(.042,.015,.022),16764595,!0);return p}),a=new Ue;t.add(a);for(let d=0;d<14;d++){let y=d%2?1:-1,p=n(a,y*.13,.05,d*.56,new hn(.11,9),9188132,!0);p.rotation.x=-Math.PI/2,p.scale.set(.65,1.38,1),n(a,y*.13,.051,d*.56-.2,new hn(.062,7),8464419,!0).rotation.x=-Math.PI/2}let o=0,l=-1,c=!1,u=!1,g=-1;function h(){l=-1,e.textContent="",t.visible=!1}function f(d,y,p,m,v,b,M,E){if(l!==y&&(h(),l=y,c=u=!1,o=0,g=-1),t.visible=!v,e.hidden=v,v)return;s.visible=a.visible=!1;for(let R of r)R.visible=!1;let S=Math.cos(m)<-.52,x=b.entries[0]?.answer,_={3:"[Por la rejilla]  \xABPau, devu\xE9lveme la pelota\xBB.",6:x===0?"[L\xEDnea 3]  Laia sigue respirando. Ahora est\xE1 a tu lado.":x===1?"[L\xEDnea 3]  \xAB\xBFPor qu\xE9 has colgado, Pau?\xBB":"[L\xEDnea 3]  Una ni\xF1a pregunta por su padre.",15:"[Cocina]  \xAB\xBFQui\xE9n ha vuelto a poner cinco platos?\xBB",18:"[Bajo las v\xEDas]  Los pasos se detienen cuando t\xFA avanzas.",11:M?"[Radio]  \xABSe ha recibido el parte. Hay alguien m\xE1s en la l\xEDnea\xBB.":"[Radio]  \xABAqu\xED nunca ha trabajado ning\xFAn Miquel\xBB.",12:b.rescue===1?"[Auricular]  Oyes al ni\xF1o tomar aire. Tu pecho se hincha al mismo tiempo.":b.rescue===2?"[Auricular]  La cinta arranca. Tu padre susurra \xABEso no lo pongas\xBB.":x===0?"[Auricular]  \xABGracias por no colgar\xBB.":"[Auricular]  El tel\xE9fono suena antes de que entre la llamada."};if(!c&&(y===3&&p<-8||y===6&&S&&p>-8||y===15&&p<-9||y===18&&S||y===11&&p>-10||y===12&&p<4.2)&&(c=!0,E(93)),!!c){if(o+=d,e.textContent=o<4.6&&_[y]||"",y===3&&o<3.2){s.visible=!0;let R=o*1.65,w=Math.floor(R);w!==g&&(g=w,E(124-w*8)),s.position.set(.32*Math.sin(o*1.3),.17+Math.abs(Math.sin(R*Math.PI))*.73*Math.exp(-o*.45),-14.8+o*2.35),s.rotation.x=o*5}if(y===6||y===11){let R=y===6?0:20;!S&&o>.7&&(u=!0),r.forEach((w,I)=>{w.visible=S&&p<1.6&&o<9&&(!u||I===1)&&!(y===11&&!M&&I===2),w.position.set(R+(I-1)*.52,0,u?2.45:3.85),w.rotation.z=.055*Math.sin(o*1.4+I)})}y===18&&(a.visible=!0,a.position.set(40,0,-25.5),a.children.forEach((R,w)=>R.visible=w<o*9&&R.position.z-25.5>p+.3))}}return{reset:h,update:f}}var Mn=[["Control","Lee el monitor verde","Busca la pantalla verde de la izquierda, junto a la puerta de Cl\xEDnica. Ac\xE9rcate y pulsa Usar."],["Cl\xEDnica","Habla con J\xFAlia","Cruza la puerta 02. La enfermera de la mascarilla est\xE1 junto a las camas, a la izquierda."],["Cl\xEDnica","Activa el panel A B C","Al fondo de Cl\xEDnica, junto a la entrada de Radio, busca el cuadro rojo. Sigue el orden que te ha dado J\xFAlia."],["Radio","Recoge la cinta REC 05","Cruza la puerta 03. Mira a la izquierda, donde giran las bobinas del magnet\xF3fono."],["Radio","Reproduce la cinta","Lleva la cinta al monitor ON AIR, al fondo de Radio."],["Cl\xEDnica","Examina la cama","Vuelve por la puerta de Radio hacia Cl\xEDnica. Localiza al paciente junto al monitor card\xEDaco."],["Control","Baja en el ascensor","Regresa a Control, atraviesa la sala y busca el cartel B2 en el extremo opuesto del pasillo."],["Bombas","Habla con Miquel","Busca el casco amarillo junto a las bombas de la derecha. Habla con \xE9l sobre su alianza."],["Archivo","Lee las actas","Cruza la puerta de Archivo. Busca los papeles de la mesa de la izquierda."],["Archivo","Rebobina la cinta","Usa el monitor de la derecha al fondo de Archivo. Calcula la diferencia entre la bajada de Miquel y el derrumbe."],["Pozo","Activa el ge\xF3fono","Cruza la pasarela hasta el panel del fondo. La decisi\xF3n que tomes aqu\xED afecta al desenlace."],["Bombas","Vuelve junto a las bombas","Vuelve por Archivo hasta la sala de Bombas. Examina el lugar donde conociste a Miquel."],["Control","Contesta la llamada","Regresa al primer monitor verde. Escucha la pregunta antes de decidir."],["Dormitorio","Examina la fotograf\xEDa","En el recuerdo de abril, busca la litera marcada PAU. Gira la fotograf\xEDa y gu\xE1rdala."],["Comedor","Recoge el recibo","Pasa al comedor y examina la mesa de la derecha. Guarda el recibo para el laboratorio."],["Laboratorio","Abre la caja de negativos","Ve a la mesa marcada REVELAR. En Bolsa tienes el recibo con las cifras que necesitas."],["Galer\xEDa","Busca a Miquel","Sigue las v\xEDas hasta el operario con casco. Acepta la llave que te ofrece."],["Cavidad","Gira la llave","Avanza hacia los c\xEDrculos rojos. Usa el registrador marcado 06:24."],["Laboratorio","Regresa al comedor","Da media vuelta y desanda las v\xEDas. Examina el muro que ocupa la antigua puerta del comedor."]];function $f(i,e,t,n,s){let[r,a]=t,o=.2,l=s>=29?[]:s>=25?[-3,-9,-15]:s>=22?[]:s>=19?[-11]:s>=13?[-2,-10,-18,-26]:[-2,-10],c=(p,m)=>Math.hypot(p-r,m-a)<1.86&&!l.some(v=>(v-m)*(v-a)<0),u=[[i,e]],g=[-1],h=new Set([0]),f=([p,m],[v,b])=>{let M=Math.ceil(Math.hypot(v-p,b-m)/.07);for(let E=1;E<=M;E++)if(!n(p+(v-p)*E/M,m+(b-m)*E/M))return!1;return!0},d=Math.hypot(r-i,a-e);if(d>1.8){let p=1-1.8/d,m=[i+(r-i)*p,e+(a-e)*p];if(c(...m)&&f([i,e],m))return[m]}let y=[[0,-1],[0,1],[1,0],[-1,0]];for(let p=0;p<u.length&&p<11e3;p++){let[m,v]=u[p];if(c(m,v)){let b=[];for(let S=p;S>=0;S=g[S])b.push(u[S]);let M=[],E=b.pop();for(;b.length;){let S=0;for(;S<b.length-1&&!f(E,b[S]);)S++;E=b[S],M.push(E),b.length=S}return M}for(let[b,M]of y){let E=m+b*o,S=v+M*o,x=Math.round((E-i)/o)*1024+Math.round((S-e)/o);h.has(x)||(h.add(x),n(E,S)&&n((m+E)/2,(v+S)/2)&&(g.push(p),u.push([E,S])))}}return[]}Mn.push(["Apeadero","Valida el billete","Busca la m\xE1quina roja a la izquierda, bajo el letrero del and\xE9n 2."],["And\xE9n 2","Habla con el revisor","Sigue la l\xEDnea amarilla hasta el hombre de la gorra azul. Qu\xE9date en el and\xE9n."],["Salida","Abre el paso","Cruza el arco SORTIDA y usa el torno bajo el cartel de Control."]);Mn.push(["Drenaje","Abre la v\xE1lvula roja","Avanza por la pasarela y usa la rueda roja de la izquierda."],["Galer\xEDa B3","Alcanza el cierre verde","Avanza sin parar. Al llegar al cartel verde, pulsa Usar para cerrar la reja. Puedes cruzar sin persecuci\xF3n si te atrapan."],["Montacargas","Sube a planta 0","Avanza hasta el pulsador SUBIR del fondo."]);Mn.push(["Central 0","Lee la placa de Teresa","El montacargas se ha parado en una planta clausurada. Busca la placa de madera a la izquierda."],["Telefonistas","Habla con Teresa","Cruza la puerta de Telefonistas. Teresa lleva auriculares y est\xE1 junto a la mesa de la derecha."],["Enlaces","Conecta la l\xEDnea 0","Usa la mesa de cables de la izquierda. La Bolsa conserva el orden. Puedes pedir una pista o conectar autom\xE1ticamente."],["Ascensor","Sube al patio","Cruza la \xFAltima puerta y usa el bot\xF3n verde a la derecha del ascensor."]);Mn.push(["Patio","Lee el plano de la izquierda","Sigue la flecha hasta la placa COTA 404. Elige la primera caseta."],["Pluvi\xF3metros","Examina la primera caseta","Rodea el dep\xF3sito hasta el panel bajo la marquesina que marca la flecha."],["Pluvi\xF3metros","Cruza a la otra caseta","Ve al panel de la otra marquesina. La Bolsa conserva las anotaciones."],["Patio","Pregunta a J\xFAlia","Busca a J\xFAlia en la esquina sureste, junto a las tuber\xEDas."],["Antena","Ajusta el repetidor","Busca el panel rojo cerca de la antena. Consulta la Bolsa o usa Pista."],["Dep\xF3sito","Examina el desag\xFCe","Ponte al norte del dep\xF3sito. Busca el volante rojo entre las barandillas."],["Patio","Vuelve a Control","Rodea el agua y usa el bot\xF3n verde en la puerta de Control."]);var qi=[{at:0,title:"La ni\xF1a de la l\xEDnea tres",intro:"En el caj\xF3n del monitor aparece un recibo de Telef\xF3nica por una llamada que dur\xF3 seis meses. El aparato a\xFAn da l\xEDnea. Alguien ha dejado cuatro mensajes en el buz\xF3n de guardia.",prompt:"Ordena las llamadas desde que la ni\xF1a descuelga hasta que se queda dormida.",records:[["La central",`\u2014\xBFSe\xF1orita? Soy Laia. Mam\xE1 ha dicho que la deje dormir un poco. Ha trabajado de noche en el hotel y se ha quedado con las medias puestas. Le he quitado los zapatos sin despertarla. \xBFMe pasa con la monta\xF1a?

La operadora quiere saber el nombre de la empresa. Laia lee una palabra de la espalda del mono de su padre. Deletrea Vallfosca dos veces. La segunda ya le sale bien.

\u2014Te paso a la garita. Si se corta, marca el cero.`],["La garita",`El vigilante deja caer un manojo de llaves. Pregunta si hay un adulto en casa.

\u2014El abuelo, pero lleva el aparato del o\xEDdo en el bolsillo. No le gusta o\xEDr c\xF3mo come la gente.

El hombre se r\xEDe con la boca llena. Le explica que los de abajo cenan tarde. Que espere un momento, que va a enchufar un cable. Antes de pasarle con la cocina le pide que apunte una cosa.

\u2014La extensi\xF3n de tu padre es la tres.`],["El plato",`\u2014Tu padre acaba de devolver el plato.
\u2014\xBFSe ha comido los guisantes?
\u2014Los ha metido debajo del pur\xE9, como siempre.

Una mujer da dos voces por la ventanilla del comedor. Laia aprieta el auricular contra la oreja hasta hacerse da\xF1o. Por fin oye a su padre pedir que le guarden un poco de pan.

\u2014Voy a darte paso a la extensi\xF3n que te ha dicho el guarda. T\xFA no cuelgues aunque oigas unos golpes. Son las puertas del montacargas.`],["El cuento",`\u2014\xC9rase una vez un se\xF1or que se compr\xF3 un sombrero tan grande que cuando llov\xEDa pod\xEDa meter a toda su familia debajo.

Miquel tarda mucho en inventarse la frase siguiente. Para cuando se le ocurre, la ni\xF1a respira despacio. Se ha quedado dormida con la mejilla en el disco del tel\xE9fono.

\u2014Pau, si est\xE1s escuchando, d\xE9jame el canal abierto. Le promet\xED que cuando se despertara seguir\xEDa aqu\xED.

Una mano tapa el micr\xF3fono. Es tuya. Recuerdas el olor a tabaco en los dedos.`]],hint:"La operadora deriva a la garita. El guarda pasa a la cocina. El padre habla al final.",decision:["Dejar la l\xEDnea abierta","Ahorrarle la espera"],reply:["Durante el resto del turno oyes c\xF3mo alguien cambia de postura en una cama a treinta kil\xF3metros de all\xED.","Desenchufas el cable. La respiraci\xF3n tarda once segundos en interrumpirse."],echo:["Laia a\xFAn recuerda el ruido de la monta\xF1a al otro lado del tel\xE9fono.","Laia recuerda la primera noche en que su padre dej\xF3 el cuento a medias."]},{at:2,title:"Los siete minutos de J\xFAlia",intro:"J\xFAlia abre el bolsillo de la bata. Lleva cuatro tiras de papel t\xE9rmico dobladas dentro de un paquete de tabaco. \xABDime t\xFA a qu\xE9 hora muri\xF3. En cuanto pongo la hora en el certificado vuelve a pedir agua\xBB.",prompt:"Reconstruye la guardia siguiendo el recorrido del vaso.",records:[["Vaso de pl\xE1stico",`A J\xFAlia le quedaba un solo vaso limpio. Lo sac\xF3 de la torre de vasos encajados, hizo una muesca en el borde con la u\xF1a y lo puso bajo el grifo. Desde el accidente lo hac\xEDa as\xED para que el paciente encontrara el sitio donde apoyar el labio partido.

El hombre de la cama alarg\xF3 el brazo. Ten\xEDa una peque\xF1a quemadura redonda en la cara interior del codo, justo donde t\xFA te quemaste con el soldador a los catorce a\xF1os.`],["El derrame",`El primer trago le sali\xF3 por la nariz. El segundo lleg\xF3 hasta el est\xF3mago. Al tercero, el hombre se incorpor\xF3 de golpe y mir\xF3 por encima del hombro de J\xFAlia.

\u2014Vaya. Ya has venido.

El vaso cay\xF3 al suelo. El agua corri\xF3 bajo el armario y empap\xF3 una esquina del cart\xF3n que calzaba la pata corta. J\xFAlia busc\xF3 la fregona en el cuarto de la ropa. Cuando volvi\xF3, la l\xEDnea del monitor era recta.`],["El certificado",`J\xFAlia sec\xF3 el suelo de rodillas. Desde all\xED pod\xEDa verle la planta de los pies. Le hab\xEDan dejado los calcetines puestos y uno ten\xEDa un agujero, un c\xEDrculo perfecto por el que asomaba el tal\xF3n.

Busc\xF3 el pulso. Apag\xF3 la alarma. En la primera hoja libre del talonario escribi\xF3 las dos y cuarenta. Al apoyar el bol\xEDgrafo para firmar oy\xF3 un crujido debajo de la cama. El vaso se estaba abollando solo.`],["El alta",`El vaso recuper\xF3 la forma con un chasquido. El tal\xF3n dej\xF3 de asomar por el agujero. Al volver a mirar el monitor, J\xFAlia cont\xF3 setenta y seis latidos. El reloj marcaba las dos y cuarenta y siete.

\u2014Agua \u2014dijo el hombre.

Todav\xEDa ten\xEDa el papel firmado en la mano. Rompi\xF3 la copia blanca y despu\xE9s la amarilla. Se olvid\xF3 de la rosa. Es la que tienes delante. En la casilla de parentesco alguien ha escrito \xABhermano\xBB.`]],hint:"Primero la muesca, despu\xE9s el derrame. La firma precede a la vuelta del pulso.",decision:["Guardar la copia rosa","Devolv\xE9rsela a J\xFAlia"],reply:["El carb\xF3n del papel te mancha los dedos. Se distingue una segunda firma debajo de la primera.","J\xFAlia dobla el papel hasta formar un cuadrado diminuto. Se lo mete en la boca."],echo:["En el registro civil constan dos horas de defunci\xF3n para la misma persona.","J\xFAlia se niega a volver a firmar un certificado sin testigos."]},{at:4,title:"El hombre que grababa los domingos",intro:"En la cara A del casete alguien ha pegado cuatro fragmentos de una comida familiar. Conoces la mesa por el ruido que hace la pata coja. Tu madre muri\xF3 diez a\xF1os antes del accidente.",prompt:"Monta la cinta desde la preparaci\xF3n de la comida hasta la despedida.",records:[["La silla",`Tu padre se sube a una silla para dejar la grabadora encima de la nevera. Dice que, si se ve el piloto rojo, todos empezar\xE9is a hablar como los del telediario. Tu madre le pide que baje de ah\xED y pele las gambas.

\u2014Un domingo cualquiera \u2014anuncia \xE9l muy cerca del micro\u2014. Para cuando el chaval tenga hijos.

Tienes once a\xF1os. En el patio, alguien lanza una pelota contra la pared de la cocina. Cada vez que golpea saltan las cucharillas.`],["La sal",`Tu madre saca el arroz del horno. Uno de los ni\xF1os protesta porque en su plato ha ca\xEDdo la cabeza de una gamba. Oyes tu propia voz decir que, si quiere, se la cambias por una cola.

\u2014A ti te gusta chuparlas \u2014dice el otro ni\xF1o.

Tu padre pide la sal. La conversaci\xF3n se detiene mientras el salero viaja de mano en mano. Cuentas los golpes de cristal contra la mesa. Cuatro. En casa siempre hab\xEDais sido tres.`],["La vela",`Llega un pastel de nata con una sola vela de las que vuelven a encenderse. Soplas. El otro ni\xF1o sopla tambi\xE9n. Durante un rato solo se os oye re\xEDr y coger aire.

\u2014Los dos a la vez \u2014dice tu madre.

Hay una pausa en la grabaci\xF3n. Tu padre debi\xF3 de levantarse para hacer una foto. Al reanudarse la cinta, est\xE1 preguntando qui\xE9n ha dejado la pelota en mitad de la escalera.`],["La puerta",`La visita se marcha con la mitad del pastel en un plato cubierto de papel de aluminio. Tu madre recoge las copas. Tu padre le dice que no se acostumbre a ponerle sitio al chico de los vecinos.

\u2014El chico de los vecinos se llama Miquel \u2014contesta ella\u2014. Y hoy tampoco ha venido.

Se cierra la puerta. Mucho despu\xE9s, cuando ya solo queda el zumbido de la nevera, un ni\xF1o susurra desde lo alto de la silla. \xABYo tambi\xE9n quiero salir en la foto\xBB.`]],hint:"La grabadora se instala antes de servir el arroz. El cumplea\xF1os acaba al cerrar la puerta.",decision:["Copiar la voz del ni\xF1o","Conservar el silencio final"],reply:["El contador avanza. En la copia se oye al ni\xF1o llamarte por el nombre que solo usaba tu madre.","Grabas treinta segundos de nevera. Al reproducirlos se oye una pelota que bota cada vez m\xE1s cerca."],echo:["Un ni\xF1o canta cumplea\xF1os feliz en una grabaci\xF3n fechada antes de que nacieras.","La vieja nevera sigue enchufada en la casa vac\xEDa."]},{at:7,title:"Una n\xF3mina de menos",intro:"Miquel vac\xEDa los bolsillos sobre la carcasa de una bomba. Hay una moneda de cinco duros, un diente de leche y cuatro cartas. Todas van dirigidas a una mujer que firma con una B enorme.",prompt:"Sigue el tr\xE1mite de la familia desde el primer impago hasta la devoluci\xF3n del sobre.",records:[["La libreta",`Benvolguda Berta, he repasado la libreta de ahorros dos veces. El mes pasado ingresaron la n\xF3mina el d\xEDa veintiocho. Este mes solo nos han cobrado el agua. Llevo tres d\xEDas tratando de hablar con alguien de personal. Cuando digo el apellido me cuelgan.

Te mando el recibo de la guarder\xEDa para que veas lo que cuesta ahora. Laia ya va sola al colegio. Guardo el recibo porque es la \xFAltima cosa que Miquel firm\xF3 como padre.

Roser.`],["El sello",`Roser, he ense\xF1ado el recibo a mi cu\xF1ado. Dice que les vale una firma siempre que figure el n\xFAmero de trabajador. Mira en el resguardo de la ropa de trabajo. El almac\xE9n pone un sello en las dos mitades.

Esta ma\xF1ana vi a tu marido sentado en el autob\xFAs de las seis. Fui corriendo hasta la parada siguiente. Cuando llegu\xE9, la se\xF1ora del asiento de al lado me pregunt\xF3 si buscaba las gafas que alguien hab\xEDa dejado all\xED.

Berta.`],["La lavander\xEDa",`Berta, he encontrado las dos mitades del resguardo dentro del tambor de la secadora. En una pone 418. En la otra tambi\xE9n, pero hay que leerlo a trav\xE9s del papel, al trasluz.

He enviado una reclamaci\xF3n por correo certificado. El funcionario me ha preguntado si quer\xEDa asegurar el contenido. Me he echado a re\xEDr y no he podido parar hasta que me han dado una silla. Laia ha tenido que explicarle al hombre que a veces me pasa.

Roser.`],["Devuelto",`Roser, esta tarde ha vuelto tu certificado. El cartero lo dej\xF3 en mi buz\xF3n porque ya no encuentra tu calle. He salido a comprar pan y he querido pasar por delante de casa para comprobarlo.

Donde estaba la mercer\xEDa hay una tapia. He dado toda la vuelta a la manzana. Desde el otro lado se o\xEDa a Laia estudiando la tabla del siete. Se ha equivocado en la misma que yo. Siete por ocho.

Dime ad\xF3nde tengo que llevar el sobre.

Berta.`]],hint:"El recibo lleva al sello. El sello aparece en la secadora. El correo vuelve al final.",decision:["Anotar el n\xFAmero 418","Anotar la direcci\xF3n perdida"],reply:["Miquel te corrige el cuatro. \xABLa raya larga, que si no mi mujer se piensa que es un nueve\xBB.","Miquel te dicta la calle dos veces. La segunda vez falta una palabra."],echo:["El trabajador 418 conserva sus a\xF1os cotizados en una ficha de cart\xF3n.","Los domingos, el cartero sigue buscando la calle de Roser."]},{at:14,title:"La mesa de los que faltan",intro:"En la cocina encuentras el dietario de Merc\xE8, la mujer que le pas\xF3 la llamada a Laia. Las hojas se han despegado del lomo con el vapor. Cada una lleva la marca de un dedo hundido en harina.",prompt:"Reconstruye la ma\xF1ana en la cocina siguiendo la olla de caldo.",records:[["La entrega",`Han vuelto a traerme huesos de rodilla en lugar de espinazo. He hecho firmar al chico del reparto una nota para su encargado. Al menos esta vez las zanahorias estaban limpias.

He llenado la olla grande hasta la segunda raya. Al levantar la tapa para echar los huesos he visto el reflejo del fluorescente y debajo, muy al fondo, la cara de una mujer vieja. Era la m\xEDa con el pelo que llevaba mi madre al final.`],["La espuma",`Cuando el caldo ha empezado a hervir he sacado la espuma con el colador del caf\xE9. El agua ven\xEDa muy sucia. En el fondo del colador hab\xEDa piedrecitas blancas y algo que parec\xEDa una funda de oro.

He apartado un litro para el se\xF1or Serra antes de poner la sal. A \xE9l le gusta que se lo lleven a la mesa en un taz\xF3n de desayuno. Dice que as\xED puede agarrarlo con las dos manos y disimular el temblor.`],["El desayuno",`Ha venido el hijo a buscar el taz\xF3n del padre. Me ha preguntado si me quedaba pan de ayer. Le he dado dos puntas y se ha quedado ah\xED, de pie, moj\xE1ndolas en el caldo del viejo.

En la mesa siete los dem\xE1s han empezado a hacer ruido con las cucharas. El chico se ha sobresaltado tanto que ha dejado caer el taz\xF3n. Me ha pedido perd\xF3n tres veces. Le he dado un trapo para que se secara los zapatos.`],["El fondo",`Al fregar la olla he notado que hab\xEDa una letra grabada debajo de la costra. Con el estropajo de aluminio he conseguido sacar el resto. \xABMerc\xE8, abre\xBB.

He ido al almac\xE9n y he abierto todas las puertas. Hasta la del congelador, que lleva meses sin funcionar. Al volver, el chico segu\xEDa de pie delante de la ventanilla, con el trapo en la mano. Dice que la voz viene de debajo de la mesa siete. Esta vez tambi\xE9n la he o\xEDdo yo.`]],hint:"Primero reparten los huesos. Se aparta el caldo antes de servirlo. Merc\xE8 friega al final.",decision:["Avisar a Merc\xE8","Examinar la mesa"],reply:["Merc\xE8 tira del delantal y deja una raya de harina en el pomo de la puerta.","Te agachas. En la madera hay cinco nombres escritos con la punta de un tenedor. El tuyo sigue h\xFAmedo."],echo:["Merc\xE8 sirve el caldo en dos tazones, aunque solo quede un cliente.","En el comedor nuevo hay seis mesas. Nadie quiere montar la s\xE9ptima."]},{at:16,title:"El d\xEDa que la roca aprendi\xF3 a hablar",intro:"Entre dos traviesas asoma la libreta de campo de un ge\xF3logo. En la primera hoja hay un tel\xE9fono de urgencias y una instrucci\xF3n. \xABSi me oyes al otro lado, pregunta por el perro\xBB.",prompt:"Sigue el cable desde la perforaci\xF3n hasta la orden de cortar.",records:[["La broca",`Cota menos mil cuatrocientos. La broca sale seca. Hemos tardado cuarenta minutos en rescatarla porque alguien se empe\xF1aba en sujetarla desde el otro extremo. As\xED lo ha explicado Miquel al director. El director ha dicho que la pr\xF3xima vez lo explique de otra manera.

He metido por el agujero un hilo con una tuerca en la punta. Al recogerlo, la tuerca ven\xEDa envuelta en papel de fumar. Miquel ha reconocido la marca que gastaba su padre.`],["El tendido",`Hemos aprovechado el hilo de la tuerca para pasar el cable del micr\xF3fono. Durante un rato solo hemos o\xEDdo la bomba de achique, despu\xE9s un perro ladrando a intervalos regulares.

Conozco ese ladrido. Cuando viv\xEDa en Sort ten\xEDa un perro que ladraba una vez por cada escal\xF3n que sub\xEDa el cartero. Nuestro piso era un tercero. He contado los ladridos. En el \xFAltimo se oye el golpe del buz\xF3n de chapa.`],["El nombre",`Pau ha conectado el cable a la radio de la estaci\xF3n. He pedido que me dejaran hablar un minuto. \xAB\xBFC\xF3mo se llama el perro?\xBB. Me ha contestado mi propia voz. Ha dicho Tur\xF3. El perro se llamaba Foc.

Tur\xF3 era el nombre que quise ponerle cuando lo recogimos. Mi mujer dijo que se parec\xEDa demasiado al nombre de su hermano. Nunca se lo cont\xE9 a nadie. He mandado traer las tenazas del taller.`],["Las tenazas",`Pau hab\xEDa empezado a cortar la funda cuando la voz ha preguntado cu\xE1nto pagamos por el entierro del perro. Le he quitado las tenazas. Necesitaba o\xEDr el resto.

El director ha llegado antes de que terminara la conversaci\xF3n. Ha ordenado levantar un tabique y dejar el cable dentro. Cuando le he preguntado qu\xE9 iba a escribir en el informe ha se\xF1alado el agujero.

\u2014Que lo escriba \xE9l. Tiene mejor letra.`]],hint:"La tuerca pasa antes que el micr\xF3fono. La pregunta por el nombre provoca la orden de cortar.",decision:["Decir el nombre verdadero","Inventar un tercer nombre"],reply:["\u2014Foc \u2014dices. Algo rasca la puerta del otro lado hasta que se te acaban las ganas de escuchar.","\u2014Bosc. El animal te obedece a la primera. Esa noche sue\xF1as que lo llevas al r\xEDo."],echo:["Cuando el cartero sube al tercero, algo le espera al otro lado del buz\xF3n.","En la perrera municipal hay una ficha a nombre de Bosc. La jaula est\xE1 vac\xEDa."]},{at:10,title:"La declaraci\xF3n de tu padre",intro:"Tu padre pidi\xF3 una grabadora antes de entrar en quir\xF3fano. Alguien cort\xF3 la cinta en cuatro trozos y envolvi\xF3 con ellos los fusibles del ge\xF3fono. Quedan restos de esparadrapo en los empalmes.",prompt:"Ordena la declaraci\xF3n por lo que le van haciendo en quir\xF3fano.",records:[["Las gafas",`\u2014Me llamo Esteve Serra. Si me trae las gafas le leo el n\xFAmero del documento. Est\xE1 en el bolsillo de la camisa que me acaban de quitar. En el otro llevo una foto de Pau en la playa. No me mezcle las cosas, por favor.

\xBFEso ya graba? Muy bien. Cuando empez\xF3 el turno hab\xEDa una grieta en la galer\xEDa. Del ancho de un pelo. Yo mismo la marqu\xE9 con l\xE1piz para ver si crec\xEDa. \xBFD\xF3nde quiere que firme?`],["El consentimiento",`\u2014Ya he firmado. Puede llevarse las gafas. La grieta cruz\xF3 la marca de l\xE1piz antes del cambio de turno. Mand\xE9 a Miquel que bajara con una llave. Quer\xEDa que cerrara el paso del agua antes de que se nos anegara el equipo.

Mi hijo me pidi\xF3 que esperara a que llegaran los de seguridad. Recuerdo que llevaba los zapatos mojados. Cre\xED que acababa de volver de la galer\xEDa. No sab\xEDa lo del taz\xF3n. Ahora puede pinchar.`],["La v\xEDa",`\u2014Me escuece un poco donde ha puesto la aguja. S\xED, puedo moverlos. Uno, dos, tres.

A las seis y veinticuatro mi hijo y yo est\xE1bamos en Control. Los dos vimos caer el techo en la pantalla. Los dos o\xEDmos a Miquel por la radio. Le dije a Pau que borrara la cinta. Estuvo un buen rato con el dedo encima del bot\xF3n. Al final tuve que cogerle la mano.

Espere. Todav\xEDa no me ponga la mascarilla.`],["La cuenta",`\u2014La foto de la playa. \xBFPuede d\xE1rsela a mi hijo? Es la \xFAnica donde se les ve a los dos. Ahora s\xED.

La voz pierde los agudos bajo la goma de la mascarilla. Al fondo alguien le pide que cuente hacia atr\xE1s desde diez. Al llegar a seis, tu padre empieza a llorar.

\u2014Cinco \u2014dice.

La enfermera espera. Le pregunta si puede seguir.

\u2014De cinco no bajo. Que lo haga \xE9l. Ya sabe d\xF3nde est\xE1 el bot\xF3n.`]],hint:"Busca las gafas, la firma, la aguja y la mascarilla, en ese orden.",decision:["Hacer una copia para J\xFAlia","Separar la foto de la cinta"],reply:["Escribes el nombre de J\xFAlia en la caja y compruebas dos veces que la pesta\xF1a de grabaci\xF3n est\xE9 rota.","La fotograf\xEDa se desdobla por el centro. A un lado est\xE1s t\xFA. Al otro, una marca de agua con tu estatura."],echo:["J\xFAlia conserva la declaraci\xF3n en una caja de hilos, entre dos carretes azules.","El marco de la foto de la playa tiene dos cristales y ning\xFAn fondo."]},{at:12,title:"El \xFAltimo abonado",intro:"El tel\xE9fono suena. Esta vez lo dejas sonar. Una voz de mujer empieza a dictar las instrucciones de cierre de la central. La reconoces por la forma de pronunciar las erres. Laia ha envejecido durante el viaje en ascensor.",prompt:"Reconstruye la \xFAltima conversaci\xF3n siguiendo las reparaciones del tel\xE9fono.",records:[["El desv\xE1n",`\u2014Encontr\xE9 el tel\xE9fono al vaciar el piso de mam\xE1. Lo guardaba en la caja de la batidora con los papeles de la monta\xF1a. El pl\xE1stico se hab\xEDa vuelto amarillo y en los agujeros del disco todav\xEDa hab\xEDa purpurina. De peque\xF1a pintaba las u\xF1as de mis mu\xF1ecas mientras esperaba a que pap\xE1 acabara el turno.

Faltaba el cable de la pared. En la tienda de abajo me dijeron que ya no vend\xEDan esas cosas. Me mandaron a un mercado de los domingos.`],["El mercado",`\u2014El hombre del puesto me hizo prometer que no iba a enchufarlo durante una tormenta. Se lo promet\xED porque llov\xEDa y ten\xEDa prisa. Me regal\xF3 un cable gris con dos clavijas.

Al conectarlo en casa consegu\xED que sonara el timbre. El auricular segu\xEDa mudo. Busqu\xE9 en la caja de la batidora y encontr\xE9 una bolsita con dos tornillos y una chapita redonda. Mam\xE1 hab\xEDa escrito por fuera \xABpara cuando sea mayor\xBB.`],["La membrana",`\u2014La chapita encaj\xF3 debajo de la tapa del auricular. Tuve que sujetarla con unas pinzas de depilar mientras apretaba los tornillos. Al pon\xE9rmelo en la oreja o\xED el ruido de un comedor grande. Platos, sillas, gente que se r\xEDe con la boca llena.

He marcado el tres. Cada vez que el disco volv\xEDa a su sitio, mi padre dec\xEDa una palabra. He tenido que marcarlo muchas veces para que terminara el cuento.`],["El sombrero",`\u2014El se\xF1or del sombrero se qued\xF3 fuera para que cupiesen todos los dem\xE1s. Cuando acab\xF3 de llover, su familia sali\xF3 a buscarlo. Encontraron los zapatos llenos de agua, uno al lado del otro.

De ni\xF1a ese final me daba mucha pena. Ahora pienso en el trabajo que se tom\xF3 pap\xE1 para que la \xFAltima cosa que yo supiera de \xE9l fuera un cuento.

Pau, si todav\xEDa est\xE1s ah\xED, descuelga. Quiero hacerte una pregunta antes de que retiren la l\xEDnea.`]],hint:"Del desv\xE1n al mercado. Despu\xE9s del cable hay que colocar la membrana para o\xEDr el final del cuento.",decision:["Decirle que recuerdas a Miquel","Pedirle que guarde el tel\xE9fono"],reply:[`\u2014Recuerdo c\xF3mo escond\xEDa los guisantes.

Laia se r\xEDe y por un segundo vuelve a tener ocho a\xF1os.`,`\u2014Gu\xE1rdalo para cuando tengas hijos.

\u2014Ya los tengo, Pau. El peque\xF1o tiene tu edad.`],echo:["Laia cuenta a sus hijos lo que hac\xEDa su abuelo con los guisantes.","El peque\xF1o de Laia acaba de aprender a marcar el tres."]}];qi.push({at:8,title:"El hombre del fotomat\xF3n",intro:"En el archivador de accidentes hay un sobre con cuatro fotos de carn\xE9. En el reverso de cada una, una frase de tu madre. La \xFAltima est\xE1 escrita a l\xE1piz, con tanta fuerza que ha perforado el ojo izquierdo de tu padre.",prompt:"Reconstruye la tarde que pasaste con tu padre en la estaci\xF3n de tren.",records:[["La moneda",`\xCDbamos a coger el \xFAltimo tren de vuelta. T\xFA llevabas una moneda debajo de la lengua y no me lo dijiste hasta que te hice bostezar para ver si se te hab\xEDa soltado el diente.

Tu padre limpi\xF3 la moneda en la pernera del pantal\xF3n. Dijo que ya ten\xEDas edad de hacerte el abono t\xFA solo.`],["La cortina",`Metiste la moneda en la ranura. La cortina era tan corta que desde el banco se te ve\xEDan las rodillas. Hab\xEDas subido los pies al taburete.

Al primer fogonazo sali\xF3 tu padre de la cantina y se meti\xF3 contigo. Al segundo se te cayeron los zapatos.`],["El secado",`La tira sali\xF3 mojada. Tu padre la cogi\xF3 por las puntas y se puso a soplar. T\xFA segu\xEDas dentro, a cuatro patas, buscando un zapato.

En la primera foto sales t\xFA solo. En la segunda, tu padre te ayuda a sentarte. En la tercera te tapa la boca. La cuarta sali\xF3 negra.`],["La ampliaci\xF3n",`El domingo llev\xE9 la tira a la tienda de la plaza. Le ped\xED a Enric que sacara lo que pudiera del negro. Me llam\xF3 a casa a la hora de comer. Pregunt\xF3 si segu\xEDas con nosotros.

Detr\xE1s del cristal se ve a un hombre de uniforme, ya mayor. Lleva tu diente de leche en la palma de la mano. Pau, te lo quit\xE9 yo el lunes.`]],hint:"La moneda abre la cabina. Tras el flash hay que secar la tira antes de llevarla a la tienda.",decision:["Guardar la ampliaci\xF3n","Mirar detr\xE1s del cristal"],reply:["Doblas el papel justo por donde el hombre dobla los dedos. Al cerrar el pu\xF1o notas un pico de esmalte.","Al otro lado hay un ni\xF1o descalzo. Tu padre le tapa la boca para que no te llame pap\xE1."],echo:["Enric guarda un negativo que envejece dentro del sobre.","El ni\xF1o de la cabina se ha ido. Sus zapatos siguen en el banco."]},{at:15,title:"Objetos perdidos",intro:"Dentro de la taquilla hay un zapato de ni\xF1o envuelto en papel de peri\xF3dico. El cord\xF3n est\xE1 anudado a cuatro etiquetas del guardarropa. Huelen al jab\xF3n de la casa donde creciste.",prompt:"Sigue el recorrido del zapato desde el tren hasta la mina.",records:[["El hallazgo",`Encontrado bajo el asiento de ventanilla del coche dos. Dentro lleva un billete picado por ambas caras. El pasajero de enfrente dice que se lo dej\xF3 un cr\xEDo.

Le he preguntado si iba acompa\xF1ado. Dice que s\xED, que iba con \xE9l. Al llegar a la estaci\xF3n ha bajado solo.`],["La consigna",`He pasado el billete por el lector de la consigna. Se ha abierto la puerta del fondo, la de los bultos grandes. Hab\xEDa un se\xF1or sentado dentro, con las manos entre las rodillas.

Me ha dado las buenas tardes. Ha pedido que llame al n\xFAmero que lleva el zapato escrito en la suela.`],["El porte",`Al tel\xE9fono, una mujer que trabajaba de cocinera. Nos ha encargado un taxi hasta la central de Vallfosca. El se\xF1or ha querido pagar por adelantado. Al sacar la cartera ha dejado caer una foto de un ni\xF1o.

Se la he devuelto por la ventanilla. \xABA este le llevo el zapato\xBB, me ha dicho.`],["La devoluci\xF3n",`Merc\xE8 firma la carrera. Me pide que espere. Se acerca a la verja con el zapato en la mano y llama dos veces a Pau.

Veo salir a un t\xE9cnico de radio. El pasajero y \xE9l se miran. El t\xE9cnico se agacha, le ata el cord\xF3n al viejo y le da un beso en la frente. El zapato le va perfecto.`]],hint:"El revisor encuentra el billete. La consigna da un tel\xE9fono. Primero se pide el taxi y luego se firma la carrera.",decision:["Atar el cord\xF3n a la llave","Dejarlo en la taquilla"],reply:["El nudo te sale solo. Dos orejas de conejo. Tu padre tard\xF3 todo un verano en ense\xF1arte.","Cierras la puerta y oyes el roce de un pie que busca el otro zapato."],echo:["En la verja cuelga una llave con dos orejas de conejo.","En el inventario de la taquilla figura un par completo."]},{at:11,title:"El tren de las seis",intro:"La bomba se detiene. Por la rejilla del desag\xFCe llega el aviso de un cambio de and\xE9n. Un hombre te pide el billete. Tiene la voz de tu padre cuando todav\xEDa le quedaban dientes.",prompt:"Ordena las paradas del viaje que nunca hiciste de vuelta a casa.",records:[["La salida",`\u2014Pau, despierta. Ya han apagado las luces del and\xE9n.

Tu padre te cede la ventanilla. En el vidrio ves a Miquel con la frente apoyada en la tuya. Va montado en otro tren. Cuando el tuyo arranca tiene que echar a correr para seguir a tu altura.`],["El t\xFAnel",`Al entrar en el t\xFAnel dejas de ver a Miquel. Tu padre saca un bocadillo envuelto en la hoja del parte de bajas. Parte el pan con los pulgares y te ofrece la mitad con m\xE1s tomate.

\u2014Si te preguntan a qu\xE9 hora hemos salido, t\xFA di que estabas dormido.`],["El apeadero",`Sal\xEDs a la luz. El tren se detiene junto a un banco de cemento. Miquel est\xE1 all\xED, empapado, con una mano en el costado.

\u2014Abre, Pau. Que me he dejado a la ni\xF1a sola en casa.

Buscas la manilla. Tu padre te ha puesto la mano encima. Tiene una mancha de tomate en el pu\xF1o de la camisa.`],["La revisi\xF3n",`El revisor llega cuando el banco ya es un punto blanco en la monta\xF1a. Pide dos billetes. Tu padre ense\xF1a uno y se\xF1ala el hueco bajo el asiento.

\u2014El peque\xF1o viaja gratis.

Te miras las manos. Las u\xF1as llenas de carb\xF3n. Llevas treinta a\xF1os encogido ah\xED abajo y por fin te acuerdas de c\xF3mo se abre la puerta.`]],hint:"El tren arranca, entra en el t\xFAnel y para junto al banco. El revisor llega cuando el banco se aleja.",decision:["Tirar del freno","Pedir dos billetes"],reply:["El tren se para. Miquel sube de espaldas, arrastrando a alguien por las axilas. Reconoces a tu padre de joven. Est\xE1 llorando de miedo.","El revisor te alcanza los billetes. Uno lleva tu nombre. En el otro hay un espacio para que escribas el de la persona que te gustar\xEDa ser al llegar."],echo:["Por primera vez en seis meses, alguien baja del tren en el apeadero.","La taquillera encuentra dos billetes de ida grapados por la mitad."]});var Xi=i=>Array.from(i,Number);function Ul(i,e,t){let n=i.split("");return[n[e],n[t]]=[n[t],n[e]],n.join("")}var Nl=["Pau","J\xFAlia","Miquel","Esteve"],Gu=[1,2,5,8],Vu=["Control","Enfermer\xEDa","Taller","Radio","Comedor","Bombas","L\xEDnea 3"],ep=[[0,1],[0,2],[0,3],[1,3],[2,4],[3,4],[3,5],[5,6]],Kf="ABCDEFGHI",Hu=[{name:"La centralita",rule:"Lleva la llamada de Control a L\xEDnea 3 usando una sola vez cada cable. Los n\xFAmeros indican los cables libres en cada sala. Si te quedas sin salida, deshaz el \xFAltimo empalme.",start:"0",win:i=>i.length===ep.length+1&&i.endsWith("6"),view:i=>{let e=Qf(i);return"Ruta   "+Xi(i).map(t=>Vu[t]).join(" \u203A ")+`

`+Vu.map((t,n)=>t+" "+e.filter(s=>s.includes(n)).length).join("   \xB7   ")},moves:i=>{let e=Number(i.slice(-1));return Qf(i).filter(t=>t.includes(e)).map(([t,n])=>[Vu[t+n-e],i+(t+n-e)])}},{name:"El reloj de guardia",rule:"El reloj se par\xF3. Mide exactamente siete minutos con dos relojes de arena de cuatro y nueve minutos. Puedes darles la vuelta o dejar correr el tiempo hasta que uno se vac\xEDe. Pulsa \xABMarcar inicio\xBB para empezar a medir cuando quieras.",start:"0,0,-1",win:i=>i.split(",")[2]==="7",view:i=>{let[e,t,n]=i.split(",").map(Number);return"Arena arriba   "+e+" / 4 min     "+t+` / 9 min
Cron\xF3metro   `+(n<0?"sin iniciar":n+" min")},moves:i=>{let[e,t,n]=i.split(",").map(Number),s=Math.min(e||99,t||99),r=[["Voltear 4",[4-e,t,n].join()],["Voltear 9",[e,9-t,n].join()],["Marcar inicio",[e,t,0].join()]];return(s<99&&n+s<=7||s<99&&n===-1)&&r.push(["Dejar correr",[e?e-s:0,t?t-s:0,n<0?-1:n+s].join()]),r}},{name:"La cinta cortada",rule:"Coloca las seis secciones de cinta en orden del 1 al 6. El empalmador invierte el tramo que va desde el inicio hasta la marca que pulses, incluida esa marca.",start:"425163",win:i=>i==="123456",view:i=>"Inicio    "+i.split("").join("  \u2502  ")+"    Fin",moves:i=>[2,3,4,5,6].map(e=>["Invertir "+e,i.slice(0,e).split("").reverse().join("")+i.slice(e)])},{name:"El \xFAltimo puente",rule:"Cruza a los cuatro trabajadores en 15 minutos. La pasarela admite una o dos personas con una \xFAnica l\xE1mpara. El m\xE1s lento marca el tiempo. Alguien debe regresar con la l\xE1mpara hasta que todos est\xE9n a salvo.",start:"00000,0",win:i=>i.startsWith("11111"),view:i=>{let[e,t]=i.split(",");return["Mina","Salida"].map((n,s)=>n+(Number(e[4])===s?" \u25C9   ":"   ")+Nl.map((r,a)=>Number(e[a])===s?r+" ("+Gu[a]+")":"").filter(Boolean).join(" \xB7 ")).join(`
`)+`
Tiempo   `+t+" / 15 min"},moves:i=>{let[e,t]=i.split(","),n=[];for(let s=0;s<4;s++)for(let r=s;r<4;r++)if(e[s]===e[4]&&e[r]===e[4]&&+t+Gu[r]<=15){let a=Xi(e);for(let o of new Set([s,r,4]))a[o]=1-a[o];n.push([s===r?Nl[s]:Nl[s]+" + "+Nl[r],a.join("")+","+(+t+Gu[r])])}return n}},{name:"La receta de Merc\xE8",rule:"Reparte ocho litros de caldo en dos porciones de cuatro. Tienes recipientes de ocho, cinco y tres litros. Cada trasvase acaba cuando se llena el destino o se vac\xEDa el origen.",start:"800",win:i=>i==="440",view:i=>["Olla","Jarra","Cazo"].map((e,t)=>e+"   "+i[t]+" / "+[8,5,3][t]+" L").join(`
`),moves:i=>{let e=[8,5,3],t=["Olla","Jarra","Cazo"],n=[];for(let s=0;s<3;s++)for(let r=0;r<3;r++){let a=Xi(i),o=Math.min(a[s],e[r]-a[r]);s!==r&&o&&(a[s]-=o,a[r]+=o,n.push([t[s]+" \u2192 "+t[r],a.join("")]))}return n}},{name:"Los ra\xEDles",rule:"Intercambia los tres vagones rojos y los tres blancos. R solo avanza hacia la derecha y B hacia la izquierda. Cada vag\xF3n puede avanzar una plaza o saltar sobre un solo vag\xF3n hasta el hueco.",start:"RRR_BBB",win:i=>i==="BBB_RRR",view:i=>"V\xEDa    "+i.split("").join("   ")+`
Plaza  1   2   3   4   5   6   7`,moves:i=>{let e=[],t=i.indexOf("_");for(let n=0;n<7;n++)Math.abs(n-t)<=2&&i[n]===(n<t?"R":"B")&&e.push(["Plaza "+(n+1),Ul(i,t,n)]);return e}},{name:"Los fusibles del pozo",rule:"Apaga las nueve luces. Cada pulsaci\xF3n cambia la luz elegida y las contiguas en horizontal y vertical. Las diagonales quedan igual.",start:"101011101",win:i=>i==="000000000",view:i=>[0,3,6].map(e=>[e,e+1,e+2].map(t=>Kf[t]+(i[t]==="1"?" \u25CF":" \u25CB")).join("     ")).join(`
`),moves:i=>Array.from(Kf,(e,t)=>[e,Xi(i).map((n,s)=>Math.abs(t%3-s%3)+Math.abs(Math.floor(t/3)-Math.floor(s/3))<=1?1-n:n).join("")])},{name:"La \xFAltima bobina",rule:"Pasa los cuatro discos de la columna A a C. Solo puedes mover el disco superior de cada columna y nunca poner uno grande sobre otro m\xE1s peque\xF1o. El 1 es el menor. La izquierda de cada fila es la parte superior.",start:"0000",win:i=>i==="2222",view:i=>[0,1,2].map(e=>"ABC"[e]+"   "+(Xi(i).map((t,n)=>t===e?n+1:0).filter(Boolean).join("  \xB7  ")||"\u2014")).join(`
`),moves:i=>{let e=[];for(let t=0;t<3;t++)for(let n=0;n<3;n++){let s=Xi(i),r=s.indexOf(t),a=s.indexOf(n);r>=0&&(a<0||r<a)&&(s[r]=n,e.push(["ABC"[t]+" \u2192 "+"ABC"[n],s.join("")]))}return e}}];function Qf(i){return ep.filter(([e,t])=>!i.includes(""+e+t)&&!i.includes(""+t+e))}function tp(i,e){let t=new Set([e]),n=[{s:e,steps:[]}];for(let s=0;s<n.length;s++){let{s:r,steps:a}=n[s];if(i.win(r))return a;for(let[o,l]of i.moves(r))t.has(l)||(t.add(l),n.push({s:l,steps:[...a,o]}))}return null}Hu.push({name:"La ampliadora",rule:"Deja los tres tiempos en 4, 2 y 3. Cada pulsaci\xF3n suma un segundo a los canales indicados. Despu\xE9s del 5 vuelve el 0.",start:"000",win:i=>i==="423",view:i=>"Rojo   "+i[0]+"     Verde   "+i[1]+"     Azul   "+i[2],moves:i=>["Rojo y verde","Verde y azul","Solo azul"].map((e,t)=>[e,Xi(i).map((n,s)=>s===t||s===t+1?(n+1)%6:n).join("")])},{name:"La consigna",rule:"Forma 418. Girar una rueda suma 1 y resta 1 a la de su derecha. La \xFAltima solo gira ella misma. Las cifras van de 0 a 9.",start:"396",win:i=>i==="418",view:i=>"Cierre   "+i.split("").join("  \xB7  "),moves:i=>["Izquierda","Centro","Derecha"].map((e,t)=>[e,Xi(i).map((n,s)=>(n+10+ +(t===s)-+(s===t+1))%10).join("")])},{name:"V\xEDa muerta",rule:"Lleva la locomotora al extremo derecho con los coches en orden 1, 2, 3, 4. Puedes intercambiar la locomotora con un vecino o pasar el primer veh\xEDculo al final por la v\xEDa auxiliar o permutar los dos primeros.",start:"314L2",win:i=>i==="1234L",view:i=>"And\xE9n    "+i.split("").join(" \u2014 ")+`    Salida
L = locomotora`,moves:i=>{let e=i.indexOf("L"),t=[["Permutar",Ul(i,0,1)],["V\xEDa auxiliar",i.slice(1)+i[0]]];return e&&t.push(["Retroceder",Ul(i,e,e-1)]),e<4&&t.push(["Avanzar",Ul(i,e,e+1)]),t}});var Xt=i=>document.querySelector(i),{scene:Xe,cam:ot,r:Ti}=Nf();Xe.fog=new Ar(1314324,.083);Xe.background=new qe(1314324);Xe.add(new Gr(16771797,7755618,.85));function Ai(i,e,t,n,s,r){let a=new ls(n,s,r,1.5);return a.position.set(i,e,t),Xe.add(a),a}var qu=Ai(0,1,0,16768436,2,4);function Ji(i="",e="#666860",t="#f9ebce",n=!1){let s=document.createElement("canvas");s.width=128,s.height=128;let r=s.getContext("2d");if(r.fillStyle=e,r.fillRect(0,0,128,128),r.fillStyle="#14141688",r.fillRect(0,0,128,3),r.fillRect(0,0,2,128),n)for(let o=0;o<128;o+=8)r.fillStyle="#100c0c44",r.fillRect(o,0,1,128),r.fillStyle="#f8c89222",r.fillRect(o+1,0,1,128);if(!i){let o=r.createLinearGradient(0,0,0,128);o.addColorStop(0,"#09070599"),o.addColorStop(.15,"#09070500"),o.addColorStop(.78,"#13080500"),o.addColorStop(1,"#130805bb"),r.fillStyle=o,r.fillRect(0,0,128,128);for(let l of[6,121])for(let c of[6,121])for(let u=0;u<65;u++)r.fillStyle=u%4?"#6c2b1280":"#da864055",r.fillRect(l+Math.random()*9-4,c+Math.random()*10-4,1,Math.random()*5);n||(r.fillStyle="#160c0866",r.fillRect(0,108,128,12),r.fillStyle="#bfaa8277",r.fillRect(0,108,128,1)),r.fillStyle=n?"#181c1d55":"#162c30aa",r.fillRect(0,74,128,54),r.fillStyle="#ce522b",n||r.fillRect(0,70,128,3);for(let l of[6,121])for(let c of[6,121])r.fillStyle="#191919",r.fillRect(l,c,3,3);for(let l=0;l<80;l++)r.fillStyle="#310d041a",r.fillRect(Math.random()*128,Math.random()*128,1,Math.random()*40)}for(let o=0;o<7e3;o++)r.fillStyle=Math.random()>.5?"#0002":"#fff1",r.fillRect(Math.random()*128,Math.random()*128,1,1);r.fillStyle=t,r.textAlign="center",r.font="bold 30px monospace",r.fillText(i,64,78,116);let a=new Ui(s);return a.colorSpace=Bt,a.magFilter=dt,a}var jl=Ln("ceramic"),Qu=Ln("tread"),ed=Ln("wood"),Yl=Ln("seep"),Jl=Ji(),Ms=Ji("","#424344","",!0),ui=3289652;function X(i,e,t,n,s,r,a=ui,o=Xe,l=!1){let c=a.isTexture?{map:a}:{color:a},u=new ke(new Vn(n,s,r),l?new Wt(c):new st(c));return u.position.set(i,e,t),o.add(u),u}function pt(i,e,t,n,s,r,a="#182022",o="#ffdfab"){return X(i,e,t,n,s,.03,Ji(r,a,o),Xe,!0)}for(let i=5;i>=-17;i-=2){for(let e of[-2,0,2])X(e,-.06,i,2,.12,2,i<-2&&i>-10?jl:Qu),X(e,3.27,i,2,.12,2,Ms);for(let e of[-1,1]){X(3.1*e,1.6,i,.2,3.2,2,Jl),X(2.91*e,1.6,i-1,.17,3.2,.15);for(let t=0;t<3;t++)X(e*(2.1+t*.27),2.95,i,.19,.19,2,t===1?9911072:ui);X(.83*e,.006,i,.055,.01,1.85,13144119)}}var Ol=[];for(let i of[3,-1,-5,-9,-13,-17]){let e=i===-5||i===-17;X(0,3.13,i,2,.15,.55),X(0,3.04,i,1.8,.04,.32,e?16730403:12779519,Xe,!0),Ol.push(Ai(0,2.7,i,e?16724501:10485759,e?10:6,6))}for(let i of[6,-18,-2,-10]){for(let e of[-1,1])X(e*1.95,1.6,i,2.1,3.2,.25,Jl);X(0,2.84,i,1.8,.75,.3),i===6||i===-18?X(0,1.3,i,2,2.6,.2,Ms):pt(0,2.83,i+.17,1.58,.51,i===-2?"02  CL\xCDNICA":"03  RADIO")}var Zl=[];function Zi(i,e,t,n,s=.88){X(i,s/2,e,t,s,n,Ms),X(i,s,e,t+.06,.07,n+.06,10065804),Zl.push([i,e,t/2+.24,n/2+.24])}function td(i,e,t){Zi(i,e,2.4,1),X(i,1.34,e,1.33,.88,.72,8750199);let n=pt(i,1.36,e+.38,1.15,.66,t,"#062421","#78ffba"),s=Ai(i,1.4,e+.65,4390834,1.6,2);for(let r=0;r<8;r++)X(i-.5+r*.14,.95,e+.45,.1,.04,.14);return{screen:n,glow:s,base:n.material.map}}var sa=td(-1.6,.4,"\u25B6 03:17");td(0,-16.7,"ON AIR");var H1=new qe,W1=[Ji("NO CUELGUES","#301110","#ffc4a0"),Ji("RESPIRA","#082526","#bde8cc"),Ji("TE GRABA","#301110","#ffc4a0")];pt(-1.6,1.35,0,1,.45,"03:17","#092520","#87ffc4").rotation.y=Math.PI;for(let i of[1,-7,-13]){Zi(2.37,i,1,2,2.38);for(let e=0;e<10;e++){X(1.84,.22+e*.21,i,.05,.16,1.78);for(let t=0;t<4;t++)X(1.8,.22+e*.21,i+.68-t*.17,.03,.05,.09,t===e%4?16733990:6910315,Xe,!0)}}Zi(-2,-7.7,1.65,3,.6);X(-2,.77,-7.7,1.54,.29,2.9,13024680);X(-2,1,-7.5,1.23,.38,2.1,5663073);for(let i=0;i<6;i++)X(-2,1.11,-8.6+i*.07,.51,.44,.073,i%2?10655869:15655102);pt(-1.85,2,-9.84,1.25,1,"+","#86342a");Zi(1.86,-9.3,1.8,.74,1.85);pt(1.86,1.46,-8.9,1.5,.57,"A  B  C","#92331a");Zi(-2,-13,1.4,1.1);pt(-2,1.18,-12.49,1.1,.54,"REC 05");function ar(i,e,t=!1,n=!1,s=!1){let r=new Ue;Xe.add(r),r.position.set(i,0,e);let a=[];function o(_,R,w,I){let F=new js;return _.add(F),F.position.set(R,w,I),a.push(F),F}function l(_,R,w,I,F,L,z,q,O=1,N=8){let W=new ke(new Kt(.5*O,.5,1,N),new st({color:q,flatShading:!0}));return W.scale.set(F,L,z),W.position.set(R,w,I),_.add(W),W}let c=s?7616850:n?2373208:t?11948832:3767156,u=s?13940892:t?10905928:14787199,g=s?3942691:n?9668470:t?3615016:2628124,h=o(r,0,.88,0),f=o(h,0,.07,0),d=o(f,0,.49,0);if(l(h,0,.02,0,.42,.24,.31,c,.88),l(f,0,.19,0,.35,.42,.26,c,1.39),l(f,0,.04,0,.39,.066,.31,2301473),X(.12,.29,.175,.128,.09,.014,15655877,f),X(.11,.29,.185,.07,.015,.01,5389878,f),s){X(0,.35,.177,.14,.08,.019,16046515,f);for(let _=0;_<4;_++)X(0,.09+_*.06,.182,.018,.018,.012,16107142,f)}else if(n){for(let _=0;_<3;_++)X(.125,.218-_*.036,.182,.093,.014,.013,13210694,f);bn(-.11,.314,.184,.044,15056217,f)}else if(t){X(0,.35,.184,.33,.041,.019,14922841,f);for(let _=0;_<6;_++)X(-.09+_*.021,.312-_*.025,.188,.041,.035,.01,4599331,f)}else X(.154,.297,.197,.013,.055,.008,12007469,f),X(.154,.297,.198,.046,.014,.008,12007469,f),X(-.126,.277,.189,.021,.134,.021,2309476,f).rotation.z=.14;l(f,0,.46,0,.16,.17,.15,u),l(d,0,.12,0,.232,.31,.255,u,1.3),l(d,0,.265,-.026,.317,.14,.319,g,.81),l(d,0,.136,-.087,.31,.24,.197,g),l(d,0,.106,.143,.042,.075,.05,u,.3,5);let y=X(0,.044,.145,.081,.013,.018,4726305,d);if(s){l(d,0,.24,-.19,.25,.23,.22,g);for(let _ of[-1,1])l(d,_*.129,.185,-.081,.138,.294,.206,g,.81),l(d,_*.092,.255,.087,.162,.116,.141,g).rotation.z=_*.48,l(d,_*.161,.025,.035,.038,.045,.04,13938019),X(_*.125,.039,.096,.008,.063,.008,9856601,d).rotation.z=_*.2;ln([[-.18,.15,0],[-.14,.36,0],[0,.4,0],[.14,.36,0],[.18,.15,0]],2498602,.02,d);for(let _ of[-1,1])l(d,_*.18,.14,0,.184,.073,.18,2169890).rotation.z=1.57,bn(_*.062,.144,.158,.049,11894860,d);ln([[-.18,.13,0],[-.195,.021,.135],[-.116,.012,.208]],2169890,.011,d),X(-.11,.012,.205,.05,.039,.042,2301473,d)}else if(n){l(d,0,.32,0,.4,.14,.4,c,1.15),l(d,0,.269,0,.392,.035,.395,13738839),X(0,.25,.16,.34,.026,.18,1382179,d),X(0,.322,.216,.075,.05,.014,15907936,d),X(0,.072,.16,.136,.036,.03,g,d);for(let _ of[-1,1])bn(.059*_,.144,.157,.052,11897429,d);X(-.066,.15,.185,.054,.31,.05,9185588,f).rotation.z=-.22}else t?(l(d,0,.31,0,.37,.14,.38,14851365,.58),l(d,0,.25,.033,.39,.032,.44,16561465),X(0,.3,.172,.12,.08,.05,16772533,d,!0),l(d,0,.001,0,.26,.09,.28,g,1.08)):(l(d,0,.24,-.2,.19,.16,.18,g),l(d,-.112,.21,.091,.077,.19,.103,g,1.45).rotation.z=-.29,X(0,.054,.14,.226,.103,.057,10075835,d));let p=s?"operator":n?"rail":t?"miner":i===214?"shore":"ward";for(let _ of[-1,1])X(_*.062,.158,.15,.062,.006,.009,g,d).rotation.z=_*.08,l(d,_*.118,.18,.046,.039,.096,.054,g,.76,5),(s||n)&&(X(_*.099,.146,.11,.015,.009,.106,12227673,d).rotation.y=_*.35),!t&&!s&&!n&&(ln([[_*.105,.078,.154],[_*.15,.124,.022],[_*.145,.085,-.04]],13162446,.004,d),l(d,_*.134,.073,.02,.018,.021,.018,14136689));if((s||n)&&X(0,.15,.172,.03,.008,.01,12623975,d),t){for(let _=0;_<7;_++)X(.046+_*.011,.091+_*.005,.143-_*.002,.014,.025-_%3*.006,.009,6305833,d).rotation.z=-.42;for(let _ of[-1,1])X(_*.13,.291,.105,.052,.044,.031,15517040,d).rotation.y=_*.76}else if(n)for(let _=0;_<3;_++)X(.013,.113+_*.062,.174,.017,.017,.014,13999960,f);else if(s)for(let _=0;_<4;_++)X(-.15+_*.012,.243+_*.009,.091,.012,.05,.024,12028016,d).rotation.z=-.54;else{for(let _ of[.034,.058,.082])X(0,_,.169,.192,.005,.006,7576728,d);if(p==="shore")for(let _=0;_<6;_++)X(-.118+_*.043,.21,.115,.014,.096-_%3*.021,.067,g,d).rotation.z=-.22}let m=[],v=[],b=[],M=[],E=[];for(let _ of[-1,1])l(f,_*.213,.325,0,.159,.178,.226,c,.85),l(d,_*.086,.096,.09,.078,.079,.065,u,.93),X(_*.062,.143,.138,.059,.022,.012,12823697,d),X(_*.087,.104,.129,.038,.007,.011,8934988,d).rotation.z=_*.19;if(!t&&!n&&!s)for(let _ of[.27,.38])ln([[-.064,_,.172],[-.018,_+.012,.19],[.04,_-.02,.178]],2316369,.006,f);for(let _ of[-1,1])X(.098*_,.125,.124,.055,.015,.012,9983046,d).rotation.z=_*.16,X(.11*_,.398,.145,.16,.061,.041,t?7550242:10399405,f).rotation.z=_*.49,X(_*.122,.19,.16,.134,.128,.031,t?8796705:3302751,f),t?(X(.174*_,.225,.165,.044,.364,.023,14134369,f).rotation.z=-_*.15,bn(.059*_,.144,.157,.052,3155488,d)):!n&&!s&&ln([[_*.106,.414,.145],[_*.096,.203,.193],[0,.112,.201]],1644837,.009,f);t?X(0,.144,.159,.04,.01,.01,3351326,d):l(f,0,.117,.211,.059,.054,.03,12499375).rotation.x=1.57;for(let _ of[-1,1]){let R=o(h,.11*_,0,0),w=o(R,0,-.415,0);l(R,0,-.2,0,.17,.43,.185,t?c:2962749,1.27),l(w,0,-.18,0,.143,.39,.157,2697265,1.19),X(0,-.399,.036,.172,.13,.259,1512729,w),b.push([R,w,_]),R.rotation.x=_*.081,w.rotation.x=.06;let I=o(f,.239*_,.34,0),F=o(I,0,-.306,0),L=o(F,0,-.24,0);l(I,0,-.122,0,.135,.354,.152,c,1.18),l(I,0,-.194,0,.155,.05,.164,t?16767863:13884888),l(F,0,-.122,0,.087,.26,.099,t?c:u,1.42),l(L,0,-.064,0,.083,.15,.105,t?3350811:u),I.rotation.z=_*.13,m.push([I,F]),E.push(L),t&&_===1&&(l(L,0,-.013,0,.11,.022,.118,16107383),bn(0,-.08,.068,.027,16763736,L));for(let O=0;O<4;O++)l(L,0,-.139,(O-1.5)*.021,.034,.057,.019,t?4599847:u);l(d,_*.135,.103,0,.045,.085,.057,u);let z=new Ue;d.add(z),z.position.set(_*.061,.144,.147),X(0,0,0,.056,.025,.009,13483170,z);let q=X(0,0,.008,.024,.024,.01,2169882,z);X(-.004,.005,.015,.006,.006,.003,15060139,q,!0),v.push({lid:z,pupil:q}),X(.067*_,.118,.145,.049,.006,.006,t?5713708:10114625,d).rotation.z=_*.13,n&&(X(.089*_,.159,.143,.04,.004,.005,9525059,d).rotation.z=_*.28),M.push([X(_*.062,.172,.137,.072,.013,.018,g,d),_])}r.updateMatrixWorld(!0);let S=p==="ward"?new Ue:null;if(S){E[0].add(S),S.position.set(0,-.116,.051);let _=15119454;bn(0,0,.035,.034,_,S).rotation.x=Math.PI/2,X(0,0,.121,.016,.018,.115,_,S);for(let R of[.148,.173])X(.017,0,R,.037,.018,.014,_,S)}Af(a,new Set([y,...M.map(([_])=>_)]));let x=new Rr(a);return(_,R,w=!1)=>{if(r.visible=R,!R)return;S&&(S.visible=Y===1&&(!At||en==="nurse"));let I=Math.atan2(ot.position.x-i,ot.position.z-e),F=Math.hypot(ot.position.x-i,ot.position.z-e)<2.7,L=w?Math.sin(_*5.2)*Math.abs(Math.cos(_*1.3)):0;r.position.z=w?e+.63*Math.sin(_*1.3):e,r.position.y=w?.036*Math.abs(L):0;for(let[oe,Ie,J]of b)oe.rotation.x=J*.081+J*L*.44,Ie.rotation.x=.06+Math.max(0,-J*L)*.49;for(let[oe,Ie]of M)oe.rotation.z=Ie*(F?.32+.08*Math.sin(_*3):.065);r.rotation.y=w?Math.cos(_*1.3)*1.44:I*.84,f.rotation.x=(F?.044*Math.sin(_*.92):0)+.055+Math.sin(_*2)*.025,f.rotation.z=Math.sin(_*.92)*.031,d.rotation.y=I*.16+.17*Math.sin(_*.81),d.rotation.x=.08*Math.sin(_*1.6)+(F?.042*Math.sin(_*4.4):0);let z=At&&(s?en==="operator":n?en==="inspector":t?["worker","mine"].includes(en):en===(p==="shore"?"shore":"nurse")),q=(_+(n?.89:t?1.77:0))%(n?5.1:t?3.7:4.3),O=Math.min(1,Math.abs(q-.104)*10),N=Math.sin(_*.95+e)>.67?n?-.012:.012:0;for(let{lid:oe,pupil:Ie}of v)oe.scale.y=.06+O*(z&&t?.64:.94),Ie.position.x=N;for(let[oe,Ie]of M)oe.position.y=.177+(z&&Ie===1?.011*Math.sin(_*2.7):0);y.scale.y=z&&Math.sin(_*3)>.1?1.3+.74*Math.sin(_*11):.78,n&&z&&(d.rotation.x+=.12*Math.sin(_*1.72)),m.forEach(([oe,Ie],J)=>{let ue=F&&J===Number(t)?.5+.5*Math.sin(_*1.75):0;oe.rotation.x=(J===0?1:-1)*L*.43-.13-.56*ue+.045*Math.cos(_+J),Ie.rotation.x=-.2-ue*.98});let W=Math.max(0,(performance.now()-ec)/1e3),V=t||s?1:0,[$,ae]=m[V];if($.rotation.z=V?.13:-.13,E[V].rotation.z=d.rotation.z=0,z){let[oe,Ie,J,ue,be]=Ef(W,p);$.rotation.x=-.19-oe*Ie,$.rotation.z+=J*oe,ae.rotation.x=-.36-oe*(s?1.87:1.55),E[V].rotation.z=oe*(V?.54:-.52),d.rotation.x+=be,d.rotation.z=(t?-.08:.085)*oe,d.rotation.y+=ue,f.rotation.y=ue*.29,y.scale.y=W<6&&Math.sin(W*3)>.1?1.3+.74*Math.sin(W*11):.78}else f.rotation.y=0;r.updateMatrixWorld(),x.update()}}var q1=ar(-1.52,-4.75),X1=ar(21.54,1.1,!0);Zl.push([21.54,1.1,.56,.52]);function $l(i,e,t,n){let s=new ke(new hn(1,20),new Wt({transparent:!0,opacity:.46,color:525576}));return s.rotation.x=-Math.PI/2,s.position.set(i,.016,e),s.scale.set(t,n,1),Xe.add(s),s}for(let[i,e,t]of[[-1.6,.4,1.56],[0,-16.7,1.58],[-2,-7.7,1.22],[20,-16.3,1.5],[21.54,-8.92,1.58]])for(let n=1;n<4;n++){let s=$l(i,e,t+.14*n,.64+.15*n);s.material.opacity=.13}var j1=$l(-1.52,-4.75,.42,.32);$l(21.54,1.1,.45,.32);for(let[i,e,t,n]of Zl)$l(i,e,t*1.18,n*1.13);for(let i=0;i<8;i++){let e=new Hn([new D(-2.8,3,5-i*3),new D(-1.65,2.52-.26*Math.sin(i),4-i*3),new D(.58,3.19,3-i*3)]);Xe.add(new ke(new Oi(e,12,.031,5,!1),new st({color:1578006})))}for(let i=0;i<12;i++){let e=-2.77,t=2.7-i*1.64;X(e,1.55,t,.31,3.1,.12,4801607),X(e+.16,1.55,t,.04,.48,.13,13459498)}for(let i=0;i<5;i++){let e=-2.54+i*.12;X(e,.93,.73,.33,.012,.27,13944221).rotation.y=i*.4}for(let i=0;i<7;i++)X(-2.84,.85,-7.3+i*.2,.04,1.66,.19,i%2?5269865:7833476);pt(-1.88,1.9,-1.85,1.32,.82,"VALL  98","#762719");pt(1.94,1.86,-1.85,1.17,1.19,"01","#243339");pt(0,2.7,5.65,1.48,.44,"\u2193  B2","#842912").rotation.y=Math.PI;Ai(0,2.1,5.35,16732958,3,3);var vs=Ln("slate");for(let i=5;i>=-17;i-=2){for(let e of[17,19,21,23])X(e,-.09,i,2,.18,2,i<-10?vs:Qu),X(e,3.9,i,2,.18,2,Ms);for(let e of[-1,1])if(X(20+e*4,1.93,i,.17,3.86,2,i<-10?vs:Yl),X(20+e*3.4,1.93,i,.21,3.86,.22,6368288),X(20+e*.94,.012,i,.083,.017,1.76,15049549),i>0){let t=new ke(new Kt(.78,.78,3.4,12),new st({color:4088669}));t.position.set(20+e*2.88,1.7,i),Xe.add(t);for(let n of[.24,1.44,2.88])X(20+e*2.88,n,i,1.64,.1,1.65,ui)}else if(i<-10)for(let t=0;t<4;t++){let n=new ke(new as(1.31),new st({color:5317409,flatShading:!0}));n.position.set(20+e*3.45,t*1.25,i),n.rotation.x=i*t,Xe.add(n)}else for(let t=0;t<6;t++){X(20+e*3.06,.53*t,i,1.7,.075,2,ui);for(let n=0;n<4;n++)X(20+e*3.05,.53*t+.25,i-.73+n*.49,1.55,.42,.46,[8870209,6701879,9009504][(n+t)%3])}X(20,3.67,i,8,.21,.25,ui),(i+3)%4===0&&(X(20,3.51,i,.32,.11,1.5,i<-10?16737843:16770723,Xe,!0),Ai(20,2.86,i,i<-10?16722196:i<0?16758342:6671103,12,6))}for(let i of[6,-2,-10,-18]){for(let e of[-1,1])X(20+2.55*e,1.9,i,2.9,3.8,.24,vs);X(20,3.17,i,2.2,1.32,.27),i===6||i===-18?X(20,1.26,i,2.2,2.54,.21,Ms):pt(20,2.99,i+.16,1.87,.77,i===-2?"ARCHIVO":"POZO  4","#902c19")}Zi(18.47,-5.7,1.59,1.34);pt(18.47,1.1,-5.18,1.28,.49,"ACTAS","#754927");td(21.54,-8.92,"REBOBINAR");Zi(20,-16.3,2,1.12);for(let i=0;i<5;i++)X(19.32+.34*i,1.23,-16.3,.14,.72,.14,15647863);pt(20,1.91,-16.4,1.93,.67,"GE\xD3FONO","#500a09");var Y1=Ai(20,1.6,-15.4,16717323,6,5),op=new wt;op.setAttribute("position",new et(Array.from({length:1200},(i,e)=>e%3===0?Math.random()*5-2.5:e%3===1?Math.random()*3:Math.random()*24-18),3));var Vl=new Ir(op,new Js({size:.018,color:16768163,transparent:!0,opacity:.47}));Xe.add(Vl);function ln(i,e,t=.014,n=Xe){let s=new Hn(i.map(a=>new D(...a))),r=new ke(new Oi(s,16,t,6,!1),new st({color:e}));return n.add(r),r}function bn(i,e,t,n,s,r=Xe){let a=new ke(new os(n,n*.125,6,24),new st({color:s}));return a.position.set(i,e,t),r.add(a),a}function J1(i,e,t){X(i,e,t,1.04,.69,.22,2170142);let n=document.createElement("canvas");n.width=128,n.height=64;let s=n.getContext("2d"),r=new Ui(n);return r.colorSpace=Bt,r.magFilter=dt,X(i,e,t+.12,.93,.56,.018,r,Xe,!0),(a,o)=>{s.fillStyle="#061d1b",s.fillRect(0,0,128,64),s.fillStyle="#153531";for(let l=0;l<128;l+=8)s.fillRect(l,0,1,64),s.fillRect(0,l,128,1);s.fillStyle=o?"#ff8760":"#81f1a3",s.fillText(o?"P. SERRA   00":"ECG   076",5,11);for(let l=0;l<128;l++){let c=(l+a*46)%38;s.fillRect(l,o?36:36+Math.sin(l*.32)*1.3+(c>12&&c<17?-18*Math.sin((c-12)*1.3):0),2,2)}r.needsUpdate=!0}}var Z1=J1(-1.69,1.75,-9.6);X(-2.66,1.22,-8.32,.05,2.44,.05,12040620);X(-2.51,2.4,-8.32,.34,.046,.048,13287597);X(-2.39,2.13,-8.32,.19,.41,.13,10992306);X(-2.39,2,-8.24,.15,.13,.02,7870997);ln([[-2.39,1.96,-8.32],[-2.52,1.35,-8.1],[-2.42,.97,-7.95],[-2.14,1.2,-7.7]],5573903);for(let i=0;i<6;i++)X(-2,.99,-8+i*.24,1.245,.36,.078,4674896).rotation.y=Math.sin(i)*.055;for(let i=0;i<3;i++)X(1.38+i*.48,1.05,-8.902,.29,.26,.12,2763044);var $1=[0,1,2].map(i=>{let e=new Ue;return Xe.add(e),e.position.set(1.38+i*.48,1.05,-8.82),X(0,.075,.05,.17,.12,.17,15753511,e),e});X(1.84,1.53,-1.69,1.94,1.31,.1,5256234);for(let i=0;i<5;i++){let e=1.12+i*.36;X(e,1.54,-1.625,.3,.49,.022,i===4?2562580:14271128),i<4&&(X(e,1.59,-1.6,.142,.19,.016,5324598),X(e,1.43,-1.6,.24,.13,.016,3485232)),X(e,1.78,-1.598,.038,.038,.02,13644055)}pt(1.84,2,-1.61,1.72,.24,"TORN   04","#2d2726");var lp=pt(2.56,1.53,-1.59,.31,.48,"T\xDA","#802713");X(-2,1.29,-13,1.24,.76,.83,3156521);var K1=[-2.31,-1.69].map(i=>{let e=new Ue;e.position.set(i,1.43,-12.535),Xe.add(e),bn(0,0,0,.197,12365468,e);for(let t=0;t<3;t++)X(0,0,0,.36,.036,.025,12036241,e).rotation.z=t*Math.PI/3;return e});ln([[-2.5,1.44,-12.54],[-2.38,1.08,-12.54],[-1.62,1.08,-12.54],[-1.5,1.44,-12.54]],1051401);for(let i of[-1,1]){for(let e=0;e<4;e++){let t=i*2.39;X(t,1.19+e*.29,-17.67,.88,.19,.29,ui);for(let n=0;n<6;n++)X(t-.34+.134*n,1.19+e*.29,-17.51,.059,.046,.03,n===e?16734001:7702918,Xe,n===e)}for(let e=0;e<6;e++){let t=20+i*1.54,n=-10.64-e*1.22;X(t,.44,n,.072,.91,.072,11696953),X(t,.89,n,.067,.067,1.27,14130242),X(t,.41,n,.04,.04,1.27,8213034)}ln([[20+i*1.53,.1,-10],[20+i*.98,.09,-12],[20+i*1.26,.07,-14],[20+i*.79,.09,-16]],1118230,.044)}for(let i=0;i<9;i++){let e=18.04+i*.089;X(e,.93+i*.012,-5.7,.58,.013,.72,13086338).rotation.y=.3*Math.sin(i)}var Q1=bn(21.54,.8,1.1,.051,16764498),ev=ln([[21.54,.85,1.1],[21.5,1.05,1.1],[21.6,1.22,1.1]],14334072,.007),Dn=new Ue;Xe.add(Dn);for(let i=0;i<5;i++)X((i-2)*.18,1.06,0,.13,1.91,.16,1051664,Dn).rotation.z=(i-2)*.091;X(0,2.16,0,.31,.4,.32,1510929,Dn);for(let i of[-1,1])X(i*.066,2.18,-.171,.038,.017,.024,16756857,Dn,!0);var cp=[];for(let i of[-1,1]){for(let e=0;e<6;e++){let t=ln([[0,1.33+e*.094,-.12],[i*.21,1.28+e*.1,-.17],[i*(.29+e*.028),1.37+e*.091,0]],6832698,.016,Dn);cp.push(t)}ln([[i*.19,1.89,0],[i*.61,1.41,.03],[i*.51,.8,-.25],[i*.69,.28,-.35]],3283232,.056,Dn)}var Lt=Ai(0,0,0,16764574,0,2.9),tv=ar(41.47,-22,!0),nv=Ji("","#907e62","",!0),nd=Ji("","#673525","",!0),Kl=new Ue;Xe.add(Kl);var Ql=new Ue;Xe.add(Ql);var Xn=new Wr(16770734,0,13,.4,.57,1.3);Xe.add(Xn,Xn.target);Xn.castShadow=!0;Xn.shadow.mapSize.set(512,512);Xn.shadow.bias=-6e-4;Xn.shadow.normalBias=.02;Ti.shadowMap.type=cs;for(let i=5;i>=-33;i-=2){let e=i<-25,t=i<-17,n=i<-9,s=e?5:t?2:3.6;for(let r of[-1,1]){let a=40+r*s;if(X(a,2,i,.18,4,2,t?vs:Jl),X(40+r*s*.5,-.09,i,s,.18,2,e?vs:t?nd:n?jl:ed),X(40+r*s*.5,4,i,s,.18,2,t?vs:Ms),e)for(let o=0;o<4;o++){let l=new ke(new rn(1.69,0),new st({color:o%2?4990520:3613496,flatShading:!0}));l.position.set(a-r*.7,o*1.17,i),l.rotation.set(o,i,i*o),Xe.add(l)}else if(t){X(40+r*1.8,1.53,i,.17,3.1,.22,7422252),X(40+r*1.42,3.31,i,.23,1.28,.24,7882282).rotation.z=r*.71,X(40+r*.61,.04,i,.085,.075,2,10587513);for(let o=0;o<3;o++)X(40,.018,i-.7+o*.66,1.89,.034,.185,4664870)}else X(a-r*.16,1.9,i,.25,3.8,.14,ui),X(a-r*.31,3.24,i,.15,.21,2,8933686)}!t&&i%4!==1&&i%4!==-3&&X(40,3.72,i,1.67,.08,.19,n?10479087:16761482,Xe,!0)}for(let[i,e]of[[6,""],[-2,"COMEDOR"],[-10,"LAB 03"],[-18,"GALER\xCDA"],[-26,"COTA 0"],[-34,""]]){for(let t of[-1,1])X(40+t*3,2,i,4,4,.2,i<-18?vs:Jl);X(40,3.35,i,2,1.3,.25),e?pt(40,3.12,i+.16,1.78,.53,e):X(40,1.5,i,2,3,.25,Ms)}X(40,1.43,-10,2.1,2.84,.34,nd,Kl);for(let i=0;i<5;i++)X(40,.37+i*.48,-10.21,2,.095,.13,ui,Kl);for(let i of[-1,1]){for(let t of[3.7,-.26]){let n=40+i*2.39;for(let s of[-1,1])for(let r of[-1,1])X(n+r*.61,1.13,t+s*1.17,.085,2.26,.085);for(let s of[.44,1.62])X(n,s,t,1.37,.15,2.48),X(n,s+.137,t,1.29,.19,2.31,11772033),X(n,s+.23,t+.34,1.31,.23,1.52,i===1?4612182:8538173),X(n,s+.28,t-.84,.94,.18,.41,15127725)}let e=40+i*2.19;X(e,.89,-6,1.51,.1,4.14,nv);for(let t of[-7.6,-6,-4.4])X(e,.45,t,.17,.89,.17),X(e,.976,t,.64,.04,.45,10858409),X(e+.18,1.091,t,.135,.21,.135,14734520),X(e-i*.99,.47,t,.36,.91,.58,6046261);Zi(e,-14,1.76,5.87);for(let t=0;t<7;t++){let n=1.09+t%3*.07;X(e,1.11,-16+t*.65,.22,.38,.22,4748396),X(e,n+.22,-16+t*.65,.11,.14,.12,9991509)}}pt(38.56,1.49,1,.87,.49,"PAU");X(38.56,1.07,1,.61,.41,.035,15655356,Ql);for(let i=0;i<5;i++)X(38.35+i*.102,1.06,1.035,.068,.18,.021,3549989,Ql);pt(41.57,1.3,-6,1.04,.43,"TURNO");pt(38.46,1.37,-14,.98,.46,"REVELAR","#73191a");pt(40,2.8,-22,1.31,.38,"M. SERRA");X(40,.61,-32,1.63,1.22,1.31,nd);pt(40,1.61,-31.85,1.63,.67,"06:24","#490d16");var la=new Ue;Xe.add(la);la.position.set(40,2.07,-33);for(let i=0;i<12;i++){let e=bn(0,0,i*.06,1.76-i*.111,i%2?5712452:9973286,la);e.scale.y=.74}var np=Ai(40,2.64,1,16756075,8,7),iv=Ai(40,2.12,-31.1,16721169,6,6),up=pt(40,1.73,-10.26,1.84,.58,"MURO  1972","#37352f"),sv=Hf(Xe,ot,X,Tn,un),rv=Wf(Xe,X,pt,ln,bn),av=Vf(Xe,X,pt,bn,ui),ov=kf(Xe,X,pt,bn,ed),lv=qf(Xe,X,pt,jl,ui,Yl),cv=zf(Xe,X,pt,ln,ed,Yl,jl),uv=ar(161.37,-6,!1,!1,!0),dv=Cf(Xe,X,pt,ln,bn,Yl,Qu,Ln("water")),hv=ar(214,4),fv=ar(71.3,-8,!1,!0),Bl=new Map;for(let i of[...Xe.children]){if(i===sa.screen||i===up||i===lp||!(i instanceof ke)||!i.geometry.isBufferGeometry||i.geometry.type!=="BoxGeometry"||i.position.y<0&&i.position.y<-1)continue;let e=i.material,t=[e.type,e.map?.uuid,Math.floor(i.position.z/8),Math.floor((i.position.x+5)/20)].join("/");Bl.has(t)||Bl.set(t,[]),Bl.get(t).push(i)}for(let i of Bl.values()){if(i.length<2)continue;let e=i[0].material.clone(),t=i.map(n=>{n.updateMatrix(),Xe.remove(n);let s=n.geometry.applyMatrix4(n.matrix);if(!e.map){let r=s.getAttribute("position").count,a=new Float32Array(r*3);for(let o=0;o<r;o++)n.material.color.toArray(a,3*o);s.setAttribute("color",new zt(a,3))}return s});e.map||(e.vertexColors=!0,e.color.setHex(16777215)),Xe.add(new ke(El(t),e)),t.forEach(n=>n.dispose())}Xe.traverse(i=>{!(i instanceof ke)||!i.material.isMeshLambertMaterial||(i.castShadow=i.receiveShadow=!0,i.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",["#include <project_vertex>","if(gl_Position.w>0.18){"," vec2 scale=vec2(320.,180.);"," vec2 p=gl_Position.xy/gl_Position.w*scale;"," gl_Position.xy=mix(p,floor(p+0.5),0.38)/scale*gl_Position.w;","}"].join(`
`))})});var xt=0,nt=4.8,gt=0,kt=0,Y=0,At=!0,ys={},Sn,_s,ji=!1,cn=0,Tt=Xt("main"),Hl=Xt("#hud"),qt=!1,xs=!1,Yi=!1,ca=new Audio("turno.mp3"),Wl=new Audio("eco.mp3");ca.loop=!0;function ha(){ji&&tc.stop(),ca.muted=Wl.muted=ji,ca.volume=Y>=13?.34:At?.095:.18,Wl.volume=.37}function hi(){Wl.currentTime=0,Wl.play().catch(()=>{})}function id(){return se.full?36:19}function dp(){return Y===12?id():Y>=19?Y:Y>=13?Y-3:Y>=9?Y+7:Y+1}function pn(i){Y=i,Tn(!1,!0),dn(),ha()}function pv(){xt=40,nt=4.8,gt=kt=0,qt=!0,Yi=!0,xs=!1,pn(13),hi()}function mv(){xt=20,nt=-4.38,gt=kt=0,pn(9)}function Xu(){let i=Dl(se);Me("Recuerdos de Pau","Lo que creo recordar no siempre coincide con las cintas. Puedo cambiar de opini\xF3n.",[...i.map(e=>[e.title+(e.trust===void 0?"  \xB7  Nuevo":e.trust?"  \xB7  Lo creo":"  \xB7  Lo dudo"),()=>{let t=n=>{(se.trust??={})[e.stage]=n,Tn(),Xu()};Me(e.title,e.body,[["Lo recuerdo as\xED",()=>t(!0)],["No pudo ocurrir",()=>t(!1)],["Volver",Xu]])}]),["Volver a la bolsa",bs]])}function bs(){let i=["Linterna de servicio   /   "+(qt?"encendida":"apagada")];Y>=2&&i.push("Llave del cuadro de Cl\xEDnica"),Y>=4&&i.push("Casete 05   /   \xABPara cuando vuelva a preguntar por m\xED\xBB"),Y>=9&&i.push("Acta del 9 de abril   /   Relevo 06:15 \xB7 Bajada 06:20 \xB7 Derrumbe 06:24"),Yi&&Y!==13&&i.push("Foto   /   Detr\xE1s, una letra infantil dice \xABPap\xE1 con sus cuatro amigos\xBB."),Yi&&(Y>=15||Y<13)&&i.push("Recibo de cocina   /   5 bandejas \xB7 1 sin sal \xB7 mesa 7."),Yi&&(Y>=16||Y<13)&&i.push("Negativo   /   La c\xE1mara del comedor muestra un muro sin puerta."),Yi&&(Y>=17||Y<13)&&i.push("Llave del doce   /   Encontrada junto a Miquel."),Y===27&&i.push("En la mano   /   Casa \u2192 Garita \u2192 Auxilio"),Y>=30&&Y<=34&&((Y>=32||Y===31&&!se.eastFirst)&&i.push("Caseta A   /   Primero la lluvia"),(Y>=32||Y===31&&se.eastFirst)&&i.push("Caseta B   /   La voz al final"),Y>=33&&i.push("J\xFAlia   /   La campana va en medio")),Me("Bolsillos de Pau",i.join(`

`),[["Cerrar",dn],...Dl(se).length?[["Recuerdos de Pau",Xu]]:[],["Linterna",()=>{qt=!qt,bs()}]])}function hp(){xs=!xs,Me(xs?"Reverso   /   Abril":"Fotograf\xEDa   /   Dormitorio",xs?`\xABPap\xE1 con sus cuatro amigos\xBB. Una ni\xF1a ha dibujado un c\xEDrculo alrededor del hombre que lleva gafas.

Donde estaba tu pulgar queda una mancha blanca. La mancha crece.`:"Tu litera a\xFAn est\xE1 caliente. Cinco hombres brindan en el comedor de la foto. Miquel lleva unas gafas redondas sujetas con esparadrapo.",[["Dar la vuelta",hp],...xs?[["Guardar fotograf\xEDa",()=>{hi(),pn(14)}]]:[]])}function fp(){Me("Laboratorio   /   Caja de negativos",`Usa el recibo del comedor. Hay 5 bandejas, 1 dieta sin sal y una mesa marcada con el 7.

Bandejas \xB7 Dietas especiales \xB7 Mesa`,["715","517","571"].map(i=>[i,()=>i==="517"?Me("Ba\xF1o de revelado",`El comedor desaparece de la foto antes de que consigas sacar el papel de la cubeta.

Detr\xE1s de ti, alguien arrastra un mueble muy pesado.`,[["Recoger negativo",()=>{hi(),pn(16)}]]):Me("Cerradura","La rueda regresa a cero. En el recibo pone \xAB5 bandejas \xB7 1 sin sal \xB7 mesa 7\xBB.",[["Probar otra vez",fp],["Volver",dn]])]))}function gv(){switch(Y){case 13:xs=!0,hp();break;case 14:Me("Cocina   /   06:11",`La radio del comedor transmite un partido de f\xFAtbol. Cada vez que el p\xFAblico grita, las cucharas vibran.

RECIBO  \xB7  5 bandejas  \xB7  1 sin sal  \xB7  mesa 7

Al pie del papel hay una nota. \xABPau, revela las fotos antes de que llegue tu padre\xBB.`,[["Guardar recibo",()=>pn(15)]]);break;case 15:fp();break;case 16:Me("Galer\xEDa   /   06:20",`\u2014Dile a mi hija que deje de dibujarme con gafas. Ya me he operado.

Miquel te ofrece la llave. Tiene una tira de esparadrapo en el puente de las gafas. La voz de tu padre llega por el tubo de ventilaci\xF3n.

\u2014Pau. Cuatro firmas. \xBFLo has entendido?`,[["Aceptar la llave",()=>{hi(),pn(17)}]]);break;case 17:Me("Cavidad   /   06:24",`La llave encaja en el eje del registrador. Bajo el ruido de la piedra suena el gol que acabas de escuchar en el comedor. Esta vez lo oyes desde dentro de la monta\xF1a.

En el breve silencio que sigue al gol, cuatro hombres gritan tu nombre. El quinto te pide que le devuelvas la llave.`,[["Girar la llave",()=>{pn(18),hi()}]]);break;case 18:Me("Una pared de 1972",`Al otro lado del muro a\xFAn retransmiten el partido. Apoyas la oreja. Un comentarista lee uno por uno los nombres de los espectadores.

Cuando llega al tuyo, despiertas con la cara pegada al archivador.`,[["Volver a octubre",mv]]);break}}function xv(i){let e=Y>=13&&Y<19&&!At,t=ot.position.x>30&&ot.position.x<55;Kl.visible=up.visible=Y>=16,Ql.visible=Y===13,tv(i,t&&Y<17,!At),np.position.z=ot.position.z-1,np.intensity=t?ot.position.z<-18?1.1:6:0,iv.intensity=t?6+Math.sin(i*5)*3:0,la.rotation.z=.12*Math.sin(i*.8),la.scale.y=1+.1*Math.sin(i*4),Xn.intensity=qt&&!At?19:0,Xn.position.copy(ot.position),Xn.target.position.set(.03,-.05,-1).applyQuaternion(ot.quaternion).add(ot.position),Xn.shadow.autoUpdate=!!Xn.intensity&&Ct.profile!==0,t&&(Vl.position.x=40,Vl.position.z=ot.position.z+4),e?qu.intensity=qt?.72:.36:qu.intensity=2,Xt("#flash").textContent=qt?"F \u25CF":"F \u25CB"}function pp(){if(ha(),ca.paused&&ca.play().catch(()=>{}),!Sn){Sn=new AudioContext,_s=Sn.createGain(),_s.connect(Sn.destination),_s.gain.value=.045;for(let i of[49,50.2,98]){let e=Sn.createOscillator();e.frequency.value=i,e.connect(_s),e.start()}}Sn.resume()}function un(i=460){if(!Sn)return;let e=Sn.createOscillator(),t=Sn.createGain();e.frequency.value=i,e.connect(t),t.connect(_s),t.gain.exponentialRampToValueAtTime(.001,Sn.currentTime+.32),e.start(),e.stop(Sn.currentTime+.33)}var Ss=!1;function Tn(i=!1,e=!1){let t=[Y,xt,nt,gt,kt,cn,qt,Yi,se];if(Ss)return zu(t);Ou(t,i),(i||e)&&se.full&&Cl.some(n=>n.stage===Y)&&zu(t,Y)}var en="",ec=0,zl=-1,tc=Jf(Xe,X,ln),_v={...Xf,prologueMine:[[40.36,1.02,-20.3],[39.86,1.42,-27.1],[40,1.72,-32.8]],prologueWard:[[-.67,1.41,-5.58],[-1.29,1.76,-7.41],[-1.96,1.15,-8.4]],prologueCall:[[-.98,1.67,1.7],[-.44,1.28,1.12],[-.675,1.06,.58]],inspector:[[70.53,1.56,-6.65],[70.88,1.66,-7.16],[71.3,1.51,-8]],home:[[-1.48,1.65,3.54],[-.8,1.45,3.1],[-1.55,1.37,.55]],nurse:[[-.63,1.61,-3.22],[-.98,1.63,-3.92],[-1.52,1.53,-4.75]],worker:[[20.52,1.61,2.58],[21.1,1.52,2.06],[21.54,1.52,1.1]],tape:[[-1.31,1.61,-11.08],[-2.2,1.37,-11.56],[-2,1.34,-12.55]],bed:[[-.62,1.76,-6.76],[-1.11,1.54,-7.92],[-2,1.1,-8.43]],void:[[20,1.76,-11.15],[20,1.46,-14.5],[20,1.5,-16.43]],lost:[[20.4,1.2,2.44],[21.25,.87,1.68],[21.54,.82,1.1]],line:[[-.2,1.61,2.14],[-1.4,1.45,1.73],[-1.59,1.38,.8]]};function vv(i,e){en=e?"home":i.startsWith("J\xFAlia")?"nurse":i.startsWith("Miquel")?"worker":i.startsWith("Bombas")?cn?"worker":"lost":i.startsWith("Casete")?"tape":i.startsWith("Pulsera")?"bed":i.startsWith("III   /   La prueba")?"void":i.startsWith("03:17")?"line":"",en=Y===32&&i.startsWith("J\xFAlia   /")?"shore":Nu.find(t=>t.title===i)?.shot||Yf(i)||(i.startsWith("Ferran   /")?"inspector":en),tc.cue(en==="prologueMine"?"collapse":en==="prologueCall"?"tape":en,ji),Tt.dataset.scene=en,ec=performance.now(),Tt.classList.toggle("cut",!!en)}function yv(i){let e=At?en:"",t=Math.max(0,(performance.now()-ec)/1e3),{name:n,time:s}=jf(e,t,!!Ct.still),r=_v[n];tc.animate(e,t,!!Ct.still),ov(n,s,!!Ct.still),At&&Tt.dataset.camera!==n&&(Tt.dataset.camera=n);let a=rv(i,Y,nt,!!Ct.still);if(Lt.color.set(n==="inspector"?16760448:n==="shore"?11652863:n==="nurse"?11854817:16764574),Lt.intensity=0,Y>=29&&!r?(Lt.color.set(se.drained?15704911:8698351),Lt.position.set(210,3.8,0),Lt.distance=14,Lt.intensity=25+3*Math.sin(i*.92)):Lt.distance=2.9,Y>=25&&Y<=28&&!r&&(Lt.color.set(Y===27?7524283:16762499),Lt.position.set(160,2.52,Math.round(nt/6)*6),Lt.intensity=6+Math.sin(i*1.7)),Y>=22&&Y<25&&!r&&(Lt.color.set(Y===22?16745544:6422492),Lt.position.set(110,2.26,Y===22?-3:Y===23?-16.6:-24.2),Lt.intensity=7+Math.sin(i*2)),a&&!r&&(Lt.position.set(18.9,1.87,-5.45),Lt.color.set(cn?6733823:16729889),Lt.intensity=a*(3.7+Math.sin(i*2.2))),r){let u=n==="home"?.5-.5*Math.cos(s*.39):1-Math.exp(-s*.59);if(ot.position.set(...r[0]).lerp(new D(...r[1]),u),ot.aspect<=1.18&&ot.position.x<-35){let g=n==="register"?-49.79:n==="tin"?-55.91:-62.02;ot.position.set(g,2.38-.27*u,1.04),ot.lookAt(g,.14,0)}else ot.lookAt(...r[2]);ot.rotateY(ot.aspect>1.18?Math.atan(.33*ot.aspect):0),ot.aspect<=1.18&&ot.rotateX(-.32),Lt.position.copy(ot.position),Lt.position.y+=.23,["shore","worker","mine","operator","inspector","nurse"].includes(n)&&(Lt.position.x+=n==="operator"?-.36:.32),Lt.intensity=ot.position.x<-35?.54:n==="void"?1:n==="home"?1.1+.36*Math.sin(i*1.32):1.55}lv(i,Y,nt,un),dv(Y,i,se.drained),hv(i,Y>=29&&Y<=32),cv(Y,i,se.links||0),uv(i,Y===25||Y===26||Y===27&&!se.links),fv(i,Y===19||Y===20);let o=ot.position.x>10&&ot.position.x<30;q1(i,Y<5&&!o),X1(i,o&&(Y!==11||!!cn)),j1.visible=Y<5,Q1.visible=ev.visible=Y===11&&!cn;let l=Y===12&&(!At||en==="line")?Math.max(0,Math.min(1,(4.2-nt)/1.4)):0,c=se.rescue===1?1:se.rescue===2?2:0;sa.screen.material.map=l>.6?W1[c]:sa.base,sa.glow.color.setHex(4390834).lerp(H1.setHex(c===1?7715583:16732979),l),sa.glow.intensity=1.6+l*(1.4+.54*Math.sin(i*2)),lp.visible=Y===12;for(let u of K1)u.rotation.z=i*(Y>=3?2.45:.16);if($1.forEach((u,g)=>u.rotation.x=Y>2||li.includes("ABC"[g])?2.38:.32),Z1(i,Y>=5),Dn.visible=!At&&(Y===5&&nt<-10.6&&nt>-15.8||Y===11&&!cn&&nt<-9.4),Dn.position.set(o?20:0,0,o?-8:-8.5),cp.forEach((u,g)=>u.scale.x=1+.22*Math.sin(i*2.7+g*.36)),Dn.scale.x=1+.22*Math.sin(i*3),Dn.rotation.z=.08*Math.sin(i*1.7),Dn.scale.y=.98+Math.sin(i*3)*.035,Dn.visible&&zl!==Y){zl=Y;for(let u=0;u<3;u++)setTimeout(()=>{!At&&Y===zl&&un(105-u*12)},u*355)}}function nc(i=!0){return{full:i,eastFirst:!1,rainTalk:0,tuned:0,drained:void 0,yardVersion:1,byAct:{},links:0,rescue:0,stories:{},ticket:"",caseMs:0,otherMs:0,elapsed:0,entries:{},finished:!1}}var se=nc(),or=!1,ua=performance.now();function mp(){let i=performance.now();if(or&&document.hasFocus()&&!document.hidden&&!se.finished){let e=Math.max(0,Math.min(i-ua,2e3));se.elapsed+=e;let t=Rf(Y);se.byAct??={},se.byAct[t]=(se.byAct[t]||0)+e;let n=At&&Tt.classList.contains("case")?"caseMs":"otherMs";se[n]=(se[n]||0)+e}ua=i}function ci(i=se.elapsed){let e=Math.floor(i/1e3);return Math.floor(e/60)+" min "+String(e%60).padStart(2,"0")+" s"}function ju(i){Ss=!1,ad.reset(),se=nc(i),or=!0,ua=performance.now(),li="",qt=Yi=!1,zl=-1,cn=Y=xt=gt=kt=0,nt=4.8,Tn(!0),Me("D\xEDa 183   /   02:51",`El reloj acaba de retroceder veinticinco minutos. En la pared, las agujas siguen en las tres y diecisiete.

Llevas seis meses anotando temblores. Esta noche la aguja del sism\xF3grafo ha escrito tu nombre.

El monitor verde de la izquierda se ha encendido solo.

Gira hasta que la flecha apunte hacia arriba. Avanza con W, el stick izquierdo o \u25B2. Al llegar, usa E, A o el bot\xF3n Usar. Para ver el siguiente paso, pulsa Ayuda (H / RB).`+(i?`

Cuando abras un expediente, sigue el paso resaltado. Puedes pedir pistas y saltar el puzle.`:""),[["Levantarme",dn]])}var gp=[0,1,2,3,8,4,9,5,6,10,7];function xp(i){let e=0,t=Cl.flatMap((a,o)=>{let l=se.byAct?.[o];return l===void 0?[]:(e+=l,[String(o+1).padStart(2,"0")+"   "+a.title+"   \xB7   "+ci(l)])});se.elapsed-e>=1e3&&t.push("Anterior sin desglose   \xB7   "+ci(se.elapsed-e));let n=Object.values(se.entries).filter(a=>a.solved),s=n.filter(a=>a.skipped).length,r=Ss?"Repetici\xF3n":se.full?"Campa\xF1a":"Versi\xF3n breve";Me("Tiempo por cap\xEDtulo",r+"   /   "+ci()+`

`+t.join(`
`)+(se.full?`

Expedientes en la partida   `+n.length+" de 11   \xB7   Mecanismos saltados   "+s:"")+`

Incluye lectura y espera con la ventana activa. No cuenta el pr\xF3logo ni la pausa.`,[["Volver",i]])}function sd(){let i=se.caseMs||0,e=se.otherMs||0,t=se.elapsed-i-e;return ci()+"   \xB7   Expedientes "+ci(i)+"   \xB7   Recorrido y escenas "+ci(e)+(t>=1e3?"   \xB7   Sin desglose "+ci(t):"")}function kl(i,e,t){let n=se.entries[i]?.answer;return n===void 0?"":`

`+(n===0?e:t)}function Yu(i,e){if(!se.full||se.stories?.[i]!==void 0)return e();let t=ku[i];Me(t.title,t.question,[...t.labels.map((n,s)=>[n,()=>{(se.stories??={})[i]=s,e()}]),["Seguir sin responder",e]])}function _p(){let i=gp.flatMap(t=>{let n=qi[t],s=se.entries[t]?.answer;return s===void 0?[]:[n.echo[s]]});se.ticket&&i.push(se.ticket==="Pau"?"Ferran encuentra un diente bajo el asiento. Esta vez lo guarda para su due\xF1o.":"En la estaci\xF3n de llegada, Laia reconoce a su padre antes de que se quite el casco."),ku.forEach((t,n)=>{let s=se.stories?.[n];(s===0||s===1)&&i.push(t.after[s])}),se.rescue&&i.push(se.rescue===1?"En la placa de Teresa solo queda la fecha de nacimiento. Hoy, por primera vez, le han dado cuerda a su reloj.":"El sindicato recibe una cinta con la voz del director. En el reverso, Teresa ha escrito los nombres de todas las telefonistas."),se.drained!==void 0&&i.push(se.drained?"A nueve kil\xF3metros de la estaci\xF3n, un pescador oye a su hermano muerto pedirle que afloje el sedal.":"En la revisi\xF3n de diciembre, el agua del dep\xF3sito pesa exactamente lo mismo que cinco hombres."),se.rainTalk&&i.push(["","Dentro del guardapelo, J\xFAlia abre los ojos.","J\xFAlia le devuelve el guardapelo a tu madre. En la foto ya salen las dos.","El primer autob\xFAs recoge a una mujer descalza. Pide un billete hasta el mar."][se.rainTalk]);let e=Dl(se).filter(t=>t.trust!==void 0);e.length&&i.push(e.every(t=>t.trust)?"J\xFAlia lee el cuaderno y se detiene en tu firma. \xABYo te ense\xF1\xE9 a escribir as\xED. Ten\xEDas seis a\xF1os\xBB.":e.some(t=>t.trust)?"Dos tintas en el cuaderno. Bajo cada frase de Pau, alguien ha escrito a l\xE1piz la fecha en que va a suceder.":"Las p\xE1ginas que tachaste han quedado en blanco. Al trasluz se lee la presi\xF3n de una mano diminuta. \xABYo s\xED me acuerdo de ti\xBB."),Me("Despu\xE9s del turno",i.join(`

`)+`

Tiempo de partida   `+sd(),[["Repetir decisi\xF3n",wp],["Tiempos",()=>xp(_p)],["Men\xFA",di]])}var Mv=[[2,0,3,1],[1,3,2,0],[3,1,0,2],[2,3,1,0]];function bv(i){let e=qi[i],t=Hu[i],n=se.entries[i]??={read:[],order:[],history:[t.start],solved:!1},s=(h,f,d,y="",p="")=>{if(Me(h,f,d),Tt.classList.add("case"),Tt.querySelector("small").textContent="VALLFOSCA   /   "+String(gp.indexOf(i)+1).padStart(2,"0")+" DE "+qi.length+"    \xB7    "+ci(),y){let m=document.createElement("div");m.className="guidance",m.textContent=y,Tt.querySelector("h2").after(m)}if(p){let m=Array.from(Tt.querySelectorAll("button")).find(v=>v.textContent===p);m?.classList.add("suggest"),m?.focus({preventScroll:!0})}Tn()},r=h=>e.records[h][0],a=Mv[i%4];function o(){s(e.title,e.intro+(i===9?kl(8,"La foto del bolsillo cruje. En ella, el viejo ya lleva puesto el zapato.","En el cristal de la puerta, el ni\xF1o descalzo te hace sitio en el taburete."):i===10?kl(9,"La llave se engancha en la rejilla. Dos orejas de conejo asoman entre los barrotes.","Algo cojea por el and\xE9n. Cada dos pasos oyes el golpe de un pie desnudo."):i===7?kl(10,"Laia te pregunta si has visto bajar a su padre. Dice que lleva media hora esperando en el and\xE9n.","En el segundo billete aparece un nombre escrito a l\xE1piz. Laia Serra."):"")+`

`+n.read.length+" de 4 fragmentos le\xEDdos. "+(n.read.length===4?e.prompt:"Abre los fragmentos en el orden que prefieras."),[...a.map(h=>[(n.read.includes(h)?"\u2713  ":"")+r(h),()=>l(h)]),...n.read.length===4?[[n.solved?"Tomar decisi\xF3n":n.order.length===4?"Abrir mecanismo":"Ordenar fragmentos",()=>n.solved?g():n.order.length===4?u():c()]]:[],["Guardar y salir",dn]],n.read.length<4?"1 / 4 \xB7 Lee los fragmentos sin marcar.":"2 / 4 \xB7 Pulsa Ordenar fragmentos para continuar.",n.read.length<4?r(a.find(h=>!n.read.includes(h))):"Ordenar fragmentos")}function l(h){n.read.includes(h)||n.read.push(h);let f=a.find(d=>!n.read.includes(d));s(r(h),e.records[h][1],[...f===void 0?[]:[["Leer otro",()=>l(f)]],["Expediente",o],...n.read.length===4?[["Ir a la cronolog\xEDa",()=>c()]]:[]],n.read.length===4?"1 / 4 \xB7 Ya has le\xEDdo todo. Ve a la cronolog\xEDa.":"1 / 4 \xB7 "+n.read.length+" de 4 le\xEDdos. Pulsa Leer otro.",n.read.length===4?"Ir a la cronolog\xEDa":"Leer otro")}function c(h=""){s("Cronolog\xEDa",e.prompt+`

`+(n.order.map((f,d)=>d+1+"   "+r(f)).join(`
`)||"Elige el primer fragmento.")+`

`+h,[...a.filter(f=>!n.order.includes(f)).map(f=>[r(f),()=>{if(n.order.push(f),n.order.length<4)return c();if(n.order.every((d,y)=>d===y))return u();n.order=n.order.slice(0,n.order.findIndex((d,y)=>d!==y)),c("Hay un salto en la historia. He conservado el inicio que encaja.")}]),["Deshacer",()=>{n.order.pop(),c()}],["Pista",()=>c(e.hint)],["Ordenar por m\xED",()=>{n.order=[0,1,2,3],u()}],["Expediente",o]],"2 / 4 \xB7 Elige los t\xEDtulos del primero al \xFAltimo. Puedes usar Ordenar por m\xED.")}function u(h=""){let f=n.history[n.history.length-1];if(t.win(f))return n.solved=!0,un(680),g();let d=t.moves(f);s(t.name,t.rule+`

`+t.view(f)+`

`+(h||(d.length?"Movimientos   "+(n.history.length-1):"Sin salida. Deshaz el \xFAltimo movimiento.")),[...d.map(([y,p])=>[y,()=>{n.history.push(p),u()}]),["Deshacer",()=>{n.history.length>1&&n.history.pop(),u()}],["Reiniciar",()=>{n.history=[t.start],u()}],["Pista",()=>{let y=tp(t,f);u(y?"Prueba con \xAB"+y[0]+"\xBB.":"No hay salida desde aqu\xED. Deshaz movimientos o reinicia.")}],["Saltar",()=>s("Saltar mecanismo","Conservar\xE1s los fragmentos y podr\xE1s decidir qu\xE9 hacer con ellos.",[["Confirmar salto",()=>{n.solved=n.skipped=!0,g()}],["Volver",()=>u()]])],["Expediente",o]],"3 / 4 \xB7 Resuelve el mecanismo. Pista te indica el siguiente movimiento. Saltar conserva la decisi\xF3n.")}function g(){s(e.title,n.skipped?"La se\xF1al llega entrecortada. A\xFAn puedes elegir.":"La se\xF1al se estabiliza. El piloto de grabaci\xF3n se enciende.",e.decision.map((h,f)=>[h,()=>{n.answer=f,s("En la cinta",e.reply[f],[["Volver al turno",()=>{dn(),lr()}]])}]),"4 / 4 \xB7 Elige una respuesta. Despu\xE9s pulsa Volver al turno.")}n.solved?g():n.order.length===4?u():o()}function Ju(){let i=qi.flatMap((e,t)=>se.entries[t]?.read.length?[[e.title,()=>Me(e.title,"Elige un fragmento.",[...se.entries[t].read.map(n=>[e.records[n][0],()=>Me(e.records[n][0],e.records[n][1],[["Expedientes",Ju]])]),["Volver",Ju]])]]:[]);Me("Expedientes",i.length?"Tiempo de partida   "+sd():"No has abierto ning\xFAn expediente.",[...i,["Cerrar",dn]])}function dn(){tc.stop(),rc=-1,or=!0,ua=performance.now(),ha(),At=!1,Tt.style.display="none",Hl.hidden=!1,pp()}function Me(i,e,t,n=!1){Tt.classList.remove("chapters"),Tt.classList.toggle("home",n),ha(),vv(i,n),At=!0,ys={},Hl.hidden=!0,document.exitPointerLock?.(),Tt.classList.remove("case"),Tt.style.display="flex",Tt.innerHTML="<small>ESTACI\xD3 VALLFOSCA\u3000 /\u3000 \u22121400 M</small>"+(n?"<h1>THE LAST<br>SIGNAL<b>.</b></h1><em>404\u3000/\u3000ALPHA 2.1</em>":"<h2>"+i+"</h2>")+"<p>"+e+"</p><div></div>";for(let[s,r]of t){let a=document.createElement("button");a.textContent=s,a.onclick=()=>{pp(),un(),r()},Tt.lastElementChild.append(a)}Tt.querySelector("button").focus(),Tt.scrollTop=0}function ql(i){let e=Array.from(navigator.getGamepads?.()||[]).find(n=>n?.connected);function t(n,s){Lf(n,s),ql(i)}Me("Opciones",(e?"Mando conectado \xB7 "+(e.mapping==="standard"?"est\xE1ndar":"asignaci\xF3n propia"):"No se detecta mando. Pulsa un bot\xF3n para conectarlo.")+`
Resoluci\xF3n interna   `+Ti.domElement.width+" \xD7 "+Ti.domElement.height,[["Gr\xE1ficos \xB7 "+If[Ct.profile],()=>t("profile",3)],["Sensibilidad \xB7 "+Wi()+"\xD7",()=>t("sensitivity",4)],["Zona muerta \xB7 "+Math.round(Uu[Ct.dead]*100)+"%",()=>t("dead",4)],["Eje Y \xB7 "+(Ct.inverted?"invertido":"normal"),()=>t("inverted",2)],["C\xE1mara en escenas \xB7 "+(Ct.still?"Fija":"Cine"),()=>t("still",2)],["Pantalla completa",Fu],["Controles",()=>rd(()=>ql(i))],["Volver",i]])}function Xl(i,e=!1){if(Ss=e,!i)return di();ad.reset(),[Y,xt,nt,gt,kt,cn,qt=!1,Yi=!1,se=nc(!1)]=i,se.yardVersion||(se.byAct?.[7]!==void 0&&(se.byAct[8]=se.byAct[7],delete se.byAct[7]),se.yardVersion=1),Y>=29&&od(),or=!0,ua=performance.now(),li="",dn()}function vp(i=0){let e=Nu[i];if(!e)return ju(!0);Me(e.title,e.body,[[i===2?"Empezar turno":"Siguiente",()=>vp(i+1)],...i<2?[["Saltar introducci\xF3n",()=>ju(!0)]]:[],["Men\xFA",di]]),Tt.querySelector("small").textContent="PR\xD3LOGO    /    0"+(i+1)+"   DE   03"}function yp(){let i=Bu();Me("Cap\xEDtulos","Las repeticiones tienen un guardado independiente. Puedes avanzar desde cualquier cap\xEDtulo. Los t\xEDtulos anticipan lugares de la historia.",[...i?[["Retomar repetici\xF3n",()=>Xl(i,!0)]]:[],...Cl.map(({stage:e,title:t,location:n,x:s,z:r},a)=>[String(a+1).padStart(2,"0")+"   "+t,()=>{let o=Bu(e),l=nc();a>=5&&(l.ticket="Pau"),a>=7&&(l.rescue=1);let c=o||[e,s,r,0,0,a>=4?1:0,a===2,a>=2,l];o?.[8]&&Object.assign(c[8],{elapsed:0,caseMs:0,otherMs:0,byAct:{},finished:!1});let u=o?"Conservas tus decisiones. El tiempo de la repetici\xF3n empieza en cero.":a===0?"Comenzar\xE1s desde el primer objetivo.":"Este cap\xEDtulo a\xFAn no tiene un punto de entrada guardado. Usar\xE1s decisiones predefinidas.";Me(t,n+"   /   "+String(a+1).padStart(2,"0")+` de 09

`+u+`

`+(i?"Sustituir\xE1 la repetici\xF3n anterior. ":"")+"Tu campa\xF1a principal se conserva.",[["Jugar cap\xEDtulo",()=>{Xl(c,!0),Tn()}],["Volver",yp]])}]),["Men\xFA",di]]),Tt.classList.add("chapters"),Tt.querySelector("small").textContent="ARCHIVO   /   404"}function di(){or=!1,Ss=!1,Y=0,qt=!1;let i=Il(),e=i?(i[8]?.full?"Campa\xF1a":"Versi\xF3n breve")+"   /   "+Mn[i[0]][0]+"   /   "+ci(i[8]?.elapsed||0):"Pirineo catal\xE1n   /   Octubre de 1998";Me("",e,[...i?[["Continuar",()=>Xl(i)]]:[],["Nueva partida",()=>vp()],["Cap\xEDtulos",yp],["Versi\xF3n breve",()=>ju(!1)],["Opciones",()=>ql(di)],["Controles",()=>rd(di)],...Il(!0)?[["Partida anterior",()=>Me("Recuperar copia","Se intercambiar\xE1n la partida actual y el \xFAltimo punto de control guardado.",[["Recuperar",()=>Xl(Ff())],["Cancelar",di]])]]:[]],!0),Tt.querySelector("small").textContent="VALLFOSCA    /    \u22121400 M"}function rd(i){Me("Controles",`WASD o flechas para caminar y girar. Pulsa en la escena para mirar con el rat\xF3n. E para usar. G o LB resalta la flecha. H o RB abre Ayuda. P para pausar. F para linterna e I para inventario.

En m\xF3vil, arrastra para mirar. Mando est\xE1ndar con dos sticks, A para usar y Start para pausa. X para luz e Y para inventario. En men\xFAs usa la cruceta y A.

Autoguardado al avanzar. Hay luces fluctuantes.`,[["Volver",i]])}function ic(){At||(or=!1,Tn(),ra())}function ra(){Me("Pausa",(Ss?"REPETICI\xD3N   /   ":"")+sc[Y]+" / "+sd(),[["Seguir",dn],["Inventario",bs],["Controles",()=>rd(ra)],["Tiempos",()=>xp(ra)],["Expedientes",Ju],[ji?"Activar sonido":"Silenciar",()=>{ji=!ji,_s.gain.value=ji?0:.045,ha(),ra()}],["Pantalla completa",Fu],["Opciones",()=>ql(ra)],["Ayuda de ruta",fa],["Men\xFA",di]])}var sc=["Lee el monitor verde de Control","Habla con J\xFAlia en Cl\xEDnica","Restablece la corriente en el panel A B C","Busca REC 05 en Radio","Escucha la cinta en ON AIR","Vuelve a la cama de Cl\xEDnica","Ve al ascensor al fondo de Control","Habla con Miquel a la derecha","Lee las actas a la izquierda en Archivo","Rebobina en el monitor de la derecha","Activa el ge\xF3fono al final del Pozo","Da media vuelta y vuelve a Bombas","Regresa al monitor de Control"],Ei=[[-1.6,.4],[-1.52,-4.75],[1.86,-9.3],[-2,-13],[0,-16.7],[-2,-7.7],[0,5.86],[21.54,1.1],[18.47,-5.7],[21.54,-8.92],[20,-16.3],[21.54,1.1],[-1.6,.4]];sc.push("Abril \xB7 Examina la foto de la litera izquierda","Lee el recibo de la derecha en Comedor","Abre la caja de la izquierda en Laboratorio","Encuentra a Miquel en la galer\xEDa","Usa la llave en la cavidad","Da media vuelta y vuelve al muro del comedor");Ei.push([38.56,1],[41.57,-6],[38.46,-14],[41.47,-22],[40,-31.85],[40,-10.26]);Ei.push([68.52,0],[71.3,-8],[70,-17.35]);Ei.push([108.78,0],[110.89,-17.35],[110,-25.5]);Ei.push([158.52,0],[161.37,-6],[158.66,-12],[160.9,-19.35]);Ei.push(...wl.map(([i,e])=>[210+i,e]));sc.push(...Mn.slice(19).map(i=>i[1]));var Sv=Xt("header"),Tv=Xt("#bearing"),Av=Xt("#direction"),Ev=Xt("footer"),Gl=Xt("#compass"),ad=Zf(Xe,Xt("#whisper")),gs=[],rc=-1,Mp=0,bp=0,ip="";function wv(){gs=$f(xt,nt,Ei[Y],Ku,Y),rc=Y,Mp=xt,bp=nt}function ac(){Gl.classList.remove("ping"),Gl.offsetWidth,Gl.classList.add("ping")}function Sp(){let i=qi.findIndex(t=>t.at===Y),e=se.entries[i];return!se.full||i<0||e?.answer!==void 0?"":e?e.solved?"El mecanismo est\xE1 resuelto. Vuelve a interactuar y toma tu decisi\xF3n.":e.order.length===4?"Vuelve a interactuar para retomar el mecanismo. Puedes pedir una pista o saltarlo.":e.read.length===4?"Vuelve al expediente y pulsa Ordenar fragmentos.":"Vuelve al expediente. Te quedan "+(4-e.read.length)+" fragmentos por leer.":"Al usarlo abrir\xE1s una investigaci\xF3n. Lee las cuatro pistas, ord\xE9nalas y resuelve el mecanismo."}function fa(){Me("Objetivo "+dp()+" de "+id()+" \xB7 "+Mn[Y][0],(Y===11&&!cn?"Vuelve por Archivo y busca la alianza que ha dejado Miquel en Bombas.":Mn[Y][2])+`

`+(Sp()||"Cuando se ilumine Usar, pulsa E, el bot\xF3n A del mando o toca Usar.")+`

Gira hasta que la flecha apunte hacia arriba y avanza. En m\xF3vil arrastra para girar. Pulsa G o LB para destacar la flecha.`,[[da()?"Interactuar":"Ver flecha",()=>{dn(),da()?lr():ac()}],["Bolsa",bs]])}function Cv(i,e){let t=da(),[n,s]=Ei[Y];for(!t&&(rc!==Y||Math.hypot(xt-Mp,nt-bp)>.32)&&wv();gs.length&&Math.hypot(gs[0][0]-xt,gs[0][1]-nt)<.21;)gs.shift();let[r,a]=!t&&gs[0]||[n,s],o=Math.atan2(xt-r,nt-a)-gt,l=Math.atan2(Math.sin(o),Math.cos(o)),c=0,u=xt,g=nt;for(let[m,v]of[...gs,[n,s]])c+=Math.hypot(m-u,v-g),u=m,g=v;let h=Mn[Y][0],f=Mn[Y][1],d=(Ss?"\u21BA ":"")+dp()+" / "+id()+"   \xB7   "+h+"     "+(Y===11&&!cn?"Encuentra la alianza":f);d!==ip&&(ip=d,Sv.textContent=d,ac());let y=Math.abs(l)>2.46?"Media vuelta":l>.14?"Izquierda":l<-.14?"Derecha":"Avanza",p=e?"A":matchMedia("(pointer:coarse)").matches?"Toca Usar":"E \xB7 Usar";Av.textContent=t?p:y+" \xB7 "+Math.max(1,Math.round(c))+" m",Tv.style.transform="rotate("+-l+"rad)",Gl.classList.toggle("arrived",t),Ev.textContent=t?(Sp()?"Abrir investigaci\xF3n":"Interactuar")+"  \xB7  "+p:"",Xt("#use").classList.toggle("ready",t)}Xt("#help").onclick=fa;function da(){let[i,e]=Ei[Y],t=i-xt,n=e-nt,s=Math.hypot(t,n);return s<2.55&&-Math.sin(gt)*t-Math.cos(gt)*n>.22*s&&!(Y>=29?[]:Y>=25?[-3,-9,-15]:Y>=22?[]:Y>=19?[-11]:Y>=13?[-2,-18,-26]:[-2,-10]).some(r=>(r-e)*(r-nt)<0)}function Rt(){Y++,Tn(!1,!0),dn()}var li="";function Zu(){Me("Cuadro auxiliar",`A   Pozo      B   Radio      C   Cl\xEDnica

`+(li.length?"Rel\xE9s cerrados   "+li:"J\xFAlia dijo: primero Cl\xEDnica, despu\xE9s Radio y al final el Pozo."),["A","B","C"].map(i=>[i,()=>{li+=i,"CBA".startsWith(li)?li==="CBA"?(li="",Me("L\xEDnea abierta",`Por el interfono oyes a J\xFAlia.
\u2014La cinta est\xE1 a la izquierda, al entrar en Radio.

La mujer junto a la cama tiene la boca tapada y las manos a la vista.`,[["Cruzar a Radio",Rt]])):Zu():(li="",un(78),Me("Sobrecarga",`J\xFAlia golpea el cristal.
\u2014Primero los enfermos, luego la radio. El pozo al final.`,[["Reintentar",Zu]]))}]).concat([["Salir",dn]]))}function $u(){xt=110,nt=-19.2,gt=kt=0,pn(24)}function Tp(){xt=110,nt=1.35,gt=kt=0,pn(23)}function Rv(){if(Y===22)return Me("Purga   /   El ciempi\xE9s",`La v\xE1lvula cede. Algo se despliega entre los ra\xEDles. Cada una de sus patas lleva un anillo de boda.

La criatura trepa por la pared y cae detr\xE1s de ti.

Avanza recto hasta el cartel verde y pulsa Usar. Si prefieres explorar sin prisa, puedes cruzar sin persecuci\xF3n.`,[["Abrir y correr",Tp],["Cruzar sin persecuci\xF3n",$u]]);if(Y===23)return Me("Cierre   /   04","Te deslizas bajo la reja y tiras de la palanca. Una pata queda atrapada entre los barrotes. La alianza gira alrededor del hueso."+(se.ticket==="Pau"?`

Desde el t\xFAnel llega la voz del ni\xF1o. \xABEsa es la que perdi\xF3 mam\xE1\xBB.`:`

En la cara interior del anillo encuentras la fecha de la boda de Miquel. Miras las otras alianzas. Todas llevan la misma fecha.`),[["Soltar la palanca",$u]]);Me("Montacargas   /   03:16",`Los gusanos del desag\xFCe se enroscan alrededor del cable de subida. Durante un instante, el indicador del piso marca tu edad.

En el altavoz, J\xFAlia cuenta hacia atr\xE1s. La oyes tragar saliva antes de decir uno.`,[["Abrir en planta 0",()=>{xt=160,nt=5,gt=kt=0,pn(25)}]])}function Pv(){if(Y===25)return Me("Planta 0   /   Clausurada",`En la junta de las puertas del montacargas asoma un cable de tela. Tiras de \xE9l. Al otro extremo, en una sala sin luz, alguien arrastra una silla.

\xABA Teresa Vidal, telefonista. 1929 \u2013 1972. Sus compa\xF1eras de noche\xBB.

En la repisa hay un vaso de caf\xE9. La leche acaba de formar una piel tan fina que se rompe cuando soplas.`,[["Seguir el cable",Rt]]);if(Y===26)return Me("Teresa   /   Turno de noche",`\u2014De peque\xF1o te dorm\xEDas debajo de mi mesa. Cada vez que sonaba el timbre me dabas una patada en la espinilla.

Se sube la media. En la piel queda la marca de una suela diminuta.

\u2014He visto tu placa.
\u2014Ya. A las otras les dieron un reloj.

Se aparta un auricular para que escuches. Una mujer est\xE1 pidiendo una ambulancia para su hijo.`,[["Escuchar con Teresa",()=>Me("Teresa   /   El enlace",`\u2014En el setenta y dos le dije a tu madre que no quedaban l\xEDneas. Ment\xED. Tu padre ten\xEDa una conferencia con Barcelona y yo no me atrev\xED a cortarla.

La mujer del auricular dice tu direcci\xF3n.

\u2014Hoy te toca a ti, Pau. Primero llama a Casa. De all\xED pasa a la Garita. Que te abran la l\xEDnea de Auxilio.

Te escribe las tres palabras en el dorso de la mano.`,[["Ir a Enlaces",Rt]])]]);if(Y===27)return aa();Me("Planta 0   /   Salida",se.rescue===1?`Antes de que se cierren las puertas, oyes a tu madre dar las gracias. De fondo, un ni\xF1o protesta porque le han cortado la manga del pijama.

En el espejo del ascensor, la manga izquierda de tu uniforme se abre desde la mu\xF1eca hasta el hombro.`:`Del auricular cuelga un hilo de saliva. Teresa ha dejado de respirar para que puedas o\xEDr mejor.

Tu padre, en Barcelona, pregunta si todav\xEDa sigue ah\xED la chica de la centralita. Es la primera vez que le oyes llorar.`,[["Salir al patio",()=>{xt=210,nt=7,gt=kt=0,od(),pn(29)}]])}function aa(i=""){let e=["Casa","Garita","Auxilio"],t=se.links||0;if(t===3){let s=r=>{se.rescue=r,hi(),Rt()};return Me("L\xEDnea 0   /   Dos llamadas",`El piloto verde se enciende. Por un o\xEDdo escuchas a tu padre negociar el despido de Teresa. Por el otro, tu madre le cuenta a un m\xE9dico que el ni\xF1o se ha tragado una moneda.

En mitad de la frase el m\xE9dico empieza a repetir la \xFAltima s\xEDlaba. El cable no da para las dos voces.

Teresa te acerca las tijeras.
\u2014Esta vez me quedo contigo.`,[["Cortar la conferencia",()=>s(1)],["Mantener a tu padre",()=>s(2)]])}function n(s){if(s!==t)return un(75),aa("Esa clavija comunica. Conservas los enlaces correctos.");se.links=t+1,un(338+t*65),Tn(),aa()}Me("Enlaces   /   Mesa 0",`Conecta tres destinos en el orden que te dio Teresa.

`+(t?e.slice(0,t).join(" \u2192 "):"Ning\xFAn cable conectado")+"   \xB7   "+t+` de 3

`+i,[...[2,0,1].filter(s=>s>=t).map(s=>[e[s],()=>n(s)]),["Pista",()=>aa("Conecta ahora \xAB"+e[t]+"\xBB.")],["Conectar autom\xE1ticamente",()=>{se.links=3,Tn(),aa()}],["Volver a la sala",dn]])}function Iv(){let i=se.eastFirst;if(Y===29){let e=t=>{se.eastFirst=t,od(),Rt()};return Me("IV   /   El patio de la lluvia",`Al salir del ascensor te mojas los zapatos. Hace seis meses que no ves el cielo.

En la pared, un plano del antiguo dep\xF3sito. Dos casetas recog\xEDan la lluvia para medir la contaminaci\xF3n de la mina. Al pie del plano, tu firma y una instrucci\xF3n.

\xABSi los dos registros coinciden, no abra la compuerta\xBB.

Alguien ha tachado el \xABno\xBB con una moneda.`,[["Primero el oeste",()=>e(!1)],["Primero el este",()=>e(!0)]])}if(Y===30||Y===31){let e=Y===30!==i,t=Y===30?"Buscar la otra caseta":"Buscar a J\xFAlia",n=Y===30?"En la caseta de enfrente se enciende una luz. Una mano empa\xF1a el cristal desde dentro.":"Vuelves a mirar el registro. Las dos casetas cuentan lo mismo. Cinco personas sobre el agua. Solo cuatro en la pasarela.";return e?Me("Caseta A   /   La tira de papel",`El pluvi\xF3metro escupe una cinta de papel cuadriculado. Empieza el nueve de abril y termina esta madrugada. Una l\xEDnea recta atraviesa los seis meses.

En el margen hay una huella de pie descalzo. Apoyas tu mano. Del papel sube el calor de una baldosa al sol.

En el reverso, la letra de Miquel. \xABPara escuchar el dep\xF3sito, empieza por la lluvia\xBB.`,[["Dar la vuelta a la tira",()=>Me("Caseta A   /   06:24",`La cuadr\xEDcula se vuelve transparente. Ves cinco sombras cruzar la superficie del dep\xF3sito. Contienes el aliento. La del centro se para a esperarte.

`+n,[[t,Rt]])]]):Me("Caseta B   /   El parte de voz",`La caja contiene un micr\xF3fono envuelto en un calcet\xEDn de lana. Lo reconoces por el hilo verde con que tu madre te zurc\xEDa los talones.

MIQUEL   Pau, voy a poner el micro al borde del agua. Quiero que le digas a mi mujer lo que oyes.

Cuatro pares de botas. Un ni\xF1o contando con la boca llena de agua.

MIQUEL   Y al final, cuando te lo pida, le das la voz.`,[["Acercar el micr\xF3fono",()=>Me("Caseta B   /   La quinta voz",`Te pones el calcet\xEDn en la oreja. Las cuatro personas del puente acaban de llegar al otro lado. El ni\xF1o sigue contando. Al llegar a tu edad, vuelve a empezar.

`+n,[[t,Rt]])]])}if(Y===32){let e=t=>{se.rainTalk=t,Rt()};return Me("J\xFAlia   /   La orilla",`\u2014Cuando te sacaron del agua se te hab\xEDa deshecho el carnet en el bolsillo. Me pas\xE9 toda la noche juntando trocitos encima de una bandeja de acero.

Te ense\xF1a las yemas de los dedos, te\xF1idas de azul.

\u2014En la foto sal\xEDas con el uniforme de Radio. En la fecha de nacimiento pon\xEDa el lunes pasado.

Le preguntas c\xF3mo se escucha el dep\xF3sito.
\u2014Primero lo de la caseta A, despu\xE9s la campana y al final lo de la B.`,[["Preguntar por la foto",()=>Me("J\xFAlia   /   El carnet",`\u2014\xBFTodav\xEDa la tienes?

\u2014Me la pidi\xF3 tu madre. Le recort\xF3 los bordes para meterla en un guardapelo.

Se toca el cuello. Acaba de darse cuenta de que lo lleva puesto.

\u2014Si te lo doy, \xBFme dejas ir a casa?`,[["Aceptar el guardapelo",()=>e(1)],["Que lo conserve",()=>e(2)]])],["Decirle que vuelva a casa",()=>Me("J\xFAlia   /   El relevo",`\u2014\xBFY qui\xE9n va a quedarse contigo?

La respuesta llega desde el agua con tu voz de ni\xF1o.

\u2014Yo.

J\xFAlia se quita los zapatos y los ata por los cordones. Se marcha con ellos al hombro, sin volver la cabeza.`,[["Ir al repetidor",()=>e(3)]])]])}if(Y===33)return oa();if(Y===34){let e=t=>{se.drained=t,hi(),Rt()};return Me("Dep\xF3sito   /   Cota 404",`Cinco caras asoman al ras del agua. Todas tienen la peque\xF1a cicatriz que te hiciste al aprender a afeitarte.

`+(se.rescue===1?"Una de ellas escupe una moneda contra la rejilla.":"La de en medio repite palabra por palabra la llamada de tu padre.")+`

Debajo del volante, una inscripci\xF3n. \xABVaciado al cauce del pueblo\xBB.

El ni\xF1o deja de contar.
\u2014Pau, aqu\xED abajo ya no cabemos.`,[["Abrir al r\xEDo",()=>e(!0)],["Sellar el dep\xF3sito",()=>e(!1)]])}Me("Patio   /   El umbral",(se.drained?"Al otro lado del muro, el r\xEDo empieza a bajar con la voz de cinco hombres. Un perro ladra en el pueblo. Los cinco le contestan por su nombre.":"La lluvia cesa. El dep\xF3sito queda lleno hasta el borde. Al pasar junto a la barandilla, algo golpea el metal desde dentro. Dos golpes, una pausa, otro golpe.")+`

`+(se.rainTalk===1?"El guardapelo se abre en tu bolsillo. Detr\xE1s de la foto hay otra, de J\xFAlia durmiendo en el banco del and\xE9n.":"Sobre el bot\xF3n de llamada, una huella azul.")+`

Al fin se enciende el letrero de Control.`,[["Volver a Control",Ap]])}function od(){for(let i of[0,1]){let e=se.eastFirst?1-i:i;Ei[30+i]=[210+wl[1+e][0],-4],Mn[30+i][1]=e?"Ve a la caseta B \xB7 Este":"Ve a la caseta A \xB7 Oeste",sc[30+i]=Mn[30+i][1]}rc=-1}function oa(i=""){let e=["Lluvia","Campana","Voz"],t=se.tuned||0;if(t===3)return Me("Antena   /   Canal abierto",`Entre la lluvia y la voz del ni\xF1o, la campana de la iglesia da las tres. A cada golpe, una ventana del pueblo se ilumina bajo el agua.

La \xFAltima es la de tu cocina. Tu madre est\xE1 de espaldas, esperando a que hierva la leche.`,[["Bajar al dep\xF3sito",Rt]]);function n(s){if(s!==t)return un(78),oa("La aguja cae. Se mantienen los canales correctos.");se.tuned=s+1,un(265+90*s),Tn(),oa()}Me("Antena   /   Repetidor",`Reconstruye el sonido del dep\xF3sito. La caseta A indicaba el primer canal y la B, el \xFAltimo. J\xFAlia te dio el del medio.

`+(e.slice(0,t).join(" \u2192 ")||"Sin se\xF1al")+"   \xB7   "+t+` de 3

`+i,[...[2,0,1].filter(s=>s>=t).map(s=>[e[s],()=>n(s)]),["Pista",()=>oa("Prueba con \xAB"+e[t]+"\xBB.")],["Sintonizar autom\xE1ticamente",()=>{se.tuned=3,Tn(),oa()}],["Volver al patio",dn]])}function Ap(){xt=0,nt=4.8,gt=kt=0,pn(12)}function Lv(){if(Y===19)return Me("And\xE9n 2   /   Sin parada","El ascensor se abre al aire libre. Te llega el olor de la lana mojada. La m\xE1quina te devuelve un billete todav\xEDa caliente."+kl(10,"En el canto se lee \xABFreno de emergencia\xBB. Te han cobrado el retraso en a\xF1os.","Los dos billetes est\xE1n grapados. Al separarlos queda un agujero justo donde deber\xEDa ir el apellido.")+`

En la v\xEDa alguien silba la canci\xF3n que tu padre tarareaba antes del derrumbe.`,[["Picar el billete",()=>{hi(),Rt()}]]);if(Y===20){let i=e=>{se.ticket=e,Yu(2,()=>{Rt(),hi()})};return Me("Ferran   /   Interventor",`\u2014Conozco esa mano. Tu padre me la pas\xF3 por la ventanilla para que te subiera al tren. T\xFA te agarraste tan fuerte que tuve que hacer el trayecto entero de pie.

Se quita el guante. Lleva cuatro peque\xF1as medias lunas blancas en la palma.

\u2014Cada noche bajo aqu\xED a buscar al ni\xF1o. Y cada noche me bajas t\xFA, un poco m\xE1s viejo. \xBFA qui\xE9n le doy el asiento?`,[["A Miquel",()=>i("Miquel")],["Al ni\xF1o",()=>i("Pau")]])}Me("Salida   /   Un viajero",se.ticket==="Pau"?`El revisor ha desaparecido. A trav\xE9s de los barrotes, un ni\xF1o te ense\xF1a la palma abierta. Acaba de perder un diente.

Cuando el torno gira, notas que te cabe la lengua en el hueco.`:`En el asiento junto a la ventanilla hay un casco amarillo. Una mano limpia el vaho desde dentro y escribe LAIA al rev\xE9s para que puedas leerlo.

Por la megafon\xEDa se oye a Ferran pedirte que sueltes ya la mano.`,[["Bajar a Drenaje",()=>{xt=110,nt=5,gt=kt=0,pn(22)}]])}function lr(){if(At)return;if(!da()){fa();return}let i=qi.findIndex(e=>e.at===Y);if(se.full&&i>=0&&se.entries[i]?.answer===void 0){bv(i);return}if(un(195),Y>=29){Iv();return}if(Y>=25){Pv();return}if(Y>=22){Rv();return}if(Y>=19){Lv();return}if(Y>=13){gv();return}switch(Y){case 0:Me("Registro autom\xE1tico   /   03:17",`VOZ 1   \xBFCu\xE1ntos bajasteis?
T\xDA   Cuatro.
VOZ 1   Vuelve a contar.

La hora del sistema marca las 02:51. Faltan veintis\xE9is minutos para que digas eso.`,[["Buscar a J\xFAlia",Rt]]);break;case 1:Me("J\xFAlia   /   Enfermer\xEDa",`\u2014Me dijiste que lo desenchufara si volv\xEDa a hablar.
\u2014\xBFAl director?
\u2014Al altavoz, Pau.

Te pone una llave en la mano. Sigue sujet\xE1ndote los dedos.
\u2014Ayer me llamaste mam\xE1, Pau. \xBFTe acuerdas de eso?
\u2014El cuadro est\xE1 al fondo a la derecha. Primero Cl\xEDnica, despu\xE9s Radio y al final el Pozo.`,[["Coger la llave",()=>Yu(0,Rt)]]);break;case 2:Zu();break;case 3:Me("Casete 05",`En la etiqueta reconoces tu letra.

\xABPara cuando vuelva a preguntar por m\xED.\xBB

Hay un pelo atrapado entre las dos mitades de la carcasa. Todav\xEDa est\xE1 h\xFAmedo.`,[["Llevar al terminal del fondo",Rt]]);break;case 4:Me("Transcripci\xF3n   /   Cara B",`J\xDALIA   Pau, si puedes o\xEDrme, mueve un dedo.

Se oyen tres golpes en metal.

J\xDALIA   Bien. Ahora intenta abrir los ojos. Voy a quitarte las vendas.

Se oye tu voz, muy cerca del micro. \xABJ\xFAlia, si abre los ojos, \xBFqu\xE9 hacemos conmigo?\xBB`,[["Volver a la cama",Rt]]);break;case 5:Me("Pulsera de ingreso",`PAU SERRA   /   T\xC9CNICO DE RADIO

El hombre de la cama te sujeta por la mu\xF1eca. Sientes tus propios dedos apretando desde el otro lado.

J\xFAlia ha dejado una nota en la mesilla. \xABSi vuelves a o\xEDrte en la cinta, no contestes. La \xFAltima vez os despertasteis los dos\xBB.`,[["Soltar la mano",Rt]]);break;case 6:Me("II   /   El parte de bajas",`El ascensor est\xE1 abierto. Alguien ha pegado una foto al bot\xF3n de la planta inferior.

En la foto, J\xFAlia y t\xFA sopl\xE1is las velas de una tarta. Llevas el uniforme de un hombre al que enterraste en abril.

Al dorso, la fecha de ma\xF1ana. Al cerrarse las puertas descubres una segunda foto pegada a la primera. En esa, J\xFAlia sopla sola.`,[["Bajar a Bombas",()=>{xt=20,nt=4.8,gt=kt=0,Rt()}]]);break;case 7:Me("Miquel   /   Bombas",`\u2014\xBFTodav\xEDa te hace eso de los dedos?

Al levantar la mano, Miquel descubre una alianza atada a la mu\xF1eca con un cordel.

\u2014Cada vez que te pregunta cu\xE1ntos somos, le ense\xF1as cuatro. Entonces me toca bajar. Hoy me gustar\xEDa cenar con vosotros.`,[["Preguntar por la alianza",()=>Me("Miquel",`\u2014Mi mujer me la mand\xF3 por el montacargas. Aqu\xED abajo se me hinchan las manos.

\xBBBusca el parte del d\xEDa del derrumbe en el archivo. Tengo que ense\xF1arle a la mutua que estaba fichado. Si no, a ella no le queda nada.`,[["Buscar el parte",()=>Yu(1,Rt)]])]]);break;case 8:Me("Archivo   /   9 de abril",`Dos hojas unidas por un clip oxidado.

06:15   Entra el relevo. Cuatro firmas.
06:20   Miquel baja a recoger una llave.
06:24   Se hunde la galer\xEDa.

En el margen, de tu pu\xF1o y letra, \xABBorrar los nueve minutos. Que parezca que lleg\xF3 tarde\xBB.`,[["Memorizar las horas",()=>Me("9 de abril   /   06:09","Una fotograf\xEDa cae de la carpeta. En la imagen duermes sobre una litera, con el uniforme de Miquel. El papel est\xE1 tibio.",[["Entrar en el recuerdo",pv]])]]);break;case 9:Ep();break;case 10:Me("III   /   La prueba",`El ge\xF3fono repite la voz de tu padre, el director.

\u2014Pau, si reconocemos que lo mand\xE9 bajar, nos cierran esto. Firma t\xFA por m\xED.

La aguja abre una l\xEDnea en el papel. Del altavoz sale el ruido de una cuchara golpeando un plato. Miquel sigue esperando la cena.`,[["Emitir el parte original",()=>sp(!0)],["Borrar a Miquel del turno",()=>sp(!1)]]);break;case 11:Me("Bombas   /   03:16",cn?`Miquel sostiene el resguardo de la transmisi\xF3n. Lo pliega en cuatro y te lo guarda en el bolsillo.

\u2014Gu\xE1rdalo t\xFA. Yo siempre me dejo los papeles en el mono y luego van a la lavadora.`:`En el suelo hay una alianza. El cordel sigue tenso, suspendido en el aire a la altura de una mu\xF1eca.

Una voz al otro lado de la puerta pregunta qui\xE9n se queda a cenar.`,[[se.full?"Abrir el ascensor":"Subir a Control",()=>{if(!se.full)return Ap();xt=70,nt=6,gt=kt=0,pn(19)}]]);break;case 12:Me("03:17   /   Llamada entrante",`\u2014\xBFCu\xE1ntos bajasteis?

J\xFAlia te mira desde el reflejo del monitor. Levanta cuatro dedos. En la cama, al fondo, un hombre levanta uno m\xE1s.

En el auricular, Laia coge aire. Te espera.`+(se.rescue===1?`

En la palma de tu mano hay una moneda h\xFAmeda. Al fondo de la l\xEDnea Teresa le dice a tu madre que ya puedes respirar.`:se.rescue===2?`

Tu padre sigue en la otra l\xEDnea. De pronto se oye un clic. \xABAhora, Pau\xBB, susurra Teresa. \xABEsta parte tambi\xE9n queda grabada\xBB.`:""),[["Cuatro",()=>Wu(0)],["Cinco",()=>Wu(1)],["Colgar",()=>Wu(2)]])}}function sp(i){cn=+i,un(i?720:80),Rt()}function Ep(){Me("Magnet\xF3fono   /   Recuperaci\xF3n","La cinta se detuvo al derrumbarse la galer\xEDa. Retrocede hasta el instante en que Miquel baj\xF3 por la llave.",[2,4,9].map(i=>["\u2212"+i+" min",()=>i===4?Me("06:20   /   Canal restaurado",`\u2014Miquel, baja a por la del doce.
\u2014Ya voy, se\xF1or Serra.

Tu padre tararea mientras espera. La grabaci\xF3n sigue en el ge\xF3fono del pozo.`,[["Ir al pozo",Rt]]):Me("06:"+String(24-i),"Solo se oye el motor. La cinta termina a las 06:24. Miquel baj\xF3 a las 06:20.",[["Rebobinar",Ep]])]))}function Wu(i){mp(),se.finished=!0,Tn(),un(54),Me(["I   /   Alta m\xE9dica","II   /   Relevo","III   /   L\xEDnea muerta"][i],[`Abres los ojos. J\xFAlia te retira la venda.
\u2014Esta vez has vuelto entero.

En Control alguien sigue pulsando las teclas con tus dedos.`,"El ascensor baja por primera vez en seis meses. Dentro hay cinco camillas. En todas las pulseras pone Pau Serra.",`El tel\xE9fono deja de sonar. Durante un minuto solo oyes la respiraci\xF3n de J\xFAlia.

Entonces empieza a sonar dentro de tu pecho.`][i]+(cn?[`

En la mesilla tienes una citaci\xF3n judicial. Tu padre ha pedido que declares primero.`,`

En el bolsillo de la quinta camilla encuentras un resguardo doblado en cuatro. Esta vez figura su nombre.`,`

En la superficie, una impresora despierta en una oficina vac\xEDa. La viuda de Miquel tendr\xE1 su copia.`][i]:`

En abril del a\xF1o siguiente, la viuda recibe una carta. Seg\xFAn la empresa, Miquel nunca trabaj\xF3 aqu\xED.`)+`

FIN   /   `+ci(),[...se.full?[["Despu\xE9s del turno",_p]]:[],["Repetir decisi\xF3n",wp],["Men\xFA",di]])}function wp(){dn(),lr()}Xt("#flash").onclick=()=>qt=!qt;Xt("#bag").onclick=bs;Xt("#pause").onclick=ic;Xt("#use").onclick=lr;onkeydown=i=>{i.repeat||At||(ys[i.code]=1,i.code==="KeyG"&&ac(),i.code==="KeyH"&&fa(),i.code==="KeyE"&&lr(),i.code==="KeyF"&&(qt=!qt),i.code==="KeyI"&&bs(),["KeyP","Escape"].includes(i.code)&&ic())};onkeyup=i=>ys[i.code]=0;onblur=()=>{ys={},ic()};document.querySelectorAll("span").forEach((i,e)=>{let t=["KeyW","KeyA","KeyS","KeyD"][e];i.onpointerdown=n=>{i.setPointerCapture(n.pointerId),ys[t]=1},i.onlostpointercapture=()=>ys[t]=0});var rr;Ti.domElement.onpointerdown=i=>{if(i.pointerType==="mouse"){Ti.domElement.requestPointerLock?.()?.catch(()=>{});return}Ti.domElement.setPointerCapture(i.pointerId),rr=[i.clientX,i.clientY]};Ti.domElement.onlostpointercapture=()=>rr=null;onpointermove=i=>{At||(document.pointerLockElement?(gt-=i.movementX*.003*Wi(),kt-=i.movementY*.003*Wi()*Rl()):rr&&Ti.domElement.hasPointerCapture(i.pointerId)&&(gt-=(i.clientX-rr[0])*.007*Wi(),kt-=(i.clientY-rr[1])*.005*Wi()*Rl(),rr=[i.clientX,i.clientY]))};function Ku(i,e){if(Y>=29)return wf(i,e);if(Y>=25){let s=i-160;return Math.abs(s)<1.76&&e<6.45&&e>-20.2&&![-3,-9,-15].some(r=>Math.abs(r-e)<.47&&Math.abs(s)>.66)&&!(s<-.52&&Math.abs(e)<.62)&&!(s>1.45&&Math.abs(e+6)<2.13)&&!(Y<=27&&Math.hypot(s-1.37,e+6)<.62)&&!(s<-.17&&Math.abs(e+12)<1.03)&&!(s>1.22&&Math.abs(e+12)<2.64)&&!(Math.abs(s-.9)<.52&&Math.abs(e+19.35)<.52)}if(Y>=22){let s=i-110;return Math.abs(s)<1.22&&(Y===24?e<-18.65&&e>-24.86:e<5.6&&e>-16.8&&!(s<-.8&&Math.abs(e)<.65))}if(Y>=19){let s=i-70;return Math.abs(s)<2&&e<6.45&&e>-18.35&&!(Math.abs(e+11)<.52&&Math.abs(s)>.83)&&!(s<-1.02&&[0,-5,-16].some(r=>Math.abs(e-r)<1.55))&&!(Y!==21&&Math.hypot(s-1.3,e+8)<.58)&&!(Math.abs(s)<.94&&e<-16.66)}if(Y>=13){let s=Y===13?-1.5:Y===14?-9.5:Y===15?-17.5:Y===16?-25.5:-30.98,r=e<-26?2.16:e<-18?1.32:e<-10?.98:e<-2?.76:1.32;return e>s&&e<(Y>=16?-10.54:5.54)&&Math.abs(i-40)<r&&![-2,-10,-18,-26].some(a=>Math.abs(a-e)<.42&&Math.abs(i-40)>.69)}let t=Y>=7&&Y<=11,n=Math.abs(i-(t?20:0));return n<(t?1.88:2.65)&&e<5.6&&e>-17.6&&![-2,-10].some(s=>Math.abs(s-e)<.42&&n>(t?.84:.63))&&!(Y<5&&Math.abs(i+1.52)<.54&&Math.abs(e+4.75)<.5)&&!Zl.some(([s,r,a,o])=>!(Y===11&&!cn&&s===21.54&&r===1.1)&&Math.abs(s-i)<a&&Math.abs(r-e)<o)}var rp=0,ap=[],Fl=0;function Cp(i){mp();let e=Math.min(.06,(i-rp)/1e3),t=i*.001;rp=i;let n=Array.from(navigator.getGamepads?.()||[]).find(c=>c?.connected),s=n?.buttons.map(c=>c.pressed)||[],r=c=>s[c]&&!ap[c],a=c=>Df(n,c);if(At){let c=Array.from(Tt.querySelectorAll("button")),u=r(13)||r(15)?1:r(12)||r(14)?-1:0;u&&c[(c.indexOf(document.activeElement)+u+c.length)%c.length]?.focus(),r(0)&&(document.activeElement?.matches("main button")?document.activeElement:c[0])?.click()}else r(4)?ac():r(5)?fa():r(9)?ic():r(2)?qt=!qt:r(3)?bs():r(0)&&lr();if(ap=s,!At){let c=y=>ys[y]?1:0;gt+=e*2.35*(c("ArrowLeft")-c("ArrowRight")-a(2)*Wi()),kt=xl.clamp(kt-e*a(3)*1.6*Rl()*Wi(),-1.23,1.23);let u=c("KeyW")+c("ArrowUp")-c("KeyS")-c("ArrowDown")-a(1),g=c("KeyD")-c("KeyA")+a(0),h=e*2.55/Math.max(1,Math.hypot(u,g)),f=xt+(Math.cos(gt)*g-Math.sin(gt)*u)*h,d=nt-(Math.cos(gt)*u+Math.sin(gt)*g)*h;Ku(f,nt)&&(xt=f),Ku(xt,d)&&(nt=d),(u||g)&&(Fl+=e*10,Fl>6.28&&(Fl=0,un(73))),Cv(e,n),Xt("#use").style.opacity=da()?"1":".35"}Y1.intensity=6+3*Math.sin(t*4),Vl.position.set(xt>10?20:0,.16*Math.sin(.53*t),0),Ol[2].color.set(Y===5?7461326:16724501),Ol[2].intensity=Y===5?5+1.6*Math.sin(t*2.3):9+Math.sin(t*7),Ol[4].intensity=Y>=3?7:0,ot.position.set(xt,1.54+.022*Math.sin(Fl),nt),ot.rotation.set(kt,gt,0,"YXZ"),av(se,Y,e,At,xt,nt,gt,(c,u,g,h)=>{Sn&&!ji&&Gf(Sn,_s,c,u,g,h)},en,Math.max(0,(performance.now()-ec)/1e3),!!Ct.still)&&(hi(),Me("Bajo la pasarela","Una pata te rodea el tobillo. Al abrir los ojos vuelves a tener la mano sobre la v\xE1lvula. Conservas tus decisiones y tus objetos.",[["Reintentar",()=>{se={...se},Tp()}],["Cruzar sin persecuci\xF3n",$u]])),yv(t),xv(t),ad.update(e,Y,nt,gt,At,se,cn,un);let l=sv(se,Y,At,e);Hl.dataset.memory!==l&&(Hl.dataset.memory=l),Xt("#bag").classList.toggle("unread",!!se.seen&&Object.keys(se.seen).some(c=>se.trust?.[c]===void 0)),qu.position.copy(ot.position),Ti.render(Xe,ot),requestAnimationFrame(Cp)}di();requestAnimationFrame(Cp);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{navigator.onLine||Si("Modo sin conexi\xF3n")}).catch(()=>Si("Modo sin conexi\xF3n no disponible en este navegador."));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
