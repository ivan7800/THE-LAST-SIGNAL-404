(()=>{var da=[{stage:0,x:0,z:4.8,title:"El turno de noche",location:"Control"},{stage:7,x:20,z:4.8,title:"El parte de bajas",location:"Bombas"},{stage:13,x:40,z:4.8,title:"Nueve minutos",location:"Dormitorio"},{stage:9,x:20,z:-4.38,title:"La prueba",location:"Archivo"},{stage:19,x:70,z:6,title:"El tren de las seis",location:"And\xE9n 2"},{stage:22,x:110,z:5,title:"Bajo la pasarela",location:"Drenaje"},{stage:25,x:160,z:5,title:"La \xFAltima operadora",location:"Planta 0"},{stage:12,x:0,z:4.8,title:"La llamada",location:"Control"}],Jl=[{shot:"prologueMine",title:"9 de abril de 1998",body:`En la galer\xEDa hay un tel\xE9fono para pedir auxilio. Cuando cedi\xF3 el techo, alguien lo descolg\xF3.

En la grabaci\xF3n se oye a un hombre pedirle a otro que deje de contar.`},{shot:"prologueWard",title:"Seis meses despu\xE9s",body:`J\xFAlia te cose el nombre en el interior del pijama. Le preguntas por qu\xE9 hace falta, si eres el \xFAnico paciente.

\u2014Porque ayer te lo quitaste y segu\xEDas dentro.`},{shot:"prologueCall",title:"Vallfosca   /   03:16",body:`El tel\xE9fono rojo lleva seis meses sin cable. En un minuto va a sonar.

Esta vez has dejado una nota junto al auricular. \xABPau, cuando te pregunten cu\xE1ntos bajasteis, mira primero qui\xE9n est\xE1 a tu lado\xBB.`}],pp=[[0,1,2,3,4,5,6],[7,8],[13,14,15,16,17,18],[9,10,11],[19,20,21],[22,23,24],[25,26,27,28],[12]],mp=new Map(pp.flatMap((i,e)=>i.map(t=>[t,e])));function rh(i){return mp.get(i)}var zh=0,Ic=1,kh=2;var os=1,Gh=2,Zs=3,Bi=0,tn=1,ti=2,ls=0,$s=1,Pc=2,Lc=3,Dc=4,Vh=5;var cs=100,Hh=101,Wh=102,qh=103,Xh=104,Yh=200,jh=201,Jh=202,Zh=203,Nc=204,Uc=205,$h=206,Kh=207,Qh=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,Va=0,Ha=1,Wa=2,Os=3,qa=4,Xa=5,Ya=6,ja=7,To=0,ad=1,od=2,ni=0,Fc=1,Oc=2,Bc=3,zc=4,kc=5,Gc=6,Vc=7;var Hc=300,yi=301,zi=302,Gr=303,Vr=304,Bs=1e3,Jn=1001,Ja=1002,ht=1003,Ao=1004;var Hr=1005;var Kt=1006,ld=1007;var us=1008;var ln=1009,Wc=1010,qc=1011,Ks=1012,Eo=1013,zn=1014,nn=1015,kn=1016,wo=1017,Co=1018,hs=1020,Xc=35902,Yc=35899,jc=1021,Jc=1022,wn=1023,$n=1026,ii=1027,Zc=1028,Ro=1029,ki=1030,Io=1031;var Po=1033,Wr=33776,qr=33777,Xr=33778,Yr=33779,Lo=35840,Do=35841,No=35842,Uo=35843,Fo=36196,Oo=37492,Bo=37496,zo=37488,ko=37489,jr=37490,Go=37491,Vo=37808,Ho=37809,Wo=37810,qo=37811,Xo=37812,Yo=37813,jo=37814,Jo=37815,Zo=37816,$o=37817,Ko=37818,Qo=37819,el=37820,tl=37821,nl=36492,il=36494,sl=36495,rl=36283,al=36284,Jr=36285,ol=36286;var mr=2300,Za=2301,ka=2302,Mc=2303,bc=2400,Sc=2401,Tc=2402;var cd=3200;var ll=0,ud=1,Mi="",Ft="srgb",gr="srgb-linear",xr="linear",lt="srgb";var Ga=7680;var hd=519,dd=512,fd=513,pd=514,$c=515,md=516,gd=517,Kc=518,Qc=519,xd=35044;var eu="300 es",An=2e3,zs=2001;function gp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xp.Float16Array=Float16Array);function _p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=_r("canvas");return i.style.display="block",i}var ah={},ks=null;function tu(...i){let e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function vd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=vd(i);let e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Oe(...i){i=vd(i);let e="THREE."+i.shift();if(ks)ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in ah||(ah[e]=!0,De(...i))}function yd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Md={[Va]:Va,[Wa]:Ya,[qa]:qa,[Os]:Xa,[Ha]:Ha,[Ya]:Wa,[ja]:ja,[Xa]:Os},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=1234567,hr=Math.PI/180,ns=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function nu(i,e){return(i%e+e)%e}function vp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yp(i,e,t){return i!==e?(t-i)/(e-i):0}function dr(i,e,t){return(1-t)*i+t*e}function Mp(i,e,t,n){return dr(i,e,1-Math.exp(-t*n))}function bp(i,e=1){return e-Math.abs(nu(i,e*2)-e)}function Sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ep(i,e){return i+Math.random()*(e-i)}function wp(i){return i*(.5-Math.random())}function Cp(i){i!==void 0&&(oh=i);let e=oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rp(i){return i*hr}function Ip(i){return i*ns}function Pp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Zr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),m=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),h=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*m,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*m,o*c);break;case"ZXZ":i.set(l*m,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*h,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*h,o*c);break;case"ZYZ":i.set(l*h,l*f,o*u,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var cl={DEG2RAD:hr,RAD2DEG:ns,generateUUID:ds,clamp:Ze,euclideanModulo:nu,mapLinear:vp,inverseLerp:yp,lerp:dr,damp:Mp,pingpong:bp,smoothstep:Sp,smootherstep:Tp,randInt:Ap,randFloat:Ep,randFloatSpread:wp,seededRandom:Cp,degToRad:Rp,radToDeg:Ip,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Zr,setQuaternionFromProperEuler:Dp,normalize:Sd,denormalize:bd},Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],d=r[a+0],f=r[a+1],h=r[a+2],y=r[a+3];if(m!==y||l!==d||c!==f||u!==h){let p=l*d+c*f+u*h+m*y;p<0&&(d=-d,f=-f,h=-h,y=-y,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+d*o,c=c*g+f*o,u=u*g+h*o,m=m*g+y*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+h*o,m=m*g+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=v,c*=v,u*=v,m*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],m=r[a],d=r[a+1],f=r[a+2],h=r[a+3];return e[t]=o*h+u*m+l*f-c*d,e[t+1]=l*h+u*d+c*m-o*f,e[t+2]=c*h+u*f+o*d-l*m,e[t+3]=u*h-o*m-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),m=o(r/2),d=l(n/2),f=l(s/2),h=l(r/2);switch(a){case"XYZ":this._x=d*u*m+c*f*h,this._y=c*f*m-d*u*h,this._z=c*u*h+d*f*m,this._w=c*u*m-d*f*h;break;case"YXZ":this._x=d*u*m+c*f*h,this._y=c*f*m-d*u*h,this._z=c*u*h-d*f*m,this._w=c*u*m+d*f*h;break;case"ZXY":this._x=d*u*m-c*f*h,this._y=c*f*m+d*u*h,this._z=c*u*h+d*f*m,this._w=c*u*m-d*f*h;break;case"ZYX":this._x=d*u*m-c*f*h,this._y=c*f*m+d*u*h,this._z=c*u*h-d*f*m,this._w=c*u*m+d*f*h;break;case"YZX":this._x=d*u*m+c*f*h,this._y=c*f*m+d*u*h,this._z=c*u*h-d*f*m,this._w=c*u*m-d*f*h;break;case"XZY":this._x=d*u*m-c*f*h,this._y=c*f*m-d*u*h,this._z=c*u*h+d*f*m,this._w=c*u*m+d*f*h;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],m=t[10],d=n+o+m;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*u,this.y=n+l*u+o*c-r*m,this.z=s+l*m+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new N,lh=new Qn,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],m=n[7],d=n[2],f=n[5],h=n[8],y=s[0],p=s[3],g=s[6],v=s[1],S=s[4],M=s[7],E=s[2],_=s[5],x=s[8];return r[0]=a*y+o*v+l*E,r[3]=a*p+o*S+l*_,r[6]=a*g+o*M+l*x,r[1]=c*y+u*v+m*E,r[4]=c*p+u*S+m*_,r[7]=c*g+u*M+m*x,r[2]=d*y+f*v+h*E,r[5]=d*p+f*S+h*_,r[8]=d*g+f*M+h*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=u*a-o*c,d=o*l-u*r,f=c*r-a*l,h=t*m+n*d+s*f;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/h;return e[0]=m*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$l=new Ge,ch=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var Qe=Np();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=_r("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Up=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kl(s[a].image)):r.push(Kl(s[a]))}else r=Kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Fp=0,Ql=new N,Qt=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Kt,a=us,o=wn,l=ln,c=i.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ds(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bs:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bs:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Hc;Qt.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],m=l[8],d=l[1],f=l[5],h=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(m-y)<.01&&Math.abs(h-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(m+y)<.1&&Math.abs(h+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(f+1)/2,E=(g+1)/2,_=(u+d)/4,x=(m+y)/4,A=(h+p)/4;return S>M&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-h)*(p-h)+(m-y)*(m-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-h)/v,this.y=(m-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ht,this.minFilter=ht,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ht,this.minFilter=ht,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,m,d,f,h,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,m,d,f,h,y,p)}set(e,t,n,s,r,a,o,l,c,u,m,d,f,h,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=m,g[14]=d,g[3]=f,g[7]=h,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*m,h=o*u,y=o*m;t[0]=l*u,t[4]=-l*m,t[8]=c,t[1]=f+h*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=h+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*m,h=c*u,y=c*m;t[0]=d+y*o,t[4]=h*o-f,t[8]=a*c,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=f*o-h,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*m,h=c*u,y=c*m;t[0]=d-y*o,t[4]=-a*m,t[8]=h+f*o,t[1]=f+h*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*m,h=o*u,y=o*m;t[0]=l*u,t[4]=h*c-f,t[8]=d*c+y,t[1]=l*m,t[5]=y*c+d,t[9]=f*c-h,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,h=o*l,y=o*c;t[0]=l*u,t[4]=y-d*m,t[8]=h*m+f,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*m+h,t[10]=d-y*m}else if(e.order==="XZY"){let d=a*l,f=a*c,h=o*l,y=o*c;t[0]=l*u,t[4]=-m,t[8]=c*u,t[1]=d*m+y,t[5]=a*u,t[9]=f*m-h,t[2]=h*m-f,t[6]=o*u,t[10]=y*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Op,e,Bp)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),wi.crossVectors(n,dn),wi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),wi.crossVectors(n,dn)),wi.normalize(),fa.crossVectors(dn,wi),s[0]=wi.x,s[4]=fa.x,s[8]=dn.x,s[1]=wi.y,s[5]=fa.y,s[9]=dn.y,s[2]=wi.z,s[6]=fa.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],m=n[5],d=n[9],f=n[13],h=n[2],y=n[6],p=n[10],g=n[14],v=n[3],S=n[7],M=n[11],E=n[15],_=s[0],x=s[4],A=s[8],R=s[12],w=s[1],P=s[5],F=s[9],D=s[13],z=s[2],q=s[6],O=s[10],L=s[14],W=s[3],V=s[7],Y=s[11],se=s[15];return r[0]=a*_+o*w+l*z+c*W,r[4]=a*x+o*P+l*q+c*V,r[8]=a*A+o*F+l*O+c*Y,r[12]=a*R+o*D+l*L+c*se,r[1]=u*_+m*w+d*z+f*W,r[5]=u*x+m*P+d*q+f*V,r[9]=u*A+m*F+d*O+f*Y,r[13]=u*R+m*D+d*L+f*se,r[2]=h*_+y*w+p*z+g*W,r[6]=h*x+y*P+p*q+g*V,r[10]=h*A+y*F+p*O+g*Y,r[14]=h*R+y*D+p*L+g*se,r[3]=v*_+S*w+M*z+E*W,r[7]=v*x+S*P+M*q+E*V,r[11]=v*A+S*F+M*O+E*Y,r[15]=v*R+S*D+M*L+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],m=e[6],d=e[10],f=e[14],h=e[3],y=e[7],p=e[11],g=e[15],v=l*f-c*d,S=o*f-c*m,M=o*d-l*m,E=a*f-c*u,_=a*d-l*u,x=a*m-o*u;return t*(y*v-p*S+g*M)-n*(h*v-p*E+g*_)+s*(h*S-y*E+g*x)-r*(h*M-y*_+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=e[9],d=e[10],f=e[11],h=e[12],y=e[13],p=e[14],g=e[15],v=t*o-n*a,S=t*l-s*a,M=t*c-r*a,E=n*l-s*o,_=n*c-r*o,x=s*c-r*l,A=u*y-m*h,R=u*p-d*h,w=u*g-f*h,P=m*p-d*y,F=m*g-f*y,D=d*g-f*p,z=v*D-S*F+M*P+E*w-_*R+x*A;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/z;return e[0]=(o*D-l*F+c*P)*q,e[1]=(s*F-n*D-r*P)*q,e[2]=(y*x-p*_+g*E)*q,e[3]=(d*_-m*x-f*E)*q,e[4]=(l*w-a*D-c*R)*q,e[5]=(t*D-s*w+r*R)*q,e[6]=(p*M-h*x-g*S)*q,e[7]=(u*x-d*M+f*S)*q,e[8]=(a*F-o*w+c*A)*q,e[9]=(n*w-t*F-r*A)*q,e[10]=(h*_-y*M+g*v)*q,e[11]=(m*M-u*_-f*v)*q,e[12]=(o*R-a*P-l*A)*q,e[13]=(t*P-n*R+s*A)*q,e[14]=(y*S-h*E-p*v)*q,e[15]=(u*E-m*S+d*v)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,m=o+o,d=r*c,f=r*u,h=r*m,y=a*u,p=a*m,g=o*m,v=l*c,S=l*u,M=l*m,E=n.x,_=n.y,x=n.z;return s[0]=(1-(y+g))*E,s[1]=(f+M)*E,s[2]=(h-S)*E,s[3]=0,s[4]=(f-M)*_,s[5]=(1-(d+g))*_,s[6]=(p+v)*_,s[7]=0,s[8]=(h+S)*x,s[9]=(p-v)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,u=1/o,m=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=m,Ln.elements[9]*=m,Ln.elements[10]*=m,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=An,l=!1){let c=this.elements,u=2*r/(t-e),m=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),h,y;if(l)h=r/(a-r),y=a*r/(a-r);else if(o===An)h=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===zs)h=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=An,l=!1){let c=this.elements,u=2/(t-e),m=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),h,y;if(l)h=1/(a-r),y=a/(a-r);else if(o===An)h=-2/(a-r),y=-(a+r)/(a-r);else if(o===zs)h=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=h,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new N,Ln=new ot,Op=new N(0,0,0),Bp=new N(1,1,1),wi=new N,fa=new N,dn=new N,hh=new ot,dh=new Qn,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],m=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zp=0,fh=new N,As=new Qn,hi=new ot,pa=new N,or=new N,kp=new N,Gp=new Qn,ph=new N(1,0,0),mh=new N(0,1,0),gh=new N(0,0,1),xh={type:"added"},Vp={type:"removed"},Es={type:"childadded",child:null},ec={type:"childremoved",child:null},tc=!0,nc=!0,Yt=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new xi,n=new Qn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ge}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=tc,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(or,pa,this.up):hi.lookAt(pa,or,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(hi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),Es.child=e,this.dispatchEvent(Es),Es.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vp),ec.child=e,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),m=a(e.shapes),d=a(e.skeletons),f=a(e.animations),h=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),h.length>0&&(n.nodes=h)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=e}};Yt.DEFAULT_UP=new N(0,1,0);var ke=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=u.position.distanceTo(m.position),f=.02,h=.005;c.inputState.pinching&&d>f+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=nu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Qe.workingToColorSpace(Xt.copy(this),e),Math.round(Ze(Xt.r*255,0,255))*65536+Math.round(Ze(Xt.g*255,0,255))*256+Math.round(Ze(Xt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Ft){Qe.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL($i),Dn.s===0&&(Dn.h=$i.h),$i.s===0&&($i.h=Dn.h);let n=dr(Dn.h,$i.h,t),s=dr(Dn.s,$i.s,t),r=dr(Dn.l,$i.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new qe;qe.NAMES=Td;var Mr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var br=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new N,di=new N,sc=new N,fi=new N,ws=new N,Cs=new N,_h=new N,rc=new N,ac=new N,oc=new N,lc=new ft,cc=new ft,uc=new ft,Sr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),di.subVectors(n,t),sc.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(di),l=Nn.dot(sc),c=di.dot(di),u=di.dot(sc),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let d=1/m,f=(c*l-o*u)*d,h=(a*u-o*l)*d;return r.set(1-f-h,h,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return lc.setScalar(0),cc.setScalar(0),uc.setScalar(0),lc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),uc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),di.subVectors(e,t),Nn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Nn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Cs.subVectors(r,n),rc.subVectors(e,n);let l=ws.dot(rc),c=Cs.dot(rc);if(l<=0&&c<=0)return t.copy(n);ac.subVectors(e,s);let u=ws.dot(ac),m=Cs.dot(ac);if(u>=0&&m<=u)return t.copy(s);let d=l*m-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ws,a);oc.subVectors(e,r);let f=ws.dot(oc),h=Cs.dot(oc);if(h>=0&&f<=h)return t.copy(r);let y=f*c-l*h;if(y<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Cs,o);let p=u*h-f*m;if(p<=0&&m-u>=0&&f-h>=0)return _h.subVectors(r,s),o=(m-u)/(m-u+(f-h)),t.copy(s).addScaledVector(_h,o);let g=1/(p+y+d);return a=y*g,o=d*g,t.copy(n).addScaledVector(ws,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lr),ga.subVectors(this.max,lr),Rs.subVectors(e.a,lr),Is.subVectors(e.b,lr),Ps.subVectors(e.c,lr),!hc(Wp,Rs,Is,Ps,ga)))return!1;Ci.subVectors(Is,Rs),Ri.subVectors(Ps,Is),Ki.subVectors(Rs,Ps);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Ki.z,Ki.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Ki.z,0,-Ki.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Ki.y,Ki.x,0];return hc(t,Rs,Is,Ps,ga)?(xa.crossVectors(Ci,Ri),t=[xa.x,xa.y,xa.z],hc(t,Rs,Is,Ps,ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new N,new N,new N,new N,new N,new N,new N,new N],Un=new N,ma=new Pi,Rs=new N,Is=new N,Ps=new N,Ci=new N,Ri=new N,Ki=new N,lr=new N,ga=new N,xa=new N,Qi=new N,Wp=[1,0,0,0,1,0,0,0,1];function hc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Rt=new N,_a=new Ae,qp=0,an=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xd,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sd(e,this.array)}};var Hs=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ws=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xp=new Pi,cr=new N,dc=new N,is=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(dc)),this.expandByPoint(cr.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yp=0,Tn=new ot,fc=new Yt,Ls=new N,fn=new Pi,ur=new Pi,Yn=new N,va=new N,ya=new N,Lt=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gp(e)?Ws:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(va.addVectors(this.boundingBox.min,fn.min),ya.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(va),this.boundingBox.expandByPoint(ya)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(va.addVectors(fn.min,ur.min),ya.addVectors(fn.max,ur.max),fn.expandByPoint(va),fn.expandByPoint(ya)):(fn.expandByPoint(ur.min),fn.expandByPoint(ur.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yn.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(e,c),Yn.add(Ls)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;let u=new N,m=new N,d=new N,f=new Ae,h=new Ae,y=new Ae,p=new N,g=new N;function v(R,w,P){c[R]=c[w]=c[P]=1,u.fromBufferAttribute(n,R),m.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),h.fromBufferAttribute(r,w),y.fromBufferAttribute(r,P),m.sub(u),d.sub(u),h.sub(f),y.sub(f);let F=1/(h.x*y.y-y.x*h.y);isFinite(F)&&(p.copy(m).multiplyScalar(y.y).addScaledVector(d,-h.y).multiplyScalar(F),g.copy(d).multiplyScalar(h.x).addScaledVector(m,-y.x).multiplyScalar(F),o[R].add(p),o[w].add(p),o[P].add(p),l[R].add(g),l[w].add(g),l[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,w=S.length;R<w;++R){let P=S[R],F=P.start,D=P.count;for(let z=F,q=Math.min(e.count,F+D);z<q;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new N,E=new N,_=new N,x=new N;function A(R){_.fromBufferAttribute(s,R),x.copy(_);let w=o[R];M.copy(w),M.sub(_.multiplyScalar(_.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,w);let F=E.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,F)}for(let R=0,w=n.count;R<w;++R)c[R]&&A(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,m=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let h=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,h),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,m=o.normalized,d=new c.constructor(l.length*u),f=0,h=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let g=0;g<u;g++)d[h++]=c[f++]}return new an(d,u,m)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,m=c.length;u<m;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,d=c.length;m<d;m++){let f=c[m];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],m=r[c];for(let d=0,f=m.length;d<f;d++)u.push(m[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new N,jp=new N,Jp=new Ge,Fn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pc.subVectors(n,t).cross(jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jp.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zp=0,_i=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=$s,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var mi=new N,mc=new N,Ma=new N,ba=new N,Tr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mc.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),ba.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ma),o=ba.dot(this.direction),l=-ba.dot(Ma),c=ba.lengthSq(),u=Math.abs(1-a*a),m,d,f,h;if(u>0)if(m=a*l-o,d=a*o-l,h=r*u,m>=0)if(d>=-h)if(d<=h){let y=1/u;m*=y,d*=y,f=m*(m+a*d+2*o)+d*(a*m+d+2*l)+c}else d=r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+c;else d=-r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+c;else d<=-h?(m=Math.max(0,-(-a*r+o)),d=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+c):d<=h?(m=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(m=Math.max(0,-(a*r+o)),d=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+c);else d=a>0?-r:r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(mc).addScaledVector(Ma,d),f}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(o=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=e.x-a.x,d=e.y-a.y,f=e.z-a.z,h=t.x-a.x,y=t.y-a.y,p=t.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),E=Math.abs(c),_=Math.abs(u),x,A,R,w,P,F,D,z,q,O,L,W;if(M>=E&&M>=_?(R=l,F=m,q=h,W=g,l>=0?(x=c,A=u,w=d,P=f,D=y,z=p,O=v,L=S):(x=u,A=c,w=f,P=d,D=p,z=y,O=S,L=v)):E>=_?(R=c,F=d,q=y,W=v,c>=0?(x=u,A=l,w=f,P=m,D=p,z=h,O=S,L=g):(x=l,A=u,w=m,P=f,D=h,z=p,O=g,L=S)):(R=u,F=f,q=p,W=S,u>=0?(x=l,A=c,w=m,P=d,D=h,z=y,O=g,L=v):(x=c,A=l,w=d,P=m,D=y,z=h,O=v,L=g)),R===0)return null;let V=x/R,Y=A/R,se=1/R,pe=w-V*F,Ve=P-Y*F,Z=D-V*q,me=z-Y*q,Me=O-V*W,Ie=L-Y*W,le=Me*me-Ie*Z,ze=pe*Ie-Ve*Me,gt=Z*Ve-me*pe;if(s){if(le<0||ze<0||gt<0)return null}else if((le<0||ze<0||gt<0)&&(le>0||ze>0||gt>0))return null;let Ce=le+ze+gt;if(Ce===0)return null;let st=se*(le*F+ze*q+gt*W);return(Ce>0?st<0:st>0)?null:this.at(st/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vh=new ot,es=new Tr,Sa=new is,yh=new N,Ta=new N,Aa=new N,Ea=new N,Mh=new N,bh=new N,Sh=new N,wa=new Ae,Ca=new Ae,Ra=new Ae,gc=new ft,Ia=new ft,Th=new N,Pa=new N,We=class extends Yt{constructor(e=new Lt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ia.setScalar(0);for(let c=0,u=a.length;c<u;c++){let m=l[c];m!==0&&(gc.fromBufferAttribute(a[c],t),o?Ia.addScaledVector(gc,m):Ia.addScaledVector(gc.sub(n),m))}n.add(Ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Sa.containsPoint(es.origin)===!1&&(es.intersectSphere(Sa,yh)===null||es.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(vh.copy(r).invert(),es.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,y=d.length;h<y;h++){let p=d[h],g=a[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=S;M<E;M+=3){let _=o.getX(M),x=o.getX(M+1),A=o.getX(M+2);s=La(this,g,e,n,c,u,m,_,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let h=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=h,g=y;p<g;p+=3){let v=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);s=La(this,a,e,n,c,u,m,v,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,y=d.length;h<y;h++){let p=d[h],g=a[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=S;M<E;M+=3){let _=M,x=M+1,A=M+2;s=La(this,g,e,n,c,u,m,_,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let h=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=h,g=y;p<g;p+=3){let v=p,S=p+1,M=p+2;s=La(this,a,e,n,c,u,m,v,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function $p(i,e,t,n,s,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:i}}function La(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ta),i.getVertexAttribute("position",l,Aa),i.getVertexAttribute("position",c,Ea);let u=$p(i,e,t,n,Ta,Aa,Ea,Th);if(u){let m=new N;Sr.getBarycoord(Th,Ta,Aa,Ea,m),s&&(i.getVertexAttribute("uv",o,wa),i.getVertexAttribute("uv",l,Ca),i.getVertexAttribute("uv",c,Ra),u.uv=new Ae().addScaledVector(wa,m.x).addScaledVector(Ca,m.y).addScaledVector(Ra,m.z)),r&&(i.getVertexAttribute("uv1",o,wa),i.getVertexAttribute("uv1",l,Ca),i.getVertexAttribute("uv1",c,Ra),u.uv1=new Ae().addScaledVector(wa,m.x).addScaledVector(Ca,m.y).addScaledVector(Ra,m.z)),a&&(i.getVertexAttribute("normal",o,Mh),i.getVertexAttribute("normal",l,bh),i.getVertexAttribute("normal",c,Sh),u.normal=new N().addScaledVector(Mh,m.x).addScaledVector(bh,m.y).addScaledVector(Sh,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Sr.getNormal(Ta,Aa,Ea,d.normal),u.face=d,u.barycoord=m}return u}var qs=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ht,u=ht,m,d){super(null,a,o,l,c,u,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ah=new ot,Kp=new ot,Er=class i{constructor(e=[],t=[]){this.uuid=ds(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Kp;Ah.multiplyMatrices(o,t[r]),Ah.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ar(t,e,e,wn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(De("Skeleton: No bone found with UUID:",r),a=new qs),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}};var ts=new is,Qp=new Ae(.5,.5),Da=new N,Li=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],m=r[5],d=r[6],f=r[7],h=r[8],y=r[9],p=r[10],g=r[11],v=r[12],S=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,g-h,E-v).normalize(),s[1].setComponents(c+a,f+u,g+h,E+v).normalize(),s[2].setComponents(c+o,f+m,g+y,E+S).normalize(),s[3].setComponents(c-o,f-m,g-y,E-S).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,g-p,E-M).normalize();else if(s[4].setComponents(c-l,f-d,g-p,E-M).normalize(),t===An)s[5].setComponents(c+l,f+d,g+p,E+M).normalize();else if(t===zs)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=Qp.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eh=new ot,eo=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(Eh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Xs=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wh=new ot,Ac=new Tr,Na=new is,Ua=new N,wr=class extends Yt{constructor(e=new Lt,t=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;wh.copy(s).invert(),Ac.copy(e.ray).applyMatrix4(wh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let h=d,y=f;h<y;h++){let p=c.getX(h);Ua.fromBufferAttribute(m,p),Ch(Ua,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let h=d,y=f;h<y;h++)Ua.fromBufferAttribute(m,h),Ch(Ua,h,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ch(i,e,t,n,s,r,a){let o=Ac.distanceSqToPoint(i);if(o<t){let l=new N;Ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Cr=class extends Qt{constructor(e=[],t=yi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Di=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Qt{constructor(e,t,n=zn,s,r,a,o=ht,l=ht,c,u=$n,m=1){if(u!==$n&&u!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:m};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rr=class extends vi{constructor(e,t=zn,n=yi,s,r,a=ht,o=ht,l,c=$n){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},On=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],m=[],d=0,f=0;h("z","y","x",-1,-1,n,t,e,a,r,0),h("z","y","x",1,-1,n,t,-e,a,r,1),h("x","z","y",1,1,e,n,t,s,a,2),h("x","z","y",1,-1,e,n,-t,s,a,3),h("x","y","z",1,-1,e,t,n,s,r,4),h("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(m,2));function h(y,p,g,v,S,M,E,_,x,A,R){let w=M/x,P=E/A,F=M/2,D=E/2,z=_/2,q=x+1,O=A+1,L=0,W=0,V=new N;for(let Y=0;Y<O;Y++){let se=Y*P-D;for(let pe=0;pe<q;pe++){let Ve=pe*w-F;V[y]=Ve*v,V[p]=se*S,V[g]=z,c.push(V.x,V.y,V.z),V[y]=0,V[p]=0,V[g]=_>0?1:-1,u.push(V.x,V.y,V.z),m.push(pe/x),m.push(1-Y/A),L+=1}}for(let Y=0;Y<A;Y++)for(let se=0;se<x;se++){let pe=d+se+q*Y,Ve=d+se+q*(Y+1),Z=d+(se+1)+q*(Y+1),me=d+(se+1)+q*Y;l.push(pe,Ve,me),l.push(Ve,Z,me),W+=6}o.addGroup(f,W,R),f+=W,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var on=class i extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,u=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,d=3;m<=t;m++,d+=3){let f=n+m/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],d=[],f=[],h=0,y=[],p=n/2,g=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function v(){let M=new N,E=new N,_=0,x=(t-e)/n;for(let A=0;A<=r;A++){let R=[],w=A/r,P=w*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,z=D*l+o,q=Math.sin(z),O=Math.cos(z);E.x=P*q,E.y=-w*n+p,E.z=P*O,m.push(E.x,E.y,E.z),M.set(q,x,O).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-w),R.push(h++)}y.push(R)}for(let A=0;A<s;A++)for(let R=0;R<r;R++){let w=y[R][A],P=y[R+1][A],F=y[R+1][A+1],D=y[R][A+1];(e>0||R!==0)&&(u.push(w,P,D),_+=3),(t>0||R!==r-1)&&(u.push(P,F,D),_+=3)}c.addGroup(g,_,0),g+=_}function S(M){let E=h,_=new Ae,x=new N,A=0,R=M===!0?e:t,w=M===!0?1:-1;for(let F=1;F<=s;F++)m.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),h++;let P=h;for(let F=0;F<=s;F++){let z=F/s*l+o,q=Math.cos(z),O=Math.sin(z);x.x=R*O,x.y=p*w,x.z=R*q,m.push(x.x,x.y,x.z),d.push(0,w,0),_.x=q*.5+.5,_.y=O*.5*w+.5,f.push(_.x,_.y),h++}for(let F=0;F<s;F++){let D=E+F,z=P+F;M===!0?u.push(z,z+1,D):u.push(z+1,z,D),A+=3}c.addGroup(g,A,M===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ys=class i extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class i extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new N,M=new N,E=new N;for(let _=0;_<t.length;_+=3)f(t[_+0],S),f(t[_+1],M),f(t[_+2],E),l(S,M,E,v)}function l(v,S,M,E){let _=E+1,x=[];for(let A=0;A<=_;A++){x[A]=[];let R=v.clone().lerp(M,A/_),w=S.clone().lerp(M,A/_),P=_-A;for(let F=0;F<=P;F++)F===0&&A===_?x[A][F]=R:x[A][F]=R.clone().lerp(w,F/P)}for(let A=0;A<_;A++)for(let R=0;R<2*(_-A)-1;R++){let w=Math.floor(R/2);R%2===0?(d(x[A][w+1]),d(x[A+1][w]),d(x[A][w])):(d(x[A][w+1]),d(x[A+1][w+1]),d(x[A+1][w]))}}function c(v){let S=new N;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let v=new N;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=p(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(M,1-E)}h(),m()}function m(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],E=a[v+4],_=Math.max(S,M,E),x=Math.min(S,M,E);_>.9&&x<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,S){let M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function h(){let v=new N,S=new N,M=new N,E=new N,_=new Ae,x=new Ae,A=new Ae;for(let R=0,w=0;R<r.length;R+=9,w+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),_.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),A.set(a[w+4],a[w+5]),E.copy(v).add(S).add(M).divideScalar(3);let P=p(E);y(_,w+0,v,P),y(x,w+2,S,P),y(A,w+4,M,P)}}function y(v,S,M,E){E<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ss=class i extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ot;for(let f=0;f<=e;f++){let h=f/e;s[f]=this.getTangentAt(h,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,h))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let h=1;h<=e;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],f*h)),a[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends En{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*m+this.aX,c=d*m+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},to=class extends Lr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,m){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+m)+(l-o)/m;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Rh=new N,Ih=new N,xc=new su,_c=new su,vc=new su,Bn=class extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ih.subVectors(s[0],s[1]).add(s[0]),c=Ih);let m=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Rh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Rh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(m),f),y=Math.pow(m.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),h<1e-4&&(h=y),p<1e-4&&(p=y),xc.initNonuniformCatmullRom(c.x,m.x,d.x,u.x,h,y,p),_c.initNonuniformCatmullRom(c.y,m.y,d.y,u.y,h,y,p),vc.initNonuniformCatmullRom(c.z,m.z,d.z,u.z,h,y,p)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,m.x,d.x,u.x,this.tension),_c.initCatmullRom(c.y,m.y,d.y,u.y,this.tension),vc.initCatmullRom(c.z,m.z,d.z,u.z,this.tension));return n.set(xc.calc(l),_c.calc(l),vc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ph(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function em(i,e){let t=1-i;return t*t*e}function tm(i,e){return 2*(1-i)*i*e}function nm(i,e){return i*i*e}function fr(i,e,t,n){return em(i,e)+tm(i,t)+nm(i,n)}function im(i,e){let t=1-i;return t*t*t*e}function sm(i,e){let t=1-i;return 3*t*t*i*e}function rm(i,e){return 3*(1-i)*i*i*e}function am(i,e){return i*i*i*e}function pr(i,e,t,n,s){return im(i,e)+sm(i,t)+rm(i,n)+am(i,s)}var no=class extends En{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends En{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y),pr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends En{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends En{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends En{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends En{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y),fr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Ph(o,l.x,c.x,u.x,m.x),Ph(o,l.y,c.y,u.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},om=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:Bn,CubicBezierCurve:no,CubicBezierCurve3:io,EllipseCurve:Lr,LineCurve:so,LineCurve3:ro,QuadraticBezierCurve:ao,QuadraticBezierCurve3:Dr,SplineCurve:oo});var mn=class i extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Nr=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,m=e/o,d=t/l,f=[],h=[],y=[],p=[];for(let g=0;g<u;g++){let v=g*d-a;for(let S=0;S<c;S++){let M=S*m-r;h.push(M,-v,0),y.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),_=v+1+c*g;f.push(S,M,_),f.push(M,E,_)}this.setIndex(f),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ur=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],m=new N,d=new N,f=[],h=[],y=[],p=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=a+S*o,E=e*Math.cos(M),_=Math.sqrt(e*e-E*E),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let R=A/t,w=s+R*r;m.x=-_*Math.cos(w),m.y=E,m.z=_*Math.sin(w),h.push(m.x,m.y,m.z),d.copy(m).normalize(),y.push(d.x,d.y,d.z),p.push(R+x,1-S),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let S=u[g][v+1],M=u[g][v],E=u[g+1][v],_=u[g+1][v+1];(g!==0||a>0)&&f.push(S,M,_),(g!==n-1||l<Math.PI)&&f.push(M,E,_)}this.setIndex(f),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rs=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],m=[],d=new N,f=new N,h=new N;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),h.subVectors(f,d).normalize(),u.push(h.x,h.y,h.z),m.push(g/s),m.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let g=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,S=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(g,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ni=class i extends Lt{constructor(e=new Dr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Ae,u=new N,m=[],d=[],f=[],h=[];y(),this.setIndex(h),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function y(){for(let S=0;S<t;S++)p(S);p(r===!1?t:0),v(),g()}function p(S){u=e.getPointAt(S/t,u);let M=a.normals[S],E=a.binormals[S];for(let _=0;_<=s;_++){let x=_/s*Math.PI*2,A=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+A*E.x,l.y=R*M.y+A*E.y,l.z=R*M.z+A*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,m.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let E=(s+1)*(S-1)+(M-1),_=(s+1)*S+(M-1),x=(s+1)*S+M,A=(s+1)*(S-1)+M;h.push(E,_,A),h.push(_,x,A)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new om[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lh(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=fs(i[t]);for(let s in n)e[s]=n[s]}return e}function Lh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Ad={clone:fs,merge:Jt},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lo=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ut=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=To,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},co=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uo=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sc:r=e,o=2*t-n;break;case Tc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:a=e,l=2*n-t;break;case Tc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,f=this._weightNext,h=(n-t)/(s-t),y=h*h,p=y*h,g=-d*p+2*d*y-d*h,v=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*h+1,S=(-1-f)*p+(1.5+f)*y+.5*h,M=f*p-f*y;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+v*a[c+E]+S*a[l+E]+M*a[m+E];return r}},fo=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),m=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*m+a[l+d]*u;return r}},po=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mo=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let h=(n-t)/(s-t),y=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*h;return r}let d=o*2,f=e-1;for(let h=0;h!==o;++h){let y=a[c+h],p=a[l+h],g=f*d+h*2,v=m[g],S=m[g+1],M=e*d+h*2,E=u[M],_=u[M+1],x=dm(n,t,v,E,s);r[h]=Ed(x,y,S,_,p)}return r}};function Ed(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ed(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ds(t,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ds(e.times,Array),values:Ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fa(e.settings)&&(n.settings={inTangents:Ds(e.settings.inTangents,Array),outTangents:Ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break;case Mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fa(this.settings)&&(Dh(this.settings.inTangents,e),Dh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fa(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*n,d=m-n,f=m+n;for(let h=0;h!==n;++h){let y=t[m+h];if(y!==t[d+h]||y!==t[f+h]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Za;var Fi=class extends gn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=mr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="color";var xo=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="number";var _o=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fr=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends gn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=mr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="vector";var yo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,d=c.length;m<d;m+=2){let f=c[m],h=c[m+1];if(f.global&&(f.lastIndex=0),f.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new yo,Mo=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Or=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yc=new ot,Uh=new N,Fh=new N,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uh),Fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oa=new N,Ba=new Qn,jn=new N,zr=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oa,Ba,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oa,Ba,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new N,Oh=new Ae,Bh=new Ae,Bt=class extends zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Bh),t.subVectors(Bh,Oh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ec=class extends Br{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ns*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},kr=class extends js{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ec}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wc=class extends Br{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bo=class extends zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ns=-90,Us=1,Js=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(Ns,Us,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Ns,Us,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Ns,Us,e,t);a.layers=this.layers,this.add(a);let o=new Bt(Ns,Us,e,t);o.layers=this.layers,this.add(o);let l=new Bt(Ns,Us,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Ns,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,d,f),e.xr.enabled=h,n.texture.needsPMREMUpdate=!0}},So=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var au="\\[\\]\\.:\\/",fm=new RegExp("["+au+"]","g"),ou="[^"+au+"]",pm="[^"+au.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",ou),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),vm=new RegExp("^"+mm+gm+xm+_m+"$"),ym=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],Cc=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(t.objectIndex)||za.includes(s)||za.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Cc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h1=new Float32Array(1);var Rc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function lu(i,e,t,n){let s=Mm(n);switch(t){case jc:return i*e;case Zc:return i*e/s.components*s.byteLength;case Ro:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case Io:return i*e*2/s.components*s.byteLength;case Jc:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Po:return i*e*4/s.components*s.byteLength;case Wr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:case Uo:return Math.max(i,16)*Math.max(e,8)/4;case Lo:case No:return Math.max(i,8)*Math.max(e,8)/2;case Fo:case Oo:case zo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case jr:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nl:case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rl:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jr:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mm(i){switch(i){case ln:case Wc:return{byteLength:1,components:1};case Ks:case qc:case kn:return{byteLength:2,components:1};case wo:case Co:return{byteLength:2,components:4};case zn:case Eo:case nn:return{byteLength:4,components:1};case Xc:case Yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rm(i){let e=new WeakMap;function t(l,c){let u=l.array,m=l.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,m),l.onUploadCallback();let h;if(u instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=i.HALF_FLOAT;else if(u instanceof Uint16Array)h=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=i.SHORT;else if(u instanceof Uint32Array)h=i.UNSIGNED_INT;else if(u instanceof Int32Array)h=i.INT;else if(u instanceof Int8Array)h=i.BYTE;else if(u instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let m=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,m);else{d.sort(s);let f=0;for(let h=1;h<d.length;h++){let y=d[f],p=d[h];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,d[f]=p)}d.length=f+1;for(let h=0,y=d.length;h<y;h++){let p=d[h];i.bufferSubData(u,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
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
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M0=`#ifdef USE_ANISOTROPY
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
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,w0=`uniform sampler2D dfgLUT;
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
}`,C0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H0=`#if defined( USE_MORPHCOLORS )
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
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,$g=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Im,alphahash_pars_fragment:Pm,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:zm,begin_vertex:km,beginnormal_vertex:Gm,bsdfs:Vm,iridescence_fragment:Hm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:jm,color_fragment:Jm,color_pars_fragment:Zm,color_pars_vertex:$m,color_vertex:Km,common:Qm,defaultnormal_vertex:e0,displacementmap_pars_vertex:t0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:a0,envmap_fragment:o0,envmap_common_pars_fragment:l0,envmap_pars_fragment:c0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:M0,envmap_vertex:h0,fog_vertex:d0,fog_pars_vertex:f0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:x0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:v0,lights_pars_begin:y0,lights_toon_fragment:b0,lights_toon_pars_fragment:S0,lights_phong_fragment:T0,lights_phong_pars_fragment:A0,lights_physical_fragment:E0,lights_physical_pars_fragment:w0,lights_fragment_begin:C0,lights_fragment_maps:R0,lights_fragment_end:I0,lightprobes_pars_fragment:P0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:U0,map_fragment:F0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:G0,morphinstance_vertex:V0,morphcolor_vertex:H0,morphnormal_vertex:W0,morphtarget_pars_vertex:q0,morphtarget_vertex:X0,normal_fragment_begin:Y0,normal_fragment_maps:j0,normal_pars_fragment:J0,normal_pars_vertex:Z0,normal_vertex:$0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:tg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:ag,dithering_fragment:og,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:dg,shadowmap_vertex:fg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:xg,skinnormal_vertex:_g,specularmap_fragment:vg,specularmap_pars_fragment:yg,tonemapping_fragment:Mg,tonemapping_pars_fragment:bg,transmission_fragment:Sg,transmission_pars_fragment:Tg,uv_pars_fragment:Ag,uv_pars_vertex:Eg,uv_vertex:wg,worldpos_vertex:Cg,background_vert:Rg,background_frag:Ig,backgroundCube_vert:Pg,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:Ng,depth_vert:Ug,depth_frag:Fg,distance_vert:Og,distance_frag:Bg,equirect_vert:zg,equirect_frag:kg,linedashed_vert:Gg,linedashed_frag:Vg,meshbasic_vert:Hg,meshbasic_frag:Wg,meshlambert_vert:qg,meshlambert_frag:Xg,meshmatcap_vert:Yg,meshmatcap_frag:jg,meshnormal_vert:Jg,meshnormal_frag:Zg,meshphong_vert:$g,meshphong_frag:Kg,meshphysical_vert:Qg,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ax,sprite_vert:ox,sprite_frag:lx},Qr=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ls});r.uniforms.tEquirect.value=t;let a=new We(s,r),o=t.minFilter;return t.minFilter===us&&(t.minFilter=Kt),new Js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},dl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Js(1,10,null),this._boxMesh=new We(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===yi||e.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fl(i,e,t){return new Qr(i,{minFilter:us,generateMipmaps:e,type:kn,colorSpace:gr,depthBuffer:t})}function er(i,e,t){return new ei({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:tn,blending:ls,depthTest:!1,depthWrite:!1})}function Cd(i){return er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(i){return er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cx=256,Id=256,ux=512,hu=class{constructor(e){this._cubeMapGenerator=new dl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zr(6/r),16),cx),o=Math.min(2*a,Id),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fl(a,!1,!1),n.texture.minFilter=Kt);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hx());let d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(m.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===yi||e.mapping===zi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Zr(s),Id),ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hx(){return er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ri={basic:{uniforms:Jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Jt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Jt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Jt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Jt([_e.points,_e.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Jt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Jt([_e.common,_e.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Jt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Jt([_e.sprite,_e.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Jt([_e.common,_e.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Jt([_e.lights,_e.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ri.physical={uniforms:Jt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var ul={r:0,b:0,g:0},dx=new ot,Zd=new Ge;Zd.set(-1,0,0,0,1,0,0,0,1);function fx(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,u=null,m=0,d=null,f=new WeakMap,h=null;function y(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let x=_.mapping;(x===yi||x===zi||x===Gr||x===Vr)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(E):_=e.get(_)}return _}function p(E){let _=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let A=E.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==A){let R=_.image;if(!(R&&(_.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;h===null&&(h=new hu(i)),x.renderTarget=h.fromTexture(_,A,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function g(E){let _=!1,x=y(E);x===null?S(a,o):x&&x.isColor&&(S(x,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,_){let x=y(_);x&&x.isCubeTexture?(c===void 0&&(c=new We(new On(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:fs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=Qe.getTransfer(x.colorSpace)!==lt,(u!==x||m!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,m=x.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new We(new Nr(2,2),new ei({name:"BackgroundMaterial",uniforms:fs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(x.colorSpace)!==lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||m!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,m=x.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,_){E.getRGB(ul,ru(i)),t.buffers.color.setClear(ul.r,ul.g,ul.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),o=_,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:g,addToRenderList:v,dispose:M}}function px(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,F,D,z,q){let O=!1,L=m(P,z,D,F);r!==L&&(r=L,c(r.object)),O=f(P,z,D,q),O&&h(P,z,D,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(P,F,D,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function m(P,F,D,z){let q=z.wireframe===!0,O=n[F.id];O===void 0&&(O={},n[F.id]=O);let L=P.isInstancedMesh===!0?P.id:0,W=O[L];W===void 0&&(W={},O[L]=W);let V=W[D.id];V===void 0&&(V={},W[D.id]=V);let Y=V[q];return Y===void 0&&(Y=d(l()),V[q]=Y),Y}function d(P){let F=[],D=[],z=[];for(let q=0;q<t;q++)F[q]=0,D[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:z,object:P,attributes:{},index:null}}function f(P,F,D,z){let q=r.attributes,O=F.attributes,L=0,W=D.getAttributes();for(let V in W)if(W[V].location>=0){let se=q[V],pe=O[V];if(pe===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),se===void 0||se.attribute!==pe||pe&&se.data!==pe.data)return!0;L++}return r.attributesNum!==L||r.index!==z}function h(P,F,D,z){let q={},O=F.attributes,L=0,W=D.getAttributes();for(let V in W)if(W[V].location>=0){let se=O[V];se===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(se=P.instanceColor));let pe={};pe.attribute=se,se&&se.data&&(pe.data=se.data),q[V]=pe,L++}r.attributes=q,r.attributesNum=L,r.index=z}function y(){let P=r.newAttributes;for(let F=0,D=P.length;F<D;F++)P[F]=0}function p(P){g(P,0)}function g(P,F){let D=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;D[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),q[P]!==F&&(i.vertexAttribDivisor(P,F),q[P]=F)}function v(){let P=r.newAttributes,F=r.enabledAttributes;for(let D=0,z=F.length;D<z;D++)F[D]!==P[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function S(P,F,D,z,q,O,L){L===!0?i.vertexAttribIPointer(P,F,D,q,O):i.vertexAttribPointer(P,F,D,z,q,O)}function M(P,F,D,z){y();let q=z.attributes,O=D.getAttributes(),L=F.defaultAttributeValues;for(let W in O){let V=O[W];if(V.location>=0){let Y=q[W];if(Y===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let se=Y.normalized,pe=Y.itemSize,Ve=e.get(Y);if(Ve===void 0)continue;let Z=Ve.buffer,me=Ve.type,Me=Ve.bytesPerElement,Ie=me===i.INT||me===i.UNSIGNED_INT||Y.gpuType===Eo;if(Y.isInterleavedBufferAttribute){let le=Y.data,ze=le.isInterleavedBuffer===!0?le.stride:le.itemSize,gt=Y.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ce=0;Ce<V.locationSize;Ce++)g(V.location+Ce,le.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)p(V.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ce=0;Ce<V.locationSize;Ce++)S(V.location+Ce,pe/V.locationSize,me,se,ze*Me,(gt+pe/V.locationSize*Ce)*Me,Ie)}else{if(Y.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)g(V.location+le,Y.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let le=0;le<V.locationSize;le++)p(V.location+le);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let le=0;le<V.locationSize;le++)S(V.location+le,pe/V.locationSize,me,se,pe*Me,pe/V.locationSize*le*Me,Ie)}}else if(L!==void 0){let se=L[W];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(V.location,se);break;case 3:i.vertexAttrib3fv(V.location,se);break;case 4:i.vertexAttrib4fv(V.location,se);break;default:i.vertexAttrib1fv(V.location,se)}}}}v()}function E(){R();for(let P in n){let F=n[P];for(let D in F){let z=F[D];for(let q in z){let O=z[q];for(let L in O)u(O[L].object),delete O[L];delete z[q]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let D in F){let z=F[D];for(let q in z){let O=z[q];for(let L in O)u(O[L].object),delete O[L];delete z[q]}}delete n[P.id]}function x(P){for(let F in n){let D=n[F];for(let z in D){let q=D[z];if(q[P.id]===void 0)continue;let O=q[P.id];for(let L in O)u(O[L].object),delete O[L];delete q[P.id]}}}function A(P){for(let F in n){let D=n[F],z=P.isInstancedMesh===!0?P.id:0,q=D[z];if(q!==void 0){for(let O in q){let L=q[O];for(let W in L)u(L[W].object),delete L[W];delete q[O]}delete D[z],Object.keys(D).length===0&&delete n[F]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function mx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==wn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let A=x===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ln&&x!==nn&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(De("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:h,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:E,samples:_}}function xx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let f=m.length!==0||d||n!==0||s;return s=d,n=m.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=u(m,d,0)},this.setState=function(m,d,f){let h=m.clippingPlanes,y=m.clipIntersection,p=m.clipShadows,g=i.get(m);if(!s||h===null||h.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,S=v*4,M=g.clippingState||null;l.value=M,M=u(h,d,S,f);for(let E=0;E!==S;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,d,f,h){let y=m!==null?m.length:0,p=null;if(y!==0){if(p=l.value,h!==!0||p===null){let g=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,M=f;S!==y;++S,M+=4)a.copy(m[S]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Pd=256,_x=3,vx=20,$d=256,Kd=16,yx=3,Mx=new N,bx=new qe,pl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,h=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(bx));let p=new Js(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=h,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pd,Zr(e))}_fromTexture(e,t){e.mapping===yi||e.mapping===zi?this._setSize(e.image.length===0?Pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fl(e,!1,!1),n=Math.log2(e)-_x;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sx(),this._integrationMaterial=Tx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/($d*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ax());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sx(){return er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function Tx(){return er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function Ax(){return er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vx}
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
	`)}function Ex(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Gr||f===Vr)if(e.has(d)){let h=e.get(d).texture;return o(h,d.mapping)}else{let h=d.image;if(h&&h.height>0){let y=new Qr(h.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,h=f===Gr||f===Vr,y=f===yi||f===zi;if(h||y){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new pl(i)),p=h?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return h&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new pl(i)),p=h?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===Gr?d.mapping=yi:f===Vr&&(d.mapping=zi),d}function l(d){let f=0,h=6;for(let y=0;y<h;y++)d[y]!==void 0&&f++;return f===h}function c(d){let f=d.target;f.removeEventListener("dispose",c);let h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let h=t.get(f);h!==void 0&&(t.delete(f),h.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function wx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function Cx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete s[h.id],a.unregister(h);let y=r.get(h);y&&(e.remove(y),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(h){let y=h.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function m(h){let y=h.index,p=h.attributes.position,g=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,S=p.count>=65535?Ws:Hs,M=new S(Math.ceil(v/3)*6,1),E=M.array;if(y!==null){let x=y.array;g=y.version;for(let A=0,R=0;A<v;A+=3){let w=x[A+0],P=x[A+1],F=x[A+2];E[R++]=w,E[R++]=P,E[R++]=P,E[R++]=F,E[R++]=F,E[R++]=w}}else{g=p.version;for(let x=0,A=0;x<v;x+=3){let R=x+0,w=x+1,P=x+2;E[A++]=R,E[A++]=w,E[A++]=w,E[A++]=P,E[A++]=P,E[A++]=R}}M.version=g;let _=r.get(h);_&&e.remove(_),r.set(h,M)}function d(h){let y=r.get(h);if(y){let p=h.index;p!==null&&y.version<p.version&&m(h)}else m(h);return r.get(h)}function f(){for(let h in s){let y=s[h].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Rx(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*a),t.update(d,n,1)}function c(m,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,m*a,f),t.update(d,n,f))}function u(m,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ix(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Px(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==m){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),h===!0&&(S=2),y===!0&&(S=3);let M=o.attributes.position.count*S,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*E*4*m),x=new vr(_,M,E,m);x.type=nn,x.needsUpdate=!0;let A=S*4;for(let w=0;w<m;w++){let P=p[w],F=g[w],D=v[w],z=M*E*4*w;for(let q=0;q<P.count;q++){let O=q*A;f===!0&&(s.fromBufferAttribute(P,q),_[z+O+0]=s.x,_[z+O+1]=s.y,_[z+O+2]=s.z,_[z+O+3]=0),h===!0&&(s.fromBufferAttribute(F,q),_[z+O+4]=s.x,_[z+O+5]=s.y,_[z+O+6]=s.z,_[z+O+7]=0),y===!0&&(s.fromBufferAttribute(D,q),_[z+O+8]=s.x,_[z+O+9]=s.y,_[z+O+10]=s.z,_[z+O+11]=D.itemSize===4?s.w:1)}}d={count:m,texture:x,size:new Ae(M,E)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let h=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",h),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,m=c.geometry,d=e.get(c,m);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Dx={[Fc]:"LINEAR_TONE_MAPPING",[Oc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[zc]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function Nx(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Lt;u.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new nt([0,2,0,0,2,0],2));let m=new lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new We(u,m),f=new bo(-1,1,1,-1,0,1),h=null,y=null,p=!1,g,v=null,S=[],M=!1,E=performance.now();this.setSize=function(_,x){a.setSize(_,x),o!==null&&o.setSize(_,x),l!==null&&l.setSize(_,x);for(let A=0;A<S.length;A++){let R=S[A];R.setSize&&R.setSize(_,x)}},this.setEffects=function(_){S=_,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,A=a.height;S.length>0&&o===null&&(o=new pn(x,A,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(x,A,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new vi(x,A),r===!0&&(c.format=ii,c.type=hs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<S.length;w++){let P=S[w];P.setSize&&P.setSize(x,A),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(_,x){if(p||_.toneMapping===ni&&S.length===0)return!1;if(v=x,x!==null){let A=x.width,R=x.height;(a.width!==A||a.height!==R)&&this.setSize(A,R)}return M===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=ni,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=g,p=!0;let x=performance.now(),A=(x-E)/1e3;E=x;let R=a,w=o;for(let P=0;P<S.length;P++){let F=S[P];F.enabled!==!1&&(F.render(_,w,R,A),F.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(h!==_.outputColorSpace||y!==_.toneMapping){h=_.outputColorSpace,y=_.toneMapping,m.defines={},Qe.getTransfer(h)===lt&&(m.defines.SRGB_TRANSFER="");let P=Dx[y];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=R.texture,_.setRenderTarget(v),_.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}var Qd=new Qt,ef=new vi(1,1),tf=new Rr(1),nf=new vr,sf=new Qa,rf=new Cr,Ld=[],Dd=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gl(i,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),Nt(t,n)}}function kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),Nt(t,n)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),Nt(t,n)}}function Vx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function xl(i){return i.version===0&&(i.compareFunction=Qc,i.needsUpdate=!0),i}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xl(ef):r=Qd,t.setTexture2D(e||r,s)}function $x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sf,s)}function Kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xl(tf):r=rf,t.setTextureCube(e||r,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nf,s)}function e_(i){switch(i){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return kx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Hx;case 35668:case 35672:return Wx;case 35669:case 35673:return qx;case 5125:return Xx;case 36294:return Yx;case 36295:return jx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Qx}}function t_(i,e){i.uniform1fv(this.addr,e)}function n_(i,e){let t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function i_(i,e){let t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function s_(i,e){let t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function r_(i,e){let t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a_(i,e){let t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function o_(i,e){let t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function l_(i,e){i.uniform1iv(this.addr,e)}function c_(i,e){i.uniform2iv(this.addr,e)}function u_(i,e){i.uniform3iv(this.addr,e)}function h_(i,e){i.uniform4iv(this.addr,e)}function d_(i,e){i.uniform1uiv(this.addr,e)}function f_(i,e){i.uniform2uiv(this.addr,e)}function p_(i,e){i.uniform3uiv(this.addr,e)}function m_(i,e){i.uniform4uiv(this.addr,e)}function g_(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xl(ef):a=Qd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function x_(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sf,r[a])}function __(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xl(tf):a=rf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function v_(i,e,t){let n=this.cache,s=e.length,r=gl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nf,r[a])}function y_(i){switch(i){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return u_;case 35669:case 35673:return h_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return v_}}var du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e_(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y_(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Od(i,e){i.seq.push(e),i.map[e.id]=e}function M_(i,e,t){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Od(t,c===void 0?new du(o,i,e):new fu(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new pu(o),Od(t,m)),t=m}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);M_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var b_=37297,S_=0;function T_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zd=new Ge;function A_(i){Qe._getMatrix(zd,Qe.workingColorSpace,i);let e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+T_(i.getShaderSource(e),o)}else return r}function E_(i,e){let t=A_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[Fc]:"Linear",[Oc]:"Reinhard",[Bc]:"Cineon",[zc]:"ACESFilmic",[Gc]:"AgX",[Vc]:"Neutral",[kc]:"Custom"};function C_(i,e){let t=w_[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new N;function R_(){Qe.getLuminanceCoefficients(hl);let i=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function P_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Kr(i){return i!==""}function Gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(D_,N_)}function N_(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mu(t)}var U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(U_,F_)}function F_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var O_={[os]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function B_(i){return O_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z_={[zi]:"ENVMAP_MODE_REFRACTION"};function k_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G_={[To]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function V_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":G_[i.combine]||"ENVMAP_BLENDING_NONE"}function H_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=B_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=k_(t),m=V_(t),d=I_(t),f=P_(r),h=s.createProgram(),y,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),p.length>0&&(p+=`
`)):(y=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),p=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?Je.tonemapping_pars_fragment:"",t.toneMapping!==ni?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,E_("linearToOutputTexel",t.outputColorSpace),R_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=mu(a),a=Gd(a,t),a=Vd(a,t),o=mu(o),o=Gd(o,t),o=Vd(o,t),a=Hd(a),o=Hd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+y+a,S=g+p+o,M=Bd(s,s.VERTEX_SHADER,v),E=Bd(s,s.FRAGMENT_SHADER,S);s.attachShader(h,M),s.attachShader(h,E),t.index0AttributeName!==void 0?s.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function _(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(h)||"",F=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",z=P.trim(),q=F.trim(),O=D.trim(),L=!0,W=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,h,M,E);else{let V=kd(s,M,"vertex"),Y=kd(s,E,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+V+`
`+Y)}else z!==""?De("WebGLProgram: Program Info Log:",z):(q===""||O==="")&&(W=!1);W&&(w.diagnostics={runnable:L,programLog:z,vertexShader:{log:q,prefix:y},fragmentShader:{log:O,prefix:p}})}s.deleteShader(M),s.deleteShader(E),x=new Qs(s,h),A=L_(s,h)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let A;this.getAttributes=function(){return A===void 0&&_(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(h,b_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S_++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=M,this.fragmentShader=E,this}var W_=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xu(e),t.set(e,n)),n}},xu=class{constructor(e){this.id=W_++,this.code=e,this.usedTimes=0}};function q_(i){return i===ki||i===jr||i===Jr}function X_(i,e,t,n,s,r){let a=new yr,o=new gu,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function h(x,A,R,w,P,F){let D=w.fog,z=P.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||q,O),W=d[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let Y=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,se=Y!==void 0?Y.length:0,pe=0;z.morphAttributes.position!==void 0&&(pe=1),z.morphAttributes.normal!==void 0&&(pe=2),z.morphAttributes.color!==void 0&&(pe=3);let Ve,Z,me,Me;if(W){let xe=ri[W];Ve=xe.vertexShader,Z=xe.fragmentShader}else{Ve=x.vertexShader,Z=x.fragmentShader;let xe=o.getVertexShaderStage(x),je=o.getFragmentShaderStage(x);o.update(x,xe,je),me=xe.id,Me=je.id}let Ie=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),ze=P.isInstancedMesh===!0,gt=P.isBatchedMesh===!0,Ce=!!x.map,st=!!x.matcap,Ne=!!L,Le=Ne&&L.isPMREMTexture===!0,ct=!!x.aoMap,et=!!x.lightMap,Vt=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,Rn=!!x.displacementMap,Ot=!!x.emissiveMap,hn=!!x.metalnessMap,Mn=!!x.roughnessMap,bn=x.anisotropy>0,B=x.clearcoat>0,Sn=x.diffuseRoughness>0,bt=x.dispersion>0,St=x.retroreflectivity>0,ce=x.iridescence>0,It=x.sheen>0,Ue=x.transmission>0,He=bn&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,b=B&&!!x.clearcoatNormalMap,k=B&&!!x.clearcoatRoughnessMap,te=Sn&&!!x.diffuseRoughnessMap,Q=ce&&!!x.iridescenceMap,ae=ce&&!!x.iridescenceThicknessMap,ue=It&&!!x.sheenColorMap,$=It&&!!x.sheenRoughnessMap,K=!!x.specularMap,oe=!!x.specularColorMap,be=!!x.specularIntensityMap,I=Ue&&!!x.transmissionMap,J=Ue&&!!x.thicknessMap,ne=!!x.gradientMap,re=!!x.alphaMap,fe=x.alphaTest>0,ge=!!x.alphaHash,Fe=!!x.extensions,ie=ni;x.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Xe=Le?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Re={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Ve,fragmentShader:Z,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:gt,batchingColor:gt&&P._colorsTexture!==null,instancing:ze,instancingColor:ze&&P.instanceColor!==null,instancingMorph:ze&&P.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:st,envMap:Ne,envMapMode:Ne&&L.mapping,envMapPMREM:Le,envMapMaxLod:Le?Xe.length-1:null,envMapSize:Le?Xe[0].width:null,aoMap:ct,lightMap:et,bumpMap:Vt,normalMap:Mt,displacementMap:Rn,emissiveMap:Ot,normalMapObjectSpace:Mt&&x.normalMapType===ud,normalMapTangentSpace:Mt&&x.normalMapType===ll,packedNormalMap:Mt&&x.normalMapType===ll&&q_(x.normalMap.format),metalnessMap:hn,roughnessMap:Mn,anisotropy:bn,anisotropyMap:He,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:Sn,diffuseRoughnessMap:te,dispersion:bt,retroreflection:St,iridescence:ce,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:It,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:K,specularColorMap:oe,specularIntensityMap:be,transmission:Ue,transmissionMap:I,thicknessMap:J,gradientMap:ne,opaque:x.transparent===!1&&x.blending===$s&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:fe,alphaHash:ge,combine:x.combine,mapUv:Ce&&f(x.map.channel),aoMapUv:ct&&f(x.aoMap.channel),lightMapUv:et&&f(x.lightMap.channel),bumpMapUv:Vt&&f(x.bumpMap.channel),normalMapUv:Mt&&f(x.normalMap.channel),displacementMapUv:Rn&&f(x.displacementMap.channel),emissiveMapUv:Ot&&f(x.emissiveMap.channel),metalnessMapUv:hn&&f(x.metalnessMap.channel),roughnessMapUv:Mn&&f(x.roughnessMap.channel),anisotropyMapUv:He&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:oe&&f(x.specularColorMap.channel),specularIntensityMapUv:be&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:re&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Mt||bn),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(Ce||re),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:le,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:pe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===lt,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ti,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function y(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)A.push(R),A.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(A,x),g(A,x)),A.push(x.customProgramCacheKey),A.join()}function p(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let A=d[x.type],R;if(A){let w=ri[A];R=Ad.clone(w.uniforms)}else R=x.uniforms;return R}function S(x,A){let R=u.get(A);return R!==void 0?++R.usedTimes:(R=new H_(i,A,x,s),c.push(R),u.set(A,R)),R}function M(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function _(){o.dispose()}return{getParameters:h,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:_}}function Y_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function j_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,h,y,p,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:h,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=h,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function l(d,f,h,y,p,g,v){v.reversedDepth===!0&&(p=-p);let S=o(d,f,h,y,p,g);h.transmission>0?n.push(S):h.transparent===!0?s.push(S):t.push(S)}function c(d,f,h,y,p,g){let v=o(d,f,h,y,p,g);h.transmission>0?n.unshift(v):h.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||j_),n.length>1&&n.sort(f||qd),s.length>1&&s.sort(f||qd)}function m(){for(let d=e,f=i.length;d<f;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:u}}function J_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xd,i.set(n,[a])):s>=r.length?(a=new Xd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new qe};break;case"SpotLight":t={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function $_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var K_=0;function Q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ev(i){let e=new Z_,t=$_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ot,a=new ot;function o(c){let u=0,m=0,d=0,f=0,h=0,y=0,p=0,g=0,v=0,S=0,M=0,E=0,_=0,x=0,A=0,R=0;c.sort(Q_);for(let P=0,F=c.length;P<F;P++){let D=c[P],z=D.color,q=D.intensity,O=D.distance,L=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ki?L=D.shadow.map.texture:L=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=z.r*q,m+=z.g*q,d+=z.b*q;else if(D.isSunLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,Y=t.get(D);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[h]=Y,n.sunShadowMap[h]=L;let se=V.getViewportCount();for(let pe=0;pe<se;pe++)n.sunShadowMatrix[y+pe]=V.getMatrix(pe),n.sunShadowCascade[y+pe]=V._cascadeData[pe];y+=se,h++}n.sun[f]=W,f++}else if(D.isDirectionalLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,Y=t.get(D);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=W,p++}else if(D.isSpotLight){let W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(q),W.distance=O,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[v]=W;let V=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,V.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[v]=V.matrix,D.castShadow){let Y=t.get(D);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=L,x++}v++}else if(D.isRectAreaLight){let W=e.get(D);W.color.copy(z).multiplyScalar(q),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=W,S++}else if(D.isPointLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let V=D.shadow,Y=t.get(D);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=D.shadow.matrix,_++}n.point[g]=W,g++}else if(D.isHemisphereLight){let W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(q),W.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[M]=W,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==S||w.hemiLength!==M||w.numSunShadows!==h||w.numDirectionalShadows!==E||w.numPointShadows!==_||w.numSpotShadows!==x||w.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=h,n.sunShadowMap.length=h,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,w.sunLength=f,w.directionalLength=p,w.pointLength=g,w.spotLength=v,w.rectAreaLength=S,w.hemiLength=M,w.numSunShadows=h,w.numDirectionalShadows=E,w.numPointShadows=_,w.numSpotShadows=x,w.numSpotMaps=A,n.version=K_++)}function l(c,u){let m=0,d=0,f=0,h=0,y=0,p=0,g=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=n.spot[h];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(M.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Yd(i){let e=new ev(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yd(i),e.set(s,[o])):r>=a.length?(o=new Yd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iv=`uniform sampler2D shadow_pass;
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
}`,sv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],rv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],jd=new ot,$r=new N,uu=new N;function av(i,e,t){let n=new Li,s=new Ae,r=new Ae,a=new ft,o=new co,l=new uo,c={},u=t.maxTextureSize,m={[Bi]:tn,[tn]:Bi,[ti]:ti},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:nv,fragmentShader:iv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let h=new Lt;h.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new We(h,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let g=this.type;this.render=function(_,x,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===Gh&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ls),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(q=>q.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,q=_.length;z<q;z++){let O=_[z],L=O.shadow;if(L===void 0){De("WebGLShadowMap:",O,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let W=L.getFrameExtents();s.multiply(W),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,L.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=V,L.map===null||D===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Zs){if(O.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new pn(s.x,s.y,{format:ki,type:kn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),L.map.texture.name=O.name+".shadowMap",L.map.depthTexture=new vi(s.x,s.y,nn),L.map.depthTexture.name=O.name+".shadowMapDepth",L.map.depthTexture.format=$n,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=ht,L.map.depthTexture.magFilter=ht}else O.isPointLight?(L.map=new Qr(s.x),L.map.depthTexture=new Rr(s.x,zn)):(L.map=new pn(s.x,s.y),L.map.depthTexture=new vi(s.x,s.y,zn)),L.map.depthTexture.name=O.name+".shadowMap",L.map.depthTexture.format=$n,this.type===os?(L.map.depthTexture.compareFunction=V?Kc:$c,L.map.depthTexture.minFilter=Kt,L.map.depthTexture.magFilter=Kt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=ht,L.map.depthTexture.magFilter=ht);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let Y=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();O.isPointLight!==!0&&L.updateMatrices(O,A);let se=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:A.layers;for(let pe=0;pe<Y;pe++){let Ve=L.getCamera(pe);if(O.isPointLight){let Z=L.camera,me=L.matrix,Me=O.distance||Z.far;Me!==Z.far&&(Z.far=Me,Z.updateProjectionMatrix()),$r.setFromMatrixPosition(O.matrixWorld),Z.position.copy($r),uu.copy(Z.position),uu.add(sv[pe]),Z.up.copy(rv[pe]),Z.lookAt(uu),Z.updateMatrixWorld(),me.makeTranslation(-$r.x,-$r.y,-$r.z),jd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),L._frustum.setFromProjectionMatrix(jd,Z.coordinateSystem,Z.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(L.map),i.clear());let Z=L.getViewport(pe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=L.getFrustum(pe),M(x,A,Ve,O,se,this.type)}L.isPointLightShadow!==!0&&this.type===Zs&&v(L,A),L.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,w,P)};function v(_,x){let A=e.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new pn(s.x,s.y,{format:ki,type:kn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(x,null,A,d,y,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(x,null,A,f,y,null)}function S(_,x,A,R){let w=null,P=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)w=P;else if(w=A.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=w.uuid,D=x.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let q=z[D];q===void 0&&(q=w.clone(),z[D]=q,x.addEventListener("dispose",E)),w=q}if(w.visible=x.visible,w.wireframe=x.wireframe,R===Zs?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:m[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=A}return w}function M(_,x,A,R,w,P){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Zs)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);let z=e.update(_),q=_.material;if(Array.isArray(q)){let O=z.groups;for(let L=0,W=O.length;L<W;L++){let V=O[L],Y=q[V.materialIndex];if(Y&&Y.visible){let se=S(_,Y,R,P);_.onBeforeShadow(i,_,x,A,z,se,V),i.renderBufferDirect(A,null,z,se,_,V),_.onAfterShadow(i,_,x,A,z,se,V)}}}else if(q.visible){let O=S(_,q,R,P);_.onBeforeShadow(i,_,x,A,z,O,null),i.renderBufferDirect(A,null,z,O,_,null),_.onAfterShadow(i,_,x,A,z,O,null)}}let D=_.children;for(let z=0,q=D.length;z<q;z++)M(D[z],x,A,R,w,P)}function E(_){_.target.removeEventListener("dispose",E);for(let A in c){let R=c[A],w=_.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function ov(i,e){function t(){let I=!1,J=new ft,ne=null,re=new ft(0,0,0,0);return{setMask:function(fe){ne!==fe&&!I&&(i.colorMask(fe,fe,fe,fe),ne=fe)},setLocked:function(fe){I=fe},setClear:function(fe,ge,Fe,ie,Xe){Xe===!0&&(fe*=ie,ge*=ie,Fe*=ie),J.set(fe,ge,Fe,ie),re.equals(J)===!1&&(i.clearColor(fe,ge,Fe,ie),re.copy(J))},reset:function(){I=!1,ne=null,re.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,ne=null,re=null,fe=null;return{setReversed:function(ge){if(J!==ge){let Fe=e.get("EXT_clip_control");ge?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),J=ge;let ie=fe;fe=null,this.setClear(ie)}},getReversed:function(){return J},setTest:function(ge){ge?le(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(ge){ne!==ge&&!I&&(i.depthMask(ge),ne=ge)},setFunc:function(ge){if(J&&(ge=Md[ge]),re!==ge){switch(ge){case Va:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=ge}},setLocked:function(ge){I=ge},setClear:function(ge){fe!==ge&&(fe=ge,J&&(ge=1-ge),i.clearDepth(ge))},reset:function(){I=!1,ne=null,re=null,fe=null,J=!1}}}function s(){let I=!1,J=null,ne=null,re=null,fe=null,ge=null,Fe=null,ie=null,Xe=null;return{setTest:function(Re){I||(Re?le(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Re){J!==Re&&!I&&(i.stencilMask(Re),J=Re)},setFunc:function(Re,xe,je){(ne!==Re||re!==xe||fe!==je)&&(i.stencilFunc(Re,xe,je),ne=Re,re=xe,fe=je)},setOp:function(Re,xe,je){(ge!==Re||Fe!==xe||ie!==je)&&(i.stencilOp(Re,xe,je),ge=Re,Fe=xe,ie=je)},setLocked:function(Re){I=Re},setClear:function(Re){Xe!==Re&&(i.clearStencil(Re),Xe=Re)},reset:function(){I=!1,J=null,ne=null,re=null,fe=null,ge=null,Fe=null,ie=null,Xe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},m={},d={},f=new WeakMap,h=[],y=null,p=!1,g=null,v=null,S=null,M=null,E=null,_=null,x=null,A=new qe(0,0,0),R=0,w=!1,P=null,F=null,D=null,z=null,q=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),L=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),L=W>=2);let Y=null,se={},pe=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Z=new ft().fromArray(pe),me=new ft().fromArray(Ve);function Me(I,J,ne,re){let fe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(I,ge),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ne;Fe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(J+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ge}let Ie={};Ie[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Os),Mt(!1),Rn(Ic),le(i.CULL_FACE),et(ls);function le(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function ze(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function gt(I,J){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[I]===J?!1:(i.bindFramebuffer(I,J),d[I]=J,!0)}function Ce(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function st(I,J){let ne=h,re=!1;if(I){ne=f.get(J),ne===void 0&&(ne=[],f.set(J,ne));let fe=I.textures;if(ne.length!==fe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Fe=fe.length;ge<Fe;ge++)ne[ge]=i.COLOR_ATTACHMENT0+ge;ne.length=fe.length,re=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,re=!0);re&&i.drawBuffers(ne)}function Ne(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let Le={[cs]:i.FUNC_ADD,[Hh]:i.FUNC_SUBTRACT,[Wh]:i.FUNC_REVERSE_SUBTRACT};Le[qh]=i.MIN,Le[Xh]=i.MAX;let ct={[Yh]:i.ZERO,[jh]:i.ONE,[Jh]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qh]:i.DST_COLOR,[$h]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Kh]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function et(I,J,ne,re,fe,ge,Fe,ie,Xe,Re){if(I===ls){p===!0&&(ze(i.BLEND),p=!1);return}if(p===!1&&(le(i.BLEND),p=!0),I!==Vh){if(I!==g||Re!==w){if((v!==cs||E!==cs)&&(i.blendEquation(i.FUNC_ADD),v=cs,E=cs),Re)switch(I){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",I);break}else switch(I){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",I);break}S=null,M=null,_=null,x=null,A.set(0,0,0),R=0,g=I,w=Re}return}fe=fe||J,ge=ge||ne,Fe=Fe||re,(J!==v||fe!==E)&&(i.blendEquationSeparate(Le[J],Le[fe]),v=J,E=fe),(ne!==S||re!==M||ge!==_||Fe!==x)&&(i.blendFuncSeparate(ct[ne],ct[re],ct[ge],ct[Fe]),S=ne,M=re,_=ge,x=Fe),(ie.equals(A)===!1||Xe!==R)&&(i.blendColor(ie.r,ie.g,ie.b,Xe),A.copy(ie),R=Xe),g=I,w=!1}function Vt(I,J){I.side===ti?ze(i.CULL_FACE):le(i.CULL_FACE);let ne=I.side===tn;J&&(ne=!ne),Mt(ne),I.blending===$s&&I.transparent===!1?et(ls):et(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let re=I.stencilWrite;o.setTest(re),re&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),hn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function Rn(I){I!==zh?(le(i.CULL_FACE),I!==F&&(I===Ic?i.cullFace(i.BACK):I===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),F=I}function Ot(I){I!==D&&(L&&i.lineWidth(I),D=I)}function hn(I,J,ne){I?(le(i.POLYGON_OFFSET_FILL),(z!==J||q!==ne)&&(z=J,q=ne,a.getReversed()&&(J=-J,ne=-ne),i.polygonOffset(J,ne))):ze(i.POLYGON_OFFSET_FILL)}function Mn(I){I?le(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function bn(I){I===void 0&&(I=i.TEXTURE0+O-1),Y!==I&&(i.activeTexture(I),Y=I)}function B(I,J,ne){ne===void 0&&(Y===null?ne=i.TEXTURE0+O-1:ne=Y);let re=se[ne];re===void 0&&(re={type:void 0,texture:void 0},se[ne]=re),(re.type!==I||re.texture!==J)&&(Y!==ne&&(i.activeTexture(ne),Y=ne),i.bindTexture(I,J||Ie[I]),re.type=I,re.texture=J)}function Sn(){let I=se[Y];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function ce(){try{i.texSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function It(){try{i.texSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function b(){try{i.texStorage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function te(){try{i.texImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Q(I){return m[I]!==void 0?m[I]:i.getParameter(I)}function ae(I,J){m[I]!==J&&(i.pixelStorei(I,J),m[I]=J)}function ue(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function $(I){me.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),me.copy(I))}function K(I,J){let ne=c.get(J);ne===void 0&&(ne=new WeakMap,c.set(J,ne));let re=ne.get(I);re===void 0&&(re=i.getUniformBlockIndex(J,I.name),i.uniformBlockBinding(J,re,re),ne.set(I,re))}function oe(I,J,ne){let fe=c.get(J).get(I);l[fe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ne),l[fe]=ne)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},Y=null,se={},d={},l={},f=new WeakMap,h=[],y=null,p=!1,g=null,v=null,S=null,M=null,E=null,_=null,x=null,A=new qe(0,0,0),R=0,w=!1,P=null,F=null,D=null,z=null,q=null,Z.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:ze,bindFramebuffer:gt,getBoundFramebuffer:Ce,drawBuffers:st,useProgram:Ne,setBlending:et,setMaterial:Vt,setFlipSided:Mt,setCullFace:Rn,setLineWidth:Ot,setPolygonOffset:hn,setScissorTest:Mn,activeTexture:bn,bindTexture:B,unbindTexture:Sn,compressedTexImage2D:bt,compressedTexImage3D:St,texImage2D:k,texImage3D:te,pixelStorei:ae,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:oe,texStorage2D:C,texStorage3D:b,texSubImage2D:ce,texSubImage3D:It,compressedTexSubImage2D:Ue,compressedTexSubImage3D:He,scissor:ue,viewport:$,reset:be}}function lv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,m=new Set,d,f=new WeakMap,h=new Set,y=new FinalizationRegistry(C=>h.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return p?new OffscreenCanvas(C,b):_r("canvas")}function v(C,b,k){let te=1,Q=He(C);if((Q.width>k||Q.height>k)&&(te=k/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ae=Math.floor(te*Q.width),ue=Math.floor(te*Q.height);d===void 0&&(d=g(ae,ue));let $=b?g(ae,ue):d;return $.width=ae,$.height=ue,$.getContext("2d").drawImage(C,0,0,ae,ue),De("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+ue+")."),$}else return"data"in C&&De("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function S(C){return C.type===nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,b,k,te,Q,ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8),k===i.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),k===i.SHORT&&ue&&($=ue.R16_SNORM_EXT)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),b===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8),k===i.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),k===i.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),k===i.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let K=ae?xr:Qe.getTransfer(Q);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=K===lt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),k===i.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(C,b){let k;return C?b===null||b===zn||b===hs?k=i.DEPTH24_STENCIL8:b===nn?k=i.DEPTH32F_STENCIL8:b===Ks&&(k=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zn||b===hs?k=i.DEPTH_COMPONENT24:b===nn?k=i.DEPTH_COMPONENT32F:b===Ks&&(k=i.DEPTH_COMPONENT16),k}function A(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==ht&&C.minFilter!==Kt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);n.get(C).__ref=b,h.add(b),y.register(C,b,b)}function w(C){let b=n.get(C).__ref;b!==void 0&&(h.delete(b),y.unregister(b))}function P(C){D(C.target)}function F(C){z(C.target)}function D(C){C.removeEventListener("dispose",P),w(C),O(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&m.delete(C)}function z(C){C.removeEventListener("dispose",F),w(C),W(C)}function q(){for(let C of h){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):D(b))}h.clear(),m.clear()}function O(C){let b=n.get(C);if(b.__webglInit===void 0)return;let k=C.source,te=f.get(k);if(te){let Q=te[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&L(C),Object.keys(te).length===0&&f.delete(k)}n.remove(C)}function L(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let k=C.source,te=f.get(k);delete te[b.__cacheKey],a.memory.textures--}function W(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&D(k),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ae=0;ae<b.__webglFramebuffer[Q].length;ae++)i.deleteFramebuffer(b.__webglFramebuffer[Q][ae]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let te=C.textures;for(let Q=0,ae=te.length;Q<ae;Q++){let ue=n.get(te[Q]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(te[Q])}n.remove(C)}let V=0;function Y(){V=0}function se(){return V}function pe(C){V=C}function Ve(){let C=V;return C>=s.maxTextures&&De("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function Z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function me(C,b){let k=n.get(C);if(C.isVideoTexture&&It(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let te=C.image;if(te===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{et(k,C,b);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function Me(C,b){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){et(k,C,b);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function Ie(C,b){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){et(k,C,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function le(C,b){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Vt(k,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let ze={[Bs]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},gt={[ht]:i.NEAREST,[Ao]:i.NEAREST_MIPMAP_NEAREST,[Hr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[ld]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},Ce={[dd]:i.NEVER,[Qc]:i.ALWAYS,[fd]:i.LESS,[$c]:i.LEQUAL,[pd]:i.EQUAL,[Kc]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function st(C,b){let k=b.magFilter,te=b.minFilter;if(b.type===nn&&b.format!==$n&&b.format!==ii&&e.has("OES_texture_float_linear")===!1&&((k!==ht||te!==ht&&te!==Ao)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=ht,te=te!==ht&&te!==Kt&&b.mipmaps.length>0?Ao:ht),i.texParameteri(C,i.TEXTURE_WRAP_S,ze[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ze[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ze[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,gt[k]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,gt[te]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ht||b.minFilter!==Hr&&b.minFilter!==us||b.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ne(C,b){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",P),R(b));let te=b.source,Q=f.get(te);Q===void 0&&(Q={},f.set(te,Q));let ae=Z(b);if(ae!==C.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ae].usedTimes++;let ue=Q[C.__cacheKey];ue!==void 0&&(Q[C.__cacheKey].usedTimes--,ue.usedTimes===0&&L(b)),C.__cacheKey=ae,C.__webglTexture=Q[ae].texture}return k}function Le(C,b,k){return Math.floor(Math.floor(C/k)/b)}function ct(C,b,k,te){let ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,te,b.data);else{ae.sort((be,I)=>be.start-I.start);let ue=0;for(let be=1;be<ae.length;be++){let I=ae[ue],J=ae[be],ne=I.start+I.count,re=Le(J.start,b.width,4),fe=Le(I.start,b.width,4);J.start<=ne+1&&re===fe&&Le(J.start+J.count-1,b.width,4)===re?I.count=Math.max(I.count,J.start+J.count-I.start):(++ue,ae[ue]=J)}ae.length=ue+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let be=0,I=ae.length;be<I;be++){let J=ae[be],ne=Math.floor(J.start/4),re=Math.ceil(J.count/4),fe=ne%b.width,ge=Math.floor(ne/b.width),Fe=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,fe,ge,Fe,ie,k,te,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function et(C,b,k){let te=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=i.TEXTURE_3D);let Q=Ne(C,b),ae=b.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+k);let ue=n.get(ae);if(ae.version!==ue.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ie=Qe.getPrimaries(Qe.workingColorSpace),Xe=b.colorSpace===Mi?null:Qe.getPrimaries(b.colorSpace),Re=b.colorSpace===Mi||ie===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let K=v(b.image,!1,s.maxTextureSize);K=Ue(b,K);let oe=r.convert(b.format,b.colorSpace),be=r.convert(b.type),I=_(b.internalFormat,oe,be,b.normalized,b.colorSpace,b.isVideoTexture);st(te,b);let J,ne=b.mipmaps,re=b.isVideoTexture!==!0,fe=ue.__version===void 0||Q===!0,ge=ae.dataReady,Fe=A(b,K);if(b.isDepthTexture)I=x(b.format===ii,b.type),fe&&(re?t.texStorage2D(i.TEXTURE_2D,1,I,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,oe,be,null));else if(b.isDataTexture)if(ne.length>0){re&&fe&&t.texStorage2D(i.TEXTURE_2D,Fe,I,ne[0].width,ne[0].height);for(let ie=0,Xe=ne.length;ie<Xe;ie++)J=ne[ie],re?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,J.width,J.height,oe,be,J.data):t.texImage2D(i.TEXTURE_2D,ie,I,J.width,J.height,0,oe,be,J.data);b.generateMipmaps=!1}else re?(fe&&t.texStorage2D(i.TEXTURE_2D,Fe,I,K.width,K.height),ge&&ct(b,K,oe,be)):t.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,oe,be,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,I,ne[0].width,ne[0].height,K.depth);for(let ie=0,Xe=ne.length;ie<Xe;ie++)if(J=ne[ie],b.format!==wn)if(oe!==null)if(re){if(ge)if(b.layerUpdates.size>0){let Re=lu(J.width,J.height,b.format,b.type);for(let xe of b.layerUpdates){let je=J.data.subarray(xe*Re/J.data.BYTES_PER_ELEMENT,(xe+1)*Re/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,xe,J.width,J.height,1,oe,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,K.depth,oe,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,I,J.width,J.height,K.depth,0,J.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,K.depth,oe,be,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,I,J.width,J.height,K.depth,0,oe,be,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&fe&&t.texStorage2D(i.TEXTURE_2D,Fe,I,ne[0].width,ne[0].height);for(let ie=0,Xe=ne.length;ie<Xe;ie++)J=ne[ie],b.format!==wn?oe!==null?re?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,J.width,J.height,oe,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,I,J.width,J.height,0,J.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,J.width,J.height,oe,be,J.data):t.texImage2D(i.TEXTURE_2D,ie,I,J.width,J.height,0,oe,be,J.data)}else if(b.isDataArrayTexture)if(re){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,I,K.width,K.height,K.depth),ge)if(b.layerUpdates.size>0){let ie=lu(K.width,K.height,b.format,b.type);for(let Xe of b.layerUpdates){let Re=K.data.subarray(Xe*ie/K.data.BYTES_PER_ELEMENT,(Xe+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,K.width,K.height,1,oe,be,Re)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,oe,be,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,oe,be,K.data);else if(b.isData3DTexture)re?(fe&&t.texStorage3D(i.TEXTURE_3D,Fe,I,K.width,K.height,K.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,oe,be,K.data)):t.texImage3D(i.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,oe,be,K.data);else if(b.isFramebufferTexture){if(fe)if(re)t.texStorage2D(i.TEXTURE_2D,Fe,I,K.width,K.height);else{let ie=K.width,Xe=K.height;for(let Re=0;Re<Fe;Re++)t.texImage2D(i.TEXTURE_2D,Re,I,ie,Xe,0,oe,be,null),ie>>=1,Xe>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),m.add(b),ie.onpaint=je=>{let Ct=je.changedElements;for(let In of m)Ct.includes(In.image)&&(In.needsUpdate=!0)},ie.requestPaint();return}let Xe;try{Xe=ie.getElementImageDefaultSize(K)}catch(je){if(je.name!=="InvalidStateError")throw je;ie.requestPaint();return}let Re=Math.ceil(Xe.width),xe=Math.ceil(Xe.height);if(Re===0||xe===0)return;(fe||C.__width!==Re||C.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Re,C.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Re,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&fe){let ie=He(ne[0]);t.texStorage2D(i.TEXTURE_2D,Fe,I,ie.width,ie.height)}for(let ie=0,Xe=ne.length;ie<Xe;ie++)J=ne[ie],re?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,oe,be,J):t.texImage2D(i.TEXTURE_2D,ie,I,oe,be,J);b.generateMipmaps=!1}else if(re){if(fe){let ie=He(K);t.texStorage2D(i.TEXTURE_2D,Fe,I,ie.width,ie.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,be,K)}else t.texImage2D(i.TEXTURE_2D,0,I,oe,be,K);S(b)&&b.mipmapsAutoUpdate===!0&&M(te),ue.__version=ae.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Vt(C,b,k){if(b.image.length!==6)return;let te=Ne(C,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let ae=n.get(Q);if(Q.version!==ae.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let ue=Qe.getPrimaries(Qe.workingColorSpace),$=b.colorSpace===Mi?null:Qe.getPrimaries(b.colorSpace),K=b.colorSpace===Mi||ue===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let oe=b.isCompressedTexture||b.image[0].isCompressedTexture,be=b.image[0]&&b.image[0].isDataTexture,I=[];for(let xe=0;xe<6;xe++)!oe&&!be?I[xe]=v(b.image[xe],!0,s.maxCubemapSize):I[xe]=be?b.image[xe].image:b.image[xe],I[xe]=Ue(b,I[xe]);let J=I[0],ne=r.convert(b.format,b.colorSpace),re=r.convert(b.type),fe=_(b.internalFormat,ne,re,b.normalized,b.colorSpace),ge=b.isVideoTexture!==!0,Fe=ae.__version===void 0||te===!0,ie=Q.dataReady,Xe=A(b,J);st(i.TEXTURE_CUBE_MAP,b);let Re;if(b.isDepthTexture){if(fe=x(b.format===ii,b.type),Fe)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,J.width,J.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,fe,J.width,J.height,0,ne,re,null)}else if(oe){ge&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,fe,J.width,J.height);for(let xe=0;xe<6;xe++){Re=I[xe].mipmaps;for(let je=0;je<Re.length;je++){let Ct=Re[je];b.format!==wn?ne!==null?ge?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,0,0,Ct.width,Ct.height,ne,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,fe,Ct.width,Ct.height,0,Ct.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,0,0,Ct.width,Ct.height,ne,re,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,fe,Ct.width,Ct.height,0,ne,re,Ct.data)}}}else{if(Re=b.mipmaps,ge&&Fe){Re.length>0&&Xe++;let xe=He(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,fe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(be){ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,I[xe].width,I[xe].height,ne,re,I[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,fe,I[xe].width,I[xe].height,0,ne,re,I[xe].data);for(let je=0;je<Re.length;je++){let In=Re[je].image[xe].image;ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,0,0,In.width,In.height,ne,re,In.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,fe,In.width,In.height,0,ne,re,In.data)}}else{ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ne,re,I[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,fe,ne,re,I[xe]);for(let je=0;je<Re.length;je++){let Ct=Re[je];ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,0,0,ne,re,Ct.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,fe,ne,re,Ct.image[xe])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ae.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Mt(C,b,k,te,Q,ae){let ue=r.convert(k.format,k.colorSpace),$=r.convert(k.type),K=_(k.internalFormat,ue,$,k.normalized,k.colorSpace),oe=n.get(b),be=n.get(k);if(be.__renderTarget=b,!oe.__hasExternalTextures){let I=Math.max(1,b.width>>ae),J=Math.max(1,b.height>>ae);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,K,I,J,b.depth,0,ue,$,null):t.texImage2D(Q,ae,K,I,J,0,ue,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Q,be.__webglTexture,0,St(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,Q,be.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(C,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let te=b.depthTexture,Q=te&&te.isDepthTexture?te.type:null,ae=x(b.stencilBuffer,Q),ue=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(b),ae,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(b),ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ae,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{let te=b.textures;for(let Q=0;Q<te.length;Q++){let ae=te[Q],ue=r.convert(ae.format,ae.colorSpace),$=r.convert(ae.type),K=_(ae.internalFormat,ue,$,ae.normalized,ae.colorSpace);ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(b),K,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(C,b,k){let te=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(b.depthTexture);Q.__renderTarget=b;let ae=te?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||ae.width!==b.width||ae.height!==b.height)&&(ae.width=b.width,ae.height=b.height,b.depthTexture.needsUpdate=!0),te?le(b.depthTexture,0):me(b.depthTexture,0);let ue=Q.__webglTexture,$=St(b),K=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,oe=b.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===$n)ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,ue,0);else if(b.depthTexture.format===ii)ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(C){let b=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=te}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Ot(b.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?Ot(b.__webglFramebuffer[0],C,0):Ot(b.__webglFramebuffer,C,0);else if(k){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=i.createRenderbuffer(),Rn(b.__webglDepthbuffer[te],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Rn(b.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(C,b,k){let te=n.get(C);b!==void 0&&Mt(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&hn(C)}function bn(C){let b=C.texture,k=n.get(C),te=n.get(b);C.addEventListener("dispose",F),R(C);let Q=C.textures,ae=C.isWebGLCubeRenderTarget===!0,ue=Q.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=b.version,a.memory.textures++),ae){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[$][K]=i.createFramebuffer()}else k.__webglFramebuffer[$]=i.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)k.__webglFramebuffer[$]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ue)for(let $=0,K=Q.length;$<K;$++){let oe=n.get(Q[$]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ce(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let K=Q[$];k.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let oe=r.convert(K.format,K.colorSpace),be=r.convert(K.type),I=_(K.internalFormat,oe,be,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),J=St(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,k.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),st(i.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Mt(k.__webglFramebuffer[$][K],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Mt(k.__webglFramebuffer[$],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let $=0,K=Q.length;$<K;$++){let oe=Q[$],be=n.get(oe),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,be.__webglTexture),st(I,oe),Mt(k.__webglFramebuffer,C,oe,i.COLOR_ATTACHMENT0+$,I,0),S(oe)&&M(I)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),st($,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Mt(k.__webglFramebuffer[K],C,b,i.COLOR_ATTACHMENT0,$,K);else Mt(k.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,$,0);S(b)?M($):b.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&hn(C)}function B(C){let b=C.textures;for(let k=0,te=b.length;k<te;k++){let Q=b[k];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ae=E(C),ue=n.get(Q).__webglTexture;t.bindTexture(ae,ue),M(ae),t.unbindTexture()}}}let Sn=[];function bt(C){if(C.samples>0){if(ce(C)===!1){let b=C.textures,k=C.width,te=C.height,Q=i.COLOR_BUFFER_BIT,ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),$=b.length>1;if($)for(let oe=0;oe<b.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let oe=0;oe<b.length;oe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let be=n.get(b[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,Q,i.NEAREST),l===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+oe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Sn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let oe=0;oe<b.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let be=n.get(b[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function St(C){return Math.min(s.maxSamples,C.samples)}function ce(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function It(C){let b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function Ue(C,b){let k=C.colorSpace,te=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==gr&&k!==Mi&&(Qe.getTransfer(k)===lt?(te!==wn||Q!==ln)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",k)),b}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=Y,this.getTextureUnits=se,this.setTextureUnits=pe,this.setTexture2D=me,this.setTexture2DArray=Me,this.setTexture3D=Ie,this.setTextureCube=le,this.rebindTextures=Mn,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ce,this.dispose=q}function cv(i,e){function t(n,s=Mi){let r,a=Qe.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===qc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Eo)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===wn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===Ro)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===Wr||n===qr||n===Xr||n===Yr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Do||n===No||n===Uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===jr||n===Go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zo)return r.COMPRESSED_R11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===Go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vo||n===Ho||n===Wo||n===qo||n===Xo||n===Yo||n===jo||n===Jo||n===Zo||n===$o||n===Ko||n===Qo||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rl||n===al||n===Jr||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:uv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,m=null,d=null,f=null,h=null,y=typeof XRWebGLBinding<"u",p=new _u,g={},v=t.getContextAttributes(),S=null,M=null,E=[],_=[],x=new Ae,A=null,R=null,w=new Bt;w.viewport=new ft;let P=new Bt;P.viewport=new ft;let F=[w,P],D=new So,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=E[Z];return me===void 0&&(me=new Vs,E[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=E[Z];return me===void 0&&(me=new Vs,E[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=E[Z];return me===void 0&&(me=new Vs,E[Z]=me),me.getHandSpace()};function O(Z){let me=_.indexOf(Z.inputSource);if(me===-1)return;let Me=E[me];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||a),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function L(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<E.length;Z++){let me=_[Z];me!==null&&(_[Z]=null,E[Z].disconnect(me))}z=null,q=null,p.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(S),f=null,d=null,m=null,s=null,M=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",L),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ie=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?ii:$n,Ie=v.stencil?hs:zn);let ze={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new pn(d.textureWidth,d.textureHeight,{format:wn,type:ln,depthTexture:new vi(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new pn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(Z){for(let me=0;me<Z.removed.length;me++){let Me=Z.removed[me],Ie=_.indexOf(Me);Ie>=0&&(_[Ie]=null,E[Ie].disconnect(Me))}for(let me=0;me<Z.added.length;me++){let Me=Z.added[me],Ie=_.indexOf(Me);if(Ie===-1){for(let ze=0;ze<E.length;ze++)if(ze>=_.length){_.push(Me),Ie=ze;break}else if(_[ze]===null){_[ze]=Me,Ie=ze;break}if(Ie===-1)break}let le=E[Ie];le&&le.connect(Me)}}function V(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,Me=Z.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),D.near=P.near=w.near=me,D.far=P.far=w.far=Me,(z!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,q=D.far),D.layers.mask=Z.layers.mask|6,w.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Ie=Z.parent,le=D.cameras;V(D,Ie);for(let ze=0;ze<le.length;ze++)V(le[ze],Ie);D.projectionMatrix.copy(w.projectionMatrix),D.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,D,Ie)};function Y(Z,me,Me){Me===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ns*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let se=null;function pe(Z,me){if(u=me.getViewerPose(c||a),h=me,u!==null){let Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ie=!1;Me.length!==D.cameras.length&&(D.cameras.length=0,Ie=!0);for(let Ce=0;Ce<Me.length;Ce++){let st=Me[Ce],Ne=null;if(f!==null)Ne=f.getViewport(st);else{let ct=m.getViewSubImage(d,st);Ne=ct.viewport,Ce===0&&(e.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(M))}let Le=F[Ce];Le===void 0&&(Le=new Bt,Le.layers.enable(Ce),Le.viewport=new ft,F[Ce]=Le),Le.matrix.fromArray(st.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(st.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Ce===0&&(D.matrix.copy(Le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ie===!0&&D.cameras.push(Le)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let Ce=m.getDepthInformation(Me[0]);Ce&&Ce.isValid&&Ce.texture&&p.init(Ce,s.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let Ce=0;Ce<Me.length;Ce++){let st=Me[Ce].camera;if(st){let Ne=g[st];Ne||(Ne=new Ir,g[st]=Ne);let Le=m.getCameraImage(st);Ne.sourceTexture=Le}}}}for(let Me=0;Me<E.length;Me++){let Ie=_[Me],le=E[Me];Ie!==null&&le!==void 0&&le.update(Ie,me,c||a)}se&&se(Z,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),h=null}let Ve=new Jd;Ve.setAnimationLoop(pe),this.setAnimationLoop=function(Z){se=Z},this.dispose=function(){}}},dv=new ot,af=new Ge;af.set(-1,0,0,0,1,0,0,0,1);function fv(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,ru(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),m(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),h(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===tn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===tn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,M=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(af),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function m(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function h(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pv(i,e,t,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(h(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let E=S.program;n.updateUBOMapping(v,E);let _=e.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let S=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,x=M.length;_<x;_++){let A=M[_];if(Array.isArray(A))for(let R=0,w=A.length;R<w;R++)u(A[R],_,R,E);else u(A,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,M,E){if(d(v,S,M,E)===!0){let _=v.__offset,x=v.value;if(Array.isArray(x)){let A=0;for(let R=0;R<x.length;R++){let w=x[R],P=y(w,!0);m(w,v.__data,A),A+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function m(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function d(v,S,M,E){let _=v.value,x=S+"_"+M;if(Array.isArray(_)){E[x]===void 0&&(E[x]=[]);let A=E[x],R=!1;for(let w=0;w<_.length;w++)f(_[w],A,w)===!0&&(R=!0);return R}return f(_,E,x)}function f(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let E=S[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function h(v){let S=v.uniforms,M=0,E=16;for(let x=0,A=S.length;x<A;x++){let R=Array.isArray(S[x])?S[x]:[S[x]];for(let w=0,P=R.length;w<P;w++){let F=R[w],D=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(S[x])||Array.isArray(F.value),q=M;for(let L=0,W=D.length;L<W;L++){let V=D[L],Y=y(V,z),se=M%E,pe=se%Y.boundary,Ve=se+pe;M+=pe,Ve!==0&&E-Ve<Y.storage&&(M+=E-Ve),L===0&&(q=M),M+=Y.storage}let O=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new O((M-q)/Float32Array.BYTES_PER_ELEMENT),F.__offset=q}}let _=M%E;return _>0&&(M+=E-_),v.__size=M,v.__cache={},this}function y(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let S=v.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function gv(){return si===null&&(si=new Ar(mv,16,16,ki,kn),si.name="DFG_LUT",si.minFilter=Kt,si.magFilter=Kt,si.wrapS=Jn,si.wrapT=Jn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var ml=class{constructor(e={}){let{canvas:t=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ln}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let y=f,p=new Set([Po,Io,Ro]),g=new Set([ln,zn,Ks,hs,wo,Co]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,x=[],A=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,F=null,D=null,z=null,q=null;this._outputColorSpace=Ft;let O=0,L=0,W=null,V=-1,Y=null,se=new ft,pe=new ft,Ve=null,Z=new qe(0),me=0,Me=t.width,Ie=t.height,le=1,ze=null,gt=null,Ce=new ft(0,0,Me,Ie),st=new ft(0,0,Me,Ie),Ne=!1,Le=new Li,ct=new eo,et=!1,Vt=!1,Mt=new ot,Rn=new N,Ot=new ft,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function bn(){return W===null?le:1}let B=n;function Sn(T,U){return t.getContext(T,U)}let bt,St,ce,It,Ue,He,C,b,k,te,Q,ae,ue,$,K,oe,be,I,J,ne,re,fe,ge;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",xe,!1),B===null){let U="webgl2";if(B=Sn(U,T),B===null)throw Sn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(T){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Oe("WebGLRenderer: "+T.message),T}function Fe(){bt=new wx(B),bt.init(),re=new cv(B,bt),St=new gx(B,bt,e,re),ce=new ov(B,bt),St.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),D=B.createFramebuffer(),z=B.createFramebuffer(),q=B.createFramebuffer(),It=new Ix(B),Ue=new Y_,He=new lv(B,bt,ce,Ue,St,re,It),C=new Ex(w),b=new Rm(B),fe=new px(B,b),k=new Cx(B,b,It,fe),te=new Lx(B,k,b,fe,It),I=new Px(B,St,He),K=new xx(Ue),Q=new X_(w,C,bt,St,fe,K),ae=new fv(w,Ue),ue=new J_,$=new tv(bt),be=new fx(w,C,ce,te,h,l),oe=new av(w,te,St),ge=new pv(B,It,St,ce),J=new mx(B,bt,It),ne=new Rx(B,bt,It),It.programs=Q.programs,w.capabilities=St,w.extensions=bt,w.properties=Ue,w.renderLists=ue,w.shadowMap=oe,w.state=ce,w.info=It}y!==ln&&(R=new Nx(y,t.width,t.height,o,s,r));let ie=new vu(w,B);this.xr=ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T===void 0||T===le||(le=T,this.setSize(Me,Ie,!1))},this.getSize=function(T){return T.set(Me,Ie)},this.setSize=function(T,U,X=!0){if(ie.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,Ie=U,t.width=Math.floor(T*le),t.height=Math.floor(U*le),X===!0&&(t.style.width=T+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Me*le,Ie*le).floor()},this.setDrawingBufferSize=function(T,U,X){Me=T,Ie=U,le=X,t.width=Math.floor(T*X),t.height=Math.floor(U*X),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(y===ln){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(se)},this.getViewport=function(T){return T.copy(Ce)},this.setViewport=function(T,U,X,G){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,U,X,G),ce.viewport(se.copy(Ce).multiplyScalar(bn()).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,U,X,G){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,U,X,G),ce.scissor(pe.copy(st).multiplyScalar(bn()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(T){ce.setScissorTest(Ne=T)},this.setOpaqueSort=function(T){ze=T},this.setTransparentSort=function(T){gt=T},this.getClearColor=function(T){return T.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,X=!0){let G=0;if(T){let H=!1;if(W!==null){let he=W.texture.format;H=p.has(he)}if(H){let he=W.texture.type,Se=g.has(he),de=be.getClearColor(),ve=be.getClearAlpha(),Pe=de.r,Be=de.g,Ke=de.b;Se?(v[0]=Pe,v[1]=Be,v[2]=Ke,v[3]=ve,B.clearBufferuiv(B.COLOR,0,v)):(S[0]=Pe,S[1]=Be,S[2]=Ke,S[3]=ve,B.clearBufferiv(B.COLOR,0,S))}else G|=B.COLOR_BUFFER_BIT}U&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),R!==null&&R.dispose(),be.dispose(),ue.dispose(),$.dispose(),He.dispose(),Ue.dispose(),C.dispose(),te.dispose(),k.dispose(),fe.dispose(),ge.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ju),ie.removeEventListener("sessionend",Zu),ji.stop()};function Xe(T){T.preventDefault(),tu("WebGLRenderer: Context Lost."),P=!0}function Re(){tu("WebGLRenderer: Context Restored."),P=!1;let T=It.autoReset,U=oe.enabled,X=oe.autoUpdate,G=oe.needsUpdate,H=oe.type;Fe(),It.autoReset=T,oe.enabled=U,oe.autoUpdate=X,oe.needsUpdate=G,oe.type=H}function xe(T){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function je(T){let U=T.target;U.removeEventListener("dispose",je),Ct(U)}function Ct(T){In(T),Ue.remove(T)}function In(T){let U=Ue.get(T).programs;U!==void 0&&(U.forEach(function(X){Q.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,X,G,H,he){U===null&&(U=hn);let Se=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=hp(T,U,X,G,H);ce.setMaterial(G,Se);let ve=X.index,Pe=1;if(G.wireframe===!0){if(ve=k.getWireframeAttribute(X),ve===void 0)return;Pe=2}let Be=X.drawRange,Ke=X.attributes.position,we=Be.start*Pe,$e=(Be.start+Be.count)*Pe;he!==null&&(we=Math.max(we,he.start*Pe),$e=Math.min($e,(he.start+he.count)*Pe)),ve!==null?(we=Math.max(we,0),$e=Math.min($e,ve.count)):Ke!=null&&(we=Math.max(we,0),$e=Math.min($e,Ke.count));let Et=$e-we;if(Et<0||Et===1/0)return;fe.setup(H,G,de,X,ve);let pt,dt=J;if(ve!==null&&(pt=b.get(ve),dt=ne,dt.setIndex(pt)),H.isMesh)G.wireframe===!0?(ce.setLineWidth(G.wireframeLinewidth*bn()),dt.setMode(B.LINES)):dt.setMode(B.TRIANGLES);else if(H.isLine){let Ht=G.linewidth;Ht===void 0&&(Ht=1),ce.setLineWidth(Ht*bn()),H.isLineSegments?dt.setMode(B.LINES):H.isLineLoop?dt.setMode(B.LINE_LOOP):dt.setMode(B.LINE_STRIP)}else H.isPoints?dt.setMode(B.POINTS):H.isSprite&&dt.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))dt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ht=H._multiDrawStarts,Te=H._multiDrawCounts,$t=H._multiDrawCount,at=ve?b.get(ve).bytesPerElement:1,Ji=Ue.get(G).currentProgram.getUniforms();for(let Wt=0;Wt<$t;Wt++)Ji.setValue(B,"_gl_DrawID",Wt),dt.render(Ht[Wt]/at,Te[Wt])}else if(H.isInstancedMesh)dt.renderInstances(we,Et,H.count);else if(X.isInstancedBufferGeometry){let Ht=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,Ht);dt.renderInstances(we,Et,Te)}else dt.render(we,Et)};function ju(T,U,X,G){F!==null&&T.isNodeMaterial&&F.setObject(G,T),et===!0&&K.setState(T,X,!1),T.transparent===!0&&T.side===ti&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,ar(T,U,G),T.side=Bi,T.needsUpdate=!0,ar(T,U,G),T.side=ti):ar(T,U,G)}this.compile=function(T,U,X=null){X===null&&(X=T),F!==null&&F.renderStart(T,U,X),_=$.get(X),_.init(U),A.push(_),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),Vt=this.localClippingEnabled,et=K.init(this.clippingPlanes,Vt),et===!0&&K.setGlobalState(this.clippingPlanes,U),F!==null&&oe.render(_.state.shadowsArray,X,U);let G=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let he=H.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){let de=he[Se];ju(de,X,U,H),G.add(de)}else ju(he,X,U,H),G.add(he)}),_=A.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(T,U,X=null){let G=this.compile(T,U,X);return new Promise(H=>{function he(){if(G.forEach(function(Se){let ve=Ue.get(Se).currentProgram;(ve===void 0||ve.isReady())&&G.delete(Se)}),G.size===0){H(T);return}setTimeout(he,10)}bt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Yl=null;function cp(T){Yl&&Yl(T)}function Ju(){ji.stop()}function Zu(){ji.start()}let ji=new Jd;ji.setAnimationLoop(cp),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){Yl=T,ie.setAnimationLoop(T),T===null?ji.stop():ji.start()},ie.addEventListener("sessionstart",Ju),ie.addEventListener("sessionend",Zu),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(T,U);let X=ie.enabled===!0&&ie.isPresenting===!0,G=R!==null&&(W===null||X)&&R.begin(w,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,U,W),_=$.get(T,A.length),_.init(U),_.state.textureUnits=He.getTextureUnits(),A.push(_),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ct.setFromArrayCamera(U):Le.setFromProjectionMatrix(Mt,An,U.reversedDepth),Vt=this.localClippingEnabled,et=K.init(this.clippingPlanes,Vt),E=ue.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Se=w.xr.getDepthSensingMesh();Se!==null&&jl(Se,U,-1/0,w.sortObjects)}jl(T,U,0,w.sortObjects),E.finish(),F!==null&&F.updateLights(_.state.lightsArray),w.sortObjects===!0&&E.sort(ze,gt),Mn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Mn&&be.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),et===!0&&K.beginShadows();let H=_.state.shadowsArray;if(oe.render(H,T,U),et===!0&&K.endShadows(),(G&&R.hasRenderPass())===!1){let Se=E.opaque,de=E.transmissive;if(_.setupLights(),U.isArrayCamera){let ve=U.cameras;if(de.length>0)for(let Pe=0,Be=ve.length;Pe<Be;Pe++){let Ke=ve[Pe];Ku(Se,de,T,Ke)}Mn&&be.render(T);for(let Pe=0,Be=ve.length;Pe<Be;Pe++){let Ke=ve[Pe];$u(E,T,Ke,Ke.viewport)}}else de.length>0&&Ku(Se,de,T,U),Mn&&be.render(T),$u(E,T,U)}W!==null&&L===0&&(He.updateMultisampleRenderTarget(W),He.updateRenderTargetMipmap(W)),G&&R.end(w),T.isScene===!0&&T.onAfterRender(w,T,U),fe.resetDefaultState(),V=-1,Y=null,A.pop(),A.length>0?(_=A[A.length-1],He.setTextureUnits(_.state.textureUnits),et===!0&&K.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function jl(T,U,X,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let Se=U.isArrayCamera?ct:Le;if(!T.frustumCulled||T.intersectsFrustum(Se)){G&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let de=te.update(T),ve=T.material;ve.visible&&E.push(T,de,ve,X,Ot.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Se=U.isArrayCamera?ct:Le;if(!T.frustumCulled||T.intersectsFrustum(Se)){let de=te.update(T),ve=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ot.copy(de.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(ve)){let Pe=de.groups;for(let Be=0,Ke=Pe.length;Be<Ke;Be++){let we=Pe[Be],$e=ve[we.materialIndex];$e&&$e.visible&&E.push(T,de,$e,X,Ot.z,we,U)}}else ve.visible&&E.push(T,de,ve,X,Ot.z,null,U)}}}let he=T.children;for(let Se=0,de=he.length;Se<de;Se++)jl(he[Se],U,X,G)}function $u(T,U,X,G){let{opaque:H,transmissive:he,transparent:Se}=T;_.setupLightsView(X),et===!0&&K.setGlobalState(w.clippingPlanes,X),G&&ce.viewport(se.copy(G)),H.length>0&&ua(H,U,X),he.length>0&&ua(he,U,X),Se.length>0&&ua(Se,U,X),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ku(T,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[G.id]===void 0){let we=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[G.id]=new pn(1,1,{generateMipmaps:!0,type:we?kn:ln,minFilter:us,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let he=_.state.transmissionRenderTarget[G.id],Se=G.viewport||se;he.setSize(Se.z*w.transmissionResolutionScale,Se.w*w.transmissionResolutionScale);let de=w.getRenderTarget(),ve=w.getActiveCubeFace(),Pe=w.getActiveMipmapLevel();w.setRenderTarget(he),w.getClearColor(Z),me=w.getClearAlpha(),me<1&&w.setClearColor(16777215,.5),w.clear(),Mn&&be.render(X);let Be=w.toneMapping;w.toneMapping=ni;let Ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),_.setupLightsView(G),et===!0&&K.setGlobalState(w.clippingPlanes,G),ua(T,X,G),He.updateMultisampleRenderTarget(he),He.updateRenderTargetMipmap(he),bt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let $e=0,Et=U.length;$e<Et;$e++){let pt=U[$e],{object:dt,geometry:Ht,material:Te,group:$t}=pt;if(Te.side===ti&&dt.layers.test(G.layers)){let at=Te.side;Te.side=tn,Te.needsUpdate=!0,Qu(dt,X,G,Ht,Te,$t),Te.side=at,Te.needsUpdate=!0,we=!0}}we===!0&&(He.updateMultisampleRenderTarget(he),He.updateRenderTargetMipmap(he))}w.setRenderTarget(de,ve,Pe),w.setClearColor(Z,me),Ke!==void 0&&(G.viewport=Ke),w.toneMapping=Be}function ua(T,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let H=0,he=T.length;H<he;H++){let Se=T[H],{object:de,geometry:ve,group:Pe}=Se,Be=Se.material;Be.allowOverride===!0&&G!==null&&(Be=G),de.layers.test(X.layers)&&Qu(de,U,X,ve,Be,Pe)}}function Qu(T,U,X,G,H,he){F!==null&&H.isNodeMaterial&&F.setObject(T,H),T.onBeforeRender(w,U,X,G,H,he),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(w,U,X,G,T,he),H.transparent===!0&&H.side===ti&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,w.renderBufferDirect(X,U,G,H,T,he),H.side=Bi,H.needsUpdate=!0,w.renderBufferDirect(X,U,G,H,T,he),H.side=ti):w.renderBufferDirect(X,U,G,H,T,he),T.onAfterRender(w,U,X,G,H,he)}function eh(T){let U=0;for(let X of T)X.texture!==null&&U++;return U}function ar(T,U,X){U.isScene!==!0&&(U=hn);let G=Ue.get(T),H=_.state.lights,he=_.state.shadowsArray,Se=H.state.version,de=Q.getParameters(T,H.state,he,U,X,_.state.lightProbeGridArray),ve=Q.getProgramCacheKey(de),Pe=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Be=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=C.get(T.envMap||G.environment,Be),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Pe===void 0&&(T.addEventListener("dispose",je),Pe=new Map,G.programs=Pe,G.programVariants=new Map);let Ke=Pe.get(ve);if(Ke!==void 0){if(G.currentProgram===Ke&&G.lightsStateVersion===Se)return nh(T,de),Ke}else de.uniforms=Q.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,X,de),T.onBeforeCompile(de,w),Ke=Q.acquireProgram(de,ve),Pe.set(ve,Ke),G.uniforms=de.uniforms;let we=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(we.clippingPlanes=K.uniform),nh(T,de),G.needsLights=fp(T),G.lightsStateVersion=Se,G.needsLights&&(we.ambientLightColor.value=H.state.ambient,we.sunLights.value=H.state.sun,we.sunLightShadows.value=H.state.sunShadow,we.directionalLights.value=H.state.directional,we.directionalLightShadows.value=H.state.directionalShadow,we.spotLights.value=H.state.spot,we.spotLightShadows.value=H.state.spotShadow,we.rectAreaLights.value=H.state.rectArea,we.ltc_1.value=H.state.rectAreaLTC1,we.ltc_2.value=H.state.rectAreaLTC2,we.pointLights.value=H.state.point,we.pointLightShadows.value=H.state.pointShadow,we.hemisphereLights.value=H.state.hemi,we.sunShadowMatrix.value=H.state.sunShadowMatrix,we.sunShadowCascade.value=H.state.sunShadowCascade,we.directionalShadowMatrix.value=H.state.directionalShadowMatrix,we.spotLightMatrix.value=H.state.spotLightMatrix,we.spotLightMap.value=H.state.spotLightMap,we.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=eh(_.state.lightProbeGridArray),G.currentProgram=Ke,G.uniformsList=null,Ke}function up(T,U,X,G,H){let he=Ue.get(T),Se=he.currentProgram.id+","+G+","+H,de=he.programVariants.get(Se);return de===void 0?(de=ar(T,U,X),he.programVariants.set(Se,de)):(he.currentProgram=de,he.uniformsList=null,he.outputColorSpace=G,he.toneMapping=H),de}function th(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function nh(T,U){let X=Ue.get(T);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function hp(T,U,X,G,H){U.isScene!==!0&&(U=hn),He.resetTextureUnits();let he=U.fog,Se=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,de=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Qe.workingColorSpace,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pe=C.get(G.envMap||Se,ve),Be=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ke=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!X.morphAttributes.position,$e=!!X.morphAttributes.normal,Et=!!X.morphAttributes.color,pt=ni;G.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(pt=w.toneMapping);let dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ht=dt!==void 0?dt.length:0,Te=Ue.get(G),$t=_.state.lights;if(et===!0&&(Vt===!0||T!==Y)){let xt=T===Y&&G.id===V;K.setState(G,T,xt)}let at=!1,Ji=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==$t.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Pe||G.fog===!0&&Te.fog!==he||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==Be||Te.vertexTangents!==Ke||Te.morphTargets!==we||Te.morphNormals!==$e||Te.morphColors!==Et||Te.morphTargetsCount!==Ht||Te.numLightProbeGrids!==eh(_.state.lightProbeGridArray)?at=!0:(Te.outputColorSpace!==de||Te.toneMapping!==pt)&&(Ji=!0):(at=!0,Te.__version=G.version);let Wt=Te.currentProgram;(at===!0||Ji===!0)&&(Wt=Ji===!0?up(G,U,H,de,pt):ar(G,U,H),F&&G.isNodeMaterial&&F.onUpdateProgram(G,Wt,Te));let ha=!1,Ei=!1,Zi=!1,tt=Wt.getUniforms(),Ut=Te.uniforms;if(ce.useProgram(Wt.program)&&(ha=!0,Ei=!0,Zi=!0),G.id!==V&&(V=G.id,Ei=!0),ha||Y!==T){ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),tt.setValue(B,"projectionMatrix",T.projectionMatrix),tt.setValue(B,"viewMatrix",T.matrixWorldInverse);let Pt=tt.map.cameraPosition;Pt!==void 0&&Pt.setValue(B,Rn.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&tt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&tt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,Ei=!0,Zi=!0)}if(Te.needsLights&&($t.state.sunShadowMap.length>0&&tt.setValue(B,"sunShadowMap",$t.state.sunShadowMap,He),$t.state.directionalShadowMap.length>0&&tt.setValue(B,"directionalShadowMap",$t.state.directionalShadowMap,He),$t.state.spotShadowMap.length>0&&tt.setValue(B,"spotShadowMap",$t.state.spotShadowMap,He),$t.state.pointShadowMap.length>0&&tt.setValue(B,"pointShadowMap",$t.state.pointShadowMap,He)),H.isSkinnedMesh){tt.setOptional(B,H,"bindMatrix"),tt.setOptional(B,H,"bindMatrixInverse");let xt=H.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),tt.setValue(B,"boneTexture",xt.boneTexture,He))}H.isBatchedMesh&&(tt.setOptional(B,H,"batchingTexture"),tt.setValue(B,"batchingTexture",H._matricesTexture,He),tt.setOptional(B,H,"batchingIdTexture"),tt.setValue(B,"batchingIdTexture",H._indirectTexture,He),tt.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&tt.setValue(B,"batchingColorTexture",H._colorsTexture,He));let Pn=X.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&I.update(H,X,Wt),(Ei||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,tt.setValue(B,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Ut.envMapIntensity.value=U.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=gv()),Ei){if(tt.setValue(B,"toneMappingExposure",w.toneMappingExposure),Te.needsLights&&dp(Ut,Zi),he&&G.fog===!0&&ae.refreshFogUniforms(Ut,he),ae.refreshMaterialUniforms(Ut,G,le,Ie,_.state.transmissionRenderTarget[T.id]),Te.needsLights&&Te.numLightProbeGrids>0){let xt=M,Pt=0;for(let Xn of _.state.lightProbeGridArray)Xn.texture!==null&&(xt.textures[Pt]=Xn.texture,xt.min[Pt]=Xn.boundingBox.min,xt.max[Pt]=Xn.boundingBox.max,xt.resolution[Pt]=Xn.resolution,xt.intensity[Pt]=Xn.intensity,Pt++);for(let Xn in xt)xt[Xn].length=Pt;Ut.probesSH.value=xt.textures,Ut.probesMin.value=xt.min,Ut.probesMax.value=xt.max,Ut.probesResolution.value=xt.resolution,Ut.probesIntensity.value=xt.intensity}Qs.upload(B,th(Te),Ut,He)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qs.upload(B,th(Te),Ut,He),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&tt.setValue(B,"center",H.center),tt.setValue(B,"modelViewMatrix",H.modelViewMatrix),tt.setValue(B,"normalMatrix",H.normalMatrix),tt.setValue(B,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let xt=G.uniformsGroups;for(let Pt=0,Xn=xt.length;Pt<Xn;Pt++){let sh=xt[Pt];ge.update(sh,Wt),ge.bind(sh,Wt)}}return Wt}function dp(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function fp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,U,X){let G=Ue.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=U,Ue.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let X=Ue.get(T);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,X=0){W=T,O=U,L=X;let G=null,H=!1,he=!1;if(T){let de=Ue.get(T);if(de.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(B.FRAMEBUFFER,de.__webglFramebuffer),se.copy(T.viewport),pe.copy(T.scissor),Ve=T.scissorTest,ce.viewport(se),ce.scissor(pe),ce.setScissorTest(Ve),V=-1;return}else if(de.__webglFramebuffer===void 0)He.setupRenderTarget(T);else if(de.__hasExternalTextures)He.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Be=T.depthTexture;if(de.__boundDepthTexture!==Be){if(Be!==null&&Ue.has(Be)&&(T.width!==Be.image.width||T.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(T)}}let ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(he=!0);let Pe=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?G=Pe[U][X]:G=Pe[U],H=!0):T.samples>0&&He.useMultisampledRTT(T)===!1?G=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Pe)?G=Pe[X]:G=Pe,se.copy(T.viewport),pe.copy(T.scissor),Ve=T.scissorTest}else se.copy(Ce).multiplyScalar(le).round(),pe.copy(st).multiplyScalar(le).round(),Ve=Ne;if(X!==0&&(G=D),ce.bindFramebuffer(B.FRAMEBUFFER,G)&&ce.drawBuffers(T,G),ce.viewport(se),ce.scissor(pe),ce.setScissorTest(Ve),H){let de=Ue.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,X)}else if(he){let de=U;for(let ve=0;ve<T.textures.length;ve++){let Pe=Ue.get(T.textures[ve]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ve,Pe.__webglTexture,X,de)}}else if(T!==null&&X!==0){let de=Ue.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,X)}V=-1};function ih(T){let U=Ue.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=St.textureFormatReadable(T.format),U.__typeReadable=St.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,X,G,H,he,Se,de=0){if(!(T&&T.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se]),Array.isArray(ve)&&(ve=ve[0]),ve){let Pe=ce.getBoundFramebuffer(B.READ_FRAMEBUFFER);ce.bindFramebuffer(B.READ_FRAMEBUFFER,ve);try{let Be=T.textures[de],Ke=Be.format,we=Be.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+de);let $e=ih(Be);if($e.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&X>=0&&X<=T.height-H&&B.readPixels(U,X,G,H,re.convert(Ke),re.convert(we),he)}finally{ce.bindFramebuffer(B.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(T,U,X,G,H,he,Se,de=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se]),Array.isArray(ve)&&(ve=ve[0]),ve)if(U>=0&&U<=T.width-G&&X>=0&&X<=T.height-H){let Pe=ce.getBoundFramebuffer(B.READ_FRAMEBUFFER);ce.bindFramebuffer(B.READ_FRAMEBUFFER,ve);let Be=T.textures[de],Ke=Be.format,we=Be.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+de);let $e=ih(Be);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.bufferData(B.PIXEL_PACK_BUFFER,he.byteLength,B.STREAM_READ),B.readPixels(U,X,G,H,re.convert(Ke),re.convert(we),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);let pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await yd(B,pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,he),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Et),B.deleteSync(pt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,X=0){let G=Math.pow(2,-X),H=Math.floor(T.image.width*G),he=Math.floor(T.image.height*G),Se=U!==null?U.x:0,de=U!==null?U.y:0;He.setTexture2D(T,0),ce.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Se,de,H,he),ce.unbindTexture()},this.copyTextureToTexture=function(T,U,X=null,G=null,H=0,he=0){let Se,de,ve,Pe,Be,Ke,we,$e,Et,pt=T.isCompressedTexture?T.mipmaps[he]:T.image;if(X!==null)Se=X.max.x-X.min.x,de=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,Be=X.min.y,Ke=X.isBox3?X.min.z:0;else{let tt=Math.pow(2,-H);Se=Math.floor(T.width*tt),de=Math.floor(T.height*tt),T.isDataArrayTexture?ve=pt.depth:T.isData3DTexture?ve=Math.floor(pt.depth*tt):ve=1,Pe=0,Be=0,Ke=0}G!==null?(we=G.x,$e=G.y,Et=G.z):(we=0,$e=0,Et=0);let dt=re.convert(U.format),Ht=re.convert(U.type),Te;U.isData3DTexture?(He.setTexture3D(U,0),Te=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(He.setTexture2DArray(U,0),Te=B.TEXTURE_2D_ARRAY):(He.setTexture2D(U,0),Te=B.TEXTURE_2D),ce.activeTexture(B.TEXTURE0),ce.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ce.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ce.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let $t=ce.getParameter(B.UNPACK_ROW_LENGTH),at=ce.getParameter(B.UNPACK_IMAGE_HEIGHT),Ji=ce.getParameter(B.UNPACK_SKIP_PIXELS),Wt=ce.getParameter(B.UNPACK_SKIP_ROWS),ha=ce.getParameter(B.UNPACK_SKIP_IMAGES);ce.pixelStorei(B.UNPACK_ROW_LENGTH,pt.width),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt.height),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,Pe),ce.pixelStorei(B.UNPACK_SKIP_ROWS,Be),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,Ke);let Ei=T.isDataArrayTexture||T.isData3DTexture,Zi=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let tt=Ue.get(T),Ut=Ue.get(U),Pn=Ue.get(tt.__renderTarget),xt=Ue.get(Ut.__renderTarget);ce.bindFramebuffer(B.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Pt=0;Pt<ve;Pt++)Ei&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,H,Ke+Pt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(U).__webglTexture,he,Et+Pt)),B.blitFramebuffer(Pe,Be,Pe+Se,Be+de,we,$e,we+Se,$e+de,B.DEPTH_BUFFER_BIT,B.NEAREST);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Ue.has(T)){let tt=Ue.get(T),Ut=Ue.get(U);ce.bindFramebuffer(B.READ_FRAMEBUFFER,z),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Pn=0;Pn<ve;Pn++)Ei?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tt.__webglTexture,H,Ke+Pn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tt.__webglTexture,H),Zi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.__webglTexture,he,Et+Pn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ut.__webglTexture,he),H!==0?B.blitFramebuffer(Pe,Be,Pe+Se,Be+de,we,$e,we+Se,$e+de,B.COLOR_BUFFER_BIT,B.NEAREST):Zi?B.copyTexSubImage3D(Te,he,we,$e,Et+Pn,Pe,Be,Se,de):B.copyTexSubImage2D(Te,he,we,$e,Pe,Be,Se,de);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Zi?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Te,he,we,$e,Et,Se,de,ve,dt,Ht,pt.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,he,we,$e,Et,pt.width,pt.height,ve,dt,pt.data):B.texSubImage3D(Te,he,we,$e,Et,Se,de,ve,dt,Ht,pt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,he,we,$e,Se,de,dt,Ht,pt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,he,we,$e,pt.width,pt.height,dt,pt.data):B.texSubImage2D(B.TEXTURE_2D,he,we,$e,Se,de,dt,Ht,pt);ce.pixelStorei(B.UNPACK_ROW_LENGTH,$t),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,at),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,Ji),ce.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,ha),he===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Te),ce.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&He.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?He.setTextureCube(T,0):T.isData3DTexture?He.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?He.setTexture2DArray(T,0):He.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){O=0,L=0,W=null,ce.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var lf=["Rendimiento","Cl\xE1sico","Detalle"],xv=[.7,1,1.4,1.8],yu=[.1,.16,.24,.32],wt={profile:1,sensitivity:1,dead:1,inverted:0,still:0};try{let i=JSON.parse(localStorage.getItem("tls404.video")||"{}");for(let e of Object.keys(wt)){let t=i[e],n=e==="profile"?3:e==="inverted"||e==="still"?2:4;Number.isInteger(t)&&t>=0&&t<n&&(wt[e]=t)}}catch{}function bi(i){let e=document.getElementById("notice");e.textContent=i,setTimeout(()=>{e.textContent===i&&(e.textContent="")},5500)}function cf(i,e){wt[i]=(wt[i]+1)%e;try{localStorage.setItem("tls404.video",JSON.stringify(wt))}catch{bi("No se han podido guardar las preferencias.")}window.dispatchEvent(new Event("resize"))}var _l=()=>wt.inverted?-1:1,Gi=()=>xv[wt.sensitivity];function uf(i,e){let t=i?.axes[e]||0;return Math.abs(t)>yu[wt.dead]?t:0}function of(i){document.exitPointerLock?.(),document.body.innerHTML="<main><small>VALLFOSCA / DIAGN\xD3STICO</small><h2>"+i+'</h2><p>El juego necesita WebGL 2. Comprueba la aceleraci\xF3n gr\xE1fica del navegador y rein\xEDcialo. Si persiste, prueba otro navegador compatible. Las partidas locales se conservan en este navegador.</p><div><button>Reintentar</button><a style="color:#ffbfa2" href="./comprobar.html">Diagn\xF3stico</a></div></main>',document.querySelector("button").onclick=()=>location.reload()}function hf(){let i=new br,e=new Bt(68,1,.04,36),t;try{t=new ml({antialias:!1,powerPreference:"high-performance"})}catch(s){throw of("WebGL 2 no est\xE1 disponible"),s}document.body.prepend(t.domElement),t.domElement.addEventListener("webglcontextlost",()=>of("Se perdi\xF3 la conexi\xF3n con la GPU"));function n(){let s=[240,320,480][wt.profile];e.aspect=innerWidth/Math.max(1,innerHeight),e.updateProjectionMatrix(),t.setSize(Math.max(1,Math.round(s*e.aspect)),s,!1),t.shadowMap.enabled=wt.profile!==0}return addEventListener("resize",n),n(),{scene:i,cam:e,r:t}}async function Mu(){try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():bi("Pantalla completa no disponible. Prueba A\xF1adir a pantalla de inicio.")}catch{bi("El navegador no ha permitido cambiar a pantalla completa.")}}var nr="tls404.2",df=nr+".previous";function _v(i){if(!Array.isArray(i)||i.length<6||!i.slice(0,5).every(Number.isFinite)||!Number.isInteger(i[0])||i[0]<0||i[0]>28)return!1;let e=i[8];return e?typeof e.full!="boolean"||!Number.isFinite(e.elapsed)||!e.entries||typeof e.entries!="object"?!1:Object.values(e.entries).every(t=>t&&Array.isArray(t.history)&&t.history.length>0&&t.history.every(n=>typeof n=="string")&&[t.read,t.order].every(n=>Array.isArray(n)&&n.every(s=>Number.isInteger(s)&&s>=0&&s<4))):i.length<9}function vl(i){try{let e=JSON.parse(i||"null");return _v(e)?e:null}catch{return null}}function yl(i=!1){try{return!i&&vl(localStorage.getItem(nr))||vl(localStorage.getItem(df))}catch{return null}}function bu(i,e=!1){try{let t=localStorage.getItem(nr),n=vl(t);n&&(e||n[0]!==i[0])&&localStorage.setItem(df,t),localStorage.setItem(nr,JSON.stringify(i))}catch{bi("No se pudo guardar. Comprueba el espacio y los permisos del navegador.")}}function ff(){let i=yl(!0);return i&&bu(i,!0),i}var vv=nr+".replay";function pf(i){return i===void 0?vv:nr+".chapter."+i}function Su(i){try{return vl(localStorage.getItem(pf(i)))}catch{return null}}function Tu(i,e){try{localStorage.setItem(pf(e),JSON.stringify(i))}catch{bi("No hay espacio para guardar el cap\xEDtulo. La partida principal est\xE1 intacta.")}}function gf(i,e,t,n,s,r,a){let u=(p,g,v,S,M,E,_)=>e(160+p,g,v,S,M,E,_);for(let p=6;p>=-20;p-=2){u(0,-.08,p,6,.16,2,p<-9?a:s),u(0,3.54,p,6,.14,2,2169889);for(let g of[-1,1])u(g*3,1.77,p,.14,3.54,2,r),u(g*2.88,.64,p,.12,1.28,2,s),u(g*2.76,1.31,p,.14,.08,2,11832401),u(g*2.73,2.8,p,.16,.13,2,5977127);p%6===0&&(u(0,3.21,p,.03,.64,.03,2169889),u(0,2.94,p,.74,.15,.46,5977127),e(160,2.84,p,.58,.06,.33,16766609,i,!0))}for(let p of[7,-3,-9,-15,-21]){for(let g of[-1,1])u(g*2,1.74,p,2,3.5,.18,s),u(g,1.4,p,.1,2.8,.22,11832401);u(0,3.03,p,2.1,1,.21,5977127),p===7||p===-21?u(0,1.3,p,2,2.6,.19,2169889):t(160,2.87,p+.13,1.82,.45,p===-3?"TELEFONISTAS":p===-9?"ENLACES":"ASCENSOR","#153331")}u(-1.48,1.25,-.17,1.36,2.5,.31,5977127),t(158.52,1.97,.018,1.13,.37,"T. VIDAL","#251f1e"),t(158.52,1.52,.018,1.13,.39,"1929 \u2013 1972","#ddd1ab","#261f1d");for(let p=0;p<5;p++)u(-1.91+.215*p,1.08,.04,.055,.064,.13,11832401);u(-1.46,.92,.19,1.31,.064,.47,5977127);let m=new We(new jt(.098,.063,.18,12),new ut({color:12297866}));m.position.set(158.93,1.039,.23),i.add(m);let d=new We(new on(.084,12),new en({color:4793625}));d.position.set(158.93,1.13,.23),d.rotation.x=-Math.PI/2,i.add(d),n([[158.59,1.09,.065],[158.53,.76,.53],[158.66,.036,.75],[159.28,.031,.66],[159.48,.028,-.22],[159.94,.027,-1.62],[160.05,.025,-3.3],[160.89,.025,-4.36],[161.45,.025,-5.75],[162.12,.032,-6.14],[162.31,1.27,-6.49]],11615265,.028);for(let p=0;p<4;p++){let g=-4.05-p*1.28;u(-2.31,.45,g,.88,.88,1.1,5977127),u(-2.31,1.31,g,.72,.86,1.08,mf);for(let v=0;v<4;v++)u(-1.93,1.13+v*.15,g,.05,.083,.9,2169889);n([[-1.95,1.72,g],[-1.69,2.27,g+.27],[-2.63,2.82,g+.4]].map(([v,S,M])=>[160+v,S,M]),2169889,.026)}u(2.33,.5,-6,1,1,3.7,s),u(2.31,1.23,-6.49,.62,.48,.62,2169889);let f=new ke;i.add(f),f.position.set(161.37,0,-6);for(let p of[-.21,.21])for(let g of[-.21,.21])e(p,.24,g,.038,.48,.038,5977127,f);e(0,.49,0,.56,.091,.55,6957628,f),e(0,.83,-.25,.53,.67,.07,s,f);for(let p of[-1,1])e(p*.12,.59,0,.09,.13,.16,2169889,f);n([[-.12,.62,0],[0,.65,-.18],[.12,.62,0]],2169889,.022,f),u(-1.34,.94,-12.33,1.66,1.89,.5,5977127),u(-1.34,.86,-11.98,1.77,.13,.82,s),t(158.66,2.11,-12.11,1.34,.37,"L\xCDNEA  0");let h=new ke;i.add(h);let y=[];for(let p=0;p<8;p++){let g=158.04+p*.177;for(let v=0;v<4;v++)e(g,1.11+v*.15,-12.034,.105,.093,.08,11832401);y.push(e(g,1.74,-12.025,.084,.085,.064,16757576,h,!0)),n([[g,1.14,-11.96],[g,.79,-11.43],[g+.09,.49-p%3*.1,-11.5],[g+.11,1.46,-11.96]],p%2?9517608:2169889,.022)}for(let p=0;p<7;p++){u(2.1,.26+p*.47,-12.13,1.15,.078,4.36,5977127);for(let g=0;g<8;g++)u(2.09,.49+p*.47,-10.3-g*.51,1.04,.34,.45,(p+g)%3?9007442:6115390)}for(let p=0;p<2;p++)u(p-.5,1.3,-20.71,.97,2.6,.11,mf);return t(160,2.89,-20.55,1.8,.44,"CONTROL"),u(.9,1.26,-19.35,.43,1.96,.29,5977127),t(160.9,1.5,-19.16,.33,.32,"\u25B2","#164332"),(p,g,v)=>{f.visible=p===28||p===27&&v>0,h.visible=p>=25,h.visible&&y.forEach((S,M)=>S.visible=p===28||M<v*2||M===Math.floor(g*3)%8)}}var mf=3625040;function Vn(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=814;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}function r(o,l,c,u,m){t.fillStyle=m,t.fillRect(Math.floor(o),Math.floor(l),Math.ceil(c),Math.ceil(u))}if(r(0,0,128,128,{tread:"#545758",seep:"#58534e",water:"#133236",shell:"#a4836b",wood:"#80543c",ceramic:"#84928b",slate:"#4a3836"}[i]),i==="wood"){for(let o=0;o<320;o++)r(s()*128,s()*128,s()*50,s()*2,o%2?"#39181044":"#dca56644");for(let o=0;o<128;o+=32){r(0,o,128,2,"#231c1b"),r(0,o+2,128,1,"#ac7553");for(let l of[4,121])r(l,o+6,3,3,"#211b1b")}}if(i==="ceramic")for(let o=0;o<128;o+=32)for(let l=0;l<128;l+=32)r(o,l,31,31,s()>.5?"#26555933":"#ddceaa22"),r(o,l,32,1,"#303836"),r(o,l,1,32,"#303836"),r(o+1,l+1,30,1,"#d7caa8"),r(o+1,l+1,1,30,"#c7c5ad");if(i==="slate")for(let o=0;o<26;o++){let l=0,c=s()*128;for(let u=0;u<64;u++)r(l,c,3,3,"#24151677"),r(l,c-1,3,1,"#b17f5866"),l+=2,c+=Math.sin(o)*.45+s()*2-1}if(i==="tread"){for(let o=0;o<128;o+=8)for(let l=0;l<128;l+=8)for(let c=0;c<5;c++){let u=l+1+((l+o)/8%2?c:4-c);r(u,o+c+2,2,2,"#262225"),r(u,o+c+1,2,1,"#96897b")}for(let o of[0,64]){r(o,0,2,128,"#241e1b"),r(o,0,64,2,"#261e20");for(let l of[5,57])for(let c of[5,120])r(o+l-2,c-2,5,5,"#352623"),r(o+l-1,c-1,3,3,"#ae8662")}}if(i==="seep"){for(let o=0;o<128;o+=16){r(0,o,128,1,"#2e2927"),r(0,o+1,128,1,"#776957");for(let l=o/16%2*16;l<128;l+=32)r(l,o,1,16,"#342b26")}for(let o=0;o<64;o++){let l=s()*128,c=s()*48;r(l,c,s()*7,s()*84,"#14231e42"),r(l,c,1,s()*62,"#19131a52")}for(let o=0;o<270;o++)r(s()*128,128-s()**3*40,s()*10,s()*8,"#16251866")}if(i==="shell")for(let o=0;o<24;o++){let l=s()*128,c=s()*128;for(let u=0;u<40;u++)r(l,c,2,2,"#5b172553"),l+=s()*4-2,c+=s()*2}if(i==="water")for(let o=0;o<330;o++)r(s()*128,s()*128,s()*15,1,o%3?"#07151b8c":"#44827e6a");else for(let o=0;o<300;o++)r(s()*128,s()*128,s()*4,s()*4,o%2?"#9b3b1636":"#2510193b");for(let o=0;o<4800;o++)r(s()*128,s()*128,1,1,o%2?"#fff1":"#0002");let a=new Di(e);return a.colorSpace=Ft,a.magFilter=ht,a.minFilter=Hr,a.wrapS=a.wrapT=Bs,a}function xf(i,e,t,n,s){let l=new ke;i.add(l);for(let f of[-50,-56,-62])e(f,-.11,0,5,.2,4,s),e(f,1,-1.7,5,2,.1,2301473);function c(f,h,y,p,g,v,S){let M=t(f,.053,h,y,p,g,v,S),E=M.material.map.image,_=E.getContext("2d");return _.fillStyle=v,_.fillRect(0,0,128,128),g==="03:16"?(_.strokeStyle=S,_.lineWidth=3.5,_.lineCap="round",_.beginPath(),_.ellipse(20,66,8,28,.04,0,2*Math.PI),_.moveTo(35,44),_.quadraticCurveTo(58,18,41,63),_.quadraticCurveTo(58,58,39,94),_.lineTo(34,90),_.moveTo(60,55),_.lineTo(60,58),_.moveTo(59,79),_.lineTo(59,82),_.moveTo(71,56),_.lineTo(82,36),_.lineTo(78,93),_.moveTo(111,35),_.quadraticCurveTo(94,42,96,80),_.bezierCurveTo(96,107,117,90,110,66),_.quadraticCurveTo(105,54,96,75),_.stroke()):(_.fillStyle=S,_.font="bold 77px monospace",_.textAlign="center",_.fillText(g,64,90,120)),M.material.map.needsUpdate=!0,M.rotation.x=-Math.PI/2,M}e(-50,.01,0,1.56,.055,1.04,2442824),e(-50,.032,0,1.48,.018,.96,15125654);for(let f=0;f<11;f++)e(-50.37,.043,-.39+f*.078,.65,.002,.006,10059104);e(-50,.044,0,.022,.005,.96,7955536),c(-49.64,-.25,.62,.18,"SERRA, P.","#e6cc96","#453128"),c(-49.64,.01,.58,.29,"03:16","#e6cc96","#8b281c");for(let f of[-1,1])n(-50,.074,.28*f,.09,5797236).rotation.y=Math.PI/2;let u=e(-50.3,.085,0,.056,.055,.83,10824473,l);u.rotation.y=-.36,e(-56,.08,0,1.46,.16,.9,5797236),e(-56,.167,0,1.37,.02,.81,2694682),e(-56,.181,0,1.31,.023,.75,10184250);for(let f=0;f<5;f++){let h=new We(new mn(.049,0),new ut({color:f%2?7500858:5660708}));h.position.set(-56.58+f%3*.156,.217,-.14+Math.floor(f/3)*.204+.051*Math.sin(f)),l.add(h)}e(-55.72,.224,0,.61,.05,.69,15125654);let m=c(-55.72,0,.54,.26,"03:16","#e6cc96","#402520");m.position.y=.257,e(-62,.011,0,1.49,.044,.76,15125654),c(-62.19,-.18,.88,.17,"VALLFOSCA","#e6cc96","#302420"),c(-62.19,.075,.65,.31,"03:16","#e6cc96","#8b271c");for(let f=0;f<10;f++)e(-61.65,.04,-.35+f*.077,.01,.008,.039,2694682);for(let f=0;f<4;f++){let h=new We(new on(.051,10),new en({color:2694682}));h.rotation.x=-Math.PI/2,h.position.set(-61.48,.041,-.23+.15*f),l.add(h)}let d=new ke;return l.add(d),d.position.set(-60.98,.086,.165),e(-.23,0,0,.55,.09,.11,5797236,d),e(-.48,-.045,0,.065,.09,.078,2694682,d),e(.14,0,0,.37,.11,.14,7350036,d),(f,h,y)=>{if(l.visible=["register","tin","returnTicket"].includes(f),!l.visible)return;let p=y?1.55:h;u.position.x=-50.35+.18*Math.min(1,p/3),d.rotation.z=-.42*(1-Math.min(1,p/1.6))}}var Au=[{title:"J\xFAlia   /   El libro de guardia",question:`J\xFAlia abre el libro por la p\xE1gina de tu ingreso.

\u2014Tu madre me llam\xF3 para saber si hab\xEDas sufrido. Ten\xEDa la olla al fuego. O\xEDa la tapa dando saltos mientras yo buscaba una manera de decirle que s\xED.

Pasa el dedo por una hora escrita a l\xE1piz rojo.

\u2014Le regal\xE9 un minuto, Pau. Le dije que a las tres y diecis\xE9is ya estabas dormido. Desde entonces me llama cada noche para que le cuente ese minuto.`,labels:["Pedirle que conteste","Pedirle que descanse"],after:["J\xFAlia se lleva el tel\xE9fono a casa. La primera noche tu madre le pregunta qu\xE9 ha cenado.","J\xFAlia duerme ocho horas seguidas. Al despertar encuentra una receta de caldo en el contestador."]},{title:"Miquel   /   La fiambrera",question:`Miquel levanta la tapa. Debajo del pur\xE9 quedan cinco guisantes. En la servilleta, una hora escrita con l\xE1piz rojo.

\u2014Laia me pregunt\xF3 una vez qu\xE9 hac\xEDa yo cuando se quedaba dormida. Le dije que le calentaba el lado fr\xEDo de la cama con la mano. Desde entonces me deja un hueco.

Te ofrece la servilleta. El papel est\xE1 caliente.

\u2014Si subes antes que yo, \xBFpuedes llev\xE1rsela?`,labels:["Guardarla para Laia","Dejarla con Miquel"],after:["Laia dobla la servilleta y la mete bajo la almohada. Esa noche duerme atravesada, como antes.","Miquel envuelve en la servilleta los cinco guisantes. Por la ma\xF1ana han echado ra\xEDces."]},{title:"Ferran   /   La vuelta",question:`Ferran busca el billete de vuelta en el forro de su gorra.

\u2014Mi mujer me arreglaba los bolsillos. Cuando muri\xF3, tard\xE9 tres meses en darme cuenta de que llevaba los dos cosidos por dentro.

Las cuatro perforaciones tienen el tama\xF1o de las marcas de su mano. En el anverso lees las tres y diecis\xE9is. Al dorso, con la letra de tu madre, \xABD\xE9jelo dormir hasta la siguiente\xBB.

\u2014Ya hemos dado toda la vuelta, Pau. \xBFQu\xE9 hago?`,labels:["Picar el billete","Dejar dormir al pasajero"],after:["Ferran abre la mano. Esta vez caen cinco c\xEDrculos de papel.","En el \xFAltimo coche hay una luz encendida. Ferran lee junto al ni\xF1o hasta que amanece."]}];function yv(){let i=5;return{reset(e){i=Math.min(6,e+4.5)},get position(){return i},advance(e,t){return i-=Math.max(0,e)*1.95,i-t<.84}}}function _f(i,e,t,n,s,r){let a=i.createPanner();a.panningModel="HRTF",a.refDistance=2,a.positionX.value=t*Math.cos(s)-n*Math.sin(s),a.positionZ.value=t*Math.sin(s)+n*Math.cos(s);let o=i.createBufferSource(),l=i.createBiquadFilter(),c=i.createGain(),u=i.createBuffer(1,Math.floor(i.sampleRate*.36),i.sampleRate),m=u.getChannelData(0);for(let f=0;f<m.length;f++)m[f]=Math.random()*2-1;o.buffer=u,l.type="bandpass",l.frequency.value=r?1450:260,l.Q.value=r?6:1;let d=i.currentTime;c.gain.setValueAtTime(.001,d),c.gain.exponentialRampToValueAtTime(3,d+.02),c.gain.exponentialRampToValueAtTime(.001,d+.35),o.connect(l).connect(c).connect(a).connect(e),o.onended=()=>a.disconnect(),o.start(d)}function vf(i,e,t,n,s){let r=Vn("tread"),a=Vn("seep"),o=Vn("water"),l=Vn("shell"),c=10302495,u=4405305,m=13285018,d=(O,L,W,V,Y,se,pe)=>e(110+O,L,W,V,Y,se,pe);for(let O=6;O>=-26;O-=2){d(0,-.08,O,3.2,.16,2,r),d(0,-.5,O,6,.12,2,o),d(0,3.75,O,6,.25,2,s);for(let L of[-1,1])d(L*3,1.58,O,.18,4.2,2,a),d(L*1.52,.46,O,.066,.98,.066,u),d(L*1.52,.94,O,.08,.08,2,12946245),d(L*2.7,1.44,O,.31,.31,2,c),d(L*1.35,.012,O,.058,.022,2,m),O%4===0&&(d(L*2.41,1.61,O,.24,4,.21,s),d(L*1.92,3.05,O,.2,1.59,.23,u).rotation.z=-L*.78,e(110+L*1.5,2.77,O,.2,.39,.2,L===1?16362071:9890785,i,!0))}d(0,1.6,7,6,4,.23,s),d(0,1.6,-27,6,4,.23,s),d(-1.28,1,0,.43,2,.34,s);let f=n(108.78,1.32,.24,.372,c);for(let O=0;O<3;O++)e(0,0,0,.065,.75,.057,c,f).rotation.z=O*Math.PI/3;t(108.8,2,.18,1.25,.36,"PURGA  04"),t(110,2.91,-17.91,2.65,.53,"CIERRE   /   B3","#04443a");for(let O of[-1,1]){e(110+O*1.03,1.37,-17.74,.092,2.52,.07,6881233,i,!0);for(let L of[-5,-9,-13,-16])for(let W of[-1,1]){let V=e(110+O*1.13,.027,L,.063,.02,.46,8978382,i,!0);V.position.x+=W*.12,V.rotation.y=W*.58}}for(let O of[-1,1])d(1.95*O,1.53,-18,2.05,3.9,.45,s);let h=new ke;i.add(h);for(let O=-5;O<=5;O++)e(O*.18,1.36,0,.11,2.78,.11,u,h);e(0,1.39,.08,1.86,.19,.09,c,h),h.position.set(110,0,-18),d(.89,.99,-17.46,.42,1.98,.44,c),t(110.89,1.47,-17.21,.38,.35,"\u25BC","#b02f14"),t(110,1.7,-26.85,2.55,.76,"CONTROL"),d(0,.84,-25.5,1.33,1.68,.64,s),t(110,1.38,-25.15,.88,.38,"SUBIR");let y=new ke;i.add(y);let p=[],g=[],v=[],S=new ke;i.add(S),S.position.set(109.72,.69,-18),e(0,0,0,.135,.14,1.45,8209977,S);let M=n(0,0,-.36,.119,16170066,S);for(let O of[-1,1])e(O*.061,0,-.74,.07,.07,.35,m,S).rotation.y=-O*.32;let E=[-2,-8,-14,-21].map((O,L)=>{let W=110+(L%2?2:-2),V=e(W,2,O,.031,.15,.031,8697778,new ke,!0);i.add(V.parent);let Y=n(W,-.426,O,.15,8964287);return Y.rotation.x=Math.PI/2,{drop:V,ripple:Y}});function _(O,L,W,V,Y,se,pe,Ve){let Z=new We(new mn(1,0),new ut({color:Ve,flatShading:!0}));return Z.position.set(L,W,V),Z.scale.set(Y,se,pe),O.add(Z),Z}for(let O=0;O<8;O++){g.push(_(y,0,.89+.18*Math.sin(O*.62),O*.265,.47-O*.036,.48-O*.033,.38,O%2?7418409:4596521));for(let L of[-1,1]){let W=new ke;y.add(W),W.position.set(0,.84,O*.265),e(L*.48,.18,0,.99,.102,.127,m,W).rotation.z=L*.48;let V=new ke;W.add(V),V.position.set(L*.91,.41,0),e(L*.06,-.63,0,.108,1.29,.094,9326914,V).rotation.z=L*.096,e(L*.12,-1.23,-.063,.09,.075,.22,m,V);let Y=n(L*.06,-.63,0,.088,16170066,V);Y.rotation.x=Math.PI/2,Y.rotation.y=L*.19,p.push({joint:W,knee:V,s:L,i:O})}}let x=_(y,0,1,-.28,.47,.59,.42,16772832);x.material.map=l,_(y,0,.9,-.54,.29,.41,.19,2166553);for(let O=0;O<2;O++){let L=O?13:19;for(let W=0;W<L;W++){let V=(W+O*.5)*2*Math.PI/L+.044*Math.sin(W*17),Y=(O?.063:.115)+.046*Math.sin(1+W*8),se=new We(new Ys(O?.018:.034,Y,4),new ut({color:O?10113346:m,flatShading:!0}));y.add(se),se.rotation.z=V+Math.PI/2+.18*Math.cos(W*2.7),v.push({tooth:se,a:V,row:O})}}for(let O of[-1,1]){_(y,O*.145,1.26,-.553,.11,.08,.059,2691610);for(let L=0;L<3;L++)_(y,O*(.108+.046*L),1.275-.021*L,-.609,.024,.021,.017,15704914).material.emissive.setHex(11754517);for(let L=0;L<3;L++){let W=new We(new Ys(.047,.44-L*.058,5),new ut({color:6762794}));y.add(W),W.position.set(O*(.29+.045*L),1.28-L*.119,-.37),W.rotation.z=-O*(.55+L*.42)}}let A=[-1,1].map(O=>{let L=new ke;i.add(L);for(let W=0;W<6;W++)_(L,0,.1*Math.sin(W),W*.17,.14,.13,.16,11301984);return e(0,.065,-.14,.11,.033,.036,16768909,L,!0),L}),R=yv(),w=!1,P=0,F=0,D=1,z=-1,q;return(O,L,W,V,Y,se,pe,Ve,Z,me,Me)=>{let Ie=L>=22&&L<=24,le=V&&Z==="shutter",ze=V&&Z==="purge",gt=Me?1.55:me;if(le||(w=!1),le&&!w&&gt>=.76&&(w=!0,Ve(0,-1,0,!0)),S.visible=le||L===24,E.forEach(({drop:Ne,ripple:Le})=>{Ne.visible=Le.visible=Ie}),y.visible=Ie&&L!==24,A.forEach(Ne=>Ne.visible=Ie),(L!==z||O!==q)&&(R.reset(se),P=F=0,z=L,q=O),!Ie)return!1;V||(P+=W,F-=W);let Ce=P+((le||ze)&&!Me?gt:0);o.offset.y=Ce*.055,E.forEach(({drop:Ne,ripple:Le},ct)=>{let et=(Ce*.73+ct*.319)%1;Ne.position.y=3.12-3.57*Math.min(1,et/.68)**2,Le.scale.setScalar(Math.max(.001,(et-.68)*5))}),f.rotation.z=L===22?ze?1.55*Math.min(1,gt*.85):0:1.55,h.position.y=le?2.96*(1-Math.min(1,gt/.76)**2):L===23?2.96:0,S.rotation.x=.07*Math.sin(Ce*4),M.rotation.y=.23*Math.sin(Ce*5),M.position.z=-.42+.07*Math.sin(Ce*3),y.rotation.y=L===22?Math.PI:0,y.position.set(110+.19*Math.sin(P*3),.065*Math.sin(P*6),L===22?ze?-5.3:-5.3+.68*Math.sin(P):le?-16.59:R.position);let st=Ce*(L===23?8.2:3.2);g.forEach((Ne,Le)=>Ne.position.x=.074*Math.sin(st-Le*.79));for(let{joint:Ne,knee:Le,s:ct,i:et}of p){let Vt=st-et*.79+(ct<0?Math.PI:0);Ne.position.x=g[et].position.x,Ne.rotation.y=ct*.37*Math.cos(Vt),Ne.rotation.z=ct*.13*Math.max(0,Math.sin(Vt)),Le.rotation.x=-.41*Math.max(0,Math.sin(Vt))}for(let{tooth:Ne,a:Le,row:ct}of v){let et=(ct?.55:1)*(.87+.13*Math.sin(Ce*4+Le*2));Ne.position.set(.205*et*Math.cos(Le),.91+.28*et*Math.sin(Le),ct?-.733:-.707)}if(A.forEach((Ne,Le)=>{Ne.position.set(110+(Le?1:-1)*1.96,.14+.32*Math.sin(P*2+Le),-3-Le*8+2*Math.cos(P*1.3+Le)),Ne.children.slice(0,6).forEach((ct,et)=>{ct.position.x=.09*Math.sin(Ce*5-et*.82),ct.position.y=.12*Math.cos(Ce*5-et*.82)}),Ne.children[6].position.copy(Ne.children[0].position),Ne.children[6].position.z=-.14}),V)return!1;if(F<=0){D*=-1;let Ne=L===23;Ve(Ne?y.position.x-Y+D*.8:110+D*2.5-Y,Ne?R.position-se:-2,pe,!Ne),F=Ne?.39:1.4}return L===23&&R.advance(W,se)}}var Ml=[{stage:5,x:1.13,z:-6.51,title:"El impermeable"},{stage:9,x:18.91,z:-7.28,title:"El retrato"},{stage:21,x:68.96,z:-13.38,title:"El and\xE9n vac\xEDo"}];function bl(i){return Ml.flatMap(({stage:e,title:t},n)=>{let s=i.seen?.[e];if(s!=="look"&&s!=="pass")return[];let r=i.full?[i.entries[0]?.answer===1?"Colgu\xE9 el tel\xE9fono. La ni\xF1a se qued\xF3 con el auricular pegado a la oreja hasta que le dej\xF3 una marca.":"Dej\xE9 el tel\xE9fono descolgado para que la ni\xF1a pudiera o\xEDr c\xF3mo me acercaba.",i.entries[8]?.answer===1?"Mir\xE9 detr\xE1s del cristal. Alguien hab\xEDa dejado un taburete de mi altura en el lado de los que miran.":"Al sacar la foto del bolsillo se me cay\xF3 un diente de leche. En el reverso aparec\xEDa la fecha de ma\xF1ana.",i.ticket==="Pau"?"Le di el asiento al ni\xF1o. Recuerdo haberme sentado y notar que los pies ya no me llegaban al suelo.":"Le di el asiento a Miquel. Se quit\xF3 el casco para dormir y lo puso en mis rodillas."][n]:["Yo era el \xFAnico ni\xF1o en aquella planta. Sin embargo, hab\xEDa dos pares de botas bajo la cama.","Mi padre nunca me dejaba salir en las fotos del turno. Dec\xEDa que luego hab\xEDa que explicar mi edad."][n],a=(s==="look"?["Al volver la cabeza vi mis iniciales cosidas al cuello del impermeable. Mi madre siempre hac\xEDa la S del rev\xE9s.","Me volv\xED justo a tiempo de ver el fogonazo. El hombre detr\xE1s de la c\xE1mara ten\xEDa mis manos.","Mir\xE9 al ni\xF1o a los ojos. Me pidi\xF3 el billete con la voz de Ferran."]:["Segu\xED andando. Durante tres pasos me acompa\xF1\xF3 el roce de unas botas de agua que se me quedaron peque\xF1as en 1972.","Segu\xED hacia la bobina. A mi espalda, el fot\xF3grafo pidi\xF3 que el del centro dejara de llorar.","Pas\xE9 sin mirar. Desde el tren, alguien me llam\xF3 por el nombre que solo usaba mi madre."])[n];return[{stage:e,title:t,body:r+`

`+a,trust:i.trust?.[e]}]})}function yf(i,e,t,n,s){let r=new ke;i.add(r);let a=1446685,o=10893348;function l(g,v,S,M,E,_,x,A,R=!1){return t(v,S,M,E,_,x,A,g,R)}let c=new We(new mn(.255,1),new ut({color:o}));c.position.y=1.27,r.add(c),l(r,0,1.26,.211,.31,.31,.101,a),l(r,0,1.19,.265,.069,.009,.009,6832185);for(let g=0;g<4;g++)l(r,0,1.02-g*.14,.192+g*.031,.028,.028,.02,12624502);let u=new We(new jt(.166,.32,.69,8),new ut({color:o,flatShading:!0}));u.position.y=.79,r.add(u);for(let g of[-1,1])l(r,.072*g,1.28,.268,.036,.014,.014,16768437,!0),l(r,.109*g,.266,0,.117,.52,.143,a),l(r,.109*g,.093,.041,.163,.18,.27,13732903),l(r,.245*g,.83,.03,.118,.5,.16,o).rotation.z=g*.21;let m=Ml.map(({x:g,z:v},S)=>{let M=new ke;if(i.add(M),M.position.set(g,0,v),S===0)for(let E of[-1,1])l(M,E*.12,.16,0,.16,.32,.18,13732903),l(M,E*.12,.07,-.09,.16,.135,.29,13732903),l(M,E*.12,.32,0,.13,.01,.14,a);else if(S===1)for(let E=0;E<5;E++){let _=(E-2)*.24;l(M,_,1.92,-.1,.207,.28,.018,14929068),l(M,_,1.942,-.083,.177,.196,.012,2169892),E!==2&&l(M,_,1.95,-.073,.074,.11,.015,12224103),l(M,_,2.54,-.1,.008,1.12,.008,9600097)}else for(let E=0;E<10;E++)l(M,.54+Math.sin(E)*.19,.023,-E*.33,.235,.009,.129,16767912).rotation.y=E*1.6;return M}),d=new N,f=!1,h=0,y,p=-1;return(g,v,S,M)=>{(g!==y||v!==p)&&(f=!1,h=0,y=g,p=v),r.visible=!1,m.forEach((D,z)=>D.visible=v===Ml[z].stage&&!!g.seen?.[v]);let E=Ml.find(D=>D.stage===v);if(!E||S||g.seen?.[v])return"";let{x:_,z:x}=E,A=Math.hypot(e.position.x-_,e.position.z-x);e.updateMatrixWorld(),d.set(_,1.26,x).project(e);let R=Math.abs(d.x),w=d.z<1&&d.z>0&&Math.abs(d.y)<.96,P=Object.values(g.trust||{}).filter(D=>D===!1).length;if(!f&&w&&A<4.2&&R>.48&&R<.96&&(f=!0,s(116)),!f)return"";h+=M;let F=w&&R<.3;return F||!w||R>1.17||h>3-.65*P||A<.92?(f=!1,(g.seen??={})[v]=F?"look":"pass",n(),s(F?181:74),""):(r.position.set(_,0,x),r.rotation.y=Math.atan2(e.position.x-_,e.position.z-x),r.visible=!0,"periferia")}}function Mf(i,e,t,n,s){let l=new ke;l.position.set(1.66,2.64,-1.78),i.add(l);let c=new We(new on(.435,32),new en({color:13944221}));l.add(c),s(0,0,0,.446,2366753,l);for(let v=0;v<12;v++){let S=v*Math.PI/6;e(.36*Math.sin(S),.36*Math.cos(S),.012,.025,v%3?.053:.104,.01,2366753,l,!0).rotation.z=-S}function u(v,S,M){let E=new ke;return l.add(E),e(0,v*.4,M,.026,v,.01,S,E,!0),E}let m=u(.24,2366753,.03),d=u(.33,2366753,.045),f=u(.406,8468258,.06);e(-1.27,1.19,-6.49,.033,2.38,.033,9016199),e(-1.46,2.36,-6.49,.42,.035,.035,9016199),s(-1.57,2.28,-6.49,.072,2366753),e(-1.57,2.02,-6.49,.31,.43,.075,13944221),e(-1.57,1.94,-6.445,.27,.25,.02,7873577),t(-1.57,2.15,-6.435,.26,.098,"O NEG");let h=new Bn([[-1.57,1.8,-6.49],[-1.43,1.44,-6.47],[-1.52,1.18,-6.99],[-1.81,1.16,-7.3]].map(([v,S,M])=>new N(v,S,M)));n(h.points.map(v=>v.toArray()),10193264,.016);let y=Array.from({length:5},()=>e(0,0,0,.042,.065,.042,11741990,p(),!0));function p(){let v=new ke;return i.add(v),v}for(let v=0;v<3;v++){let S=1.52+v*.48;e(18.5,S,-6.19,1.44,.048,.29,4665382);for(let M=0;M<10;M++){let E=17.9+M*.132;e(E,S+.22,-6.18,.117,.4,.24,[5783599,3356215,5714986][(M+v)%3]),e(E,S+.29,-6.054,.073,.15,.012,13944221),e(E,S+.097,-6.054,.047,.045,.012,2366753)}}t(18.52,3.12,-6.06,1.35,.32,"1989 \u2014 1998");let g=Array.from({length:12},(v,S)=>{let M=p();e(0,0,0,.29,.008,.38,S%3?13944221:10052691,M);for(let E=0;E<4;E++)e(0,.006,-.1+E*.043,.2,.003,.009,2366753,M);return e(.07,.006,.11,.08,.003,.045,8468258,M),M});return(v,S,M,E)=>{let _=S===12,x=197-(_?Math.floor(v):0);m.rotation.z=-x*Math.PI/360,d.rotation.z=-x*Math.PI/30,f.rotation.z=(_?1:-1)*Math.floor(v)*Math.PI/30,y.forEach((R,w)=>{let P=(w*.2+v*.34)%1;R.position.copy(h.getPoint(S>=5?1-P:P))});let A=S===11?Math.max(0,1-Math.abs(M+5.7)/6):0;return g.forEach((R,w)=>{let P=v*.66+w*2.4,F=E?0:A;R.position.set(18.24+w%3*.3+F*(.61+.56*Math.sin(P)),.936+w*.01+F*(1.12+.97*Math.sin(P*.81)),-5.56+w%2*.18+F*1.22*Math.cos(P)),R.rotation.set(F*Math.cos(P),w*.37+F*v,F*Math.sin(P))}),A}}function bf(i,e,t,n,s,r){let a=(h,y,p,g,v,S,M)=>e(70+h,y,p,g,v,S,M);for(let h=6;h>=-18;h-=2)a(0,-.12,h,5,.24,2,n);a(0,2,7,5,4,.2,s);for(let h=6;h>=-18;h-=2)a(-2.54,2,h,.2,4,2,r);a(0,2,-19,5,4,.2,s),a(2.15,.011,-6,.16,.022,26,15052354),a(4,-.92,-6,3,.18,60,s);for(let h of[3.3,4.7])a(h,-.62,-6,.095,.15,60,s);for(let h=6;h>=-18;h-=2){a(0,3.8,h,5,.15,2,s),a(0,3.6,h,5,.24,.14,6567722),a(-2.38,1,h,.1,.36,2,9318436);for(let y of[0,1])a(4,-.77,h+y,2.6,.12,.19,6567722);h%4===0&&(a(2.33,1.8,h,.16,3.6,.16,s),e(70,3.42,h,1.5,.07,.17,16766872,i,!0),t(67.59,2.21,h,2.7,.64,"VALLFOSCA","#193539","#ffebb2").rotation.y=Math.PI/2)}for(let h of[-5,-16]){for(let y=0;y<5;y++)a(-1.85+y*.11,.48,h,.09,.08,2.4,6567722);for(let y=0;y<4;y++)a(-1.96,.68+y*.126,h,.08,.102,2.4,6567722);for(let y of[-1,1])a(-1.65,.23,h+y,.49,.46,.08,s)}a(-1.48,.78,0,.62,1.56,.54,9318436),a(-1.48,1.33,.285,.44,.066,.04,1380375),a(-1.48,1.31,.37,.28,.01,.22,16770749),t(68.52,1.05,.29,.56,.18,"VALIDAR"),t(70,2.83,0,3.7,.66,"ANDANA  2   /   06.24");for(let h of[-1,1])a(h*1.82,1.7,-11,1.36,3.4,.28,s),a(h*1.14,1.7,-10.84,.045,3.4,.07,11698761);t(70,2.85,-10.81,2.54,.56,"SORTIDA"),a(0,1.24,-18.81,2.6,2.48,.2,6567722);for(let h=-3;h<=3;h++)a(h*.31,1.64,-18.68,.22,.93,.04,2366753);t(70,2.83,-18.8,2.6,.54,"CONTROL  /  03.17"),a(0,.98,-17.35,1.25,1.96,.62,s),t(70,1.65,-17.02,1.04,.34,"PASO");let u=new ke;u.position.x=70,i.add(u);let m=(h,y,p,g,v,S,M,E=!1)=>e(h,y,p,g,v,S,M,u,E);m(4,.3,0,2.7,1.24,29,9318436),m(4,2.47,0,2.7,.86,29,s),m(4,.85,0,2.76,.08,29,11698761);for(let h=-7;h<=7;h++){let y=h*1.91;m(2.72,1.49,y,.08,1.12,1.7,16102513,!0),m(2.7,1.46,y+.89,.21,1.24,.23,6567722),m(2.61,1.03,y,.06,.36,.66,1380888,!0),m(2.61,1.42,y,.06,.49,.34,1380888,!0),m(2.55,1.5,y+.07,.04,.04,.05,16768909,!0)}let d=new as(16751184,0,8,1.6);i.add(d);let f=-1;return(h,y,p,g)=>{y!==20&&(f=-1),y===20&&p<0&&f<0&&(f=h,g(87)),u.visible=f>=0&&h-f<7,u.position.z=16-(h-f)*7.8,d.position.set(71.6,2,p),d.intensity=u.visible?6+3*Math.sin((h-f)*25):0}}var Sf={operator:[[160.44,1.58,-4.41],[160.89,1.62,-5.1],[161.37,1.52,-6]],switchboard:[[159.86,1.69,-10.51],[159.17,1.43,-11.01],[158.66,1.38,-12]],register:[[-50.26,1.52,1.04],[-49.98,1.12,.56],[-49.83,.04,0]],tin:[[-56.48,1.81,1.15],[-56.03,1.3,.81],[-55.94,.13,0]],returnTicket:[[-62.41,1.45,1.03],[-62.01,1.14,.59],[-61.94,.05,0]],valve:[[109.68,1.57,1.64],[109.24,1.35,1.12],[108.78,1.35,.24]],maw:[[109.52,.68,-2.36],[109.92,1.08,-3.22],[110,1,-4.75]],shutter:[[110.43,1.14,-20.3],[110.03,.86,-19.58],[109.72,.69,-18.46]],incoming:[[-.98,1.67,1.7],[-.44,1.28,1.12],[-.675,1.06,.58]],lift:[[.84,1.36,3.04],[.06,1.86,3.88],[0,1.56,5.75]],face:[[20.62,1.58,2.1],[21,1.61,1.89],[21.54,1.62,1.1]],lock:[[-1.95,1.34,-11.54],[-2.25,1.37,-11.91],[-2.31,1.42,-12.58]],ward:[[-1.78,1.37,-8.01],[-1.64,1.63,-8.53],[-1.69,1.71,-9.41]],mine:[[40.12,1.28,-19.58],[40.72,1.43,-20.71],[41.47,1.52,-22]],collapse:[[40.58,1.2,-26.44],[39.86,1.92,-29.54],[40,1.69,-32.82]],pit:[[39.78,1.72,-30.4],[40.32,2.04,-31.26],[40,2.18,-33]],record:[[19.91,1.74,-14.5],[20.41,1.31,-15.08],[20,1.4,-16.31]],reel:[[-1.34,1.68,-11.1],[-1.7,1.32,-11.74],[-1.95,1.32,-12.5]],returnWard:[[-1.15,1.73,-7.42],[-1.4,1.58,-7.68],[-2,1.14,-8.4]],disconnected:[[-.36,1.38,1.36],[-.55,1.26,1.09],[-.68,1.04,.59]],shaft:[[.48,1.23,3.37],[.02,1.34,4.27],[0,1.43,5.73]]},Mv={purge:["valve",2.45,"maw"],lift:["lift",4,"line"],tape:["tape",3.3,"lock"],bed:["bed",4,"ward"],worker:["worker",4.2,"face"],line:["incoming",4.3,"line"],collapse:["collapse",3.9,"pit"],void:["void",4.5,"record"],reel:["reel",3.2,"bed"],returnWard:["returnWard",3.8,"ward"],shaft:["shaft",4.8,"disconnected"],disconnected:["disconnected",4,"home"]};function Tf(i,e,t){let[n,s,r]=Mv[i]||[i,0];return t?{name:n,time:1.55}:r&&e>=s?{name:r,time:e-s}:{name:n,time:e}}function Af(i){return i.endsWith("/   El libro de guardia")?"register":i.endsWith("/   La fiambrera")?"tin":i.endsWith("/   La vuelta")?"returnTicket":i.startsWith("Teresa   /")?"operator":i.startsWith("L\xEDnea 0   /")?"switchboard":i.startsWith("Purga   /")?"purge":i.startsWith("Cierre   /")?"shutter":i.startsWith("II   /   El parte")?"lift":i.startsWith("Galer\xEDa   /")?"mine":i.startsWith("Cavidad   /")?"collapse":i.startsWith("Transcripci\xF3n   /")?"reel":i.endsWith("/   Alta m\xE9dica")?"returnWard":i.endsWith("/   Relevo")?"shaft":i.endsWith("/   L\xEDnea muerta")?"disconnected":""}function Ef(i,e,t){let n=(v=i)=>{let S=new ke;return v.add(S),S},s=n(),r=n(s);s.position.set(-.68,.928,.56),e(0,.055,0,.397,.11,.39,6428696,s),e(0,.11,-.03,.37,.075,.32,11351076,s);let a=n(s);a.position.set(0,.155,.037),a.rotation.x=.15;function o(v,S,M,E,_,x,A){let R=new We(new jt(_,_,x,18),new ut({color:A}));R.position.set(S,M,E),v.add(R)}o(a,0,0,0,.132,.029,1841434),o(a,0,.02,0,.052,.008,15060120);for(let v=0;v<10;v++)o(a,.096*Math.cos(v*.552),.017,.096*Math.sin(v*.552),.018,.006,13942663);for(let v of[-1,1])e(v*.122,.164,-.113,.048,.095,.074,4855061,s),o(r,v*.174,0,0,.069,.081,9183001),o(r,v*.174,-.049,0,.073,.02,2365210);t([[-.17,.026,0],[-.095,.071,0],[.095,.071,0],[.17,.026,0]],11809569,.036,r);let l=[];for(let v=0;v<=72;v++){let S=v/72;l.push(new N(-.2-.038*Math.sin(S*Math.PI)+.016*Math.cos(S*55),.22-.21*Math.sin(S*Math.PI)+.018*Math.sin(S*55),-.12+.27*S))}s.add(new We(new Ni(new Bn(l),100,.007,5,!1),new ut({color:2298648})));let c=[-1,1].map(v=>{let S=n();e(0,1.22,5.79,.93,2.44,.08,4607566,S);for(let M=0;M<7;M++)e(-.39+.13*M,1.24,5.734,.046,2.38,.05,2567469,S);for(let M of[.35,1.03,1.91])e(0,M,5.71,.91,.086,.04,9728323,S);return S}),u=n();e(0,1.26,5.862,1.85,2.52,.012,525830,u);for(let v=0;v<5;v++)e(-.66+v*.328,.99,5.83,.24,1.91,.033,8942954,u),e(-.66+v*.328,1.65,5.802,.15,.25,.02,12564380,u);let m=n(),d=Array.from({length:48},(v,S)=>{let M=new We(new ss(.025+.085*(S%9)/9),new ut({color:S%3===0?8405810:4994360}));return m.add(M),M}),f={tape:["magnetofono",.63],reel:["magnetofono",.56],line:["llamada",.74],lift:["ascensor",.9],shaft:["ascensor",.9],collapse:["derrumbe",.42],void:["derrumbe",.29]},h;function y(){h&&(h.pause(),h=void 0)}function p(v,S){y();let M=f[v];!M||S||(h=new Audio(M[0]+".mp3"),h.volume=M[1],h.play().catch(()=>{}))}function g(v,S,M){let E=v==="line"&&S<4.2&&!M;if(r.position.set(0,.222+(E?.008*Math.abs(Math.sin(S*46)):0),-.117),r.rotation.z=E?.027*Math.sin(S*56):0,v==="disconnected"){let R=M?1:Math.min(S*.83,1);r.position.x=.092*R,r.position.z+=R*.34,r.rotation.z=.42*R}u.visible=v==="shaft";let _=Math.min(1,Math.max(0,(S-.4)/2.75)),x=_*_*(3-2*_),A=v==="lift"?M?.45:1-x:v==="shaft"?M?1:x:0;c.forEach((R,w)=>R.position.x=(w===0?-1:1)*(.473+.88*A)),m.visible=v==="collapse"&&!M&&S<5,m.visible&&d.forEach((R,w)=>{let P=S-.34-w%13*.173;R.visible=P>0&&P<1.6,R.visible&&(R.position.set(40+Math.sin(7*w)*(1+P*.42),3.88-4.9*P*P,-32.42+w%6*.37),R.rotation.set(w+P*3,w*2,P*5))})}return{cue:p,animate:g,stop:y}}function wf(i,e){let t=new ke;i.add(t);function n(h,y,p,g,v,S,M=!1){let E=M?new en({color:S}):new ut({color:S}),_=new We(v,E);return _.position.set(y,p,g),h.add(_),_}let s=new ke;t.add(s),n(s,0,0,0,new Ur(.154,10,7),12137248);for(let h of[-.8,.8]){let y=n(s,0,0,0,new rs(.154,.009,5,16),15848353);y.rotation.y=h}let r=[-1,0,1].map((h,y)=>{let p=new ke;t.add(p),p.position.set(h*.55,0,0),p.scale.setScalar(y===1?.62:1),n(p,0,1,0,new jt(.235,.15,.91,8),1118230),n(p,0,1.66,0,new mn(.22,0),2365721);for(let g of[-1,1])n(p,g*.096,.33,0,new On(.145,.75,.19),1052438),n(p,g*.28,1.05,0,new jt(.062,.04,.86,6),1643288).rotation.z=g*.16,n(p,g*.075,1.68,-.182,new On(.042,.015,.022),16764595,!0);return p}),a=new ke;t.add(a);for(let h=0;h<14;h++){let y=h%2?1:-1,p=n(a,y*.13,.05,h*.56,new on(.11,9),9188132,!0);p.rotation.x=-Math.PI/2,p.scale.set(.65,1.38,1),n(a,y*.13,.051,h*.56-.2,new on(.062,7),8464419,!0).rotation.x=-Math.PI/2}let o=0,l=-1,c=!1,u=!1,m=-1;function d(){l=-1,e.textContent="",t.visible=!1}function f(h,y,p,g,v,S,M,E){if(l!==y&&(d(),l=y,c=u=!1,o=0,m=-1),t.visible=!v,e.hidden=v,v)return;s.visible=a.visible=!1;for(let R of r)R.visible=!1;let _=Math.cos(g)<-.52,x=S.entries[0]?.answer,A={3:"[Por la rejilla]  \xABPau, devu\xE9lveme la pelota\xBB.",6:x===0?"[L\xEDnea 3]  Laia sigue respirando. Ahora est\xE1 a tu lado.":x===1?"[L\xEDnea 3]  \xAB\xBFPor qu\xE9 has colgado, Pau?\xBB":"[L\xEDnea 3]  Una ni\xF1a pregunta por su padre.",15:"[Cocina]  \xAB\xBFQui\xE9n ha vuelto a poner cinco platos?\xBB",18:"[Bajo las v\xEDas]  Los pasos se detienen cuando t\xFA avanzas.",11:M?"[Radio]  \xABSe ha recibido el parte. Hay alguien m\xE1s en la l\xEDnea\xBB.":"[Radio]  \xABAqu\xED nunca ha trabajado ning\xFAn Miquel\xBB.",12:S.rescue===1?"[Auricular]  Oyes al ni\xF1o tomar aire. Tu pecho se hincha al mismo tiempo.":S.rescue===2?"[Auricular]  La cinta arranca. Tu padre susurra \xABEso no lo pongas\xBB.":x===0?"[Auricular]  \xABGracias por no colgar\xBB.":"[Auricular]  El tel\xE9fono suena antes de que entre la llamada."};if(!c&&(y===3&&p<-8||y===6&&_&&p>-8||y===15&&p<-9||y===18&&_||y===11&&p>-10||y===12&&p<4.2)&&(c=!0,E(93)),!!c){if(o+=h,e.textContent=o<4.6&&A[y]||"",y===3&&o<3.2){s.visible=!0;let R=o*1.65,w=Math.floor(R);w!==m&&(m=w,E(124-w*8)),s.position.set(.32*Math.sin(o*1.3),.17+Math.abs(Math.sin(R*Math.PI))*.73*Math.exp(-o*.45),-14.8+o*2.35),s.rotation.x=o*5}if(y===6||y===11){let R=y===6?0:20;!_&&o>.7&&(u=!0),r.forEach((w,P)=>{w.visible=_&&p<1.6&&o<9&&(!u||P===1)&&!(y===11&&!M&&P===2),w.position.set(R+(P-1)*.52,0,u?2.45:3.85),w.rotation.z=.055*Math.sin(o*1.4+P)})}y===18&&(a.visible=!0,a.position.set(40,0,-25.5),a.children.forEach((R,w)=>R.visible=w<o*9&&R.position.z-25.5>p+.3))}}return{reset:d,update:f}}var ai=[["Control","Lee el monitor verde","Busca la pantalla verde de la izquierda, junto a la puerta de Cl\xEDnica. Ac\xE9rcate y pulsa Usar."],["Cl\xEDnica","Habla con J\xFAlia","Cruza la puerta 02. La enfermera de la mascarilla est\xE1 junto a las camas, a la izquierda."],["Cl\xEDnica","Activa el panel A B C","Al fondo de Cl\xEDnica, junto a la entrada de Radio, busca el cuadro rojo. Sigue el orden que te ha dado J\xFAlia."],["Radio","Recoge la cinta REC 05","Cruza la puerta 03. Mira a la izquierda, donde giran las bobinas del magnet\xF3fono."],["Radio","Reproduce la cinta","Lleva la cinta al monitor ON AIR, al fondo de Radio."],["Cl\xEDnica","Examina la cama","Vuelve por la puerta de Radio hacia Cl\xEDnica. Localiza al paciente junto al monitor card\xEDaco."],["Control","Baja en el ascensor","Regresa a Control, atraviesa la sala y busca el cartel B2 en el extremo opuesto del pasillo."],["Bombas","Habla con Miquel","Busca el casco amarillo junto a las bombas de la derecha. Habla con \xE9l sobre su alianza."],["Archivo","Lee las actas","Cruza la puerta de Archivo. Busca los papeles de la mesa de la izquierda."],["Archivo","Rebobina la cinta","Usa el monitor de la derecha al fondo de Archivo. Calcula la diferencia entre la bajada de Miquel y el derrumbe."],["Pozo","Activa el ge\xF3fono","Cruza la pasarela hasta el panel del fondo. La decisi\xF3n que tomes aqu\xED afecta al desenlace."],["Bombas","Vuelve junto a las bombas","Vuelve por Archivo hasta la sala de Bombas. Examina el lugar donde conociste a Miquel."],["Control","Contesta la llamada","Regresa al primer monitor verde. Escucha la pregunta antes de decidir."],["Dormitorio","Examina la fotograf\xEDa","En el recuerdo de abril, busca la litera marcada PAU. Gira la fotograf\xEDa y gu\xE1rdala."],["Comedor","Recoge el recibo","Pasa al comedor y examina la mesa de la derecha. Guarda el recibo para el laboratorio."],["Laboratorio","Abre la caja de negativos","Ve a la mesa marcada REVELAR. En Bolsa tienes el recibo con las cifras que necesitas."],["Galer\xEDa","Busca a Miquel","Sigue las v\xEDas hasta el operario con casco. Acepta la llave que te ofrece."],["Cavidad","Gira la llave","Avanza hacia los c\xEDrculos rojos. Usa el registrador marcado 06:24."],["Laboratorio","Regresa al comedor","Da media vuelta y desanda las v\xEDas. Examina el muro que ocupa la antigua puerta del comedor."]];function Cf(i,e,t,n,s){let[r,a]=t,o=.2,l=s>=25?[-3,-9,-15]:s>=22?[]:s>=19?[-11]:s>=13?[-2,-10,-18,-26]:[-2,-10],c=(p,g)=>Math.hypot(p-r,g-a)<1.86&&!l.some(v=>(v-g)*(v-a)<0),u=[[i,e]],m=[-1],d=new Set([0]),f=([p,g],[v,S])=>{let M=Math.ceil(Math.hypot(v-p,S-g)/.07);for(let E=1;E<=M;E++)if(!n(p+(v-p)*E/M,g+(S-g)*E/M))return!1;return!0},h=Math.hypot(r-i,a-e);if(h>1.8){let p=1-1.8/h,g=[i+(r-i)*p,e+(a-e)*p];if(c(...g)&&f([i,e],g))return[g]}let y=[[0,-1],[0,1],[1,0],[-1,0]];for(let p=0;p<u.length&&p<9e3;p++){let[g,v]=u[p];if(c(g,v)){let S=[];for(let _=p;_>=0;_=m[_])S.push(u[_]);let M=[],E=S.pop();for(;S.length;){let _=0;for(;_<S.length-1&&!f(E,S[_]);)_++;E=S[_],M.push(E),S.length=_}return M}for(let[S,M]of y){let E=g+S*o,_=v+M*o,x=Math.round((E-i)/o)*1024+Math.round((_-e)/o);d.has(x)||(d.add(x),n(E,_)&&n((g+E)/2,(v+_)/2)&&(m.push(p),u.push([E,_])))}}return[]}ai.push(["Apeadero","Valida el billete","Busca la m\xE1quina roja a la izquierda, bajo el letrero del and\xE9n 2."],["And\xE9n 2","Habla con el revisor","Sigue la l\xEDnea amarilla hasta el hombre de la gorra azul. Qu\xE9date en el and\xE9n."],["Salida","Abre el paso","Cruza el arco SORTIDA y usa el torno bajo el cartel de Control."]);ai.push(["Drenaje","Abre la v\xE1lvula roja","Avanza por la pasarela y usa la rueda roja de la izquierda."],["Galer\xEDa B3","Alcanza el cierre verde","Avanza sin parar. Al llegar al cartel verde, pulsa Usar para cerrar la reja. Puedes cruzar sin persecuci\xF3n si te atrapan."],["Montacargas","Sube a Control","Avanza hasta el pulsador SUBIR del fondo."]);ai.push(["Central 0","Lee la placa de Teresa","El montacargas se ha parado en una planta clausurada. Busca la placa de madera a la izquierda."],["Telefonistas","Habla con Teresa","Cruza la puerta de Telefonistas. Teresa lleva auriculares y est\xE1 junto a la mesa de la derecha."],["Enlaces","Conecta la l\xEDnea 0","Usa la mesa de cables de la izquierda. La Bolsa conserva el orden. Puedes pedir una pista o conectar autom\xE1ticamente."],["Ascensor","Regresa a Control","Cruza la \xFAltima puerta y usa el bot\xF3n verde a la derecha del ascensor."]);var Vi=[{at:0,title:"La ni\xF1a de la l\xEDnea tres",intro:"En el caj\xF3n del monitor aparece un recibo de Telef\xF3nica por una llamada que dur\xF3 seis meses. El aparato a\xFAn da l\xEDnea. Alguien ha dejado cuatro mensajes en el buz\xF3n de guardia.",prompt:"Ordena las llamadas desde que la ni\xF1a descuelga hasta que se queda dormida.",records:[["La central",`\u2014\xBFSe\xF1orita? Soy Laia. Mam\xE1 ha dicho que la deje dormir un poco. Ha trabajado de noche en el hotel y se ha quedado con las medias puestas. Le he quitado los zapatos sin despertarla. \xBFMe pasa con la monta\xF1a?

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

\u2014Ya los tengo, Pau. El peque\xF1o tiene tu edad.`],echo:["Laia cuenta a sus hijos lo que hac\xEDa su abuelo con los guisantes.","El peque\xF1o de Laia acaba de aprender a marcar el tres."]}];Vi.push({at:8,title:"El hombre del fotomat\xF3n",intro:"En el archivador de accidentes hay un sobre con cuatro fotos de carn\xE9. En el reverso de cada una, una frase de tu madre. La \xFAltima est\xE1 escrita a l\xE1piz, con tanta fuerza que ha perforado el ojo izquierdo de tu padre.",prompt:"Reconstruye la tarde que pasaste con tu padre en la estaci\xF3n de tren.",records:[["La moneda",`\xCDbamos a coger el \xFAltimo tren de vuelta. T\xFA llevabas una moneda debajo de la lengua y no me lo dijiste hasta que te hice bostezar para ver si se te hab\xEDa soltado el diente.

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

Te miras las manos. Las u\xF1as llenas de carb\xF3n. Llevas treinta a\xF1os encogido ah\xED abajo y por fin te acuerdas de c\xF3mo se abre la puerta.`]],hint:"El tren arranca, entra en el t\xFAnel y para junto al banco. El revisor llega cuando el banco se aleja.",decision:["Tirar del freno","Pedir dos billetes"],reply:["El tren se para. Miquel sube de espaldas, arrastrando a alguien por las axilas. Reconoces a tu padre de joven. Est\xE1 llorando de miedo.","El revisor te alcanza los billetes. Uno lleva tu nombre. En el otro hay un espacio para que escribas el de la persona que te gustar\xEDa ser al llegar."],echo:["Por primera vez en seis meses, alguien baja del tren en el apeadero.","La taquillera encuentra dos billetes de ida grapados por la mitad."]});var Hi=i=>Array.from(i,Number);function Tl(i,e,t){let n=i.split("");return[n[e],n[t]]=[n[t],n[e]],n.join("")}var Sl=["Pau","J\xFAlia","Miquel","Esteve"],Eu=[1,2,5,8],wu=["Control","Enfermer\xEDa","Taller","Radio","Comedor","Bombas","L\xEDnea 3"],Pf=[[0,1],[0,2],[0,3],[1,3],[2,4],[3,4],[3,5],[5,6]],Rf="ABCDEFGHI",Cu=[{name:"La centralita",rule:"Lleva la llamada de Control a L\xEDnea 3 usando una sola vez cada cable. Los n\xFAmeros indican los cables libres en cada sala. Si te quedas sin salida, deshaz el \xFAltimo empalme.",start:"0",win:i=>i.length===Pf.length+1&&i.endsWith("6"),view:i=>{let e=If(i);return"Ruta   "+Hi(i).map(t=>wu[t]).join(" \u203A ")+`

`+wu.map((t,n)=>t+" "+e.filter(s=>s.includes(n)).length).join("   \xB7   ")},moves:i=>{let e=Number(i.slice(-1));return If(i).filter(t=>t.includes(e)).map(([t,n])=>[wu[t+n-e],i+(t+n-e)])}},{name:"El reloj de guardia",rule:"El reloj se par\xF3. Mide exactamente siete minutos con dos relojes de arena de cuatro y nueve minutos. Puedes darles la vuelta o dejar correr el tiempo hasta que uno se vac\xEDe. Pulsa \xABMarcar inicio\xBB para empezar a medir cuando quieras.",start:"0,0,-1",win:i=>i.split(",")[2]==="7",view:i=>{let[e,t,n]=i.split(",").map(Number);return"Arena arriba   "+e+" / 4 min     "+t+` / 9 min
Cron\xF3metro   `+(n<0?"sin iniciar":n+" min")},moves:i=>{let[e,t,n]=i.split(",").map(Number),s=Math.min(e||99,t||99),r=[["Voltear 4",[4-e,t,n].join()],["Voltear 9",[e,9-t,n].join()],["Marcar inicio",[e,t,0].join()]];return(s<99&&n+s<=7||s<99&&n===-1)&&r.push(["Dejar correr",[e?e-s:0,t?t-s:0,n<0?-1:n+s].join()]),r}},{name:"La cinta cortada",rule:"Coloca las seis secciones de cinta en orden del 1 al 6. El empalmador invierte el tramo que va desde el inicio hasta la marca que pulses, incluida esa marca.",start:"425163",win:i=>i==="123456",view:i=>"Inicio    "+i.split("").join("  \u2502  ")+"    Fin",moves:i=>[2,3,4,5,6].map(e=>["Invertir "+e,i.slice(0,e).split("").reverse().join("")+i.slice(e)])},{name:"El \xFAltimo puente",rule:"Cruza a los cuatro trabajadores en 15 minutos. La pasarela admite una o dos personas con una \xFAnica l\xE1mpara. El m\xE1s lento marca el tiempo. Alguien debe regresar con la l\xE1mpara hasta que todos est\xE9n a salvo.",start:"00000,0",win:i=>i.startsWith("11111"),view:i=>{let[e,t]=i.split(",");return["Mina","Salida"].map((n,s)=>n+(Number(e[4])===s?" \u25C9   ":"   ")+Sl.map((r,a)=>Number(e[a])===s?r+" ("+Eu[a]+")":"").filter(Boolean).join(" \xB7 ")).join(`
`)+`
Tiempo   `+t+" / 15 min"},moves:i=>{let[e,t]=i.split(","),n=[];for(let s=0;s<4;s++)for(let r=s;r<4;r++)if(e[s]===e[4]&&e[r]===e[4]&&+t+Eu[r]<=15){let a=Hi(e);for(let o of new Set([s,r,4]))a[o]=1-a[o];n.push([s===r?Sl[s]:Sl[s]+" + "+Sl[r],a.join("")+","+(+t+Eu[r])])}return n}},{name:"La receta de Merc\xE8",rule:"Reparte ocho litros de caldo en dos porciones de cuatro. Tienes recipientes de ocho, cinco y tres litros. Cada trasvase acaba cuando se llena el destino o se vac\xEDa el origen.",start:"800",win:i=>i==="440",view:i=>["Olla","Jarra","Cazo"].map((e,t)=>e+"   "+i[t]+" / "+[8,5,3][t]+" L").join(`
`),moves:i=>{let e=[8,5,3],t=["Olla","Jarra","Cazo"],n=[];for(let s=0;s<3;s++)for(let r=0;r<3;r++){let a=Hi(i),o=Math.min(a[s],e[r]-a[r]);s!==r&&o&&(a[s]-=o,a[r]+=o,n.push([t[s]+" \u2192 "+t[r],a.join("")]))}return n}},{name:"Los ra\xEDles",rule:"Intercambia los tres vagones rojos y los tres blancos. R solo avanza hacia la derecha y B hacia la izquierda. Cada vag\xF3n puede avanzar una plaza o saltar sobre un solo vag\xF3n hasta el hueco.",start:"RRR_BBB",win:i=>i==="BBB_RRR",view:i=>"V\xEDa    "+i.split("").join("   ")+`
Plaza  1   2   3   4   5   6   7`,moves:i=>{let e=[],t=i.indexOf("_");for(let n=0;n<7;n++)Math.abs(n-t)<=2&&i[n]===(n<t?"R":"B")&&e.push(["Plaza "+(n+1),Tl(i,t,n)]);return e}},{name:"Los fusibles del pozo",rule:"Apaga las nueve luces. Cada pulsaci\xF3n cambia la luz elegida y las contiguas en horizontal y vertical. Las diagonales quedan igual.",start:"101011101",win:i=>i==="000000000",view:i=>[0,3,6].map(e=>[e,e+1,e+2].map(t=>Rf[t]+(i[t]==="1"?" \u25CF":" \u25CB")).join("     ")).join(`
`),moves:i=>Array.from(Rf,(e,t)=>[e,Hi(i).map((n,s)=>Math.abs(t%3-s%3)+Math.abs(Math.floor(t/3)-Math.floor(s/3))<=1?1-n:n).join("")])},{name:"La \xFAltima bobina",rule:"Pasa los cuatro discos de la columna A a C. Solo puedes mover el disco superior de cada columna y nunca poner uno grande sobre otro m\xE1s peque\xF1o. El 1 es el menor. La izquierda de cada fila es la parte superior.",start:"0000",win:i=>i==="2222",view:i=>[0,1,2].map(e=>"ABC"[e]+"   "+(Hi(i).map((t,n)=>t===e?n+1:0).filter(Boolean).join("  \xB7  ")||"\u2014")).join(`
`),moves:i=>{let e=[];for(let t=0;t<3;t++)for(let n=0;n<3;n++){let s=Hi(i),r=s.indexOf(t),a=s.indexOf(n);r>=0&&(a<0||r<a)&&(s[r]=n,e.push(["ABC"[t]+" \u2192 "+"ABC"[n],s.join("")]))}return e}}];function If(i){return Pf.filter(([e,t])=>!i.includes(""+e+t)&&!i.includes(""+t+e))}function Lf(i,e){let t=new Set([e]),n=[{s:e,steps:[]}];for(let s=0;s<n.length;s++){let{s:r,steps:a}=n[s];if(i.win(r))return a;for(let[o,l]of i.moves(r))t.has(l)||(t.add(l),n.push({s:l,steps:[...a,o]}))}return null}Cu.push({name:"La ampliadora",rule:"Deja los tres tiempos en 4, 2 y 3. Cada pulsaci\xF3n suma un segundo a los canales indicados. Despu\xE9s del 5 vuelve el 0.",start:"000",win:i=>i==="423",view:i=>"Rojo   "+i[0]+"     Verde   "+i[1]+"     Azul   "+i[2],moves:i=>["Rojo y verde","Verde y azul","Solo azul"].map((e,t)=>[e,Hi(i).map((n,s)=>s===t||s===t+1?(n+1)%6:n).join("")])},{name:"La consigna",rule:"Forma 418. Girar una rueda suma 1 y resta 1 a la de su derecha. La \xFAltima solo gira ella misma. Las cifras van de 0 a 9.",start:"396",win:i=>i==="418",view:i=>"Cierre   "+i.split("").join("  \xB7  "),moves:i=>["Izquierda","Centro","Derecha"].map((e,t)=>[e,Hi(i).map((n,s)=>(n+10+ +(t===s)-+(s===t+1))%10).join("")])},{name:"V\xEDa muerta",rule:"Lleva la locomotora al extremo derecho con los coches en orden 1, 2, 3, 4. Puedes intercambiar la locomotora con un vecino o pasar el primer veh\xEDculo al final por la v\xEDa auxiliar o permutar los dos primeros.",start:"314L2",win:i=>i==="1234L",view:i=>"And\xE9n    "+i.split("").join(" \u2014 ")+`    Salida
L = locomotora`,moves:i=>{let e=i.indexOf("L"),t=[["Permutar",Tl(i,0,1)],["V\xEDa auxiliar",i.slice(1)+i[0]]];return e&&t.push(["Retroceder",Tl(i,e,e-1)]),e<4&&t.push(["Avanzar",Tl(i,e,e+1)]),t}});function Nf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Lt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let m=i[u],d=0,f=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in m.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(m.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in m.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[h].length!==i[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(m.morphAttributes[h]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let h;if(t)h=m.index.count;else if(m.attributes.position!==void 0)h=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0,m=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let h=0;h<f.count;++h)m.push(f.getX(h)+u);u+=i[d].attributes.position.count}l.setIndex(m)}for(let u in r){let m=Df(r[u]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,m)}for(let u in a){let m=a[u][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<m;++d){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][d]);let h=Df(f);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(h)}}}return l}function Df(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=u.isInterleavedBufferAttribute?nn:u.gpuType;if(s===-1&&(s=m),s!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new an(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let m=l/t;for(let d=0,f=u.count;d<f;d++)for(let h=0;h<t;h++){let y=u.getComponent(d,h);o.setComponent(d+m,h,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var bv=new Float64Array(1),Db=new Int32Array(bv.buffer);var Gt=i=>document.querySelector(i),{scene:Ye,cam:rt,r:Si}=hf();Ye.fog=new Mr(1314324,.083);Ye.background=new qe(1314324);Ye.add(new Or(16771797,7755618,.85));function Ai(i,e,t,n,s,r){let a=new as(n,s,r,1.5);return a.position.set(i,e,t),Ye.add(a),a}var Iu=Ai(0,1,0,16768436,2,4);function Xi(i="",e="#666860",t="#f9ebce",n=!1){let s=document.createElement("canvas");s.width=128,s.height=128;let r=s.getContext("2d");if(r.fillStyle=e,r.fillRect(0,0,128,128),r.fillStyle="#14141688",r.fillRect(0,0,128,3),r.fillRect(0,0,2,128),n)for(let o=0;o<128;o+=8)r.fillStyle="#100c0c44",r.fillRect(o,0,1,128),r.fillStyle="#f8c89222",r.fillRect(o+1,0,1,128);if(!i){let o=r.createLinearGradient(0,0,0,128);o.addColorStop(0,"#09070599"),o.addColorStop(.15,"#09070500"),o.addColorStop(.78,"#13080500"),o.addColorStop(1,"#130805bb"),r.fillStyle=o,r.fillRect(0,0,128,128);for(let l of[6,121])for(let c of[6,121])for(let u=0;u<65;u++)r.fillStyle=u%4?"#6c2b1280":"#da864055",r.fillRect(l+Math.random()*9-4,c+Math.random()*10-4,1,Math.random()*5);n||(r.fillStyle="#160c0866",r.fillRect(0,108,128,12),r.fillStyle="#bfaa8277",r.fillRect(0,108,128,1)),r.fillStyle=n?"#181c1d55":"#162c30aa",r.fillRect(0,74,128,54),r.fillStyle="#ce522b",n||r.fillRect(0,70,128,3);for(let l of[6,121])for(let c of[6,121])r.fillStyle="#191919",r.fillRect(l,c,3,3);for(let l=0;l<80;l++)r.fillStyle="#310d041a",r.fillRect(Math.random()*128,Math.random()*128,1,Math.random()*40)}for(let o=0;o<7e3;o++)r.fillStyle=Math.random()>.5?"#0002":"#fff1",r.fillRect(Math.random()*128,Math.random()*128,1,1);r.fillStyle=t,r.textAlign="center",r.font="bold 30px monospace",r.fillText(i,64,78,116);let a=new Di(s);return a.colorSpace=Ft,a.magFilter=ht,a}var Fl=Vn("ceramic"),kf=Vn("tread"),Bu=Vn("wood"),zu=Vn("seep"),Ol=Xi(),vs=Xi("","#424344","",!0),ci=3289652;function j(i,e,t,n,s,r,a=ci,o=Ye,l=!1){let c=a.isTexture?{map:a}:{color:a},u=new We(new On(n,s,r),l?new en(c):new ut(c));return u.position.set(i,e,t),o.add(u),u}function mt(i,e,t,n,s,r,a="#182022",o="#ffdfab"){return j(i,e,t,n,s,.03,Xi(r,a,o),Ye,!0)}for(let i=5;i>=-17;i-=2){for(let e of[-2,0,2])j(e,-.06,i,2,.12,2,i<-2&&i>-10?Fl:kf),j(e,3.27,i,2,.12,2,vs);for(let e of[-1,1]){j(3.1*e,1.6,i,.2,3.2,2,Ol),j(2.91*e,1.6,i-1,.17,3.2,.15);for(let t=0;t<3;t++)j(e*(2.1+t*.27),2.95,i,.19,.19,2,t===1?9911072:ci);j(.83*e,.006,i,.055,.01,1.85,13144119)}}var El=[];for(let i of[3,-1,-5,-9,-13,-17]){let e=i===-5||i===-17;j(0,3.13,i,2,.15,.55),j(0,3.04,i,1.8,.04,.32,e?16730403:12779519,Ye,!0),El.push(Ai(0,2.7,i,e?16724501:10485759,e?10:6,6))}for(let i of[6,-18,-2,-10]){for(let e of[-1,1])j(e*1.95,1.6,i,2.1,3.2,.25,Ol);j(0,2.84,i,1.8,.75,.3),i===6||i===-18?j(0,1.3,i,2,2.6,.2,vs):mt(0,2.83,i+.17,1.58,.51,i===-2?"02  CL\xCDNICA":"03  RADIO")}var Bl=[];function Yi(i,e,t,n,s=.88){j(i,s/2,e,t,s,n,vs),j(i,s,e,t+.06,.07,n+.06,10065804),Bl.push([i,e,t/2+.24,n/2+.24])}function ku(i,e,t){Yi(i,e,2.4,1),j(i,1.34,e,1.33,.88,.72,8750199);let n=mt(i,1.36,e+.38,1.15,.66,t,"#062421","#78ffba"),s=Ai(i,1.4,e+.65,4390834,1.6,2);for(let r=0;r<8;r++)j(i-.5+r*.14,.95,e+.45,.1,.04,.14);return{screen:n,glow:s,base:n.material.map}}var ea=ku(-1.6,.4,"\u25B6 03:17");ku(0,-16.7,"ON AIR");var Sv=new qe,Tv=[Xi("NO CUELGUES","#301110","#ffc4a0"),Xi("RESPIRA","#082526","#bde8cc"),Xi("TE GRABA","#301110","#ffc4a0")];mt(-1.6,1.35,0,1,.45,"03:17","#092520","#87ffc4").rotation.y=Math.PI;for(let i of[1,-7,-13]){Yi(2.37,i,1,2,2.38);for(let e=0;e<10;e++){j(1.84,.22+e*.21,i,.05,.16,1.78);for(let t=0;t<4;t++)j(1.8,.22+e*.21,i+.68-t*.17,.03,.05,.09,t===e%4?16733990:6910315,Ye,!0)}}Yi(-2,-7.7,1.65,3,.6);j(-2,.77,-7.7,1.54,.29,2.9,13024680);j(-2,1,-7.5,1.23,.38,2.1,5663073);for(let i=0;i<6;i++)j(-2,1.11,-8.6+i*.07,.51,.44,.073,i%2?10655869:15655102);mt(-1.85,2,-9.84,1.25,1,"+","#86342a");Yi(1.86,-9.3,1.8,.74,1.85);mt(1.86,1.46,-8.9,1.5,.57,"A  B  C","#92331a");Yi(-2,-13,1.4,1.1);mt(-2,1.18,-12.49,1.1,.54,"REC 05");function oa(i,e,t=!1,n=!1,s=!1){let r=new ke;Ye.add(r),r.position.set(i,0,e);let a=[];function o(_,x,A,R){let w=new qs;return _.add(w),w.position.set(x,A,R),a.push(w),w}function l(_,x,A,R,w,P,F,D,z=1,q=8){let O=new We(new jt(.5*z,.5,1,q),new ut({color:D,flatShading:!0}));return O.scale.set(w,P,F),O.position.set(x,A,R),_.add(O),O}let c=s?7616850:n?2373208:t?11948832:3767156,u=s?13940892:t?10905928:14787199,m=s?3942691:n?9668470:t?3615016:2628124,d=o(r,0,.88,0),f=o(d,0,.07,0),h=o(f,0,.49,0);if(l(d,0,.02,0,.42,.24,.31,c,.88),l(f,0,.19,0,.35,.42,.26,c,1.39),l(f,0,.04,0,.39,.066,.31,2301473),j(.12,.29,.175,.128,.09,.014,15655877,f),j(.11,.29,.185,.07,.015,.01,5389878,f),s){j(0,.35,.177,.14,.08,.019,16046515,f);for(let _=0;_<4;_++)j(0,.09+_*.06,.182,.018,.018,.012,16107142,f)}else if(n){for(let _=0;_<3;_++)j(.125,.218-_*.036,.182,.093,.014,.013,13210694,f);Hn(-.11,.314,.184,.044,15056217,f)}else if(t){j(0,.35,.184,.33,.041,.019,14922841,f);for(let _=0;_<6;_++)j(-.09+_*.021,.312-_*.025,.188,.041,.035,.01,4599331,f)}else j(.154,.297,.197,.013,.055,.008,12007469,f),j(.154,.297,.198,.046,.014,.008,12007469,f),j(-.126,.277,.189,.021,.134,.021,2309476,f).rotation.z=.14;l(f,0,.46,0,.16,.17,.15,u),l(h,0,.12,0,.232,.31,.255,u,1.3),l(h,0,.265,-.026,.317,.14,.319,m,.81),l(h,0,.136,-.087,.31,.24,.197,m),l(h,0,.106,.143,.042,.075,.05,u,.3,5);let y=j(0,.044,.145,.081,.013,.018,4726305,h);if(s){l(h,0,.24,-.19,.25,.23,.22,m);for(let _ of[-1,1])l(h,_*.129,.185,-.081,.138,.294,.206,m,.81),l(h,_*.092,.255,.087,.162,.116,.141,m).rotation.z=_*.48,l(h,_*.161,.025,.035,.038,.045,.04,13938019),j(_*.125,.039,.096,.008,.063,.008,9856601,h).rotation.z=_*.2;_n([[-.18,.15,0],[-.14,.36,0],[0,.4,0],[.14,.36,0],[.18,.15,0]],2498602,.02,h);for(let _ of[-1,1])l(h,_*.18,.14,0,.184,.073,.18,2169890).rotation.z=1.57,Hn(_*.062,.144,.158,.049,11894860,h);_n([[-.18,.13,0],[-.195,.021,.135],[-.116,.012,.208]],2169890,.011,h),j(-.11,.012,.205,.05,.039,.042,2301473,h)}else if(n){l(h,0,.32,0,.4,.14,.4,c,1.15),l(h,0,.269,0,.392,.035,.395,13738839),j(0,.25,.16,.34,.026,.18,1382179,h),j(0,.322,.216,.075,.05,.014,15907936,h),j(0,.072,.16,.136,.036,.03,m,h);for(let _ of[-1,1])Hn(.059*_,.144,.157,.052,11897429,h);j(-.066,.15,.185,.054,.31,.05,9185588,f).rotation.z=-.22}else t?(l(h,0,.31,0,.37,.14,.38,14851365,.58),l(h,0,.25,.033,.39,.032,.44,16561465),j(0,.3,.172,.12,.08,.05,16772533,h,!0),l(h,0,.001,0,.26,.09,.28,m,1.08)):(l(h,0,.24,-.2,.19,.16,.18,m),l(h,-.112,.21,.091,.077,.19,.103,m,1.45).rotation.z=-.29,j(0,.054,.14,.226,.103,.057,10075835,h));let p=[],g=[],v=[],S=[],M=[];for(let _ of[-1,1])l(f,_*.213,.325,0,.159,.178,.226,c,.85),l(h,_*.086,.096,.09,.078,.079,.065,u,.93),j(_*.062,.143,.138,.059,.022,.012,12823697,h),j(_*.087,.104,.129,.038,.007,.011,8934988,h).rotation.z=_*.19;if(!t&&!n&&!s)for(let _ of[.27,.38])_n([[-.064,_,.172],[-.018,_+.012,.19],[.04,_-.02,.178]],2316369,.006,f);for(let _ of[-1,1])if(j(.098*_,.125,.124,.055,.015,.012,9983046,h).rotation.z=_*.16,j(.11*_,.398,.145,.16,.061,.041,t?7550242:10399405,f).rotation.z=_*.49,j(_*.122,.19,.16,.134,.128,.031,t?8796705:3302751,f),t)j(.174*_,.225,.165,.044,.364,.023,14134369,f).rotation.z=-_*.15,Hn(.059*_,.144,.157,.052,3155488,h);else if(!n&&!s){_n([[_*.106,.414,.145],[_*.096,.203,.193],[0,.112,.201]],1644837,.009,f);for(let x=0;x<3;x++)j(0,.028+.026*x,.17,.182,.008,.006,7379608,h)}t?j(0,.144,.159,.04,.01,.01,3351326,h):l(f,0,.117,.211,.059,.054,.03,12499375).rotation.x=1.57;for(let _ of[-1,1]){let x=o(d,.11*_,0,0),A=o(x,0,-.415,0);l(x,0,-.2,0,.17,.43,.185,t?c:2962749,1.27),l(A,0,-.18,0,.143,.39,.157,2697265,1.19),j(0,-.399,.036,.172,.13,.259,1512729,A),v.push([x,A,_]),x.rotation.x=_*.081,A.rotation.x=.06;let R=o(f,.239*_,.34,0),w=o(R,0,-.306,0),P=o(w,0,-.24,0);l(R,0,-.122,0,.135,.354,.152,c,1.18),l(R,0,-.194,0,.155,.05,.164,t?16767863:13884888),l(w,0,-.122,0,.087,.26,.099,t?c:u,1.42),l(P,0,-.064,0,.083,.15,.105,t?3350811:u),R.rotation.z=_*.13,p.push([R,w]),M.push(P),t&&_===1&&(l(P,0,-.013,0,.11,.022,.118,16107383),Hn(0,-.08,.068,.027,16763736,P));for(let z=0;z<4;z++)l(P,0,-.139,(z-1.5)*.021,.034,.057,.019,t?4599847:u);l(h,_*.135,.103,0,.045,.085,.057,u);let F=new ke;h.add(F),F.position.set(_*.061,.144,.147),j(0,0,0,.056,.025,.009,13483170,F);let D=j(0,0,.008,.024,.024,.01,2169882,F);j(-.004,.005,.015,.006,.006,.003,15060139,D,!0),g.push({lid:F,pupil:D}),j(.067*_,.118,.145,.049,.006,.006,t?5713708:10114625,h).rotation.z=_*.13,n&&(j(.089*_,.159,.143,.04,.004,.005,9525059,h).rotation.z=_*.28),S.push([j(_*.062,.172,.137,.072,.013,.018,m,h),_])}r.updateMatrixWorld(!0);let E=new Er(a);return(_,x,A=!1)=>{if(r.visible=x,!x)return;let R=Math.atan2(rt.position.x-i,rt.position.z-e),w=Math.hypot(rt.position.x-i,rt.position.z-e)<2.7,P=A?Math.sin(_*5.2)*Math.abs(Math.cos(_*1.3)):0;r.position.z=A?e+.63*Math.sin(_*1.3):e,r.position.y=A?.036*Math.abs(P):0;for(let[Y,se,pe]of v)Y.rotation.x=pe*.081+pe*P*.44,se.rotation.x=.06+Math.max(0,-pe*P)*.49;for(let[Y,se]of S)Y.rotation.z=se*(w?.32+.08*Math.sin(_*3):.065);r.rotation.y=A?Math.cos(_*1.3)*1.44:R*.84,f.rotation.x=(w?.044*Math.sin(_*.92):0)+.055+Math.sin(_*2)*.025,f.rotation.z=Math.sin(_*.92)*.031,h.rotation.y=R*.16+.17*Math.sin(_*.81),h.rotation.x=.08*Math.sin(_*1.6)+(w?.042*Math.sin(_*4.4):0);let F=At&&Zt===(s?"operator":n?"inspector":t?"worker":"nurse"),D=(_+(n?.89:t?1.77:0))%(n?5.1:t?3.7:4.3),z=Math.min(1,Math.abs(D-.104)*10),q=Math.sin(_*.95+e)>.67?n?-.012:.012:0;for(let{lid:Y,pupil:se}of g)Y.scale.y=.06+z*(F&&t?.64:.94),se.position.x=q;for(let[Y,se]of S)Y.position.y=.177+(F&&se===1?.011*Math.sin(_*2.7):0);y.scale.y=F&&Math.sin(_*3)>.1?1.3+.74*Math.sin(_*11):.78,n&&F&&(h.rotation.x+=.12*Math.sin(_*1.72)),p.forEach(([Y,se],pe)=>{let Ve=w&&pe===Number(t)?.5+.5*Math.sin(_*1.75):0;Y.rotation.x=(pe===0?1:-1)*P*.43-.13-.56*Ve+.045*Math.cos(_+pe),se.rotation.x=-.2-Ve*.98});let O=At&&(t&&["worker","mine"].includes(Zt)||n&&Zt==="inspector"||s&&Zt==="operator"||!s&&!n&&!t&&Zt==="nurse"),L=Math.max(0,(performance.now()-Vl)/1e3),W=O?Math.min(1,Math.max(0,(L-.37)*1.3)):0,V=t?1:0;if(O){let[Y,se]=p[V];Y.rotation.x=-.19-W*.56,se.rotation.x=-.36-W*1.41,h.rotation.x+=W*.26*Math.max(0,1-Math.abs(L-2)*.61),h.rotation.z=(t?-.08:.085)*W,h.rotation.y+=Math.sin(L*1.3)*.06}else h.rotation.z=0;M[V].rotation.z=W*(t?.54:-.52),r.updateMatrixWorld(),E.update()}}var Av=oa(-1.52,-4.75),Ev=oa(21.54,1.1,!0);Bl.push([21.54,1.1,.56,.52]);function zl(i,e,t,n){let s=new We(new on(1,20),new en({transparent:!0,opacity:.46,color:525576}));return s.rotation.x=-Math.PI/2,s.position.set(i,.016,e),s.scale.set(t,n,1),Ye.add(s),s}for(let[i,e,t]of[[-1.6,.4,1.56],[0,-16.7,1.58],[-2,-7.7,1.22],[20,-16.3,1.5],[21.54,-8.92,1.58]])for(let n=1;n<4;n++){let s=zl(i,e,t+.14*n,.64+.15*n);s.material.opacity=.13}var wv=zl(-1.52,-4.75,.42,.32);zl(21.54,1.1,.45,.32);for(let[i,e,t,n]of Bl)zl(i,e,t*1.18,n*1.13);for(let i=0;i<8;i++){let e=new Bn([new N(-2.8,3,5-i*3),new N(-1.65,2.52-.26*Math.sin(i),4-i*3),new N(.58,3.19,3-i*3)]);Ye.add(new We(new Ni(e,12,.031,5,!1),new ut({color:1578006})))}for(let i=0;i<12;i++){let e=-2.77,t=2.7-i*1.64;j(e,1.55,t,.31,3.1,.12,4801607),j(e+.16,1.55,t,.04,.48,.13,13459498)}for(let i=0;i<5;i++){let e=-2.54+i*.12;j(e,.93,.73,.33,.012,.27,13944221).rotation.y=i*.4}for(let i=0;i<7;i++)j(-2.84,.85,-7.3+i*.2,.04,1.66,.19,i%2?5269865:7833476);mt(-1.88,1.9,-1.85,1.32,.82,"VALL  98","#762719");mt(1.94,1.86,-1.85,1.17,1.19,"01","#243339");mt(0,2.7,5.65,1.48,.44,"\u2193  B2","#842912").rotation.y=Math.PI;Ai(0,2.1,5.35,16732958,3,3);var xs=Vn("slate");for(let i=5;i>=-17;i-=2){for(let e of[17,19,21,23])j(e,-.09,i,2,.18,2,i<-10?xs:kf),j(e,3.9,i,2,.18,2,vs);for(let e of[-1,1])if(j(20+e*4,1.93,i,.17,3.86,2,i<-10?xs:zu),j(20+e*3.4,1.93,i,.21,3.86,.22,6368288),j(20+e*.94,.012,i,.083,.017,1.76,15049549),i>0){let t=new We(new jt(.78,.78,3.4,12),new ut({color:4088669}));t.position.set(20+e*2.88,1.7,i),Ye.add(t);for(let n of[.24,1.44,2.88])j(20+e*2.88,n,i,1.64,.1,1.65,ci)}else if(i<-10)for(let t=0;t<4;t++){let n=new We(new ss(1.31),new ut({color:5317409,flatShading:!0}));n.position.set(20+e*3.45,t*1.25,i),n.rotation.x=i*t,Ye.add(n)}else for(let t=0;t<6;t++){j(20+e*3.06,.53*t,i,1.7,.075,2,ci);for(let n=0;n<4;n++)j(20+e*3.05,.53*t+.25,i-.73+n*.49,1.55,.42,.46,[8870209,6701879,9009504][(n+t)%3])}j(20,3.67,i,8,.21,.25,ci),(i+3)%4===0&&(j(20,3.51,i,.32,.11,1.5,i<-10?16737843:16770723,Ye,!0),Ai(20,2.86,i,i<-10?16722196:i<0?16758342:6671103,12,6))}for(let i of[6,-2,-10,-18]){for(let e of[-1,1])j(20+2.55*e,1.9,i,2.9,3.8,.24,xs);j(20,3.17,i,2.2,1.32,.27),i===6||i===-18?j(20,1.26,i,2.2,2.54,.21,vs):mt(20,2.99,i+.16,1.87,.77,i===-2?"ARCHIVO":"POZO  4","#902c19")}Yi(18.47,-5.7,1.59,1.34);mt(18.47,1.1,-5.18,1.28,.49,"ACTAS","#754927");ku(21.54,-8.92,"REBOBINAR");Yi(20,-16.3,2,1.12);for(let i=0;i<5;i++)j(19.32+.34*i,1.23,-16.3,.14,.72,.14,15647863);mt(20,1.91,-16.4,1.93,.67,"GE\xD3FONO","#500a09");var Cv=Ai(20,1.6,-15.4,16717323,6,5),Gf=new Lt;Gf.setAttribute("position",new nt(Array.from({length:1200},(i,e)=>e%3===0?Math.random()*5-2.5:e%3===1?Math.random()*3:Math.random()*24-18),3));var Pl=new wr(Gf,new Xs({size:.018,color:16768163,transparent:!0,opacity:.47}));Ye.add(Pl);function _n(i,e,t=.014,n=Ye){let s=new Bn(i.map(a=>new N(...a))),r=new We(new Ni(s,16,t,6,!1),new ut({color:e}));return n.add(r),r}function Hn(i,e,t,n,s,r=Ye){let a=new We(new rs(n,n*.125,6,24),new ut({color:s}));return a.position.set(i,e,t),r.add(a),a}function Rv(i,e,t){j(i,e,t,1.04,.69,.22,2170142);let n=document.createElement("canvas");n.width=128,n.height=64;let s=n.getContext("2d"),r=new Di(n);return r.colorSpace=Ft,r.magFilter=ht,j(i,e,t+.12,.93,.56,.018,r,Ye,!0),(a,o)=>{s.fillStyle="#061d1b",s.fillRect(0,0,128,64),s.fillStyle="#153531";for(let l=0;l<128;l+=8)s.fillRect(l,0,1,64),s.fillRect(0,l,128,1);s.fillStyle=o?"#ff8760":"#81f1a3",s.fillText(o?"P. SERRA   00":"ECG   076",5,11);for(let l=0;l<128;l++){let c=(l+a*46)%38;s.fillRect(l,o?36:36+Math.sin(l*.32)*1.3+(c>12&&c<17?-18*Math.sin((c-12)*1.3):0),2,2)}r.needsUpdate=!0}}var Iv=Rv(-1.69,1.75,-9.6);j(-2.66,1.22,-8.32,.05,2.44,.05,12040620);j(-2.51,2.4,-8.32,.34,.046,.048,13287597);j(-2.39,2.13,-8.32,.19,.41,.13,10992306);j(-2.39,2,-8.24,.15,.13,.02,7870997);_n([[-2.39,1.96,-8.32],[-2.52,1.35,-8.1],[-2.42,.97,-7.95],[-2.14,1.2,-7.7]],5573903);for(let i=0;i<6;i++)j(-2,.99,-8+i*.24,1.245,.36,.078,4674896).rotation.y=Math.sin(i)*.055;for(let i=0;i<3;i++)j(1.38+i*.48,1.05,-8.902,.29,.26,.12,2763044);var Pv=[0,1,2].map(i=>{let e=new ke;return Ye.add(e),e.position.set(1.38+i*.48,1.05,-8.82),j(0,.075,.05,.17,.12,.17,15753511,e),e});j(1.84,1.53,-1.69,1.94,1.31,.1,5256234);for(let i=0;i<5;i++){let e=1.12+i*.36;j(e,1.54,-1.625,.3,.49,.022,i===4?2562580:14271128),i<4&&(j(e,1.59,-1.6,.142,.19,.016,5324598),j(e,1.43,-1.6,.24,.13,.016,3485232)),j(e,1.78,-1.598,.038,.038,.02,13644055)}mt(1.84,2,-1.61,1.72,.24,"TORN   04","#2d2726");var Vf=mt(2.56,1.53,-1.59,.31,.48,"T\xDA","#802713");j(-2,1.29,-13,1.24,.76,.83,3156521);var Lv=[-2.31,-1.69].map(i=>{let e=new ke;e.position.set(i,1.43,-12.535),Ye.add(e),Hn(0,0,0,.197,12365468,e);for(let t=0;t<3;t++)j(0,0,0,.36,.036,.025,12036241,e).rotation.z=t*Math.PI/3;return e});_n([[-2.5,1.44,-12.54],[-2.38,1.08,-12.54],[-1.62,1.08,-12.54],[-1.5,1.44,-12.54]],1051401);for(let i of[-1,1]){for(let e=0;e<4;e++){let t=i*2.39;j(t,1.19+e*.29,-17.67,.88,.19,.29,ci);for(let n=0;n<6;n++)j(t-.34+.134*n,1.19+e*.29,-17.51,.059,.046,.03,n===e?16734001:7702918,Ye,n===e)}for(let e=0;e<6;e++){let t=20+i*1.54,n=-10.64-e*1.22;j(t,.44,n,.072,.91,.072,11696953),j(t,.89,n,.067,.067,1.27,14130242),j(t,.41,n,.04,.04,1.27,8213034)}_n([[20+i*1.53,.1,-10],[20+i*.98,.09,-12],[20+i*1.26,.07,-14],[20+i*.79,.09,-16]],1118230,.044)}for(let i=0;i<9;i++){let e=18.04+i*.089;j(e,.93+i*.012,-5.7,.58,.013,.72,13086338).rotation.y=.3*Math.sin(i)}var Dv=Hn(21.54,.8,1.1,.051,16764498),Nv=_n([[21.54,.85,1.1],[21.5,1.05,1.1],[21.6,1.22,1.1]],14334072,.007),Cn=new ke;Ye.add(Cn);for(let i=0;i<5;i++)j((i-2)*.18,1.06,0,.13,1.91,.16,1051664,Cn).rotation.z=(i-2)*.091;j(0,2.16,0,.31,.4,.32,1510929,Cn);for(let i of[-1,1])j(i*.066,2.18,-.171,.038,.017,.024,16756857,Cn,!0);var Hf=[];for(let i of[-1,1]){for(let e=0;e<6;e++){let t=_n([[0,1.33+e*.094,-.12],[i*.21,1.28+e*.1,-.17],[i*(.29+e*.028),1.37+e*.091,0]],6832698,.016,Cn);Hf.push(t)}_n([[i*.19,1.89,0],[i*.61,1.41,.03],[i*.51,.8,-.25],[i*.69,.28,-.35]],3283232,.056,Cn)}var cn=Ai(0,0,0,16764574,0,2.9),Uv=oa(41.47,-22,!0),Fv=Xi("","#907e62","",!0),Gu=Xi("","#673525","",!0),kl=new ke;Ye.add(kl);var Gl=new ke;Ye.add(Gl);var Wn=new kr(16770734,0,13,.4,.57,1.3);Ye.add(Wn,Wn.target);Wn.castShadow=!0;Wn.shadow.mapSize.set(512,512);Wn.shadow.bias=-6e-4;Wn.shadow.normalBias=.02;Si.shadowMap.type=os;for(let i=5;i>=-33;i-=2){let e=i<-25,t=i<-17,n=i<-9,s=e?5:t?2:3.6;for(let r of[-1,1]){let a=40+r*s;if(j(a,2,i,.18,4,2,t?xs:Ol),j(40+r*s*.5,-.09,i,s,.18,2,e?xs:t?Gu:n?Fl:Bu),j(40+r*s*.5,4,i,s,.18,2,t?xs:vs),e)for(let o=0;o<4;o++){let l=new We(new mn(1.69,0),new ut({color:o%2?4990520:3613496,flatShading:!0}));l.position.set(a-r*.7,o*1.17,i),l.rotation.set(o,i,i*o),Ye.add(l)}else if(t){j(40+r*1.8,1.53,i,.17,3.1,.22,7422252),j(40+r*1.42,3.31,i,.23,1.28,.24,7882282).rotation.z=r*.71,j(40+r*.61,.04,i,.085,.075,2,10587513);for(let o=0;o<3;o++)j(40,.018,i-.7+o*.66,1.89,.034,.185,4664870)}else j(a-r*.16,1.9,i,.25,3.8,.14,ci),j(a-r*.31,3.24,i,.15,.21,2,8933686)}!t&&i%4!==1&&i%4!==-3&&j(40,3.72,i,1.67,.08,.19,n?10479087:16761482,Ye,!0)}for(let[i,e]of[[6,""],[-2,"COMEDOR"],[-10,"LAB 03"],[-18,"GALER\xCDA"],[-26,"COTA 0"],[-34,""]]){for(let t of[-1,1])j(40+t*3,2,i,4,4,.2,i<-18?xs:Ol);j(40,3.35,i,2,1.3,.25),e?mt(40,3.12,i+.16,1.78,.53,e):j(40,1.5,i,2,3,.25,vs)}j(40,1.43,-10,2.1,2.84,.34,Gu,kl);for(let i=0;i<5;i++)j(40,.37+i*.48,-10.21,2,.095,.13,ci,kl);for(let i of[-1,1]){for(let t of[3.7,-.26]){let n=40+i*2.39;for(let s of[-1,1])for(let r of[-1,1])j(n+r*.61,1.13,t+s*1.17,.085,2.26,.085);for(let s of[.44,1.62])j(n,s,t,1.37,.15,2.48),j(n,s+.137,t,1.29,.19,2.31,11772033),j(n,s+.23,t+.34,1.31,.23,1.52,i===1?4612182:8538173),j(n,s+.28,t-.84,.94,.18,.41,15127725)}let e=40+i*2.19;j(e,.89,-6,1.51,.1,4.14,Fv);for(let t of[-7.6,-6,-4.4])j(e,.45,t,.17,.89,.17),j(e,.976,t,.64,.04,.45,10858409),j(e+.18,1.091,t,.135,.21,.135,14734520),j(e-i*.99,.47,t,.36,.91,.58,6046261);Yi(e,-14,1.76,5.87);for(let t=0;t<7;t++){let n=1.09+t%3*.07;j(e,1.11,-16+t*.65,.22,.38,.22,4748396),j(e,n+.22,-16+t*.65,.11,.14,.12,9991509)}}mt(38.56,1.49,1,.87,.49,"PAU");j(38.56,1.07,1,.61,.41,.035,15655356,Gl);for(let i=0;i<5;i++)j(38.35+i*.102,1.06,1.035,.068,.18,.021,3549989,Gl);mt(41.57,1.3,-6,1.04,.43,"TURNO");mt(38.46,1.37,-14,.98,.46,"REVELAR","#73191a");mt(40,2.8,-22,1.31,.38,"M. SERRA");j(40,.61,-32,1.63,1.22,1.31,Gu);mt(40,1.61,-31.85,1.63,.67,"06:24","#490d16");var ia=new ke;Ye.add(ia);ia.position.set(40,2.07,-33);for(let i=0;i<12;i++){let e=Hn(0,0,i*.06,1.76-i*.111,i%2?5712452:9973286,ia);e.scale.y=.74}var Uf=Ai(40,2.64,1,16756075,8,7),Ov=Ai(40,2.12,-31.1,16721169,6,6),Wf=mt(40,1.73,-10.26,1.84,.58,"MURO  1972","#37352f"),Bv=yf(Ye,rt,j,qn,yn),zv=Mf(Ye,j,mt,_n,Hn),kv=vf(Ye,j,mt,Hn,ci),Gv=xf(Ye,j,mt,Hn,Bu),Vv=bf(Ye,j,mt,Fl,ci,zu),Hv=gf(Ye,j,mt,_n,Bu,zu,Fl),Wv=oa(161.37,-6,!1,!1,!0),qv=oa(71.3,-8,!1,!0),wl=new Map;for(let i of[...Ye.children]){if(i===ea.screen||i===Wf||i===Vf||!(i instanceof We)||!i.geometry.isBufferGeometry||i.geometry.type!=="BoxGeometry"||i.position.y<0&&i.position.y<-1)continue;let e=i.material,t=[e.type,e.map?.uuid,Math.floor(i.position.z/8),Math.floor((i.position.x+5)/20)].join("/");wl.has(t)||wl.set(t,[]),wl.get(t).push(i)}for(let i of wl.values()){if(i.length<2)continue;let e=i[0].material.clone(),t=i.map(n=>{n.updateMatrix(),Ye.remove(n);let s=n.geometry.applyMatrix4(n.matrix);if(!e.map){let r=s.getAttribute("position").count,a=new Float32Array(r*3);for(let o=0;o<r;o++)n.material.color.toArray(a,3*o);s.setAttribute("color",new an(a,3))}return s});e.map||(e.vertexColors=!0,e.color.setHex(16777215)),Ye.add(new We(Nf(t),e)),t.forEach(n=>n.dispose())}Ye.traverse(i=>{!(i instanceof We)||!i.material.isMeshLambertMaterial||(i.castShadow=i.receiveShadow=!0,i.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",["#include <project_vertex>","if(gl_Position.w>0.18){"," vec2 scale=vec2(320.,180.);"," vec2 p=gl_Position.xy/gl_Position.w*scale;"," gl_Position.xy=mix(p,floor(p+0.5),0.38)/scale*gl_Position.w;","}"].join(`
`))})});var yt=0,it=4.8,vt=0,zt=0,ee=0,At=!0,_s={},xn,gs,Wi=!1,rn=0,Tt=Gt("main"),Ll=Gt("#hud"),kt=!1,ms=!1,qi=!1,sa=new Audio("turno.mp3"),Dl=new Audio("eco.mp3");sa.loop=!0;function la(){Wi&&Hl.stop(),sa.muted=Dl.muted=Wi,sa.volume=ee>=13?.34:At?.095:.18,Dl.volume=.37}function Ti(){Dl.currentTime=0,Dl.play().catch(()=>{})}function Vu(){return ye.full?29:19}function qf(){return ee===12?Vu():ee>=19?ee:ee>=13?ee-3:ee>=9?ee+7:ee+1}function vn(i){ee=i,qn(!1,!0),un(),la()}function Xv(){yt=40,it=4.8,vt=zt=0,kt=!0,qi=!0,ms=!1,vn(13),Ti()}function Yv(){yt=20,it=-4.38,vt=zt=0,vn(9)}function Pu(){let i=bl(ye);Ee("Recuerdos de Pau","Lo que creo recordar no siempre coincide con las cintas. Puedo cambiar de opini\xF3n.",[...i.map(e=>[e.title+(e.trust===void 0?"  \xB7  Nuevo":e.trust?"  \xB7  Lo creo":"  \xB7  Lo dudo"),()=>{let t=n=>{(ye.trust??={})[e.stage]=n,qn(),Pu()};Ee(e.title,e.body,[["Lo recuerdo as\xED",()=>t(!0)],["No pudo ocurrir",()=>t(!1)],["Volver",Pu]])}]),["Volver a la bolsa",ys]])}function ys(){let i=["Linterna de servicio   /   "+(kt?"encendida":"apagada")];ee>=2&&i.push("Llave del cuadro de Cl\xEDnica"),ee>=4&&i.push("Casete 05   /   \xABPara cuando vuelva a preguntar por m\xED\xBB"),ee>=9&&i.push("Acta del 9 de abril   /   Relevo 06:15 \xB7 Bajada 06:20 \xB7 Derrumbe 06:24"),qi&&ee!==13&&i.push("Foto   /   Detr\xE1s, una letra infantil dice \xABPap\xE1 con sus cuatro amigos\xBB."),qi&&(ee>=15||ee<13)&&i.push("Recibo de cocina   /   5 bandejas \xB7 1 sin sal \xB7 mesa 7."),qi&&(ee>=16||ee<13)&&i.push("Negativo   /   La c\xE1mara del comedor muestra un muro sin puerta."),qi&&(ee>=17||ee<13)&&i.push("Llave del doce   /   Encontrada junto a Miquel."),ee===27&&i.push("En la mano   /   Casa \u2192 Garita \u2192 Auxilio"),Ee("Bolsillos de Pau",i.join(`

`),[["Cerrar",un],...bl(ye).length?[["Recuerdos de Pau",Pu]]:[],["Linterna",()=>{kt=!kt,ys()}]])}function Xf(){ms=!ms,Ee(ms?"Reverso   /   Abril":"Fotograf\xEDa   /   Dormitorio",ms?`\xABPap\xE1 con sus cuatro amigos\xBB. Una ni\xF1a ha dibujado un c\xEDrculo alrededor del hombre que lleva gafas.

Donde estaba tu pulgar queda una mancha blanca. La mancha crece.`:"Tu litera a\xFAn est\xE1 caliente. Cinco hombres brindan en el comedor de la foto. Miquel lleva unas gafas redondas sujetas con esparadrapo.",[["Dar la vuelta",Xf],...ms?[["Guardar fotograf\xEDa",()=>{Ti(),vn(14)}]]:[]])}function Yf(){Ee("Laboratorio   /   Caja de negativos",`Usa el recibo del comedor. Hay 5 bandejas, 1 dieta sin sal y una mesa marcada con el 7.

Bandejas \xB7 Dietas especiales \xB7 Mesa`,["715","517","571"].map(i=>[i,()=>i==="517"?Ee("Ba\xF1o de revelado",`El comedor desaparece de la foto antes de que consigas sacar el papel de la cubeta.

Detr\xE1s de ti, alguien arrastra un mueble muy pesado.`,[["Recoger negativo",()=>{Ti(),vn(16)}]]):Ee("Cerradura","La rueda regresa a cero. En el recibo pone \xAB5 bandejas \xB7 1 sin sal \xB7 mesa 7\xBB.",[["Probar otra vez",Yf],["Volver",un]])]))}function jv(){switch(ee){case 13:ms=!0,Xf();break;case 14:Ee("Cocina   /   06:11",`La radio del comedor transmite un partido de f\xFAtbol. Cada vez que el p\xFAblico grita, las cucharas vibran.

RECIBO  \xB7  5 bandejas  \xB7  1 sin sal  \xB7  mesa 7

Al pie del papel hay una nota. \xABPau, revela las fotos antes de que llegue tu padre\xBB.`,[["Guardar recibo",()=>vn(15)]]);break;case 15:Yf();break;case 16:Ee("Galer\xEDa   /   06:20",`\u2014Dile a mi hija que deje de dibujarme con gafas. Ya me he operado.

Miquel te ofrece la llave. Tiene una tira de esparadrapo en el puente de las gafas. La voz de tu padre llega por el tubo de ventilaci\xF3n.

\u2014Pau. Cuatro firmas. \xBFLo has entendido?`,[["Aceptar la llave",()=>{Ti(),vn(17)}]]);break;case 17:Ee("Cavidad   /   06:24",`La llave encaja en el eje del registrador. Bajo el ruido de la piedra suena el gol que acabas de escuchar en el comedor. Esta vez lo oyes desde dentro de la monta\xF1a.

En el breve silencio que sigue al gol, cuatro hombres gritan tu nombre. El quinto te pide que le devuelvas la llave.`,[["Girar la llave",()=>{vn(18),Ti()}]]);break;case 18:Ee("Una pared de 1972",`Al otro lado del muro a\xFAn retransmiten el partido. Apoyas la oreja. Un comentarista lee uno por uno los nombres de los espectadores.

Cuando llega al tuyo, despiertas con la cara pegada al archivador.`,[["Volver a octubre",Yv]]);break}}function Jv(i){let e=ee>=13&&ee<19&&!At,t=rt.position.x>30&&rt.position.x<55;kl.visible=Wf.visible=ee>=16,Gl.visible=ee===13,Uv(i,t&&ee<17,!At),Uf.position.z=rt.position.z-1,Uf.intensity=t?rt.position.z<-18?1.1:6:0,Ov.intensity=t?6+Math.sin(i*5)*3:0,ia.rotation.z=.12*Math.sin(i*.8),ia.scale.y=1+.1*Math.sin(i*4),Wn.intensity=kt&&!At?19:0,Wn.position.copy(rt.position),Wn.target.position.set(.03,-.05,-1).applyQuaternion(rt.quaternion).add(rt.position),Wn.shadow.autoUpdate=!!Wn.intensity&&wt.profile!==0,t&&(Pl.position.x=40,Pl.position.z=rt.position.z+4),e?Iu.intensity=kt?.72:.36:Iu.intensity=2,Gt("#flash").textContent=kt?"F \u25CF":"F \u25CB"}function jf(){if(la(),sa.paused&&sa.play().catch(()=>{}),!xn){xn=new AudioContext,gs=xn.createGain(),gs.connect(xn.destination),gs.gain.value=.045;for(let i of[49,50.2,98]){let e=xn.createOscillator();e.frequency.value=i,e.connect(gs),e.start()}}xn.resume()}function yn(i=460){if(!xn)return;let e=xn.createOscillator(),t=xn.createGain();e.frequency.value=i,e.connect(t),t.connect(gs),t.gain.exponentialRampToValueAtTime(.001,xn.currentTime+.32),e.start(),e.stop(xn.currentTime+.33)}var Ms=!1;function qn(i=!1,e=!1){let t=[ee,yt,it,vt,zt,rn,kt,qi,ye];if(Ms)return Tu(t);bu(t,i),(i||e)&&ye.full&&da.some(n=>n.stage===ee)&&Tu(t,ee)}var Zt="",Vl=0,Cl=-1,Hl=Ef(Ye,j,_n),Zv={...Sf,prologueMine:[[40.36,1.02,-20.3],[39.86,1.42,-27.1],[40,1.72,-32.8]],prologueWard:[[-.67,1.41,-5.58],[-1.29,1.76,-7.41],[-1.96,1.15,-8.4]],prologueCall:[[-.98,1.67,1.7],[-.44,1.28,1.12],[-.675,1.06,.58]],inspector:[[70.53,1.56,-6.65],[70.88,1.66,-7.16],[71.3,1.51,-8]],home:[[-1.48,1.65,3.54],[-.8,1.45,3.1],[-1.55,1.37,.55]],nurse:[[-.63,1.61,-3.22],[-.98,1.63,-3.92],[-1.52,1.53,-4.75]],worker:[[20.52,1.61,2.58],[21.1,1.52,2.06],[21.54,1.52,1.1]],tape:[[-1.31,1.61,-11.08],[-2.2,1.37,-11.56],[-2,1.34,-12.55]],bed:[[-.62,1.76,-6.76],[-1.11,1.54,-7.92],[-2,1.1,-8.43]],void:[[20,1.76,-11.15],[20,1.46,-14.5],[20,1.5,-16.43]],lost:[[20.4,1.2,2.44],[21.25,.87,1.68],[21.54,.82,1.1]],line:[[-.2,1.61,2.14],[-1.4,1.45,1.73],[-1.59,1.38,.8]]};function $v(i,e){Zt=e?"home":i.startsWith("J\xFAlia")?"nurse":i.startsWith("Miquel")?"worker":i.startsWith("Bombas")?rn?"worker":"lost":i.startsWith("Casete")?"tape":i.startsWith("Pulsera")?"bed":i.startsWith("III   /   La prueba")?"void":i.startsWith("03:17")?"line":"",Zt=Jl.find(t=>t.title===i)?.shot||Af(i)||(i.startsWith("Ferran   /")?"inspector":Zt),Hl.cue(Zt==="prologueMine"?"collapse":Zt==="prologueCall"?"tape":Zt,Wi),Tt.dataset.scene=Zt,Vl=performance.now(),Tt.classList.toggle("cut",!!Zt)}function Kv(i){let e=At?Zt:"",t=Math.max(0,(performance.now()-Vl)/1e3),{name:n,time:s}=Tf(e,t,!!wt.still),r=Zv[n];Hl.animate(e,t,!!wt.still),Gv(n,s,!!wt.still),At&&Tt.dataset.camera!==n&&(Tt.dataset.camera=n);let a=zv(i,ee,it,!!wt.still);if(cn.color.set(n==="inspector"?16760448:n==="nurse"?11854817:16764574),cn.intensity=0,ee>=25&&!r&&(cn.color.set(ee===27?7524283:16762499),cn.position.set(160,2.52,Math.round(it/6)*6),cn.intensity=6+Math.sin(i*1.7)),ee>=22&&ee<25&&!r&&(cn.color.set(ee===22?16745544:6422492),cn.position.set(110,2.26,ee===22?-3:ee===23?-16.6:-24.2),cn.intensity=7+Math.sin(i*2)),a&&!r&&(cn.position.set(18.9,1.87,-5.45),cn.color.set(rn?6733823:16729889),cn.intensity=a*(3.7+Math.sin(i*2.2))),r){let u=n==="home"?.5-.5*Math.cos(s*.39):1-Math.exp(-s*.59);if(rt.position.set(...r[0]).lerp(new N(...r[1]),u),rt.aspect<=1.18&&rt.position.x<-35){let m=n==="register"?-49.79:n==="tin"?-55.91:-62.02;rt.position.set(m,2.38-.27*u,1.04),rt.lookAt(m,.14,0)}else rt.lookAt(...r[2]);rt.rotateY(rt.aspect>1.18?Math.atan(.33*rt.aspect):0),rt.aspect<=1.18&&rt.rotateX(-.32),cn.position.copy(rt.position),cn.position.y+=.23,cn.intensity=rt.position.x<-35?.54:n==="void"?1:n==="home"?1.1+.36*Math.sin(i*1.32):1.55}Vv(i,ee,it,yn),Hv(ee,i,ye.links||0),Wv(i,ee===25||ee===26||ee===27&&!ye.links),qv(i,ee===19||ee===20);let o=rt.position.x>10&&rt.position.x<30;Av(i,ee<5&&!o),Ev(i,o&&(ee!==11||!!rn)),wv.visible=ee<5,Dv.visible=Nv.visible=ee===11&&!rn;let l=ee===12&&(!At||Zt==="line")?Math.max(0,Math.min(1,(4.2-it)/1.4)):0,c=ye.rescue===1?1:ye.rescue===2?2:0;ea.screen.material.map=l>.6?Tv[c]:ea.base,ea.glow.color.setHex(4390834).lerp(Sv.setHex(c===1?7715583:16732979),l),ea.glow.intensity=1.6+l*(1.4+.54*Math.sin(i*2)),Vf.visible=ee===12;for(let u of Lv)u.rotation.z=i*(ee>=3?2.45:.16);if(Pv.forEach((u,m)=>u.rotation.x=ee>2||oi.includes("ABC"[m])?2.38:.32),Iv(i,ee>=5),Cn.visible=!At&&(ee===5&&it<-10.6&&it>-15.8||ee===11&&!rn&&it<-9.4),Cn.position.set(o?20:0,0,o?-8:-8.5),Hf.forEach((u,m)=>u.scale.x=1+.22*Math.sin(i*2.7+m*.36)),Cn.scale.x=1+.22*Math.sin(i*3),Cn.rotation.z=.08*Math.sin(i*1.7),Cn.scale.y=.98+Math.sin(i*3)*.035,Cn.visible&&Cl!==ee){Cl=ee;for(let u=0;u<3;u++)setTimeout(()=>{!At&&ee===Cl&&yn(105-u*12)},u*355)}}function Wl(i=!0){return{full:i,byAct:{},links:0,rescue:0,stories:{},ticket:"",caseMs:0,otherMs:0,elapsed:0,entries:{},finished:!1}}var ye=Wl(),sr=!1,ra=performance.now();function Jf(){let i=performance.now();if(sr&&document.hasFocus()&&!document.hidden&&!ye.finished){let e=Math.max(0,Math.min(i-ra,2e3));ye.elapsed+=e;let t=rh(ee);ye.byAct??={},ye.byAct[t]=(ye.byAct[t]||0)+e;let n=At&&Tt.classList.contains("case")?"caseMs":"otherMs";ye[n]=(ye[n]||0)+e}ra=i}function li(i=ye.elapsed){let e=Math.floor(i/1e3);return Math.floor(e/60)+" min "+String(e%60).padStart(2,"0")+" s"}function Lu(i){Ms=!1,Xu.reset(),ye=Wl(i),sr=!0,ra=performance.now(),oi="",kt=qi=!1,Cl=-1,rn=ee=yt=vt=zt=0,it=4.8,qn(!0),Ee("D\xEDa 183   /   02:51",`El reloj acaba de retroceder veinticinco minutos. En la pared, las agujas siguen en las tres y diecisiete.

Llevas seis meses anotando temblores. Esta noche la aguja del sism\xF3grafo ha escrito tu nombre.

El monitor verde de la izquierda se ha encendido solo.

Gira hasta que la flecha apunte hacia arriba. Avanza con W, el stick izquierdo o \u25B2. Al llegar, usa E, A o el bot\xF3n Usar. Para ver el siguiente paso, pulsa Ayuda (H / RB).`+(i?`

Cuando abras un expediente, sigue el paso resaltado. Puedes pedir pistas y saltar el puzle.`:""),[["Levantarme",un]])}var Zf=[0,1,2,3,8,4,9,5,6,10,7];function $f(i){let e=0,t=da.flatMap((a,o)=>{let l=ye.byAct?.[o];return l===void 0?[]:(e+=l,[String(o+1).padStart(2,"0")+"   "+a.title+"   \xB7   "+li(l)])});ye.elapsed-e>=1e3&&t.push("Anterior sin desglose   \xB7   "+li(ye.elapsed-e));let n=Object.values(ye.entries).filter(a=>a.solved),s=n.filter(a=>a.skipped).length,r=Ms?"Repetici\xF3n":ye.full?"Campa\xF1a":"Versi\xF3n breve";Ee("Tiempo por cap\xEDtulo",r+"   /   "+li()+`

`+t.join(`
`)+(ye.full?`

Expedientes en la partida   `+n.length+" de 11   \xB7   Mecanismos saltados   "+s:"")+`

Incluye lectura y espera con la ventana activa. No cuenta el pr\xF3logo ni la pausa.`,[["Volver",i]])}function Hu(){let i=ye.caseMs||0,e=ye.otherMs||0,t=ye.elapsed-i-e;return li()+"   \xB7   Expedientes "+li(i)+"   \xB7   Recorrido y escenas "+li(e)+(t>=1e3?"   \xB7   Sin desglose "+li(t):"")}function Rl(i,e,t){let n=ye.entries[i]?.answer;return n===void 0?"":`

`+(n===0?e:t)}function Du(i,e){if(!ye.full||ye.stories?.[i]!==void 0)return e();let t=Au[i];Ee(t.title,t.question,[...t.labels.map((n,s)=>[n,()=>{(ye.stories??={})[i]=s,e()}]),["Seguir sin responder",e]])}function Kf(){let i=Zf.flatMap(t=>{let n=Vi[t],s=ye.entries[t]?.answer;return s===void 0?[]:[n.echo[s]]});ye.ticket&&i.push(ye.ticket==="Pau"?"Ferran encuentra un diente bajo el asiento. Esta vez lo guarda para su due\xF1o.":"En la estaci\xF3n de llegada, Laia reconoce a su padre antes de que se quite el casco."),Au.forEach((t,n)=>{let s=ye.stories?.[n];(s===0||s===1)&&i.push(t.after[s])}),ye.rescue&&i.push(ye.rescue===1?"En la placa de Teresa solo queda la fecha de nacimiento. Hoy, por primera vez, le han dado cuerda a su reloj.":"El sindicato recibe una cinta con la voz del director. En el reverso, Teresa ha escrito los nombres de todas las telefonistas.");let e=bl(ye).filter(t=>t.trust!==void 0);e.length&&i.push(e.every(t=>t.trust)?"J\xFAlia lee el cuaderno y se detiene en tu firma. \xABYo te ense\xF1\xE9 a escribir as\xED. Ten\xEDas seis a\xF1os\xBB.":e.some(t=>t.trust)?"Dos tintas en el cuaderno. Bajo cada frase de Pau, alguien ha escrito a l\xE1piz la fecha en que va a suceder.":"Las p\xE1ginas que tachaste han quedado en blanco. Al trasluz se lee la presi\xF3n de una mano diminuta. \xABYo s\xED me acuerdo de ti\xBB."),Ee("Despu\xE9s del turno",i.join(`

`)+`

Tiempo de partida   `+Hu(),[["Repetir decisi\xF3n",op],["Tiempos",()=>$f(Kf)],["Men\xFA",ui]])}var Qv=[[2,0,3,1],[1,3,2,0],[3,1,0,2],[2,3,1,0]];function e1(i){let e=Vi[i],t=Cu[i],n=ye.entries[i]??={read:[],order:[],history:[t.start],solved:!1},s=(d,f,h,y="",p="")=>{if(Ee(d,f,h),Tt.classList.add("case"),Tt.querySelector("small").textContent="VALLFOSCA   /   "+String(Zf.indexOf(i)+1).padStart(2,"0")+" DE "+Vi.length+"    \xB7    "+li(),y){let g=document.createElement("div");g.className="guidance",g.textContent=y,Tt.querySelector("h2").after(g)}if(p){let g=Array.from(Tt.querySelectorAll("button")).find(v=>v.textContent===p);g?.classList.add("suggest"),g?.focus({preventScroll:!0})}qn()},r=d=>e.records[d][0],a=Qv[i%4];function o(){s(e.title,e.intro+(i===9?Rl(8,"La foto del bolsillo cruje. En ella, el viejo ya lleva puesto el zapato.","En el cristal de la puerta, el ni\xF1o descalzo te hace sitio en el taburete."):i===10?Rl(9,"La llave se engancha en la rejilla. Dos orejas de conejo asoman entre los barrotes.","Algo cojea por el and\xE9n. Cada dos pasos oyes el golpe de un pie desnudo."):i===7?Rl(10,"Laia te pregunta si has visto bajar a su padre. Dice que lleva media hora esperando en el and\xE9n.","En el segundo billete aparece un nombre escrito a l\xE1piz. Laia Serra."):"")+`

`+n.read.length+" de 4 fragmentos le\xEDdos. "+(n.read.length===4?e.prompt:"Abre los fragmentos en el orden que prefieras."),[...a.map(d=>[(n.read.includes(d)?"\u2713  ":"")+r(d),()=>l(d)]),...n.read.length===4?[[n.solved?"Tomar decisi\xF3n":n.order.length===4?"Abrir mecanismo":"Ordenar fragmentos",()=>n.solved?m():n.order.length===4?u():c()]]:[],["Guardar y salir",un]],n.read.length<4?"1 / 4 \xB7 Lee los fragmentos sin marcar.":"2 / 4 \xB7 Pulsa Ordenar fragmentos para continuar.",n.read.length<4?r(a.find(d=>!n.read.includes(d))):"Ordenar fragmentos")}function l(d){n.read.includes(d)||n.read.push(d);let f=a.find(h=>!n.read.includes(h));s(r(d),e.records[d][1],[...f===void 0?[]:[["Leer otro",()=>l(f)]],["Expediente",o],...n.read.length===4?[["Ir a la cronolog\xEDa",()=>c()]]:[]],n.read.length===4?"1 / 4 \xB7 Ya has le\xEDdo todo. Ve a la cronolog\xEDa.":"1 / 4 \xB7 "+n.read.length+" de 4 le\xEDdos. Pulsa Leer otro.",n.read.length===4?"Ir a la cronolog\xEDa":"Leer otro")}function c(d=""){s("Cronolog\xEDa",e.prompt+`

`+(n.order.map((f,h)=>h+1+"   "+r(f)).join(`
`)||"Elige el primer fragmento.")+`

`+d,[...a.filter(f=>!n.order.includes(f)).map(f=>[r(f),()=>{if(n.order.push(f),n.order.length<4)return c();if(n.order.every((h,y)=>h===y))return u();n.order=n.order.slice(0,n.order.findIndex((h,y)=>h!==y)),c("Hay un salto en la historia. He conservado el inicio que encaja.")}]),["Deshacer",()=>{n.order.pop(),c()}],["Pista",()=>c(e.hint)],["Ordenar por m\xED",()=>{n.order=[0,1,2,3],u()}],["Expediente",o]],"2 / 4 \xB7 Elige los t\xEDtulos del primero al \xFAltimo. Puedes usar Ordenar por m\xED.")}function u(d=""){let f=n.history[n.history.length-1];if(t.win(f))return n.solved=!0,yn(680),m();let h=t.moves(f);s(t.name,t.rule+`

`+t.view(f)+`

`+(d||(h.length?"Movimientos   "+(n.history.length-1):"Sin salida. Deshaz el \xFAltimo movimiento.")),[...h.map(([y,p])=>[y,()=>{n.history.push(p),u()}]),["Deshacer",()=>{n.history.length>1&&n.history.pop(),u()}],["Reiniciar",()=>{n.history=[t.start],u()}],["Pista",()=>{let y=Lf(t,f);u(y?"Prueba con \xAB"+y[0]+"\xBB.":"No hay salida desde aqu\xED. Deshaz movimientos o reinicia.")}],["Saltar",()=>s("Saltar mecanismo","Conservar\xE1s los fragmentos y podr\xE1s decidir qu\xE9 hacer con ellos.",[["Confirmar salto",()=>{n.solved=n.skipped=!0,m()}],["Volver",()=>u()]])],["Expediente",o]],"3 / 4 \xB7 Resuelve el mecanismo. Pista te indica el siguiente movimiento. Saltar conserva la decisi\xF3n.")}function m(){s(e.title,n.skipped?"La se\xF1al llega entrecortada. A\xFAn puedes elegir.":"La se\xF1al se estabiliza. El piloto de grabaci\xF3n se enciende.",e.decision.map((d,f)=>[d,()=>{n.answer=f,s("En la cinta",e.reply[f],[["Volver al turno",()=>{un(),rr()}]])}]),"4 / 4 \xB7 Elige una respuesta. Despu\xE9s pulsa Volver al turno.")}n.solved?m():n.order.length===4?u():o()}function Nu(){let i=Vi.flatMap((e,t)=>ye.entries[t]?.read.length?[[e.title,()=>Ee(e.title,"Elige un fragmento.",[...ye.entries[t].read.map(n=>[e.records[n][0],()=>Ee(e.records[n][0],e.records[n][1],[["Expedientes",Nu]])]),["Volver",Nu]])]]:[]);Ee("Expedientes",i.length?"Tiempo de partida   "+Hu():"No has abierto ning\xFAn expediente.",[...i,["Cerrar",un]])}function un(){Hl.stop(),Yu=-1,sr=!0,ra=performance.now(),la(),At=!1,Tt.style.display="none",Ll.hidden=!1,jf()}function Ee(i,e,t,n=!1){Tt.classList.remove("chapters"),Tt.classList.toggle("home",n),la(),$v(i,n),At=!0,_s={},Ll.hidden=!0,document.exitPointerLock?.(),Tt.classList.remove("case"),Tt.style.display="flex",Tt.innerHTML="<small>ESTACI\xD3 VALLFOSCA\u3000 /\u3000 \u22121400 M</small>"+(n?"<h1>THE LAST<br>SIGNAL<b>.</b></h1><em>404\u3000/\u3000ALPHA 1.9</em>":"<h2>"+i+"</h2>")+"<p>"+e+"</p><div></div>";for(let[s,r]of t){let a=document.createElement("button");a.textContent=s,a.onclick=()=>{jf(),yn(),r()},Tt.lastElementChild.append(a)}Tt.querySelector("button").focus(),Tt.scrollTop=0}function Nl(i){let e=Array.from(navigator.getGamepads?.()||[]).find(n=>n?.connected);function t(n,s){cf(n,s),Nl(i)}Ee("Opciones",(e?"Mando conectado \xB7 "+(e.mapping==="standard"?"est\xE1ndar":"asignaci\xF3n propia"):"No se detecta mando. Pulsa un bot\xF3n para conectarlo.")+`
Resoluci\xF3n interna   `+Si.domElement.width+" \xD7 "+Si.domElement.height,[["Gr\xE1ficos \xB7 "+lf[wt.profile],()=>t("profile",3)],["Sensibilidad \xB7 "+Gi()+"\xD7",()=>t("sensitivity",4)],["Zona muerta \xB7 "+Math.round(yu[wt.dead]*100)+"%",()=>t("dead",4)],["Eje Y \xB7 "+(wt.inverted?"invertido":"normal"),()=>t("inverted",2)],["C\xE1mara en escenas \xB7 "+(wt.still?"Fija":"Cine"),()=>t("still",2)],["Pantalla completa",Mu],["Controles",()=>Wu(()=>Nl(i))],["Volver",i]])}function Ul(i,e=!1){if(Ms=e,!i)return ui();Xu.reset(),[ee,yt,it,vt,zt,rn,kt=!1,qi=!1,ye=Wl(!1)]=i,sr=!0,ra=performance.now(),oi="",un()}function Qf(i=0){let e=Jl[i];if(!e)return Lu(!0);Ee(e.title,e.body,[[i===2?"Empezar turno":"Siguiente",()=>Qf(i+1)],...i<2?[["Saltar introducci\xF3n",()=>Lu(!0)]]:[],["Men\xFA",ui]]),Tt.querySelector("small").textContent="PR\xD3LOGO    /    0"+(i+1)+"   DE   03"}function ep(){let i=Su();Ee("Cap\xEDtulos","Las repeticiones tienen un guardado independiente. Puedes avanzar desde cualquier cap\xEDtulo. Los t\xEDtulos anticipan lugares de la historia.",[...i?[["Retomar repetici\xF3n",()=>Ul(i,!0)]]:[],...da.map(({stage:e,title:t,location:n,x:s,z:r},a)=>[String(a+1).padStart(2,"0")+"   "+t,()=>{let o=Su(e),l=Wl();a>=5&&(l.ticket="Pau"),a===7&&(l.rescue=1);let c=o||[e,s,r,0,0,a>=4?1:0,a===2,a>=2,l];o?.[8]&&Object.assign(c[8],{elapsed:0,caseMs:0,otherMs:0,byAct:{},finished:!1});let u=o?"Conservas tus decisiones. El tiempo de la repetici\xF3n empieza en cero.":a===0?"Comenzar\xE1s desde el primer objetivo.":"Este cap\xEDtulo a\xFAn no tiene un punto de entrada guardado. Usar\xE1s decisiones predefinidas.";Ee(t,n+"   /   "+String(a+1).padStart(2,"0")+` de 08

`+u+`

`+(i?"Sustituir\xE1 la repetici\xF3n anterior. ":"")+"Tu campa\xF1a principal se conserva.",[["Jugar cap\xEDtulo",()=>{Ul(c,!0),qn()}],["Volver",ep]])}]),["Men\xFA",ui]]),Tt.classList.add("chapters"),Tt.querySelector("small").textContent="ARCHIVO   /   404"}function ui(){sr=!1,Ms=!1,ee=0,kt=!1;let i=yl(),e=i?(i[8]?.full?"Campa\xF1a":"Versi\xF3n breve")+"   /   "+ai[i[0]][0]+"   /   "+li(i[8]?.elapsed||0):"Pirineo catal\xE1n   /   Octubre de 1998";Ee("",e,[...i?[["Continuar",()=>Ul(i)]]:[],["Nueva partida",()=>Qf()],["Cap\xEDtulos",ep],["Versi\xF3n breve",()=>Lu(!1)],["Opciones",()=>Nl(ui)],["Controles",()=>Wu(ui)],...yl(!0)?[["Partida anterior",()=>Ee("Recuperar copia","Se intercambiar\xE1n la partida actual y el \xFAltimo punto de control guardado.",[["Recuperar",()=>Ul(ff())],["Cancelar",ui]])]]:[]],!0),Tt.querySelector("small").textContent="VALLFOSCA    /    \u22121400 M"}function Wu(i){Ee("Controles",`WASD o flechas para caminar y girar. Pulsa en la escena para mirar con el rat\xF3n. E para usar. G o LB resalta la flecha. H o RB abre Ayuda. P para pausar. F para linterna e I para inventario.

En m\xF3vil, arrastra para mirar. Mando est\xE1ndar con dos sticks, A para usar y Start para pausa. X para luz e Y para inventario. En men\xFAs usa la cruceta y A.

Autoguardado al avanzar. Hay luces fluctuantes.`,[["Volver",i]])}function ql(){At||(sr=!1,qn(),ta())}function ta(){Ee("Pausa",(Ms?"REPETICI\xD3N   /   ":"")+qu[ee]+" / "+Hu(),[["Seguir",un],["Inventario",ys],["Controles",()=>Wu(ta)],["Tiempos",()=>$f(ta)],["Expedientes",Nu],[Wi?"Activar sonido":"Silenciar",()=>{Wi=!Wi,gs.gain.value=Wi?0:.045,la(),ta()}],["Pantalla completa",Mu],["Opciones",()=>Nl(ta)],["Ayuda de ruta",ca],["Men\xFA",ui]])}var qu=["Lee el monitor verde de Control","Habla con J\xFAlia en Cl\xEDnica","Restablece la corriente en el panel A B C","Busca REC 05 en Radio","Escucha la cinta en ON AIR","Vuelve a la cama de Cl\xEDnica","Ve al ascensor al fondo de Control","Habla con Miquel a la derecha","Lee las actas a la izquierda en Archivo","Rebobina en el monitor de la derecha","Activa el ge\xF3fono al final del Pozo","Da media vuelta y vuelve a Bombas","Regresa al monitor de Control"],bs=[[-1.6,.4],[-1.52,-4.75],[1.86,-9.3],[-2,-13],[0,-16.7],[-2,-7.7],[0,5.86],[21.54,1.1],[18.47,-5.7],[21.54,-8.92],[20,-16.3],[21.54,1.1],[-1.6,.4]];qu.push("Abril \xB7 Examina la foto de la litera izquierda","Lee el recibo de la derecha en Comedor","Abre la caja de la izquierda en Laboratorio","Encuentra a Miquel en la galer\xEDa","Usa la llave en la cavidad","Da media vuelta y vuelve al muro del comedor");bs.push([38.56,1],[41.57,-6],[38.46,-14],[41.47,-22],[40,-31.85],[40,-10.26]);bs.push([68.52,0],[71.3,-8],[70,-17.35]);bs.push([108.78,0],[110.89,-17.35],[110,-25.5]);bs.push([158.52,0],[161.37,-6],[158.66,-12],[160.9,-19.35]);qu.push(...ai.slice(19).map(i=>i[1]));var t1=Gt("header"),n1=Gt("#bearing"),i1=Gt("#direction"),s1=Gt("footer"),Il=Gt("#compass"),Xu=wf(Ye,Gt("#whisper")),ps=[],Yu=-1,tp=0,np=0,Ff="";function r1(){ps=Cf(yt,it,bs[ee],Ou,ee),Yu=ee,tp=yt,np=it}function Xl(){Il.classList.remove("ping"),Il.offsetWidth,Il.classList.add("ping")}function ip(){let i=Vi.findIndex(t=>t.at===ee),e=ye.entries[i];return!ye.full||i<0||e?.answer!==void 0?"":e?e.solved?"El mecanismo est\xE1 resuelto. Vuelve a interactuar y toma tu decisi\xF3n.":e.order.length===4?"Vuelve a interactuar para retomar el mecanismo. Puedes pedir una pista o saltarlo.":e.read.length===4?"Vuelve al expediente y pulsa Ordenar fragmentos.":"Vuelve al expediente. Te quedan "+(4-e.read.length)+" fragmentos por leer.":"Al usarlo abrir\xE1s una investigaci\xF3n. Lee las cuatro pistas, ord\xE9nalas y resuelve el mecanismo."}function ca(){Ee("Objetivo "+qf()+" de "+Vu()+" \xB7 "+ai[ee][0],(ee===11&&!rn?"Vuelve por Archivo y busca la alianza que ha dejado Miquel en Bombas.":ai[ee][2])+`

`+(ip()||"Cuando se ilumine Usar, pulsa E, el bot\xF3n A del mando o toca Usar.")+`

Gira hasta que la flecha apunte hacia arriba y avanza. En m\xF3vil arrastra para girar. Pulsa G o LB para destacar la flecha.`,[[aa()?"Interactuar":"Ver flecha",()=>{un(),aa()?rr():Xl()}],["Bolsa",ys]])}function a1(i,e){let t=aa(),[n,s]=bs[ee];for(!t&&(Yu!==ee||Math.hypot(yt-tp,it-np)>.32)&&r1();ps.length&&Math.hypot(ps[0][0]-yt,ps[0][1]-it)<.21;)ps.shift();let[r,a]=!t&&ps[0]||[n,s],o=Math.atan2(yt-r,it-a)-vt,l=Math.atan2(Math.sin(o),Math.cos(o)),c=0,u=yt,m=it;for(let[g,v]of[...ps,[n,s]])c+=Math.hypot(g-u,v-m),u=g,m=v;let d=ai[ee][0],f=ai[ee][1],h=(Ms?"\u21BA ":"")+qf()+" / "+Vu()+"   \xB7   "+d+"     "+(ee===11&&!rn?"Encuentra la alianza":f);h!==Ff&&(Ff=h,t1.textContent=h,Xl());let y=Math.abs(l)>2.46?"Media vuelta":l>.14?"Izquierda":l<-.14?"Derecha":"Avanza",p=e?"A":matchMedia("(pointer:coarse)").matches?"Toca Usar":"E \xB7 Usar";i1.textContent=t?p:y+" \xB7 "+Math.max(1,Math.round(c))+" m",n1.style.transform="rotate("+-l+"rad)",Il.classList.toggle("arrived",t),s1.textContent=t?(ip()?"Abrir investigaci\xF3n":"Interactuar")+"  \xB7  "+p:"",Gt("#use").classList.toggle("ready",t)}Gt("#help").onclick=ca;function aa(){let[i,e]=bs[ee],t=i-yt,n=e-it,s=Math.hypot(t,n);return s<2.55&&-Math.sin(vt)*t-Math.cos(vt)*n>.22*s&&!(ee>=25?[-3,-9,-15]:ee>=22?[]:ee>=19?[-11]:ee>=13?[-2,-18,-26]:[-2,-10]).some(r=>(r-e)*(r-it)<0)}function sn(){ee++,qn(!1,!0),un()}var oi="";function Uu(){Ee("Cuadro auxiliar",`A   Pozo      B   Radio      C   Cl\xEDnica

`+(oi.length?"Rel\xE9s cerrados   "+oi:"J\xFAlia dijo: primero Cl\xEDnica, despu\xE9s Radio y al final el Pozo."),["A","B","C"].map(i=>[i,()=>{oi+=i,"CBA".startsWith(oi)?oi==="CBA"?(oi="",Ee("L\xEDnea abierta",`Por el interfono oyes a J\xFAlia.
\u2014La cinta est\xE1 a la izquierda, al entrar en Radio.

La mujer junto a la cama tiene la boca tapada y las manos a la vista.`,[["Cruzar a Radio",sn]])):Uu():(oi="",yn(78),Ee("Sobrecarga",`J\xFAlia golpea el cristal.
\u2014Primero los enfermos, luego la radio. El pozo al final.`,[["Reintentar",Uu]]))}]).concat([["Salir",un]]))}function Fu(){yt=110,it=-19.2,vt=zt=0,vn(24)}function sp(){yt=110,it=1.35,vt=zt=0,vn(23)}function o1(){if(ee===22)return Ee("Purga   /   El ciempi\xE9s",`La v\xE1lvula cede. Algo se despliega entre los ra\xEDles. Cada una de sus patas lleva un anillo de boda.

La criatura trepa por la pared y cae detr\xE1s de ti.

Avanza recto hasta el cartel verde y pulsa Usar. Si prefieres explorar sin prisa, puedes cruzar sin persecuci\xF3n.`,[["Abrir y correr",sp],["Cruzar sin persecuci\xF3n",Fu]]);if(ee===23)return Ee("Cierre   /   04","Te deslizas bajo la reja y tiras de la palanca. Una pata queda atrapada entre los barrotes. La alianza gira alrededor del hueso."+(ye.ticket==="Pau"?`

Desde el t\xFAnel llega la voz del ni\xF1o. \xABEsa es la que perdi\xF3 mam\xE1\xBB.`:`

En la cara interior del anillo encuentras la fecha de la boda de Miquel. Miras las otras alianzas. Todas llevan la misma fecha.`),[["Soltar la palanca",Fu]]);Ee("Montacargas   /   03:16",`Los gusanos del desag\xFCe se enroscan alrededor del cable de subida. Durante un instante, el indicador del piso marca tu edad.

En el altavoz, J\xFAlia cuenta hacia atr\xE1s. La oyes tragar saliva antes de decir uno.`,[["Abrir en planta 0",()=>{yt=160,it=5,vt=zt=0,vn(25)}]])}function l1(){if(ee===25)return Ee("Planta 0   /   Clausurada",`En la junta de las puertas del montacargas asoma un cable de tela. Tiras de \xE9l. Al otro extremo, en una sala sin luz, alguien arrastra una silla.

\xABA Teresa Vidal, telefonista. 1929 \u2013 1972. Sus compa\xF1eras de noche\xBB.

En la repisa hay un vaso de caf\xE9. La leche acaba de formar una piel tan fina que se rompe cuando soplas.`,[["Seguir el cable",sn]]);if(ee===26)return Ee("Teresa   /   Turno de noche",`\u2014De peque\xF1o te dorm\xEDas debajo de mi mesa. Cada vez que sonaba el timbre me dabas una patada en la espinilla.

Se sube la media. En la piel queda la marca de una suela diminuta.

\u2014He visto tu placa.
\u2014Ya. A las otras les dieron un reloj.

Se aparta un auricular para que escuches. Una mujer est\xE1 pidiendo una ambulancia para su hijo.`,[["Escuchar con Teresa",()=>Ee("Teresa   /   El enlace",`\u2014En el setenta y dos le dije a tu madre que no quedaban l\xEDneas. Ment\xED. Tu padre ten\xEDa una conferencia con Barcelona y yo no me atrev\xED a cortarla.

La mujer del auricular dice tu direcci\xF3n.

\u2014Hoy te toca a ti, Pau. Primero llama a Casa. De all\xED pasa a la Garita. Que te abran la l\xEDnea de Auxilio.

Te escribe las tres palabras en el dorso de la mano.`,[["Ir a Enlaces",sn]])]]);if(ee===27)return na();Ee("Planta 0   /   Salida",ye.rescue===1?`Antes de que se cierren las puertas, oyes a tu madre dar las gracias. De fondo, un ni\xF1o protesta porque le han cortado la manga del pijama.

En el espejo del ascensor, la manga izquierda de tu uniforme se abre desde la mu\xF1eca hasta el hombro.`:`Del auricular cuelga un hilo de saliva. Teresa ha dejado de respirar para que puedas o\xEDr mejor.

Tu padre, en Barcelona, pregunta si todav\xEDa sigue ah\xED la chica de la centralita. Es la primera vez que le oyes llorar.`,[["Volver a Control",rp]])}function na(i=""){let e=["Casa","Garita","Auxilio"],t=ye.links||0;if(t===3){let s=r=>{ye.rescue=r,Ti(),sn()};return Ee("L\xEDnea 0   /   Dos llamadas",`El piloto verde se enciende. Por un o\xEDdo escuchas a tu padre negociar el despido de Teresa. Por el otro, tu madre le cuenta a un m\xE9dico que el ni\xF1o se ha tragado una moneda.

En mitad de la frase el m\xE9dico empieza a repetir la \xFAltima s\xEDlaba. El cable no da para las dos voces.

Teresa te acerca las tijeras.
\u2014Esta vez me quedo contigo.`,[["Cortar la conferencia",()=>s(1)],["Mantener a tu padre",()=>s(2)]])}function n(s){if(s!==t)return yn(75),na("Esa clavija comunica. Conservas los enlaces correctos.");ye.links=t+1,yn(338+t*65),qn(),na()}Ee("Enlaces   /   Mesa 0",`Conecta tres destinos en el orden que te dio Teresa.

`+(t?e.slice(0,t).join(" \u2192 "):"Ning\xFAn cable conectado")+"   \xB7   "+t+` de 3

`+i,[...[2,0,1].filter(s=>s>=t).map(s=>[e[s],()=>n(s)]),["Pista",()=>na("Conecta ahora \xAB"+e[t]+"\xBB.")],["Conectar autom\xE1ticamente",()=>{ye.links=3,qn(),na()}],["Volver a la sala",un]])}function rp(){yt=0,it=4.8,vt=zt=0,vn(12)}function c1(){if(ee===19)return Ee("And\xE9n 2   /   Sin parada","El ascensor se abre al aire libre. Te llega el olor de la lana mojada. La m\xE1quina te devuelve un billete todav\xEDa caliente."+Rl(10,"En el canto se lee \xABFreno de emergencia\xBB. Te han cobrado el retraso en a\xF1os.","Los dos billetes est\xE1n grapados. Al separarlos queda un agujero justo donde deber\xEDa ir el apellido.")+`

En la v\xEDa alguien silba la canci\xF3n que tu padre tarareaba antes del derrumbe.`,[["Picar el billete",()=>{Ti(),sn()}]]);if(ee===20){let i=e=>{ye.ticket=e,Du(2,()=>{sn(),Ti()})};return Ee("Ferran   /   Interventor",`\u2014Conozco esa mano. Tu padre me la pas\xF3 por la ventanilla para que te subiera al tren. T\xFA te agarraste tan fuerte que tuve que hacer el trayecto entero de pie.

Se quita el guante. Lleva cuatro peque\xF1as medias lunas blancas en la palma.

\u2014Cada noche bajo aqu\xED a buscar al ni\xF1o. Y cada noche me bajas t\xFA, un poco m\xE1s viejo. \xBFA qui\xE9n le doy el asiento?`,[["A Miquel",()=>i("Miquel")],["Al ni\xF1o",()=>i("Pau")]])}Ee("Salida   /   Un viajero",ye.ticket==="Pau"?`El revisor ha desaparecido. A trav\xE9s de los barrotes, un ni\xF1o te ense\xF1a la palma abierta. Acaba de perder un diente.

Cuando el torno gira, notas que te cabe la lengua en el hueco.`:`En el asiento junto a la ventanilla hay un casco amarillo. Una mano limpia el vaho desde dentro y escribe LAIA al rev\xE9s para que puedas leerlo.

Por la megafon\xEDa se oye a Ferran pedirte que sueltes ya la mano.`,[["Bajar a Drenaje",()=>{yt=110,it=5,vt=zt=0,vn(22)}]])}function rr(){if(At)return;if(!aa()){ca();return}let i=Vi.findIndex(e=>e.at===ee);if(ye.full&&i>=0&&ye.entries[i]?.answer===void 0){e1(i);return}if(yn(195),ee>=25){l1();return}if(ee>=22){o1();return}if(ee>=19){c1();return}if(ee>=13){jv();return}switch(ee){case 0:Ee("Registro autom\xE1tico   /   03:17",`VOZ 1   \xBFCu\xE1ntos bajasteis?
T\xDA   Cuatro.
VOZ 1   Vuelve a contar.

La hora del sistema marca las 02:51. Faltan veintis\xE9is minutos para que digas eso.`,[["Buscar a J\xFAlia",sn]]);break;case 1:Ee("J\xFAlia   /   Enfermer\xEDa",`\u2014Me dijiste que lo desenchufara si volv\xEDa a hablar.
\u2014\xBFAl director?
\u2014Al altavoz, Pau.

Te pone una llave en la mano. Sigue sujet\xE1ndote los dedos.
\u2014Ayer me llamaste mam\xE1, Pau. \xBFTe acuerdas de eso?
\u2014El cuadro est\xE1 al fondo a la derecha. Primero Cl\xEDnica, despu\xE9s Radio y al final el Pozo.`,[["Coger la llave",()=>Du(0,sn)]]);break;case 2:Uu();break;case 3:Ee("Casete 05",`En la etiqueta reconoces tu letra.

\xABPara cuando vuelva a preguntar por m\xED.\xBB

Hay un pelo atrapado entre las dos mitades de la carcasa. Todav\xEDa est\xE1 h\xFAmedo.`,[["Llevar al terminal del fondo",sn]]);break;case 4:Ee("Transcripci\xF3n   /   Cara B",`J\xDALIA   Pau, si puedes o\xEDrme, mueve un dedo.

Se oyen tres golpes en metal.

J\xDALIA   Bien. Ahora intenta abrir los ojos. Voy a quitarte las vendas.

Se oye tu voz, muy cerca del micro. \xABJ\xFAlia, si abre los ojos, \xBFqu\xE9 hacemos conmigo?\xBB`,[["Volver a la cama",sn]]);break;case 5:Ee("Pulsera de ingreso",`PAU SERRA   /   T\xC9CNICO DE RADIO

El hombre de la cama te sujeta por la mu\xF1eca. Sientes tus propios dedos apretando desde el otro lado.

J\xFAlia ha dejado una nota en la mesilla. \xABSi vuelves a o\xEDrte en la cinta, no contestes. La \xFAltima vez os despertasteis los dos\xBB.`,[["Soltar la mano",sn]]);break;case 6:Ee("II   /   El parte de bajas",`El ascensor est\xE1 abierto. Alguien ha pegado una foto al bot\xF3n de la planta inferior.

En la foto, J\xFAlia y t\xFA sopl\xE1is las velas de una tarta. Llevas el uniforme de un hombre al que enterraste en abril.

Al dorso, la fecha de ma\xF1ana. Al cerrarse las puertas descubres una segunda foto pegada a la primera. En esa, J\xFAlia sopla sola.`,[["Bajar a Bombas",()=>{yt=20,it=4.8,vt=zt=0,sn()}]]);break;case 7:Ee("Miquel   /   Bombas",`\u2014\xBFTodav\xEDa te hace eso de los dedos?

Al levantar la mano, Miquel descubre una alianza atada a la mu\xF1eca con un cordel.

\u2014Cada vez que te pregunta cu\xE1ntos somos, le ense\xF1as cuatro. Entonces me toca bajar. Hoy me gustar\xEDa cenar con vosotros.`,[["Preguntar por la alianza",()=>Ee("Miquel",`\u2014Mi mujer me la mand\xF3 por el montacargas. Aqu\xED abajo se me hinchan las manos.

\xBBBusca el parte del d\xEDa del derrumbe en el archivo. Tengo que ense\xF1arle a la mutua que estaba fichado. Si no, a ella no le queda nada.`,[["Buscar el parte",()=>Du(1,sn)]])]]);break;case 8:Ee("Archivo   /   9 de abril",`Dos hojas unidas por un clip oxidado.

06:15   Entra el relevo. Cuatro firmas.
06:20   Miquel baja a recoger una llave.
06:24   Se hunde la galer\xEDa.

En el margen, de tu pu\xF1o y letra, \xABBorrar los nueve minutos. Que parezca que lleg\xF3 tarde\xBB.`,[["Memorizar las horas",()=>Ee("9 de abril   /   06:09","Una fotograf\xEDa cae de la carpeta. En la imagen duermes sobre una litera, con el uniforme de Miquel. El papel est\xE1 tibio.",[["Entrar en el recuerdo",Xv]])]]);break;case 9:ap();break;case 10:Ee("III   /   La prueba",`El ge\xF3fono repite la voz de tu padre, el director.

\u2014Pau, si reconocemos que lo mand\xE9 bajar, nos cierran esto. Firma t\xFA por m\xED.

La aguja abre una l\xEDnea en el papel. Del altavoz sale el ruido de una cuchara golpeando un plato. Miquel sigue esperando la cena.`,[["Emitir el parte original",()=>Of(!0)],["Borrar a Miquel del turno",()=>Of(!1)]]);break;case 11:Ee("Bombas   /   03:16",rn?`Miquel sostiene el resguardo de la transmisi\xF3n. Lo pliega en cuatro y te lo guarda en el bolsillo.

\u2014Gu\xE1rdalo t\xFA. Yo siempre me dejo los papeles en el mono y luego van a la lavadora.`:`En el suelo hay una alianza. El cordel sigue tenso, suspendido en el aire a la altura de una mu\xF1eca.

Una voz al otro lado de la puerta pregunta qui\xE9n se queda a cenar.`,[[ye.full?"Abrir el ascensor":"Subir a Control",()=>{if(!ye.full)return rp();yt=70,it=6,vt=zt=0,vn(19)}]]);break;case 12:Ee("03:17   /   Llamada entrante",`\u2014\xBFCu\xE1ntos bajasteis?

J\xFAlia te mira desde el reflejo del monitor. Levanta cuatro dedos. En la cama, al fondo, un hombre levanta uno m\xE1s.

En el auricular, Laia coge aire. Te espera.`+(ye.rescue===1?`

En la palma de tu mano hay una moneda h\xFAmeda. Al fondo de la l\xEDnea Teresa le dice a tu madre que ya puedes respirar.`:ye.rescue===2?`

Tu padre sigue en la otra l\xEDnea. De pronto se oye un clic. \xABAhora, Pau\xBB, susurra Teresa. \xABEsta parte tambi\xE9n queda grabada\xBB.`:""),[["Cuatro",()=>Ru(0)],["Cinco",()=>Ru(1)],["Colgar",()=>Ru(2)]])}}function Of(i){rn=+i,yn(i?720:80),sn()}function ap(){Ee("Magnet\xF3fono   /   Recuperaci\xF3n","La cinta se detuvo al derrumbarse la galer\xEDa. Retrocede hasta el instante en que Miquel baj\xF3 por la llave.",[2,4,9].map(i=>["\u2212"+i+" min",()=>i===4?Ee("06:20   /   Canal restaurado",`\u2014Miquel, baja a por la del doce.
\u2014Ya voy, se\xF1or Serra.

Tu padre tararea mientras espera. La grabaci\xF3n sigue en el ge\xF3fono del pozo.`,[["Ir al pozo",sn]]):Ee("06:"+String(24-i),"Solo se oye el motor. La cinta termina a las 06:24. Miquel baj\xF3 a las 06:20.",[["Rebobinar",ap]])]))}function Ru(i){Jf(),ye.finished=!0,qn(),yn(54),Ee(["I   /   Alta m\xE9dica","II   /   Relevo","III   /   L\xEDnea muerta"][i],[`Abres los ojos. J\xFAlia te retira la venda.
\u2014Esta vez has vuelto entero.

En Control alguien sigue pulsando las teclas con tus dedos.`,"El ascensor baja por primera vez en seis meses. Dentro hay cinco camillas. En todas las pulseras pone Pau Serra.",`El tel\xE9fono deja de sonar. Durante un minuto solo oyes la respiraci\xF3n de J\xFAlia.

Entonces empieza a sonar dentro de tu pecho.`][i]+(rn?[`

En la mesilla tienes una citaci\xF3n judicial. Tu padre ha pedido que declares primero.`,`

En el bolsillo de la quinta camilla encuentras un resguardo doblado en cuatro. Esta vez figura su nombre.`,`

En la superficie, una impresora despierta en una oficina vac\xEDa. La viuda de Miquel tendr\xE1 su copia.`][i]:`

En abril del a\xF1o siguiente, la viuda recibe una carta. Seg\xFAn la empresa, Miquel nunca trabaj\xF3 aqu\xED.`)+`

FIN   /   `+li(),[...ye.full?[["Despu\xE9s del turno",Kf]]:[],["Repetir decisi\xF3n",op],["Men\xFA",ui]])}function op(){un(),rr()}Gt("#flash").onclick=()=>kt=!kt;Gt("#bag").onclick=ys;Gt("#pause").onclick=ql;Gt("#use").onclick=rr;onkeydown=i=>{i.repeat||At||(_s[i.code]=1,i.code==="KeyG"&&Xl(),i.code==="KeyH"&&ca(),i.code==="KeyE"&&rr(),i.code==="KeyF"&&(kt=!kt),i.code==="KeyI"&&ys(),["KeyP","Escape"].includes(i.code)&&ql())};onkeyup=i=>_s[i.code]=0;onblur=()=>{_s={},ql()};document.querySelectorAll("span").forEach((i,e)=>{let t=["KeyW","KeyA","KeyS","KeyD"][e];i.onpointerdown=n=>{i.setPointerCapture(n.pointerId),_s[t]=1},i.onlostpointercapture=()=>_s[t]=0});var ir;Si.domElement.onpointerdown=i=>{if(i.pointerType==="mouse"){Si.domElement.requestPointerLock?.()?.catch(()=>{});return}Si.domElement.setPointerCapture(i.pointerId),ir=[i.clientX,i.clientY]};Si.domElement.onlostpointercapture=()=>ir=null;onpointermove=i=>{At||(document.pointerLockElement?(vt-=i.movementX*.003*Gi(),zt-=i.movementY*.003*Gi()*_l()):ir&&Si.domElement.hasPointerCapture(i.pointerId)&&(vt-=(i.clientX-ir[0])*.007*Gi(),zt-=(i.clientY-ir[1])*.005*Gi()*_l(),ir=[i.clientX,i.clientY]))};function Ou(i,e){if(ee>=25){let s=i-160;return Math.abs(s)<1.76&&e<6.45&&e>-20.2&&![-3,-9,-15].some(r=>Math.abs(r-e)<.47&&Math.abs(s)>.66)&&!(s<-.52&&Math.abs(e)<.62)&&!(s>1.45&&Math.abs(e+6)<2.13)&&!(ee<=27&&Math.hypot(s-1.37,e+6)<.62)&&!(s<-.17&&Math.abs(e+12)<1.03)&&!(s>1.22&&Math.abs(e+12)<2.64)&&!(Math.abs(s-.9)<.52&&Math.abs(e+19.35)<.52)}if(ee>=22){let s=i-110;return Math.abs(s)<1.22&&(ee===24?e<-18.65&&e>-24.86:e<5.6&&e>-16.8&&!(s<-.8&&Math.abs(e)<.65))}if(ee>=19){let s=i-70;return Math.abs(s)<2&&e<6.45&&e>-18.35&&!(Math.abs(e+11)<.52&&Math.abs(s)>.83)&&!(s<-1.02&&[0,-5,-16].some(r=>Math.abs(e-r)<1.55))&&!(ee!==21&&Math.hypot(s-1.3,e+8)<.58)&&!(Math.abs(s)<.94&&e<-16.66)}if(ee>=13){let s=ee===13?-1.5:ee===14?-9.5:ee===15?-17.5:ee===16?-25.5:-30.98,r=e<-26?2.16:e<-18?1.32:e<-10?.98:e<-2?.76:1.32;return e>s&&e<(ee>=16?-10.54:5.54)&&Math.abs(i-40)<r&&![-2,-10,-18,-26].some(a=>Math.abs(a-e)<.42&&Math.abs(i-40)>.69)}let t=ee>=7&&ee<=11,n=Math.abs(i-(t?20:0));return n<(t?1.88:2.65)&&e<5.6&&e>-17.6&&![-2,-10].some(s=>Math.abs(s-e)<.42&&n>(t?.84:.63))&&!(ee<5&&Math.abs(i+1.52)<.54&&Math.abs(e+4.75)<.5)&&!Bl.some(([s,r,a,o])=>!(ee===11&&!rn&&s===21.54&&r===1.1)&&Math.abs(s-i)<a&&Math.abs(r-e)<o)}var Bf=0,zf=[],Al=0;function lp(i){Jf();let e=Math.min(.06,(i-Bf)/1e3),t=i*.001;Bf=i;let n=Array.from(navigator.getGamepads?.()||[]).find(c=>c?.connected),s=n?.buttons.map(c=>c.pressed)||[],r=c=>s[c]&&!zf[c],a=c=>uf(n,c);if(At){let c=Array.from(Tt.querySelectorAll("button")),u=r(13)||r(15)?1:r(12)||r(14)?-1:0;u&&c[(c.indexOf(document.activeElement)+u+c.length)%c.length]?.focus(),r(0)&&(document.activeElement?.matches("main button")?document.activeElement:c[0])?.click()}else r(4)?Xl():r(5)?ca():r(9)?ql():r(2)?kt=!kt:r(3)?ys():r(0)&&rr();if(zf=s,!At){let c=y=>_s[y]?1:0;vt+=e*2.35*(c("ArrowLeft")-c("ArrowRight")-a(2)*Gi()),zt=cl.clamp(zt-e*a(3)*1.6*_l()*Gi(),-1.23,1.23);let u=c("KeyW")+c("ArrowUp")-c("KeyS")-c("ArrowDown")-a(1),m=c("KeyD")-c("KeyA")+a(0),d=e*2.55/Math.max(1,Math.hypot(u,m)),f=yt+(Math.cos(vt)*m-Math.sin(vt)*u)*d,h=it-(Math.cos(vt)*u+Math.sin(vt)*m)*d;Ou(f,it)&&(yt=f),Ou(yt,h)&&(it=h),(u||m)&&(Al+=e*10,Al>6.28&&(Al=0,yn(73))),a1(e,n),Gt("#use").style.opacity=aa()?"1":".35"}Cv.intensity=6+3*Math.sin(t*4),Pl.position.set(yt>10?20:0,.16*Math.sin(.53*t),0),El[2].color.set(ee===5?7461326:16724501),El[2].intensity=ee===5?5+1.6*Math.sin(t*2.3):9+Math.sin(t*7),El[4].intensity=ee>=3?7:0,rt.position.set(yt,1.54+.022*Math.sin(Al),it),rt.rotation.set(zt,vt,0,"YXZ"),kv(ye,ee,e,At,yt,it,vt,(c,u,m,d)=>{xn&&!Wi&&_f(xn,gs,c,u,m,d)},Zt,Math.max(0,(performance.now()-Vl)/1e3),!!wt.still)&&(Ti(),Ee("Bajo la pasarela","Una pata te rodea el tobillo. Al abrir los ojos vuelves a tener la mano sobre la v\xE1lvula. Conservas tus decisiones y tus objetos.",[["Reintentar",()=>{ye={...ye},sp()}],["Cruzar sin persecuci\xF3n",Fu]])),Kv(t),Jv(t),Xu.update(e,ee,it,vt,At,ye,rn,yn);let l=Bv(ye,ee,At,e);Ll.dataset.memory!==l&&(Ll.dataset.memory=l),Gt("#bag").classList.toggle("unread",!!ye.seen&&Object.keys(ye.seen).some(c=>ye.trust?.[c]===void 0)),Iu.position.copy(rt.position),Si.render(Ye,rt),requestAnimationFrame(lp)}ui();requestAnimationFrame(lp);"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{navigator.onLine||bi("Modo sin conexi\xF3n")}).catch(()=>bi("Modo sin conexi\xF3n no disponible en este navegador."));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
