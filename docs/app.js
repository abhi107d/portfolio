var Yp=Object.defineProperty;var Xp=(i,e,t)=>e in i?Yp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var jn=(i,e,t)=>Xp(i,typeof e!="symbol"?e+"":e,t);var ju=0,th=1,$u=2;var Ar=1,ef=2,no=3,$i=0,On=1,Nt=2,mr=0,io=1,Yn=2,nh=3,ih=4,Xc=5;var vs=100,tf=101,nf=102,sf=103,rf=104,of=200,la=201,af=202,cf=203,sh=204,rh=205,lf=206,hf=207,uf=208,ff=209,df=210,pf=211,Af=212,mf=213,gf=214,dc=0,pc=1,Ac=2,kr=3,mc=4,gc=5,xc=6,wc=7,Kc=0,xf=1,wf=2,es=0,oh=1,ah=2,ch=3,lh=4,hh=5,uh=6,fh=7;var dh=300,gr=301,so=302,qc=303,Jc=304,$n=1e3,Xi=1001,yc=1002,pn=1003,yf=1004;var ha=1005;var bn=1006,Zc=1007;var mi=1008;var ai=1009,ph=1010,Ah=1011,ro=1012,jc=1013,gi=1014,bi=1015,Bn=1016,$c=1017,el=1018,xr=1020,mh=35902,ua=35899,gh=1021,fa=1022,Li=1023,ws=1026,bs=1027,tl=1028,nl=1029,Ui=1030,il=1031;var sl=1033,da=33776,pa=33777,Aa=33778,ma=33779,rl=35840,ol=35841,al=35842,cl=35843,ll=36196,hl=37492,ul=37496,fl=37488,dl=37489,ga=37490,pl=37491,Al=37808,ml=37809,gl=37810,xl=37811,wl=37812,yl=37813,El=37814,Ml=37815,vl=37816,bl=37817,Sl=37818,_l=37819,Bl=37820,Tl=37821,Cl=36492,Rl=36494,Il=36495,Dl=36283,Pl=36284,xa=36285,Fl=36286;var Ho=2300,Ec=2301,uc=2302,Q0=2303,z0=2400,V0=2401,W0=2402;var Ef=3200;var wa=0,Mf=1,Ni="",sn="srgb",lr="srgb-linear",Oo="linear",Ot="srgb";var fc=7680;var vf=519,bf=512,Sf=513,_f=514,xh=515,Bf=516,Tf=517,wh=518,yh=519,Cf=35044;var Eh="300 es",vi=2e3,Qr=2001;function Kp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=Go("canvas");return i.style.display="block",i}var gu={},zr=null;function Mh(...i){let e="THREE."+i.shift();zr?zr("log",e,...i):console.log(e,...i)}function If(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=If(i);let e="THREE."+i.shift();if(zr)zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=If(i);let e="THREE."+i.shift();if(zr)zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cr(...i){let e=i.join(" ");e in gu||(gu[e]=!0,ft(...i))}function Df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pf={[dc]:dc,[Ac]:xc,[mc]:mc,[kr]:gc,[pc]:pc,[xc]:Ac,[wc]:wc,[gc]:kr},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var g0=Math.PI/180,ko=180/Math.PI;function oo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function Jp(i,e){return(i%e+e)%e}function x0(i,e,t){return(1-t)*i+t*e}function Ff(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zp(i,e){if(e.constructor===Float32Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jp(i,e){if(e.constructor===Float32Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ch=class Ch{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var ve=Ch,rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||c!==u||l!==d||h!==p){let A=c*u+l*d+h*p+f*x;A<0&&(u=-u,d=-d,p=-p,x=-x,A=-A);let g=1-a;if(A<.9995){let m=Math.acos(A),E=Math.sin(m);g=Math.sin(g*m)/E,a=Math.sin(a*m)/E,c=c*g+u*a,l=l*g+d*a,h=h*g+p*a,f=f*g+x*a}else{c=c*g+u*a,l=l*g+d*a,h=h*g+p*a,f=f*g+x*a;let m=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=m,l*=m,h*=m,f*=m}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-a*d,e[t+2]=l*p+h*d+a*u-c*f,e[t+3]=h*p-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rh=class Rh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return w0.copy(this).projectOnVector(e),this.sub(w0)}reflect(e){return this.sub(w0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rh.prototype.isVector3=!0;var H=Rh,w0=new H,xu=new rn,Ih=class Ih{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],A=s[3],g=s[6],m=s[1],E=s[4],w=s[7],_=s[2],S=s[5],y=s[8];return r[0]=o*x+a*m+c*_,r[3]=o*A+a*E+c*S,r[6]=o*g+a*w+c*y,r[1]=l*x+h*m+f*_,r[4]=l*A+h*E+f*S,r[7]=l*g+h*w+f*y,r[2]=u*x+d*m+p*_,r[5]=u*A+d*E+p*S,r[8]=u*g+d*w+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(y0.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(y0.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(y0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;var At=Ih,y0=new At,wu=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $p(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:Oo,toXYZ:wu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:wu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var Rt=$p();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,Mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Go("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xs(t[n]/255)*255):t[n]=xs(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eA=0,Vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eA++}),this.uuid=oo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(E0(s[o].image)):r.push(E0(s[o]))}else r=E0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function E0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var tA=0,M0=new H,ei=class i extends qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=bn,o=mi,a=Li,c=ai,l=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tA++}),this.uuid=oo(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(M0).x}get height(){return this.source.getSize(M0).y}get depth(){return this.source.getSize(M0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=dh;ei.DEFAULT_ANISOTROPY=1;var Dh=class Dh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],x=c[2],A=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-A)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+A)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,w=(d+1)/2,_=(g+1)/2,S=(h+u)/4,y=(f+x)/4,b=(p+A)/4;return E>w&&E>_?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=y/n):w>_?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=b/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=y/r,s=b/r),this.set(n,s,r,t),this}let m=Math.sqrt((A-p)*(A-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(m)<.001&&(m=1),this.x=(A-p)/m,this.y=(f-x)/m,this.z=(u-h)/m,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dh.prototype.isVector4=!0;var Jt=Dh,vc=class extends qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qo=class extends ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yc=class Yc{constructor(e,t,n,s,r,o,a,c,l,h,f,u,d,p,x,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,d,p,x,A)}set(e,t,n,s,r,o,a,c,l,h,f,u,d,p,x,A){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,p=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,x=l*f;t[0]=u+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,x=l*f;t[0]=u-x*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,p=a*h,x=a*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nA,e,iA)}lookAt(e,t,n){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Ds.crossVectors(n,fi),Ds.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Ds.crossVectors(n,fi)),Ds.normalize(),Ga.crossVectors(fi,Ds),s[0]=Ds.x,s[4]=Ga.x,s[8]=fi.x,s[1]=Ds.y,s[5]=Ga.y,s[9]=fi.y,s[2]=Ds.z,s[6]=Ga.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],A=n[10],g=n[14],m=n[3],E=n[7],w=n[11],_=n[15],S=s[0],y=s[4],b=s[8],L=s[12],B=s[1],R=s[5],C=s[9],Q=s[13],F=s[2],K=s[6],X=s[10],Y=s[14],Ae=s[3],j=s[7],fe=s[11],ue=s[15];return r[0]=o*S+a*B+c*F+l*Ae,r[4]=o*y+a*R+c*K+l*j,r[8]=o*b+a*C+c*X+l*fe,r[12]=o*L+a*Q+c*Y+l*ue,r[1]=h*S+f*B+u*F+d*Ae,r[5]=h*y+f*R+u*K+d*j,r[9]=h*b+f*C+u*X+d*fe,r[13]=h*L+f*Q+u*Y+d*ue,r[2]=p*S+x*B+A*F+g*Ae,r[6]=p*y+x*R+A*K+g*j,r[10]=p*b+x*C+A*X+g*fe,r[14]=p*L+x*Q+A*Y+g*ue,r[3]=m*S+E*B+w*F+_*Ae,r[7]=m*y+E*R+w*K+_*j,r[11]=m*b+E*C+w*X+_*fe,r[15]=m*L+E*Q+w*Y+_*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],A=e[11],g=e[15],m=c*d-l*u,E=a*d-l*f,w=a*u-c*f,_=o*d-l*h,S=o*u-c*h,y=o*f-a*h;return t*(x*m-A*E+g*w)-n*(p*m-A*_+g*S)+s*(p*E-x*_+g*y)-r*(p*w-x*S+A*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],A=e[14],g=e[15],m=t*a-n*o,E=t*c-s*o,w=t*l-r*o,_=n*c-s*a,S=n*l-r*a,y=s*l-r*c,b=h*x-f*p,L=h*A-u*p,B=h*g-d*p,R=f*A-u*x,C=f*g-d*x,Q=u*g-d*A,F=m*Q-E*C+w*R+_*B-S*L+y*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/F;return e[0]=(a*Q-c*C+l*R)*K,e[1]=(s*C-n*Q-r*R)*K,e[2]=(x*y-A*S+g*_)*K,e[3]=(u*S-f*y-d*_)*K,e[4]=(c*B-o*Q-l*L)*K,e[5]=(t*Q-s*B+r*L)*K,e[6]=(A*w-p*y-g*E)*K,e[7]=(h*y-u*w+d*E)*K,e[8]=(o*C-a*B+l*b)*K,e[9]=(n*B-t*C-r*b)*K,e[10]=(p*S-x*w+g*m)*K,e[11]=(f*w-h*S-d*m)*K,e[12]=(a*L-o*R-c*b)*K,e[13]=(t*R-n*L+s*b)*K,e[14]=(x*E-p*_-A*m)*K,e[15]=(h*_-f*E+u*m)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,p=r*f,x=o*h,A=o*f,g=a*f,m=c*l,E=c*h,w=c*f,_=n.x,S=n.y,y=n.z;return s[0]=(1-(x+g))*_,s[1]=(d+w)*_,s[2]=(p-E)*_,s[3]=0,s[4]=(d-w)*S,s[5]=(1-(u+g))*S,s[6]=(A+m)*S,s[7]=0,s[8]=(p+E)*y,s[9]=(A-m)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Br.set(s[0],s[1],s[2]).length(),a=Br.set(s[4],s[5],s[6]).length(),c=Br.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let l=1/o,h=1/a,f=1/c;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=f,Ci.elements[9]*=f,Ci.elements[10]*=f,t.setFromRotationMatrix(Ci),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=vi,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===vi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vi,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===vi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Yc.prototype.isMatrix4=!0;var dt=Yc,Br=new H,Ci=new dt,nA=new H(0,0,0),iA=new H(1,1,1),Ds=new H,Ga=new H,fi=new H,Eu=new dt,Mu=new rn,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sA=0,vu=new H,Tr=new rn,ds=new dt,ka=new H,Co=new H,rA=new H,oA=new rn,bu=new H(1,0,0),Su=new H(0,1,0),_u=new H(0,0,1),Bu={type:"added"},aA={type:"removed"},Cr={type:"childadded",child:null},v0={type:"childremoved",child:null},Yt=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sA++}),this.uuid=oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Sn,n=new rn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new At}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Co,ka,this.up):ds.lookAt(ka,Co,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(ds),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bu),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(aA),v0.child=e,this.dispatchEvent(v0),v0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bu),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,rA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,oA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new H(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cA={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let A=t.getJointPose(x,n),g=this._getHandJoint(l,x);A!==null&&(g.matrix.fromArray(A.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=A.radius),g.visible=A!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cA)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function b0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=Jp(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=b0(o,r,e+1/3),this.g=b0(o,r,e),this.b=b0(o,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Rt.workingToColorSpace(Vn.copy(this),e),Math.round(Mt(Vn.r*255,0,255))*65536+Math.round(Mt(Vn.g*255,0,255))*256+Math.round(Mt(Vn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=sn){Rt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ps),this.setHSL(Ps.h+e,Ps.s+t,Ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ps),e.getHSL(Qa);let n=x0(Ps.h,Qa.h,t),s=x0(Ps.s,Qa.s,t),r=x0(Ps.l,Qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Ye;Ye.NAMES=Lf;var hr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_n=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ri=new H,ps=new H,S0=new H,As=new H,Rr=new H,Ir=new H,Tu=new H,_0=new H,B0=new H,T0=new H,C0=new Jt,R0=new Jt,I0=new Jt,Ns=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ri.subVectors(s,t),ps.subVectors(n,t),S0.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(ps),c=Ri.dot(S0),l=ps.dot(ps),h=ps.dot(S0),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,As)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,As.x),c.addScaledVector(o,As.y),c.addScaledVector(a,As.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return C0.setScalar(0),R0.setScalar(0),I0.setScalar(0),C0.fromBufferAttribute(e,t),R0.fromBufferAttribute(e,n),I0.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(C0,r.x),o.addScaledVector(R0,r.y),o.addScaledVector(I0,r.z),o}static isFrontFacing(e,t,n,s){return Ri.subVectors(n,t),ps.subVectors(e,t),Ri.cross(ps).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Ri.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,n),Ir.subVectors(r,n),_0.subVectors(e,n);let c=Rr.dot(_0),l=Ir.dot(_0);if(c<=0&&l<=0)return t.copy(n);B0.subVectors(e,s);let h=Rr.dot(B0),f=Ir.dot(B0);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Rr,o);T0.subVectors(e,r);let d=Rr.dot(T0),p=Ir.dot(T0);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ir,a);let A=h*p-d*f;if(A<=0&&f-h>=0&&d-p>=0)return Tu.subVectors(r,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Tu,a);let g=1/(A+x+u);return o=x*g,a=u*g,t.copy(n).addScaledVector(Rr,o).addScaledVector(Ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ji=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),Va.subVectors(this.max,Ro),Dr.subVectors(e.a,Ro),Pr.subVectors(e.b,Ro),Fr.subVectors(e.c,Ro),Fs.subVectors(Pr,Dr),Ls.subVectors(Fr,Pr),sr.subVectors(Dr,Fr);let t=[0,-Fs.z,Fs.y,0,-Ls.z,Ls.y,0,-sr.z,sr.y,Fs.z,0,-Fs.x,Ls.z,0,-Ls.x,sr.z,0,-sr.x,-Fs.y,Fs.x,0,-Ls.y,Ls.x,0,-sr.y,sr.x,0];return!D0(t,Dr,Pr,Fr,Va)||(t=[1,0,0,0,1,0,0,0,1],!D0(t,Dr,Pr,Fr,Va))?!1:(Wa.crossVectors(Fs,Ls),t=[Wa.x,Wa.y,Wa.z],D0(t,Dr,Pr,Fr,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new H,new H,new H,new H,new H,new H,new H,new H],Ii=new H,za=new Ji,Dr=new H,Pr=new H,Fr=new H,Fs=new H,Ls=new H,sr=new H,Ro=new H,Va=new H,Wa=new H,rr=new H;function D0(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rr.fromArray(i,r);let a=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),c=e.dot(rr),l=t.dot(rr),h=n.dot(rr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wn=new H,Ya=new ve,lA=0,qt=class extends qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cf,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jp(e,this.array)}};var zo=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vo=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},hA=new Ji,Io=new H,P0=new H,ys=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hA.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(P0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(P0)),this.expandByPoint(Io.copy(e.center).sub(P0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uA=0,Mi=new dt,F0=new Yt,Lr=new H,di=new Ji,Do=new Ji,Dn=new H,wt=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uA++}),this.uuid=oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?Vo:zo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new At().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return F0.lookAt(e),F0.updateMatrix(),this.applyMatrix4(F0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(di.min,Do.min),di.expandByPoint(Dn),Dn.addVectors(di.max,Do.max),di.expandByPoint(Dn)):(di.expandByPoint(Do.min),di.expandByPoint(Do.max))}di.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Dn.fromBufferAttribute(a,l),c&&(Lr.fromBufferAttribute(e,l),Dn.add(Lr)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new H,c[L]=new H;let h=new H,f=new H,u=new H,d=new ve,p=new ve,x=new ve,A=new H,g=new H;function m(L,B,R){l[L]=l[B]=l[R]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,B),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,B),x.fromBufferAttribute(r,R),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(A.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(C),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(C),a[L].add(A),a[B].add(A),a[R].add(A),c[L].add(g),c[B].add(g),c[R].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,B=E.length;L<B;++L){let R=E[L],C=R.start,Q=R.count;for(let F=C,K=C+Q;F<K;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let w=new H,_=new H,S=new H,y=new H;function b(L){S.fromBufferAttribute(s,L),y.copy(S);let B=a[L];w.copy(B),w.sub(S.multiplyScalar(S.dot(B))).normalize(),_.crossVectors(y,B);let C=_.dot(c[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,C)}for(let L=0,B=n.count;L<B;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,f=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),A=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,A),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,A),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(A,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let x=0,A=c.length;x<A;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new qt(u,h,f)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var L0=new H,fA=new H,dA=new At,Pn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=L0.subVectors(n,t).cross(fA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(L0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dA.getNormalMatrix(e),s=this.coplanarPoint(L0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pA=0,Zi=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pA++}),this.uuid=oo(),this.name="",this.type="Material",this.blending=io,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fc,this.stencilZFail=fc,this.stencilZPass=fc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gs=new H,U0=new H,Xa=new H,Ka=new H,Xr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){U0.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(U0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xa),a=Ka.dot(this.direction),c=-Ka.dot(Xa),l=Ka.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*c-a,u=o*a-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(U0).addScaledVector(Xa,u),d}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,A=t.z-o.z,g=n.x-o.x,m=n.y-o.y,E=n.z-o.z,w=Math.abs(c),_=Math.abs(l),S=Math.abs(h),y,b,L,B,R,C,Q,F,K,X,Y,Ae;if(w>=_&&w>=S?(L=c,C=f,K=p,Ae=g,c>=0?(y=l,b=h,B=u,R=d,Q=x,F=A,X=m,Y=E):(y=h,b=l,B=d,R=u,Q=A,F=x,X=E,Y=m)):_>=S?(L=l,C=u,K=x,Ae=m,l>=0?(y=h,b=c,B=d,R=f,Q=A,F=p,X=E,Y=g):(y=c,b=h,B=f,R=d,Q=p,F=A,X=g,Y=E)):(L=h,C=d,K=A,Ae=E,h>=0?(y=c,b=l,B=f,R=u,Q=p,F=x,X=g,Y=m):(y=l,b=c,B=u,R=f,Q=x,F=p,X=m,Y=g)),L===0)return null;let j=y/L,fe=b/L,ue=1/L,Ue=B-j*C,He=R-fe*C,le=Q-j*K,Te=F-fe*K,Le=X-j*Ae,ze=Y-fe*Ae,Pe=Le*Te-ze*le,Ne=Ue*ze-He*Le,ee=le*He-Te*Ue;if(s){if(Pe<0||Ne<0||ee<0)return null}else if((Pe<0||Ne<0||ee<0)&&(Pe>0||Ne>0||ee>0))return null;let Z=Pe+Ne+ee;if(Z===0)return null;let Me=ue*(Pe*C+Ne*K+ee*Ae);return(Z>0?Me<0:Me>0)?null:this.at(Me/Z,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cu=new dt,or=new Xr,qa=new ys,Ru=new H,Ja=new H,Za=new H,ja=new H,N0=new H,$a=new H,Iu=new H,ec=new H,st=class extends Yt{constructor(e=new wt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(N0.fromBufferAttribute(f,e),o?$a.addScaledVector(N0,h):$a.addScaledVector(N0.sub(t),h))}t.add($a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),or.copy(e.ray).recast(e.near),!(qa.containsPoint(or.origin)===!1&&(or.intersectSphere(qa,Ru)===null||or.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),or.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let A=u[p],g=o[A.materialIndex],m=Math.max(A.start,d.start),E=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let w=m,_=E;w<_;w+=3){let S=a.getX(w),y=a.getX(w+1),b=a.getX(w+2);s=tc(this,g,e,n,l,h,f,S,y,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let A=p,g=x;A<g;A+=3){let m=a.getX(A),E=a.getX(A+1),w=a.getX(A+2);s=tc(this,o,e,n,l,h,f,m,E,w),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let A=u[p],g=o[A.materialIndex],m=Math.max(A.start,d.start),E=Math.min(c.count,Math.min(A.start+A.count,d.start+d.count));for(let w=m,_=E;w<_;w+=3){let S=w,y=w+1,b=w+2;s=tc(this,g,e,n,l,h,f,S,y,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let A=p,g=x;A<g;A+=3){let m=A,E=A+1,w=A+2;s=tc(this,o,e,n,l,h,f,m,E,w),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}}};function AA(i,e,t,n,s,r,o,a){let c;if(e.side===On?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===$i,a),c===null)return null;ec.copy(a),ec.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ec);return l<t.near||l>t.far?null:{distance:l,point:ec.clone(),object:i}}function tc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ja),i.getVertexPosition(c,Za),i.getVertexPosition(l,ja);let h=AA(i,e,t,n,Ja,Za,ja,Iu);if(h){let f=new H;Ns.getBarycoord(Iu,Ja,Za,ja,f),s&&(h.uv=Ns.getInterpolatedAttribute(s,a,c,l,f,new ve)),r&&(h.uv1=Ns.getInterpolatedAttribute(r,a,c,l,f,new ve)),o&&(h.normal=Ns.getInterpolatedAttribute(o,a,c,l,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new H,materialIndex:0};Ns.getNormal(Ja,Za,ja,u.normal),h.face=u,h.barycoord=f}return h}var Es=class extends ei{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pn,h=pn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new dt,Du=new dt,nc=[],Pu=new Ji,mA=new dt,Po=new st,Fo=new ys,An=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mA)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Pu.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Fo.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),Du.multiplyMatrices(n,Ur),Po.matrixWorld=Du,Po.raycast(e,nc);for(let o=0,a=nc.length;o<a;o++){let c=nc[o];c.instanceId=r,c.object=this,t.push(c)}nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,tl,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new ys,gA=new ve(.5,.5),ic=new H,Hs=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],A=r[10],g=r[11],m=r[12],E=r[13],w=r[14],_=r[15];if(s[0].setComponents(l-o,d-h,g-p,_-m).normalize(),s[1].setComponents(l+o,d+h,g+p,_+m).normalize(),s[2].setComponents(l+a,d+f,g+x,_+E).normalize(),s[3].setComponents(l-a,d-f,g-x,_-E).normalize(),n)s[4].setComponents(c,u,A,w).normalize(),s[5].setComponents(l-c,d-u,g-A,_-w).normalize();else if(s[4].setComponents(l-c,d-u,g-A,_-w).normalize(),t===vi)s[5].setComponents(l+c,d+u,g+A,_+w).normalize();else if(t===Qr)s[5].setComponents(c,u,A,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){ar.center.set(0,0,0);let t=gA.distanceTo(e.center);return ar.radius=.7071067811865476+t,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ic.x=s.normal.x>0?e.max.x:e.min.x,ic.y=s.normal.y>0?e.max.y:e.min.y,ic.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new dt,Sc=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(Fu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _c=class extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lu=new dt,Y0=new Xr,sc=new ys,rc=new H,Wo=class extends Yt{constructor(e=new wt,t=new _c){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,e.ray.intersectsSphere(sc)===!1)return;Lu.copy(s).invert(),Y0.copy(e.ray).applyMatrix4(Lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=u,x=d;p<x;p++){let A=l.getX(p);rc.fromBufferAttribute(f,A),Uu(rc,A,c,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,x=d;p<x;p++)rc.fromBufferAttribute(f,p),Uu(rc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uu(i,e,t,n,s,r,o){let a=Y0.distanceSqToPoint(i);if(a<t){let c=new H;Y0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends ei{constructor(e=[],t=gr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ms=class extends ei{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends ei{constructor(e,t,n=gi,s,r,o,a=pn,c=pn,l,h=ws,f=1){if(h!==ws&&h!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xo=class extends Di{constructor(e,t=gi,n=gr,s,r,o=pn,a=pn,c,l=ws){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ko=class extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},It=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(f,2));function p(x,A,g,m,E,w,_,S,y,b,L){let B=w/y,R=_/b,C=w/2,Q=_/2,F=S/2,K=y+1,X=b+1,Y=0,Ae=0,j=new H;for(let fe=0;fe<X;fe++){let ue=fe*R-Q;for(let Ue=0;Ue<K;Ue++){let He=Ue*B-C;j[x]=He*m,j[A]=ue*E,j[g]=F,l.push(j.x,j.y,j.z),j[x]=0,j[A]=0,j[g]=S>0?1:-1,h.push(j.x,j.y,j.z),f.push(Ue/y),f.push(1-fe/b),Y+=1}}for(let fe=0;fe<b;fe++)for(let ue=0;ue<y;ue++){let Ue=u+ue+K*fe,He=u+ue+K*(fe+1),le=u+(ue+1)+K*(fe+1),Te=u+(ue+1)+K*fe;c.push(Ue,He,Te),c.push(He,le,Te),Ae+=6}a.addGroup(d,Ae,L),d+=Ae,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qo=class i extends wt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,x=s+1,A=new H,g=new H;for(let m=0;m<=p;m++){let E=0,w=0,_=0,S=0;if(m<=n){let L=m/n,B=L*Math.PI/2;w=-h-e*Math.cos(B),_=e*Math.sin(B),S=-e*Math.cos(B),E=L*f}else if(m<=n+r){let L=(m-n)/r;w=-h+L*t,_=e,S=0,E=f+L*u}else{let L=(m-n-r)/n,B=L*Math.PI/2;w=h+e*Math.sin(B),_=e*Math.cos(B),S=e*Math.sin(B),E=f+u+L*f}let y=Math.max(0,Math.min(1,E/d)),b=0;m===0?b=.5/s:m===p&&(b=-.5/s);for(let L=0;L<=s;L++){let B=L/s,R=B*Math.PI*2,C=Math.sin(R),Q=Math.cos(R);g.x=-_*Q,g.y=w,g.z=_*C,a.push(g.x,g.y,g.z),A.set(-_*Q,S,_*C),A.normalize(),c.push(A.x,A.y,A.z),l.push(B+b,y)}if(m>0){let L=(m-1)*x;for(let B=0;B<s;B++){let R=L+B,C=L+B+1,Q=m*x+B,F=m*x+B+1;o.push(R,C,Q),o.push(C,F,Q)}}}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Nn=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new H,h=new ve;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Hn=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],A=n/2,g=0;m(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2));function m(){let w=new H,_=new H,S=0,y=(t-e)/n;for(let b=0;b<=r;b++){let L=[],B=b/r,R=B*(t-e)+e;for(let C=0;C<=s;C++){let Q=C/s,F=Q*c+a,K=Math.sin(F),X=Math.cos(F);_.x=R*K,_.y=-B*n+A,_.z=R*X,f.push(_.x,_.y,_.z),w.set(K,y,X).normalize(),u.push(w.x,w.y,w.z),d.push(Q,1-B),L.push(p++)}x.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let B=x[L][b],R=x[L+1][b],C=x[L+1][b+1],Q=x[L][b+1];(e>0||L!==0)&&(h.push(B,R,Q),S+=3),(t>0||L!==r-1)&&(h.push(R,C,Q),S+=3)}l.addGroup(g,S,0),g+=S}function E(w){let _=p,S=new ve,y=new H,b=0,L=w===!0?e:t,B=w===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,A*B,0),u.push(0,B,0),d.push(.5,.5),p++;let R=p;for(let C=0;C<=s;C++){let F=C/s*c+a,K=Math.cos(F),X=Math.sin(F);y.x=L*X,y.y=A*B,y.z=L*K,f.push(y.x,y.y,y.z),u.push(0,B,0),S.x=K*.5+.5,S.y=X*.5*B+.5,d.push(S.x,S.y),p++}for(let C=0;C<s;C++){let Q=_+C,F=R+C;w===!0?h.push(F,F+1,Q):h.push(F+1,F,Q),b+=3}l.addGroup(g,b,w===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class i extends Hn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bc=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(m){let E=new H,w=new H,_=new H;for(let S=0;S<t.length;S+=3)d(t[S+0],E),d(t[S+1],w),d(t[S+2],_),c(E,w,_,m)}function c(m,E,w,_){let S=_+1,y=[];for(let b=0;b<=S;b++){y[b]=[];let L=m.clone().lerp(w,b/S),B=E.clone().lerp(w,b/S),R=S-b;for(let C=0;C<=R;C++)C===0&&b===S?y[b][C]=L:y[b][C]=L.clone().lerp(B,C/R)}for(let b=0;b<S;b++)for(let L=0;L<2*(S-b)-1;L++){let B=Math.floor(L/2);L%2===0?(u(y[b][B+1]),u(y[b+1][B]),u(y[b][B])):(u(y[b][B+1]),u(y[b+1][B+1]),u(y[b+1][B]))}}function l(m){let E=new H;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(m),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function h(){let m=new H;for(let E=0;E<r.length;E+=3){m.x=r[E+0],m.y=r[E+1],m.z=r[E+2];let w=A(m)/2/Math.PI+.5,_=g(m)/Math.PI+.5;o.push(w,1-_)}p(),f()}function f(){for(let m=0;m<o.length;m+=6){let E=o[m+0],w=o[m+2],_=o[m+4],S=Math.max(E,w,_),y=Math.min(E,w,_);S>.9&&y<.1&&(E<.2&&(o[m+0]+=1),w<.2&&(o[m+2]+=1),_<.2&&(o[m+4]+=1))}}function u(m){r.push(m.x,m.y,m.z)}function d(m,E){let w=m*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function p(){let m=new H,E=new H,w=new H,_=new H,S=new ve,y=new ve,b=new ve;for(let L=0,B=0;L<r.length;L+=9,B+=6){m.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),w.set(r[L+6],r[L+7],r[L+8]),S.set(o[B+0],o[B+1]),y.set(o[B+2],o[B+3]),b.set(o[B+4],o[B+5]),_.copy(m).add(E).add(w).divideScalar(3);let R=A(_);x(S,B+0,m,R),x(y,B+2,E,R),x(b,B+4,w,R)}}function x(m,E,w,_){_<0&&m.x===1&&(o[E]=m.x-1),w.x===0&&w.z===0&&(o[E]=_/2/Math.PI+.5)}function A(m){return Math.atan2(m.z,-m.x)}function g(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ve:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new dt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qr=class extends pi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends qr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Nu=new H,Hu=new H,H0=new bh,O0=new bh,G0=new bh,fr=class extends pi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Hu.subVectors(s[0],s[1]).add(s[0]),l=Hu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),A=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),A<1e-4&&(A=x),H0.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,x,A),O0.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,x,A),G0.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,x,A)}else this.curveType==="catmullrom"&&(H0.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),O0.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),G0.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(H0.calc(c),O0.calc(c),G0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ou(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function xA(i,e){let t=1-i;return t*t*e}function wA(i,e){return 2*(1-i)*i*e}function yA(i,e){return i*i*e}function Uo(i,e,t,n){return xA(i,e)+wA(i,t)+yA(i,n)}function EA(i,e){let t=1-i;return t*t*t*e}function MA(i,e){let t=1-i;return 3*t*t*i*e}function vA(i,e){return 3*(1-i)*i*i*e}function bA(i,e){return i*i*i*e}function No(i,e,t,n,s){return EA(i,e)+MA(i,t)+vA(i,n)+bA(i,s)}var Jo=class extends pi{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jr=class extends pi{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends pi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends pi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends pi{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends pi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y),Uo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ou(a,c.x,l.x,h.x,f.x),Ou(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Rc=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:fr,CubicBezierCurve:Jo,CubicBezierCurve3:Jr,EllipseCurve:qr,LineCurve:Zo,LineCurve3:Cc,QuadraticBezierCurve:jo,QuadraticBezierCurve3:$o,SplineCurve:ea}),Ic=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},dn=class extends Ic{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zo(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new jo(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Jo(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new qr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ft=class extends dn{constructor(e){super(e),this.uuid=oo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dn().fromJSON(s))}return this}};function SA(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Uf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=RA(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,f=c;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return ta(r,o,t,a,c,l,0),o}function Uf(i,e,t,n,s){let r;if(s===kA(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Gu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Gu(o/n|0,i[o],i[o+1],r);return r&&Zr(r,r.next)&&(ia(r),r=r.next),r}function dr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||un(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ta(i,e,t,n,s,r,o){if(!i)return;!o&&r&&LA(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?BA(i,n,s,r):_A(i)){e.push(c.i,i.i,l.i),ia(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=TA(dr(i),e),ta(i,e,t,n,s,r,2)):o===2&&CA(i,e,t,n,s,r):ta(dr(i),e,t,n,s,r,1);break}}}function _A(i){let e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Lo(s,a,r,c,o,l,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function BA(i,e,t,n){let s=i.prev,r=i,o=i.next;if(un(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,c,l),p=Math.min(h,f,u),x=Math.max(a,c,l),A=Math.max(h,f,u),g=X0(d,p,e,t,n),m=X0(x,A,e,t,n),E=i.prevZ,w=i.nextZ;for(;E&&E.z>=g&&w&&w.z<=m;){if(E.x>=d&&E.x<=x&&E.y>=p&&E.y<=A&&E!==s&&E!==o&&Lo(a,h,c,f,l,u,E.x,E.y)&&un(E.prev,E,E.next)>=0||(E=E.prevZ,w.x>=d&&w.x<=x&&w.y>=p&&w.y<=A&&w!==s&&w!==o&&Lo(a,h,c,f,l,u,w.x,w.y)&&un(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=x&&E.y>=p&&E.y<=A&&E!==s&&E!==o&&Lo(a,h,c,f,l,u,E.x,E.y)&&un(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;w&&w.z<=m;){if(w.x>=d&&w.x<=x&&w.y>=p&&w.y<=A&&w!==s&&w!==o&&Lo(a,h,c,f,l,u,w.x,w.y)&&un(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function TA(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Zr(n,s)&&Hf(n,t,t.next,s)&&na(n,s)&&na(s,n)&&(e.push(n.i,t.i,s.i),ia(t),ia(t.next),t=i=s),t=t.next}while(t!==i);return dr(t)}function CA(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&HA(o,a)){let c=Of(o,a);o=dr(o,o.next),c=dr(c,c.next),ta(o,e,t,n,s,r,0),ta(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function RA(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Uf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(NA(l))}s.sort(IA);for(let r=0;r<s.length;r++)t=DA(s[r],t);return t}function IA(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function DA(i,e){let t=PA(i,e);if(!t)return e;let n=Of(t,i);return dr(n,n.next),dr(t,t.next)}function PA(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Zr(i,t))return t;do{if(Zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Nf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);na(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&FA(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function FA(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function LA(i,e,t,n){let s=i;do s.z===0&&(s.z=X0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,UA(s)}function UA(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function X0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function NA(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Lo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Nf(i,e,t,n,s,r,o,a)}function HA(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!OA(i,e)&&(na(i,e)&&na(e,i)&&GA(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||Zr(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zr(i,e){return i.x===e.x&&i.y===e.y}function Hf(i,e,t,n){let s=ac(un(i,e,t)),r=ac(un(i,e,n)),o=ac(un(t,n,i)),a=ac(un(t,n,e));return!!(s!==r&&o!==a||s===0&&oc(i,t,e)||r===0&&oc(i,n,e)||o===0&&oc(t,i,n)||a===0&&oc(t,e,n))}function oc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ac(i){return i>0?1:i<0?-1:0}function OA(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Hf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function na(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function GA(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Of(i,e){let t=K0(i.i,i.x,i.y),n=K0(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gu(i,e,t,n){let s=K0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function K0(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kA(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var q0=class{static triangulate(e,t,n=2){return SA(e,t,n)}},Ki=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ku(e),Qu(n,e);let o=e.length;t.forEach(ku);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Qu(n,t[c]);let a=q0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ku(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var mn=class i extends wt{constructor(e=new Ft([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:QA,E,w=!1,_,S,y,b;if(g){E=g.getSpacedPoints(h),w=!0,u=!1;let N=g.isCatmullRomCurve3?g.closed:!1;_=g.computeFrenetFrames(h,N),S=new H,y=new H,b=new H}u||(A=0,d=0,p=0,x=0);let L=a.extractPoints(l),B=L.shape,R=L.holes;if(!Ki.isClockWise(B)){B=B.reverse();for(let N=0,oe=R.length;N<oe;N++){let ae=R[N];Ki.isClockWise(ae)&&(R[N]=ae.reverse())}}function Q(N){let ae=10000000000000001e-36,me=N[0];for(let q=1;q<=N.length;q++){let _e=q%N.length,ge=N[_e],he=ge.x-me.x,G=ge.y-me.y,W=he*he+G*G,U=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(me.x),Math.abs(me.y)),Qe=ae*U*U;if(W<=Qe){N.splice(_e,1),q--;continue}me=ge}}Q(B),R.forEach(Q);let F=R.length,K=B;for(let N=0;N<F;N++){let oe=R[N];B=B.concat(oe)}function X(N,oe,ae){return oe||pt("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(oe,ae)}let Y=B.length;function Ae(N,oe,ae){let me,q,_e,ge=N.x-oe.x,he=N.y-oe.y,G=ae.x-N.x,W=ae.y-N.y,U=ge*ge+he*he,Qe=ge*W-he*G;if(Math.abs(Qe)>Number.EPSILON){let Xe=Math.sqrt(U),et=Math.sqrt(G*G+W*W),we=oe.x-he/Xe,mt=oe.y+ge/Xe,Ze=ae.x-W/et,Je=ae.y+G/et,M=((Ze-we)*W-(Je-mt)*G)/(ge*W-he*G);me=we+ge*M-N.x,q=mt+he*M-N.y;let v=me*me+q*q;if(v<=2)return new ve(me,q);_e=Math.sqrt(v/2)}else{let Xe=!1;ge>Number.EPSILON?G>Number.EPSILON&&(Xe=!0):ge<-Number.EPSILON?G<-Number.EPSILON&&(Xe=!0):Math.sign(he)===Math.sign(W)&&(Xe=!0),Xe?(me=-he,q=ge,_e=Math.sqrt(U)):(me=ge,q=he,_e=Math.sqrt(U/2))}return new ve(me/_e,q/_e)}let j=[];for(let N=0,oe=K.length,ae=oe-1,me=N+1;N<oe;N++,ae++,me++)ae===oe&&(ae=0),me===oe&&(me=0),j[N]=Ae(K[N],K[ae],K[me]);let fe=[],ue,Ue=j.concat();for(let N=0,oe=F;N<oe;N++){let ae=R[N];ue=[];for(let me=0,q=ae.length,_e=q-1,ge=me+1;me<q;me++,_e++,ge++)_e===q&&(_e=0),ge===q&&(ge=0),ue[me]=Ae(ae[me],ae[_e],ae[ge]);fe.push(ue),Ue=Ue.concat(ue)}let He;if(A===0)He=Ki.triangulateShape(K,R);else{let N=[],oe=[];for(let ae=0;ae<A;ae++){let me=ae/A,q=d*Math.cos(me*Math.PI/2),_e=p*Math.sin(me*Math.PI/2)+x;for(let ge=0,he=K.length;ge<he;ge++){let G=X(K[ge],j[ge],_e);Ne(G.x,G.y,-q),me===0&&N.push(G)}for(let ge=0,he=F;ge<he;ge++){let G=R[ge];ue=fe[ge];let W=[];for(let U=0,Qe=G.length;U<Qe;U++){let Xe=X(G[U],ue[U],_e);Ne(Xe.x,Xe.y,-q),me===0&&W.push(Xe)}me===0&&oe.push(W)}}He=Ki.triangulateShape(N,oe)}let le=He.length,Te=p+x;for(let N=0;N<Y;N++){let oe=u?X(B[N],Ue[N],Te):B[N];w?(y.copy(_.normals[0]).multiplyScalar(oe.x),S.copy(_.binormals[0]).multiplyScalar(oe.y),b.copy(E[0]).add(y).add(S),Ne(b.x,b.y,b.z)):Ne(oe.x,oe.y,0)}for(let N=1;N<=h;N++)for(let oe=0;oe<Y;oe++){let ae=u?X(B[oe],Ue[oe],Te):B[oe];w?(y.copy(_.normals[N]).multiplyScalar(ae.x),S.copy(_.binormals[N]).multiplyScalar(ae.y),b.copy(E[N]).add(y).add(S),Ne(b.x,b.y,b.z)):Ne(ae.x,ae.y,f/h*N)}for(let N=A-1;N>=0;N--){let oe=N/A,ae=d*Math.cos(oe*Math.PI/2),me=p*Math.sin(oe*Math.PI/2)+x;for(let q=0,_e=K.length;q<_e;q++){let ge=X(K[q],j[q],me);Ne(ge.x,ge.y,f+ae)}for(let q=0,_e=R.length;q<_e;q++){let ge=R[q];ue=fe[q];for(let he=0,G=ge.length;he<G;he++){let W=X(ge[he],ue[he],me);w?Ne(W.x,W.y+E[h-1].y,E[h-1].x+ae):Ne(W.x,W.y,f+ae)}}}Le(),ze();function Le(){let N=s.length/3;if(u){let oe=0,ae=Y*oe;for(let me=0;me<le;me++){let q=He[me];ee(q[2]+ae,q[1]+ae,q[0]+ae)}oe=h+A*2,ae=Y*oe;for(let me=0;me<le;me++){let q=He[me];ee(q[0]+ae,q[1]+ae,q[2]+ae)}}else{for(let oe=0;oe<le;oe++){let ae=He[oe];ee(ae[2],ae[1],ae[0])}for(let oe=0;oe<le;oe++){let ae=He[oe];ee(ae[0]+Y*h,ae[1]+Y*h,ae[2]+Y*h)}}n.addGroup(N,s.length/3-N,0)}function ze(){let N=s.length/3,oe=0;Pe(K,oe),oe+=K.length;for(let ae=0,me=R.length;ae<me;ae++){let q=R[ae];Pe(q,oe),oe+=q.length}n.addGroup(N,s.length/3-N,1)}function Pe(N,oe){let ae=N.length;for(;--ae>=0;){let me=ae,q=ae-1;q<0&&(q=N.length-1);for(let _e=0,ge=h+A*2;_e<ge;_e++){let he=Y*_e,G=Y*(_e+1),W=oe+me+he,U=oe+q+he,Qe=oe+q+G,Xe=oe+me+G;Z(W,U,Qe,Xe)}}}function Ne(N,oe,ae){c.push(N),c.push(oe),c.push(ae)}function ee(N,oe,ae){Me(N),Me(oe),Me(ae);let me=s.length/3,q=m.generateTopUV(n,s,me-3,me-2,me-1);xe(q[0]),xe(q[1]),xe(q[2])}function Z(N,oe,ae,me){Me(N),Me(oe),Me(me),Me(oe),Me(ae),Me(me);let q=s.length/3,_e=m.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);xe(_e[0]),xe(_e[1]),xe(_e[3]),xe(_e[1]),xe(_e[2]),xe(_e[3])}function Me(N){s.push(c[N*3+0]),s.push(c[N*3+1]),s.push(c[N*3+2])}function xe(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zA(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Rc[s.type]().fromJSON(s)),new i(n,e.options)}},QA={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ve(r,o),new ve(a,c),new ve(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],A=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ve(o,1-c),new ve(l,1-f),new ve(u,1-p),new ve(x,1-g)]:[new ve(a,1-c),new ve(h,1-f),new ve(d,1-p),new ve(A,1-g)]}};function zA(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Os=class i extends wt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Mt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new H,u=new ve,d=new H,p=new H,x=new H,A=0,g=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:A=e[m+1].x-e[m].x,g=e[m+1].y-e[m].y,d.x=g*1,d.y=-A,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:A=e[m+1].x-e[m].x,g=e[m+1].y-e[m].y,d.x=g*1,d.y=-A,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let m=0;m<=t;m++){let E=n+m*h*s,w=Math.sin(E),_=Math.cos(E);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*w,f.y=e[S].y,f.z=e[S].x*_,o.push(f.x,f.y,f.z),u.x=m/t,u.y=S/(e.length-1),a.push(u.x,u.y);let y=c[3*S+0]*w,b=c[3*S+1],L=c[3*S+0]*_;l.push(y,b,L)}}for(let m=0;m<t;m++)for(let E=0;E<e.length-1;E++){let w=E+m*e.length,_=w,S=w+e.length,y=w+e.length+1,b=w+1;r.push(_,S,b),r.push(y,b,S)}this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},sa=class i extends Bc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_t=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],p=[],x=[],A=[];for(let g=0;g<h;g++){let m=g*u-o;for(let E=0;E<l;E++){let w=E*f-r;p.push(w,-m,0),x.push(0,0,1),A.push(E/a),A.push(1-g/c)}}for(let g=0;g<c;g++)for(let m=0;m<a;m++){let E=m+l*g,w=m+l*(g+1),_=m+1+l*(g+1),S=m+1+l*g;d.push(E,w,S),d.push(w,_,S)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Pi=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=e,u=(t-e)/s,d=new H,p=new ve;for(let x=0;x<=s;x++){for(let A=0;A<=n;A++){let g=r+A/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){let A=x*(n+1);for(let g=0;g<n;g++){let m=g+A,E=m,w=m+n+1,_=m+n+2,S=m+1;a.push(E,w,S),a.push(w,_,S)}}this.setIndex(a),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ji=class i extends wt{constructor(e=new Ft([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(o,2));function l(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Ki.isClockWise(d)===!1&&(d=d.reverse());for(let A=0,g=p.length;A<g;A++){let m=p[A];Ki.isClockWise(m)===!0&&(p[A]=m.reverse())}let x=Ki.triangulateShape(d,p);for(let A=0,g=p.length;A<g;A++){let m=p[A];d=d.concat(m)}for(let A=0,g=d.length;A<g;A++){let m=d[A];s.push(m.x,m.y,0),r.push(0,0,1),o.push(m.x,m.y)}for(let A=0,g=x.length;A<g;A++){let m=x[A],E=m[0]+f,w=m[1]+f,_=m[2]+f;n.push(E,w,_),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return VA(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function VA(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var on=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new H,u=new H,d=[],p=[],x=[],A=[];for(let g=0;g<=n;g++){let m=[],E=g/n,w=o+E*a,_=e*Math.cos(w),S=Math.sqrt(e*e-_*_),y=0;g===0&&o===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let L=b/t,B=s+L*r;f.x=-S*Math.cos(B),f.y=_,f.z=S*Math.sin(B),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),A.push(L+y,1-E),m.push(l++)}h.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){let E=h[g][m+1],w=h[g][m],_=h[g+1][m],S=h[g+1][m+1];(g!==0||o>0)&&d.push(E,w,S),(g!==n-1||c<Math.PI)&&d.push(w,_,S)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jr=class i extends wt{constructor(e=new $o(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new ve,h=new H,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2));function x(){for(let E=0;E<t;E++)A(E);A(r===!1?t:0),m(),g()}function A(E){h=e.getPointAt(E/t,h);let w=o.normals[E],_=o.binormals[E];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,b=Math.sin(y),L=-Math.cos(y);c.x=L*w.x+b*_.x,c.y=L*w.y+b*_.y,c.z=L*w.z+b*_.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=t;E++)for(let w=1;w<=s;w++){let _=(s+1)*(E-1)+(w-1),S=(s+1)*E+(w-1),y=(s+1)*E+w,b=(s+1)*(E-1)+w;p.push(_,S,b),p.push(S,y,b)}}function m(){for(let E=0;E<=t;E++)for(let w=0;w<=s;w++)l.x=E/t,l.y=w/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zu(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=wr(i[t]);for(let s in n)e[s]=n[s]}return e}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function WA(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Gf={clone:wr,merge:Xn},YA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YA,this.fragmentShader=XA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=WA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new At().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dc=class extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gt=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $r=class extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Kc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pc=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fc=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lc=class extends Gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:z0,endingEnd:z0}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case V0:r=e,a=2*t-n;break;case W0:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case V0:o=e,c=2*n-t;break;case W0:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,A=x*p,g=-u*A+2*u*x-u*p,m=(1+u)*A+(-1.5-2*u)*x+(-.5+u)*p+1,E=(-1-d)*A+(1.5+d)*x+.5*p,w=d*A-d*x;for(let _=0;_!==a;++_)r[_]=g*o[h+_]+m*o[l+_]+E*o[c+_]+w*o[f+_];return r}},Uc=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Nc=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hc=class extends Gs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),x=1-p;for(let A=0;A!==a;++A)r[A]=o[l+A]*x+o[c+A]*p;return r}let u=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[l+p],A=o[c+p],g=d*u+p*2,m=f[g],E=f[g+1],w=e*u+p*2,_=h[w],S=h[w+1],y=qA(n,t,m,_,s);r[p]=kf(y,x,E,S,A)}return r}};function kf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function KA(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qA(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=kf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=KA(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),cc(e.settings)&&(n.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ho:t=this.InterpolantFactoryMethodDiscrete;break;case Ec:t=this.InterpolantFactoryMethodLinear;break;case uc:t=this.InterpolantFactoryMethodSmooth;break;case Q0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return uc;case this.InterpolantFactoryMethodBezier:return Q0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;cc(this.settings)&&(Vu(this.settings.inTangents,e),Vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;cc(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){pt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){pt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&qp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){pt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,cc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Ec;var ks=class extends Ai{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ho;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Oc.prototype.ValueTypeName="color";var Gc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Gc.prototype.ValueTypeName="number";var kc=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ra=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends Ai{constructor(e,t,n){super(e,t,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Ho;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Qc.prototype.ValueTypeName="vector";var zc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new zc,Vc=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pr=class extends eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},k0=new dt,Yu=new H,Xu=new H,oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yu),Xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){k0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(k0,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Qr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(k0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lc=new H,hc=new rn,Yi=new H,aa=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lc,hc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,hc,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(lc,hc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,hc,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new H,Ku=new ve,qu=new ve,Kt=class extends aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(g0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(g0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Ku,qu),t.subVectors(qu,Ku)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(g0*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},J0=class extends oa{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ko*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zs=class extends eo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new J0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Fi=class extends aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Z0=class extends oa{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ti=class extends eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Z0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hr=-90,Or=1,to=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Hr,Or,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Hr,Or,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Hr,Or,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Hr,Or,e,t);a.layers=this.layers,this.add(a);let c=new Kt(Hr,Or,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Hr,Or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wc=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",JA=new RegExp("["+_h+"]","g"),Bh="[^"+_h+"]",ZA="[^"+_h.replace("\\.","")+"]",jA=/((?:WC+[\/:])*)/.source.replace("WC",Bh),$A=/(WCOD+)?/.source.replace("WCOD",ZA),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),nm=new RegExp("^"+jA+$A+em+tm+"$"),im=["material","materials","bones","map"],j0=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(JA,"")}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=j0;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eE=new Float32Array(1);var Ju=new dt,ca=class{constructor(e,t,n=0,s=1/0){this.ray=new Xr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ju.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ju),this}intersectObject(e,t=!0,n=[]){return $0(e,this,n,t),n.sort(Zu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$0(e[s],this,n,t);return n.sort(Zu),n}};function Zu(i,e){return i.distance-e.distance}function $0(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)$0(r[o],e,t,!0)}}var Ph=class Ph{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ph.prototype.isMatrix2=!0;var eh=Ph;function Th(i,e,t,n){let s=sm(n);switch(t){case gh:return i*e;case tl:return i*e/s.components*s.byteLength;case nl:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case il:return i*e*2/s.components*s.byteLength;case fa:return i*e*3/s.components*s.byteLength;case Li:return i*e*4/s.components*s.byteLength;case sl:return i*e*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(e,8)/4;case rl:case al:return Math.max(i,8)*Math.max(e,8)/2;case ll:case hl:case fl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case ga:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Rl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xa:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(i){switch(i){case ai:case ph:return{byteLength:1,components:1};case ro:case Ah:case Bn:return{byteLength:2,components:1};case $c:case el:return{byteLength:2,components:4};case gi:case jc:case bi:return{byteLength:4,components:1};case mh:case ua:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fm(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform float backgroundBlurriness;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,yx=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Ix=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Px=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Ux=`#define STANDARD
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
}`,Nx=`#define STANDARD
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
}`,Hx=`#define TOON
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
}`,Ox=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,zx=`uniform vec3 color;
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
}`,Vx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:Am,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:wm,aomap_pars_fragment:ym,batching_pars_vertex:Em,batching_vertex:Mm,begin_vertex:vm,beginnormal_vertex:bm,bsdfs:Sm,iridescence_fragment:_m,bumpmap_pars_fragment:Bm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Im,color_fragment:Dm,color_pars_fragment:Pm,color_pars_vertex:Fm,color_vertex:Lm,common:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Om,emissivemap_fragment:Gm,emissivemap_pars_fragment:km,colorspace_fragment:Qm,colorspace_pars_fragment:zm,envmap_fragment:Vm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Ym,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:sg,envmap_vertex:Km,fog_vertex:qm,fog_pars_vertex:Jm,fog_fragment:Zm,fog_pars_fragment:jm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:eg,lights_lambert_fragment:tg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:cg,lights_physical_fragment:lg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:wg,map_pars_fragment:yg,map_particle_fragment:Eg,map_particle_pars_fragment:Mg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:bg,morphinstance_vertex:Sg,morphcolor_vertex:_g,morphnormal_vertex:Bg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Cg,normal_fragment_begin:Rg,normal_fragment_maps:Ig,normal_pars_fragment:Dg,normal_pars_vertex:Pg,normal_vertex:Fg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Og,opaque_fragment:Gg,packing:kg,premultiplied_alpha_fragment:Qg,project_vertex:zg,dithering_fragment:Vg,dithering_pars_fragment:Wg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:qg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Zg,skinbase_vertex:jg,skinning_pars_vertex:$g,skinning_vertex:ex,skinnormal_vertex:tx,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:sx,tonemapping_pars_fragment:rx,transmission_fragment:ox,transmission_pars_fragment:ax,uv_pars_fragment:cx,uv_pars_vertex:lx,uv_vertex:hx,worldpos_vertex:ux,background_vert:fx,background_frag:dx,backgroundCube_vert:px,backgroundCube_frag:Ax,cube_vert:mx,cube_frag:gx,depth_vert:xx,depth_frag:wx,distance_vert:yx,distance_frag:Ex,equirect_vert:Mx,equirect_frag:vx,linedashed_vert:bx,linedashed_frag:Sx,meshbasic_vert:_x,meshbasic_frag:Bx,meshlambert_vert:Tx,meshlambert_frag:Cx,meshmatcap_vert:Rx,meshmatcap_frag:Ix,meshnormal_vert:Dx,meshnormal_frag:Px,meshphong_vert:Fx,meshphong_frag:Lx,meshphysical_vert:Ux,meshphysical_frag:Nx,meshtoon_vert:Hx,meshtoon_frag:Ox,points_vert:Gx,points_frag:kx,shadow_vert:Qx,shadow_frag:zx,sprite_vert:Vx,sprite_frag:Wx},qe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},ns={basic:{uniforms:Xn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Xn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Xn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Xn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Xn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Xn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Xn([qe.points,qe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Xn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Xn([qe.common,qe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Xn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Xn([qe.sprite,qe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Xn([qe.common,qe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Xn([qe.lights,qe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};ns.physical={uniforms:Xn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Ll={r:0,b:0,g:0},Yx=new dt,ud=new At;ud.set(-1,0,0,0,1,0,0,0,1);function Xx(i,e,t,n,s,r){let o=new Ye(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function d(m){let E=m.isScene===!0?m.background:null;if(E&&E.isTexture){let w=m.backgroundBlurriness>0;E=e.get(E,w)}return E}function p(m){let E=!1,w=d(m);w===null?A(o,a):w&&w.isColor&&(A(w,1),E=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(m,E){let w=d(E);w&&w.isCubeTexture?(l===void 0&&(l=new st(new It(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:wr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(E.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ud),l.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Ot,(h!==w||f!==w.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,u=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new st(new _t(2,2),new fn({name:"BackgroundMaterial",uniforms:wr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,u=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function A(m,E){m.getRGB(Ll,Sh(i)),t.buffers.color.setClear(Ll.r,Ll.g,Ll.b,E,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,E=1){o.set(m),a=E,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,A(o,a)},render:p,addToRenderList:x,dispose:g}}function Kx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(R,C,Q,F,K){let X=!1,Y=f(R,F,Q,C);r!==Y&&(r=Y,l(r.object)),X=d(R,F,Q,K),X&&p(R,F,Q,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,w(R,C,Q,F),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,C,Q,F){let K=F.wireframe===!0,X=n[C.id];X===void 0&&(X={},n[C.id]=X);let Y=R.isInstancedMesh===!0?R.id:0,Ae=X[Y];Ae===void 0&&(Ae={},X[Y]=Ae);let j=Ae[Q.id];j===void 0&&(j={},Ae[Q.id]=j);let fe=j[K];return fe===void 0&&(fe=u(c()),j[K]=fe),fe}function u(R){let C=[],Q=[],F=[];for(let K=0;K<t;K++)C[K]=0,Q[K]=0,F[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:Q,attributeDivisors:F,object:R,attributes:{},index:null}}function d(R,C,Q,F){let K=r.attributes,X=C.attributes,Y=0,Ae=Q.getAttributes();for(let j in Ae)if(Ae[j].location>=0){let ue=K[j],Ue=X[j];if(Ue===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Ue=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Ue=R.instanceColor)),ue===void 0||ue.attribute!==Ue||Ue&&ue.data!==Ue.data)return!0;Y++}return r.attributesNum!==Y||r.index!==F}function p(R,C,Q,F){let K={},X=C.attributes,Y=0,Ae=Q.getAttributes();for(let j in Ae)if(Ae[j].location>=0){let ue=X[j];ue===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(ue=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(ue=R.instanceColor));let Ue={};Ue.attribute=ue,ue&&ue.data&&(Ue.data=ue.data),K[j]=Ue,Y++}r.attributes=K,r.attributesNum=Y,r.index=F}function x(){let R=r.newAttributes;for(let C=0,Q=R.length;C<Q;C++)R[C]=0}function A(R){g(R,0)}function g(R,C){let Q=r.newAttributes,F=r.enabledAttributes,K=r.attributeDivisors;Q[R]=1,F[R]===0&&(i.enableVertexAttribArray(R),F[R]=1),K[R]!==C&&(i.vertexAttribDivisor(R,C),K[R]=C)}function m(){let R=r.newAttributes,C=r.enabledAttributes;for(let Q=0,F=C.length;Q<F;Q++)C[Q]!==R[Q]&&(i.disableVertexAttribArray(Q),C[Q]=0)}function E(R,C,Q,F,K,X,Y){Y===!0?i.vertexAttribIPointer(R,C,Q,K,X):i.vertexAttribPointer(R,C,Q,F,K,X)}function w(R,C,Q,F){x();let K=F.attributes,X=Q.getAttributes(),Y=C.defaultAttributeValues;for(let Ae in X){let j=X[Ae];if(j.location>=0){let fe=K[Ae];if(fe===void 0&&(Ae==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),Ae==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor)),fe!==void 0){let ue=fe.normalized,Ue=fe.itemSize,He=e.get(fe);if(He===void 0)continue;let le=He.buffer,Te=He.type,Le=He.bytesPerElement,ze=Te===i.INT||Te===i.UNSIGNED_INT||fe.gpuType===jc;if(fe.isInterleavedBufferAttribute){let Pe=fe.data,Ne=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,ee=fe.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Z=0;Z<j.locationSize;Z++)g(j.location+Z,Pe.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Z=0;Z<j.locationSize;Z++)A(j.location+Z);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Z=0;Z<j.locationSize;Z++)E(j.location+Z,Ue/j.locationSize,Te,ue,Ne*Le,(ee+Ue/j.locationSize*Z)*Le,ze)}else{if(fe.isInstancedBufferAttribute){for(let Pe=0;Pe<j.locationSize;Pe++)g(j.location+Pe,fe.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Pe=0;Pe<j.locationSize;Pe++)A(j.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Pe=0;Pe<j.locationSize;Pe++)E(j.location+Pe,Ue/j.locationSize,Te,ue,Ue*Le,Ue/j.locationSize*Pe*Le,ze)}}else if(Y!==void 0){let ue=Y[Ae];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(j.location,ue);break;case 3:i.vertexAttrib3fv(j.location,ue);break;case 4:i.vertexAttrib4fv(j.location,ue);break;default:i.vertexAttrib1fv(j.location,ue)}}}}m()}function _(){L();for(let R in n){let C=n[R];for(let Q in C){let F=C[Q];for(let K in F){let X=F[K];for(let Y in X)h(X[Y].object),delete X[Y];delete F[K]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let C=n[R.id];for(let Q in C){let F=C[Q];for(let K in F){let X=F[K];for(let Y in X)h(X[Y].object),delete X[Y];delete F[K]}}delete n[R.id]}function y(R){for(let C in n){let Q=n[C];for(let F in Q){let K=Q[F];if(K[R.id]===void 0)continue;let X=K[R.id];for(let Y in X)h(X[Y].object),delete X[Y];delete K[R.id]}}}function b(R){for(let C in n){let Q=n[C],F=R.isInstancedMesh===!0?R.id:0,K=Q[F];if(K!==void 0){for(let X in K){let Y=K[X];for(let Ae in Y)h(Y[Ae].object),delete Y[Ae];delete K[X]}delete Q[F],Object.keys(Q).length===0&&delete n[C]}}}function L(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:B,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:A,disableUnusedAttributes:m}}function qx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Li&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ai&&y!==bi&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ft("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:A,maxAttributes:g,maxVertexUniforms:m,maxVaryings:E,maxFragmentUniforms:w,maxSamples:_,samples:S}}function Zx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,A=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!A)r?h(null):l();else{let m=r?0:n,E=m*4,w=g.clippingState||null;c.value=w,w=h(p,u,E,d);for(let _=0;_!==E;++_)w[_]=t[_];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,A=null;if(x!==0){if(A=c.value,p!==!0||A===null){let g=d+x*4,m=u.matrixWorldInverse;a.getNormalMatrix(m),(A===null||A.length<g)&&(A=new Float32Array(g));for(let E=0,w=d;E!==x;++E,w+=4)o.copy(f[E]).applyMatrix4(m,a),o.normal.toArray(A,w),A[w+3]=o.constant}c.value=A,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,A}}var Ma=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new It(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:mr});r.uniforms.tEquirect.value=t;let o=new st(s,r),a=t.minFilter;return t.minFilter===mi&&(t.minFilter=bn),new to(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},zf=256,jx=3,$x=20,fd=256,dd=16,e1=3,t1=new H,n1=new Ye,co=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new to(1,10,null),this._boxMesh=new st(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=t1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(n1));let A=new to(n,s,h);return A.position.copy(a),A.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zf,Ff(e))}_fromTexture(e,t){e.mapping===gr||e.mapping===so?this._setSize(e.image.length===0?zf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vf(e,!1,!1),n=Math.log2(e)-jx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===gr||e.mapping===so?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=i1(),this._integrationMaterial=s1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-e1)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(fd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Vf(i,e,t){return new Ma(i,{minFilter:mi,generateMipmaps:e,type:Bn,colorSpace:lr,depthBuffer:t})}function va(i,e,t){return new fn({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:On,blending:mr,depthTest:!1,depthWrite:!1})}function i1(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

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
	`)}function s1(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function r1(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$x}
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
	`)}function Wf(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yf(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qc||d===Jc)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ma(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===qc||d===Jc,x=d===gr||d===so;if(p||x){let A=t.get(u),g=A!==void 0?A.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new co(i)),A=p?n.fromEquirectangular(u,A):n.fromCubemap(u,A),A.texture.pmremVersion=u.pmremVersion,t.set(u,A),A.texture;if(A!==void 0)return A.texture;{let m=u.image;return p&&m&&m.height>0||x&&m&&c(m)?(n===null&&(n=new co(i)),A=p?n.fromEquirectangular(u):n.fromCubemap(u),A.texture.pmremVersion=u.pmremVersion,t.set(u,A),u.addEventListener("dispose",h),A.texture):null}}}return u}function a(u,d){return d===qc?u.mapping=gr:d===Jc&&(u.mapping=so),u}function c(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function l(u){let d=u.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function a1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cr("WebGLRenderer: "+n+" extension not supported."),s}}}function c1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let A in p.attributes)e.remove(p.attributes[A]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let A in x)e.update(x[A],i.ARRAY_BUFFER)}function f(p){let x=p.index,A=p.attributes.position,g=0;if(A===void 0)return;let m=x!==null?x.array.length:A.array.length/3-1,E=A.count>=65535?Vo:zo,w=new E(Math.ceil(m/3)*6,1),_=w.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,L=0;b<m;b+=3){let B=y[b+0],R=y[b+1],C=y[b+2];_[L++]=B,_[L++]=R,_[L++]=R,_[L++]=C,_[L++]=C,_[L++]=B}}else{g=A.version;for(let y=0,b=0;y<m;y+=3){let L=y+0,B=y+1,R=y+2;_[b++]=L,_[b++]=B,_[b++]=B,_[b++]=R,_[b++]=R,_[b++]=L}}w.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,w)}function u(p){let x=r.get(p);if(x){let A=p.index;A!==null&&x.version<A.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function l1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let A=0;A<d;A++)x+=u[A];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function h1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function u1(i,e,t){let n=new WeakMap,s=new Jt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let w=a.attributes.position.count*E,_=1;w>e.maxTextureSize&&(_=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*_*4*f),y=new Qo(S,w,_,f);y.type=bi,y.needsUpdate=!0;let b=E*4;for(let B=0;B<f;B++){let R=A[B],C=g[B],Q=m[B],F=w*_*4*B;for(let K=0;K<R.count;K++){let X=K*b;d===!0&&(s.fromBufferAttribute(R,K),S[F+X+0]=s.x,S[F+X+1]=s.y,S[F+X+2]=s.z,S[F+X+3]=0),p===!0&&(s.fromBufferAttribute(C,K),S[F+X+4]=s.x,S[F+X+5]=s.y,S[F+X+6]=s.z,S[F+X+7]=0),x===!0&&(s.fromBufferAttribute(Q,K),S[F+X+8]=s.x,S[F+X+9]=s.y,S[F+X+10]=s.z,S[F+X+11]=Q.itemSize===4?s.w:1)}}u={count:f,texture:y,size:new ve(w,_)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function f1(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var d1={[oh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function p1(i,e,t,n,s,r){let o=new Wt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new wt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let f=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new st(h,f),d=new Fi(-1,1,1,-1,0,1),p=null,x=null,A=!1,g,m=null,E=[],w=!1;this.setSize=function(_,S){o.setSize(_,S),a!==null&&a.setSize(_,S),c!==null&&c.setSize(_,S);for(let y=0;y<E.length;y++){let b=E[y];b.setSize&&b.setSize(_,S)}},this.setEffects=function(_){E=_,w=E.length>0&&E[0].isRenderPass===!0;let S=o.width,y=o.height;E.length>0&&a===null&&(a=new Wt(S,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new Wt(S,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(L=>L.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Di(S,y),r===!0&&(l.format=bs,l.type=xr)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let L=0;L<E.length;L++){let B=E[L];B.setSize&&B.setSize(S,y),b&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(_,S){if(A||_.toneMapping===es&&E.length===0)return!1;if(m=S,S!==null){let y=S.width,b=S.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return w===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=es,!0},this.hasRenderPass=function(){return w},this.end=function(_,S){_.toneMapping=g,A=!0;let y=o,b=a;for(let L=0;L<E.length;L++){let B=E[L];B.enabled!==!1&&(B.render(_,b,y,S),B.needsSwap!==!1&&(y=b,b=b===a?c:a))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,f.defines={},Rt.getTransfer(p)===Ot&&(f.defines.SRGB_TRANSFER="");let L=d1[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(m),_.render(u,d),m=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var pd=new ei,Ad=new Di(1,1),md=new Xo(1),gd=new Qo,xd=new bc,wd=new Yo,Xf=[],Kf=[],qf=new Float32Array(16),Jf=new Float32Array(9),Zf=new Float32Array(4);function ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nl(i,e){let t=Kf[e];t===void 0&&(t=new Int32Array(e),Kf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function w1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(Tn(t,n))return;Zf.set(n),i.uniformMatrix2fv(this.addr,!1,Zf),Cn(t,n)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(Tn(t,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),Cn(t,n)}}function E1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(Tn(t,n))return;qf.set(n),i.uniformMatrix4fv(this.addr,!1,qf),Cn(t,n)}}function M1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function _1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function Hl(i){return i.version===0&&(i.compareFunction=yh,i.needsUpdate=!0),i}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hl(Ad):r=pd,t.setTexture2D(e||r,s)}function I1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xd,s)}function D1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hl(md):r=wd,t.setTextureCube(e||r,s)}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gd,s)}function F1(i){switch(i){case 5126:return A1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return w1;case 35675:return y1;case 35676:return E1;case 5124:case 35670:return M1;case 35667:case 35671:return v1;case 35668:case 35672:return b1;case 35669:case 35673:return S1;case 5125:return _1;case 36294:return B1;case 36295:return T1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(i,e){i.uniform1fv(this.addr,e)}function U1(i,e){let t=ho(e,this.size,2);i.uniform2fv(this.addr,t)}function N1(i,e){let t=ho(e,this.size,3);i.uniform3fv(this.addr,t)}function H1(i,e){let t=ho(e,this.size,4);i.uniform4fv(this.addr,t)}function O1(i,e){let t=ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G1(i,e){let t=ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function k1(i,e){let t=ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q1(i,e){i.uniform1iv(this.addr,e)}function z1(i,e){i.uniform2iv(this.addr,e)}function V1(i,e){i.uniform3iv(this.addr,e)}function W1(i,e){i.uniform4iv(this.addr,e)}function Y1(i,e){i.uniform1uiv(this.addr,e)}function X1(i,e){i.uniform2uiv(this.addr,e)}function K1(i,e){i.uniform3uiv(this.addr,e)}function q1(i,e){i.uniform4uiv(this.addr,e)}function J1(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Hl(Ad):o=pd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Z1(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xd,r[o])}function j1(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Hl(md):o=wd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function $1(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gd,r[o])}function ew(i){switch(i){case 5126:return L1;case 35664:return U1;case 35665:return N1;case 35666:return H1;case 35674:return O1;case 35675:return G1;case 35676:return k1;case 5124:case 35670:return Q1;case 35667:case 35671:return z1;case 35668:case 35672:return V1;case 35669:case 35673:return W1;case 5125:return Y1;case 36294:return X1;case 36295:return K1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return $1}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}},Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ew(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function jf(i,e){i.seq.push(e),i.map[e.id]=e}function tw(i,e,t){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),o=Fh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){jf(t,l===void 0?new Uh(a,i,e):new Nh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Hh(a),jf(t,f)),t=f}}}var ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);tw(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $f(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var nw=37297,iw=0;function sw(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ed=new At;function rw(i){Rt._getMatrix(ed,Rt.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case Oo:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+sw(i.getShaderSource(e),a)}else return r}function ow(i,e){let t=rw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var aw={[oh]:"Linear",[ah]:"Reinhard",[ch]:"Cineon",[lh]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function cw(i,e){let t=aw[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ul=new H;function lw(){Rt.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function uw(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ea(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(dw,pw)}function pw(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oh(t)}var Aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(Aw,mw)}function mw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var gw={[Ar]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function xw(i){return gw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ww={[so]:"ENVMAP_MODE_REFRACTION"};function yw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ww[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ew={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function Mw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ew[i.combine]||"ENVMAP_BLENDING_NONE"}function vw(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=xw(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yw(t),f=Mw(t),u=hw(t),d=uw(r),p=s.createProgram(),x,A,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),x.length>0&&(x+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),A.length>0&&(A+=`
`)):(x=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),A=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?xt.tonemapping_pars_fragment:"",t.toneMapping!==es?cw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,ow("linearToOutputTexel",t.outputColorSpace),lw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),o=Oh(o),o=nd(o,t),o=id(o,t),a=Oh(a),a=nd(a,t),a=id(a,t),o=sd(o),a=sd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,A=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let m=g+x+o,E=g+A+a,w=$f(s,s.VERTEX_SHADER,m),_=$f(s,s.FRAGMENT_SHADER,E);s.attachShader(p,w),s.attachShader(p,_),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(B){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(w)||"",Q=s.getShaderInfoLog(_)||"",F=R.trim(),K=C.trim(),X=Q.trim(),Y=!0,Ae=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,_);else{let j=td(s,w,"vertex"),fe=td(s,_,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+F+`
`+j+`
`+fe)}else F!==""?ft("WebGLProgram: Program Info Log:",F):(K===""||X==="")&&(Ae=!1);Ae&&(B.diagnostics={runnable:Y,programLog:F,vertexShader:{log:K,prefix:x},fragmentShader:{log:X,prefix:A}})}s.deleteShader(w),s.deleteShader(_),y=new ao(s,p),b=fw(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,nw)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=_,this}var bw=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=bw++,this.code=e,this.usedTimes=0}};function Sw(i){return i===Ui||i===ga||i===xa}function _w(i,e,t,n,s,r){let o=new Wr,a=new Gh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,b,L,B,R,C){let Q=B.fog,F=R.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=e.get(y.envMap||K,X),Ae=u[y.type],j=n.precision;y.precision!==null&&(j=n.getMaxPrecision(y.precision),j!==y.precision&&ft("WebGLProgram.getParameters:",y.precision,"not supported, using",j,"instead."));let fe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ue=fe!==void 0?fe.length:0,Ue=0;F.morphAttributes.position!==void 0&&(Ue=1),F.morphAttributes.normal!==void 0&&(Ue=2),F.morphAttributes.color!==void 0&&(Ue=3);let He,le,Te,Le;if(Ae){let Ve=ns[Ae];He=Ve.vertexShader,le=Ve.fragmentShader}else{He=y.vertexShader,le=y.fragmentShader;let Ve=a.getVertexShaderStage(y),Tt=a.getFragmentShaderStage(y);a.update(y,Ve,Tt),Te=Ve.id,Le=Tt.id}let ze=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ne=R.isInstancedMesh===!0,ee=R.isBatchedMesh===!0,Z=!!y.map,Me=!!y.matcap,xe=!!Y,N=xe&&Y.isPMREMTexture===!0,oe=!!y.aoMap,ae=!!y.lightMap,me=!!y.bumpMap&&y.wireframe===!1,q=!!y.normalMap,_e=!!y.displacementMap,ge=!!y.emissiveMap,he=!!y.metalnessMap,G=!!y.roughnessMap,W=y.anisotropy>0,U=y.clearcoat>0,Qe=y.diffuseRoughness>0,Xe=y.dispersion>0,et=y.retroreflectivity>0,we=y.iridescence>0,mt=y.sheen>0,Ze=y.transmission>0,Je=W&&!!y.anisotropyMap,M=U&&!!y.clearcoatMap,v=U&&!!y.clearcoatNormalMap,O=U&&!!y.clearcoatRoughnessMap,$=Qe&&!!y.diffuseRoughnessMap,J=we&&!!y.iridescenceMap,de=we&&!!y.iridescenceThicknessMap,Ee=mt&&!!y.sheenColorMap,D=mt&&!!y.sheenRoughnessMap,k=!!y.specularMap,V=!!y.specularColorMap,P=!!y.specularIntensityMap,ne=Ze&&!!y.transmissionMap,re=Ze&&!!y.thicknessMap,Ce=!!y.gradientMap,be=!!y.alphaMap,Re=y.alphaTest>0,$e=!!y.alphaHash,rt=!!y.extensions,Ie=es;y.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let je=N?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,lt={shaderID:Ae,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:le,defines:y.defines,customVertexShaderID:Te,customFragmentShaderID:Le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:j,batching:ee,batchingColor:ee&&R._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&R.instanceColor!==null,instancingMorph:Ne&&R.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Z,matcap:Me,envMap:xe,envMapMode:xe&&Y.mapping,envMapPMREM:N,envMapMaxLod:N?je.length-1:null,envMapSize:N?je[0].width:null,aoMap:oe,lightMap:ae,bumpMap:me,normalMap:q,displacementMap:_e,emissiveMap:ge,normalMapObjectSpace:q&&y.normalMapType===Mf,normalMapTangentSpace:q&&y.normalMapType===wa,packedNormalMap:q&&y.normalMapType===wa&&Sw(y.normalMap.format),metalnessMap:he,roughnessMap:G,anisotropy:W,anisotropyMap:Je,clearcoat:U,clearcoatMap:M,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:Qe,diffuseRoughnessMap:$,dispersion:Xe,retroreflection:et,iridescence:we,iridescenceMap:J,iridescenceThicknessMap:de,sheen:mt,sheenColorMap:Ee,sheenRoughnessMap:D,specularMap:k,specularColorMap:V,specularIntensityMap:P,transmission:Ze,transmissionMap:ne,thicknessMap:re,gradientMap:Ce,opaque:y.transparent===!1&&y.blending===io&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:Re,alphaHash:$e,combine:y.combine,mapUv:Z&&d(y.map.channel),aoMapUv:oe&&d(y.aoMap.channel),lightMapUv:ae&&d(y.lightMap.channel),bumpMapUv:me&&d(y.bumpMap.channel),normalMapUv:q&&d(y.normalMap.channel),displacementMapUv:_e&&d(y.displacementMap.channel),emissiveMapUv:ge&&d(y.emissiveMap.channel),metalnessMapUv:he&&d(y.metalnessMap.channel),roughnessMapUv:G&&d(y.roughnessMap.channel),anisotropyMapUv:Je&&d(y.anisotropyMap.channel),clearcoatMapUv:M&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:D&&d(y.sheenRoughnessMap.channel),specularMapUv:k&&d(y.specularMap.channel),specularColorMapUv:V&&d(y.specularColorMap.channel),specularIntensityMapUv:P&&d(y.specularIntensityMap.channel),transmissionMapUv:ne&&d(y.transmissionMap.channel),thicknessMapUv:re&&d(y.thicknessMap.channel),alphaMapUv:be&&d(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(q||W),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(Z||be),fog:!!Q,useFog:y.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&q===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Pe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ue,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Z&&y.map.isVideoTexture===!0&&Rt.getTransfer(y.map.colorSpace)===Ot,decodeVideoTextureEmissive:ge&&y.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(y.emissiveMap.colorSpace)===Ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Nt,flipSided:y.side===On,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:rt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&y.extensions.multiDraw===!0||ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)b.push(L),b.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(A(b,y),g(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function A(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function m(y){let b=u[y.type],L;if(b){let B=ns[b];L=Gf.clone(B.uniforms)}else L=y.uniforms;return L}function E(y,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new vw(i,b,y,s),l.push(L),h.set(b,L)),L}function w(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function _(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:m,acquireProgram:E,releaseProgram:w,releaseShaderCache:_,programs:l,dispose:S}}function Bw(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,x,A,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:A,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.materialVariant=o(u),m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=A,m.group=g),e++,m}function c(u,d,p,x,A,g,m){m.reversedDepth===!0&&(A=-A);let E=a(u,d,p,x,A,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function l(u,d,p,x,A,g){let m=a(u,d,p,x,A,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function h(u,d){t.length>1&&t.sort(u||Tw),n.length>1&&n.sort(d||od),s.length>1&&s.sort(d||od)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Cw(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ad,i.set(n,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ye};break;case"SpotLight":t={position:new H,direction:new H,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Iw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dw=0;function Pw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fw(i){let e=new Rw,t=Iw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new dt,o=new dt;function a(l){let h=0,f=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,p=0,x=0,A=0,g=0,m=0,E=0,w=0,_=0,S=0,y=0,b=0,L=0,B=0;l.sort(Pw);for(let C=0,Q=l.length;C<Q;C++){let F=l[C],K=F.color,X=F.intensity,Y=F.distance,Ae=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ui?Ae=F.shadow.map.texture:Ae=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=K.r*X,f+=K.g*X,u+=K.b*X;else if(F.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(F.sh.coefficients[j],X);B++}else if(F.isSunLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let fe=F.shadow,ue=t.get(F);ue.shadowIntensity=fe.intensity,ue.shadowBias=fe.bias,ue.shadowNormalBias=fe.normalBias,ue.shadowRadius=fe.radius,ue.shadowMapSize.copy(fe.mapSize).multiply(fe.getFrameExtents()),n.sunShadow[p]=ue,n.sunShadowMap[p]=Ae;let Ue=fe.getViewportCount();for(let He=0;He<Ue;He++)n.sunShadowMatrix[x+He]=fe.getMatrix(He),n.sunShadowCascade[x+He]=fe._cascadeData[He];x+=Ue,p++}n.sun[d]=j,d++}else if(F.isDirectionalLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let fe=F.shadow,ue=t.get(F);ue.shadowIntensity=fe.intensity,ue.shadowBias=fe.bias,ue.shadowNormalBias=fe.normalBias,ue.shadowRadius=fe.radius,ue.shadowMapSize=fe.mapSize,n.directionalShadow[A]=ue,n.directionalShadowMap[A]=Ae,n.directionalShadowMatrix[A]=F.shadow.matrix,_++}n.directional[A]=j,A++}else if(F.isSpotLight){let j=e.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(K).multiplyScalar(X),j.distance=Y,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,n.spot[m]=j;let fe=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,fe.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[m]=fe.matrix,F.castShadow){let ue=t.get(F);ue.shadowIntensity=fe.intensity,ue.shadowBias=fe.bias,ue.shadowNormalBias=fe.normalBias,ue.shadowRadius=fe.radius,ue.shadowMapSize=fe.mapSize,n.spotShadow[m]=ue,n.spotShadowMap[m]=Ae,y++}m++}else if(F.isRectAreaLight){let j=e.get(F);j.color.copy(K).multiplyScalar(X),j.halfWidth.set(F.width*.5,0,0),j.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=j,E++}else if(F.isPointLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){let fe=F.shadow,ue=t.get(F);ue.shadowIntensity=fe.intensity,ue.shadowBias=fe.bias,ue.shadowNormalBias=fe.normalBias,ue.shadowRadius=fe.radius,ue.shadowMapSize=fe.mapSize,ue.shadowCameraNear=fe.camera.near,ue.shadowCameraFar=fe.camera.far,n.pointShadow[g]=ue,n.pointShadowMap[g]=Ae,n.pointShadowMatrix[g]=F.shadow.matrix,S++}n.point[g]=j,g++}else if(F.isHemisphereLight){let j=e.get(F);j.skyColor.copy(F.color).multiplyScalar(X),j.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[w]=j,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==A||R.pointLength!==g||R.spotLength!==m||R.rectAreaLength!==E||R.hemiLength!==w||R.numSunShadows!==p||R.numDirectionalShadows!==_||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==b||R.numLightProbes!==B)&&(n.sun.length=d,n.directional.length=A,n.spot.length=m,n.rectArea.length=E,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=B,R.sunLength=d,R.directionalLength=A,R.pointLength=g,R.spotLength=m,R.rectAreaLength=E,R.hemiLength=w,R.numSunShadows=p,R.numDirectionalShadows=_,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=b,R.numLightProbes=B,n.version=Dw++)}function c(l,h){let f=0,u=0,d=0,p=0,x=0,A=0,g=h.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){let w=l[m];if(w.isSunLight){let _=n.sun[f];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(w.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let _=n.hemi[A];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),A++}}}return{setup:a,setupView:c,state:n}}function cd(i){let e=new Fw(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Lw(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cd(i),e.set(s,[a])):r>=o.length?(a=new cd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Uw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nw=`uniform sampler2D shadow_pass;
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
}`,Hw=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ow=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ld=new dt,ya=new H,Lh=new H;function Gw(i,e,t){let n=new Hs,s=new ve,r=new ve,o=new Jt,a=new Pc,c=new Fc,l={},h=t.maxTextureSize,f={[$i]:On,[On]:$i,[Nt]:Nt},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Uw,fragmentShader:Nw}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new st(p,u),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let g=this.type;this.render=function(S,y,b){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||S.length===0)return;this.type===ef&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);let L=i.getRenderTarget(),B=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(mr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let Q=g!==this.type;Q&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(K=>K.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,K=S.length;F<K;F++){let X=S[F],Y=X.shadow;if(Y===void 0){ft("WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let Ae=Y.getFrameExtents();s.multiply(Ae),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ae.x),s.x=r.x*Ae.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ae.y),s.y=r.y*Ae.y,Y.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=j,Y.map===null||Q===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===no){if(X.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Wt(s.x,s.y,{format:Ui,type:Bn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),Y.map.texture.name=X.name+".shadowMap",Y.map.depthTexture=new Di(s.x,s.y,bi),Y.map.depthTexture.name=X.name+".shadowMapDepth",Y.map.depthTexture.format=ws,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=pn,Y.map.depthTexture.magFilter=pn}else X.isPointLight?(Y.map=new Ma(s.x),Y.map.depthTexture=new Xo(s.x,gi)):(Y.map=new Wt(s.x,s.y),Y.map.depthTexture=new Di(s.x,s.y,gi)),Y.map.depthTexture.name=X.name+".shadowMap",Y.map.depthTexture.format=ws,this.type===Ar?(Y.map.depthTexture.compareFunction=j?wh:xh,Y.map.depthTexture.minFilter=bn,Y.map.depthTexture.magFilter=bn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=pn,Y.map.depthTexture.magFilter=pn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let fe=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();X.isPointLight!==!0&&Y.updateMatrices(X,b);let ue=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:b.layers;for(let Ue=0;Ue<fe;Ue++){let He=Y.getCamera(Ue);if(X.isPointLight){let le=Y.camera,Te=Y.matrix,Le=X.distance||le.far;Le!==le.far&&(le.far=Le,le.updateProjectionMatrix()),ya.setFromMatrixPosition(X.matrixWorld),le.position.copy(ya),Lh.copy(le.position),Lh.add(Hw[Ue]),le.up.copy(Ow[Ue]),le.lookAt(Lh),le.updateMatrixWorld(),Te.makeTranslation(-ya.x,-ya.y,-ya.z),ld.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(ld,le.coordinateSystem,le.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Ue),i.clear();else{Ue===0&&(i.setRenderTarget(Y.map),i.clear());let le=Y.getViewport(Ue);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),C.viewport(o)}n=Y.getFrustum(Ue),w(y,b,He,X,ue,this.type)}Y.isPointLightShadow!==!0&&this.type===no&&m(Y,b),Y.needsUpdate=!1}g=this.type,A.needsUpdate=!1,i.setRenderTarget(L,B,R)};function m(S,y){let b=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Wt(s.x,s.y,{format:Ui,type:Bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,b,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,b,d,x,null)}function E(S,y,b,L){let B=null,R=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)B=R;else if(B=b.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=B.uuid,Q=y.uuid,F=l[C];F===void 0&&(F={},l[C]=F);let K=F[Q];K===void 0&&(K=B.clone(),F[Q]=K,y.addEventListener("dispose",_)),B=K}if(B.visible=y.visible,B.wireframe=y.wireframe,L===no?B.side=y.shadowSide!==null?y.shadowSide:y.side:B.side=y.shadowSide!==null?y.shadowSide:f[y.side],B.alphaMap=y.alphaMap,B.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,B.map=y.map,B.clipShadows=y.clipShadows,B.clippingPlanes=y.clippingPlanes,B.clipIntersection=y.clipIntersection,B.displacementMap=y.displacementMap,B.displacementScale=y.displacementScale,B.displacementBias=y.displacementBias,B.wireframeLinewidth=y.wireframeLinewidth,B.linewidth=y.linewidth,b.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let C=i.properties.get(B);C.light=b}return B}function w(S,y,b,L,B,R){if(S.visible===!1)return;if(S.layers.test(B)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===no)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let F=e.update(S),K=S.material;if(Array.isArray(K)){let X=F.groups;for(let Y=0,Ae=X.length;Y<Ae;Y++){let j=X[Y],fe=K[j.materialIndex];if(fe&&fe.visible){let ue=E(S,fe,L,R);S.onBeforeShadow(i,S,y,b,F,ue,j),i.renderBufferDirect(b,null,F,ue,S,j),S.onAfterShadow(i,S,y,b,F,ue,j)}}}else if(K.visible){let X=E(S,K,L,R);S.onBeforeShadow(i,S,y,b,F,X,null),i.renderBufferDirect(b,null,F,X,S,null),S.onAfterShadow(i,S,y,b,F,X,null)}}let Q=S.children;for(let F=0,K=Q.length;F<K;F++)w(Q[F],y,b,L,B,R)}function _(S){S.target.removeEventListener("dispose",_);for(let b in l){let L=l[b],B=S.target.uuid;B in L&&(L[B].dispose(),delete L[B])}}}function kw(i,e){function t(){let P=!1,ne=new Jt,re=null,Ce=new Jt(0,0,0,0);return{setMask:function(be){re!==be&&!P&&(i.colorMask(be,be,be,be),re=be)},setLocked:function(be){P=be},setClear:function(be,Re,$e,rt,Ie){Ie===!0&&(be*=rt,Re*=rt,$e*=rt),ne.set(be,Re,$e,rt),Ce.equals(ne)===!1&&(i.clearColor(be,Re,$e,rt),Ce.copy(ne))},reset:function(){P=!1,re=null,Ce.set(-1,0,0,0)}}}function n(){let P=!1,ne=!1,re=null,Ce=null,be=null;return{setReversed:function(Re){if(ne!==Re){let $e=e.get("EXT_clip_control");Re?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ne=Re;let rt=be;be=null,this.setClear(rt)}},getReversed:function(){return ne},setTest:function(Re){Re?Pe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(Re){re!==Re&&!P&&(i.depthMask(Re),re=Re)},setFunc:function(Re){if(ne&&(Re=Pf[Re]),Ce!==Re){switch(Re){case dc:i.depthFunc(i.NEVER);break;case pc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Re}},setLocked:function(Re){P=Re},setClear:function(Re){be!==Re&&(be=Re,ne&&(Re=1-Re),i.clearDepth(Re))},reset:function(){P=!1,re=null,Ce=null,be=null,ne=!1}}}function s(){let P=!1,ne=null,re=null,Ce=null,be=null,Re=null,$e=null,rt=null,Ie=null;return{setTest:function(je){P||(je?Pe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(je){ne!==je&&!P&&(i.stencilMask(je),ne=je)},setFunc:function(je,lt,Ve){(re!==je||Ce!==lt||be!==Ve)&&(i.stencilFunc(je,lt,Ve),re=je,Ce=lt,be=Ve)},setOp:function(je,lt,Ve){(Re!==je||$e!==lt||rt!==Ve)&&(i.stencilOp(je,lt,Ve),Re=je,$e=lt,rt=Ve)},setLocked:function(je){P=je},setClear:function(je){Ie!==je&&(i.clearStencil(je),Ie=je)},reset:function(){P=!1,ne=null,re=null,Ce=null,be=null,Re=null,$e=null,rt=null,Ie=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,A=!1,g=null,m=null,E=null,w=null,_=null,S=null,y=null,b=new Ye(0,0,0),L=0,B=!1,R=null,C=null,Q=null,F=null,K=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,Ae=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Ae=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=Ae>=1):j.indexOf("OpenGL ES")!==-1&&(Ae=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=Ae>=2);let fe=null,ue={},Ue=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),le=new Jt().fromArray(Ue),Te=new Jt().fromArray(He);function Le(P,ne,re,Ce){let be=new Uint8Array(4),Re=i.createTexture();i.bindTexture(P,Re),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<re;$e++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ne+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Re}let ze={};ze[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pe(i.DEPTH_TEST),o.setFunc(kr),me(!1),q(th),Pe(i.CULL_FACE),oe(mr);function Pe(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ne(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ee(P,ne){return u[P]!==ne?(i.bindFramebuffer(P,ne),u[P]=ne,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Z(P,ne){let re=p,Ce=!1;if(P){re=d.get(ne),re===void 0&&(re=[],d.set(ne,re));let be=P.textures;if(re.length!==be.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,$e=be.length;Re<$e;Re++)re[Re]=i.COLOR_ATTACHMENT0+Re;re.length=be.length,Ce=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(re)}function Me(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let xe={[vs]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};xe[sf]=i.MIN,xe[rf]=i.MAX;let N={[of]:i.ZERO,[la]:i.ONE,[af]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(P,ne,re,Ce,be,Re,$e,rt,Ie,je){if(P===mr){A===!0&&(Ne(i.BLEND),A=!1);return}if(A===!1&&(Pe(i.BLEND),A=!0),P!==Xc){if(P!==g||je!==B){if((m!==vs||_!==vs)&&(i.blendEquation(i.FUNC_ADD),m=vs,_=vs),je)switch(P){case io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yn:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",P);break}else switch(P){case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",P);break}E=null,w=null,S=null,y=null,b.set(0,0,0),L=0,g=P,B=je}return}be=be||ne,Re=Re||re,$e=$e||Ce,(ne!==m||be!==_)&&(i.blendEquationSeparate(xe[ne],xe[be]),m=ne,_=be),(re!==E||Ce!==w||Re!==S||$e!==y)&&(i.blendFuncSeparate(N[re],N[Ce],N[Re],N[$e]),E=re,w=Ce,S=Re,y=$e),(rt.equals(b)===!1||Ie!==L)&&(i.blendColor(rt.r,rt.g,rt.b,Ie),b.copy(rt),L=Ie),g=P,B=!1}function ae(P,ne){P.side===Nt?Ne(i.CULL_FACE):Pe(i.CULL_FACE);let re=P.side===On;ne&&(re=!re),me(re),P.blending===io&&P.transparent===!1?oe(mr):oe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let Ce=P.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ge(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(P){R!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),R=P)}function q(P){P!==ju?(Pe(i.CULL_FACE),P!==C&&(P===th?i.cullFace(i.BACK):P===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),C=P}function _e(P){P!==Q&&(Y&&i.lineWidth(P),Q=P)}function ge(P,ne,re){P?(Pe(i.POLYGON_OFFSET_FILL),(F!==ne||K!==re)&&(F=ne,K=re,o.getReversed()&&(ne=-ne,re=-re),i.polygonOffset(ne,re))):Ne(i.POLYGON_OFFSET_FILL)}function he(P){P?Pe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function G(P){P===void 0&&(P=i.TEXTURE0+X-1),fe!==P&&(i.activeTexture(P),fe=P)}function W(P,ne,re){re===void 0&&(fe===null?re=i.TEXTURE0+X-1:re=fe);let Ce=ue[re];Ce===void 0&&(Ce={type:void 0,texture:void 0},ue[re]=Ce),(Ce.type!==P||Ce.texture!==ne)&&(fe!==re&&(i.activeTexture(re),fe=re),i.bindTexture(P,ne||ze[P]),Ce.type=P,Ce.texture=ne)}function U(){let P=ue[fe];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(P){pt("WebGLState:",P)}}function Xe(){try{i.compressedTexImage3D(...arguments)}catch(P){pt("WebGLState:",P)}}function et(){try{i.texSubImage2D(...arguments)}catch(P){pt("WebGLState:",P)}}function we(){try{i.texSubImage3D(...arguments)}catch(P){pt("WebGLState:",P)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){pt("WebGLState:",P)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(P){pt("WebGLState:",P)}}function Je(){try{i.texStorage2D(...arguments)}catch(P){pt("WebGLState:",P)}}function M(){try{i.texStorage3D(...arguments)}catch(P){pt("WebGLState:",P)}}function v(){try{i.texImage2D(...arguments)}catch(P){pt("WebGLState:",P)}}function O(){try{i.texImage3D(...arguments)}catch(P){pt("WebGLState:",P)}}function $(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function J(P,ne){f[P]!==ne&&(i.pixelStorei(P,ne),f[P]=ne)}function de(P){le.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),le.copy(P))}function Ee(P){Te.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Te.copy(P))}function D(P,ne){let re=l.get(ne);re===void 0&&(re=new WeakMap,l.set(ne,re));let Ce=re.get(P);Ce===void 0&&(Ce=i.getUniformBlockIndex(ne,P.name),i.uniformBlockBinding(ne,Ce,Ce),re.set(P,Ce))}function k(P,ne,re){let be=l.get(ne).get(P);c[be]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,re),c[be]=re)}function V(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},fe=null,ue={},u={},c={},d=new WeakMap,p=[],x=null,A=!1,g=null,m=null,E=null,w=null,_=null,S=null,y=null,b=new Ye(0,0,0),L=0,B=!1,R=null,C=null,Q=null,F=null,K=null,le.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pe,disable:Ne,bindFramebuffer:ee,drawBuffers:Z,useProgram:Me,setBlending:oe,setMaterial:ae,setFlipSided:me,setCullFace:q,setLineWidth:_e,setPolygonOffset:ge,setScissorTest:he,activeTexture:G,bindTexture:W,unbindTexture:U,compressedTexImage2D:Qe,compressedTexImage3D:Xe,texImage2D:v,texImage3D:O,pixelStorei:J,getParameter:$,updateUBOMapping:D,uniformBlockBinding:k,texStorage2D:Je,texStorage3D:M,texSubImage2D:et,texSubImage3D:we,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ze,scissor:de,viewport:Ee,reset:V}}function Qw(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(M=>p.delete(M)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,v){return A?new OffscreenCanvas(M,v):Go("canvas")}function m(M,v,O){let $=1,J=Je(M);if((J.width>O||J.height>O)&&($=O/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let de=Math.floor($*J.width),Ee=Math.floor($*J.height);u===void 0&&(u=g(de,Ee));let D=v?g(de,Ee):u;return D.width=de,D.height=Ee,D.getContext("2d").drawImage(M,0,0,de,Ee),ft("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+de+"x"+Ee+")."),D}else return"data"in M&&ft("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),M;return M}function E(M){return M.generateMipmaps}function w(M){i.generateMipmap(M)}function _(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(M,v,O,$,J,de=!1){if(M!==null){if(i[M]!==void 0)return i[M];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let Ee;$&&(Ee=e.get("EXT_texture_norm16"),Ee||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=v;if(v===i.RED&&(O===i.FLOAT&&(D=i.R32F),O===i.HALF_FLOAT&&(D=i.R16F),O===i.UNSIGNED_BYTE&&(D=i.R8),O===i.UNSIGNED_SHORT&&Ee&&(D=Ee.R16_EXT),O===i.SHORT&&Ee&&(D=Ee.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(D=i.R8UI),O===i.UNSIGNED_SHORT&&(D=i.R16UI),O===i.UNSIGNED_INT&&(D=i.R32UI),O===i.BYTE&&(D=i.R8I),O===i.SHORT&&(D=i.R16I),O===i.INT&&(D=i.R32I)),v===i.RG&&(O===i.FLOAT&&(D=i.RG32F),O===i.HALF_FLOAT&&(D=i.RG16F),O===i.UNSIGNED_BYTE&&(D=i.RG8),O===i.UNSIGNED_SHORT&&Ee&&(D=Ee.RG16_EXT),O===i.SHORT&&Ee&&(D=Ee.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(D=i.RG8UI),O===i.UNSIGNED_SHORT&&(D=i.RG16UI),O===i.UNSIGNED_INT&&(D=i.RG32UI),O===i.BYTE&&(D=i.RG8I),O===i.SHORT&&(D=i.RG16I),O===i.INT&&(D=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(D=i.RGB8UI),O===i.UNSIGNED_SHORT&&(D=i.RGB16UI),O===i.UNSIGNED_INT&&(D=i.RGB32UI),O===i.BYTE&&(D=i.RGB8I),O===i.SHORT&&(D=i.RGB16I),O===i.INT&&(D=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),O===i.UNSIGNED_INT&&(D=i.RGBA32UI),O===i.BYTE&&(D=i.RGBA8I),O===i.SHORT&&(D=i.RGBA16I),O===i.INT&&(D=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&Ee&&(D=Ee.RGB16_EXT),O===i.SHORT&&Ee&&(D=Ee.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),v===i.RGBA){let k=de?Oo:Rt.getTransfer(J);O===i.FLOAT&&(D=i.RGBA32F),O===i.HALF_FLOAT&&(D=i.RGBA16F),O===i.UNSIGNED_BYTE&&(D=k===Ot?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&Ee&&(D=Ee.RGBA16_EXT),O===i.SHORT&&Ee&&(D=Ee.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&e.get("EXT_color_buffer_float"),D}function y(M,v){let O;return M?v===null||v===gi||v===xr?O=i.DEPTH24_STENCIL8:v===bi?O=i.DEPTH32F_STENCIL8:v===ro&&(O=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===gi||v===xr?O=i.DEPTH_COMPONENT24:v===bi?O=i.DEPTH_COMPONENT32F:v===ro&&(O=i.DEPTH_COMPONENT16),O}function b(M,v){return E(M)===!0||M.isFramebufferTexture&&M.minFilter!==pn&&M.minFilter!==bn?Math.log2(Math.max(v.width,v.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?v.mipmaps.length:1}function L(M){let v=new WeakRef(M);n.get(M).__ref=v,p.add(v),x.register(M,v,v)}function B(M){let v=n.get(M).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function R(M){Q(M.target)}function C(M){F(M.target)}function Q(M){M.removeEventListener("dispose",R),B(M),X(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&f.delete(M)}function F(M){M.removeEventListener("dispose",C),B(M),Ae(M)}function K(){for(let M of p){let v=M.deref();v!==void 0&&(v.isRenderTarget===!0?F(v):Q(v))}p.clear(),f.clear()}function X(M){let v=n.get(M);if(v.__webglInit===void 0)return;let O=M.source,$=d.get(O);if($){let J=$[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&Y(M),Object.keys($).length===0&&d.delete(O)}n.remove(M)}function Y(M){let v=n.get(M);i.deleteTexture(v.__webglTexture);let O=M.source,$=d.get(O);delete $[v.__cacheKey],o.memory.textures--}function Ae(M){let v=n.get(M);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=M.depthTexture;if(O&&O.renderTarget===M&&Q(O),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let de=0;de<v.__webglFramebuffer[J].length;de++)i.deleteFramebuffer(v.__webglFramebuffer[J][de]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let $=M.textures;for(let J=0,de=$.length;J<de;J++){let Ee=n.get($[J]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove($[J])}n.remove(M)}let j=0;function fe(){j=0}function ue(){return j}function Ue(M){j=M}function He(){let M=j;return M>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,M}function le(M){let v=[];return v.push(M.wrapS),v.push(M.wrapT),v.push(M.wrapR||0),v.push(M.magFilter),v.push(M.minFilter),v.push(M.anisotropy),v.push(M.internalFormat),v.push(M.format),v.push(M.type),v.push(M.generateMipmaps),v.push(M.mipmapsAutoUpdate),v.push(M.premultiplyAlpha),v.push(M.flipY),v.push(M.unpackAlignment),v.push(M.colorSpace),v.join()}function Te(M,v){let O=n.get(M);if(M.isVideoTexture&&mt(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&O.__version!==M.version){let $=M.image;if($===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(O,M,v);return}}else M.isExternalTexture&&(O.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function Le(M,v){let O=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){ae(O,M,v);return}else M.isExternalTexture&&(O.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function ze(M,v){let O=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){ae(O,M,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function Pe(M,v){let O=n.get(M);if(M.version>0&&O.__version!==M.version){me(O,M,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let Ne={[$n]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[yc]:i.MIRRORED_REPEAT},ee={[pn]:i.NEAREST,[yf]:i.NEAREST_MIPMAP_NEAREST,[ha]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Zc]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Z={[bf]:i.NEVER,[yh]:i.ALWAYS,[Sf]:i.LESS,[xh]:i.LEQUAL,[_f]:i.EQUAL,[wh]:i.GEQUAL,[Bf]:i.GREATER,[Tf]:i.NOTEQUAL};function Me(M,v){if(v.type===bi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===bn||v.magFilter===Zc||v.magFilter===ha||v.magFilter===mi||v.minFilter===bn||v.minFilter===Zc||v.minFilter===ha||v.minFilter===mi)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,Ne[v.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Ne[v.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Ne[v.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ee[v.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ee[v.minFilter]),v.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Z[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===pn||v.minFilter!==ha&&v.minFilter!==mi||v.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function xe(M,v){let O=!1;M.__webglInit===void 0&&(M.__webglInit=!0,v.addEventListener("dispose",R),L(v));let $=v.source,J=d.get($);J===void 0&&(J={},d.set($,J));let de=le(v);if(de!==M.__cacheKey){J[de]===void 0&&(J[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[de].usedTimes++;let Ee=J[M.__cacheKey];Ee!==void 0&&(J[M.__cacheKey].usedTimes--,Ee.usedTimes===0&&Y(v)),M.__cacheKey=de,M.__webglTexture=J[de].texture}return O}function N(M,v,O){return Math.floor(Math.floor(M/O)/v)}function oe(M,v,O,$){let de=M.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,$,v.data);else{de.sort((P,ne)=>P.start-ne.start);let Ee=0;for(let P=1;P<de.length;P++){let ne=de[Ee],re=de[P],Ce=ne.start+ne.count,be=N(re.start,v.width,4),Re=N(ne.start,v.width,4);re.start<=Ce+1&&be===Re&&N(re.start+re.count-1,v.width,4)===be?ne.count=Math.max(ne.count,re.start+re.count-ne.start):(++Ee,de[Ee]=re)}de.length=Ee+1;let D=t.getParameter(i.UNPACK_ROW_LENGTH),k=t.getParameter(i.UNPACK_SKIP_PIXELS),V=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let P=0,ne=de.length;P<ne;P++){let re=de[P],Ce=Math.floor(re.start/4),be=Math.ceil(re.count/4),Re=Ce%v.width,$e=Math.floor(Ce/v.width),rt=be,Ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,Re,$e,rt,Ie,O,$,v.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,D),t.pixelStorei(i.UNPACK_SKIP_PIXELS,k),t.pixelStorei(i.UNPACK_SKIP_ROWS,V)}}function ae(M,v,O){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);let J=xe(M,v),de=v.source;t.bindTexture($,M.__webglTexture,i.TEXTURE0+O);let Ee=n.get(de);if(de.version!==Ee.__version||J===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Ie=Rt.getPrimaries(Rt.workingColorSpace),je=v.colorSpace===Ni?null:Rt.getPrimaries(v.colorSpace),lt=v.colorSpace===Ni||Ie===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let k=m(v.image,!1,s.maxTextureSize);k=Ze(v,k);let V=r.convert(v.format,v.colorSpace),P=r.convert(v.type),ne=S(v.internalFormat,V,P,v.normalized,v.colorSpace,v.isVideoTexture);Me($,v);let re,Ce=v.mipmaps,be=v.isVideoTexture!==!0,Re=Ee.__version===void 0||J===!0,$e=de.dataReady,rt=b(v,k);if(v.isDepthTexture)ne=y(v.format===bs,v.type),Re&&(be?t.texStorage2D(i.TEXTURE_2D,1,ne,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,ne,k.width,k.height,0,V,P,null));else if(v.isDataTexture)if(Ce.length>0){be&&Re&&t.texStorage2D(i.TEXTURE_2D,rt,ne,Ce[0].width,Ce[0].height);for(let Ie=0,je=Ce.length;Ie<je;Ie++)re=Ce[Ie],be?$e&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,re.width,re.height,V,P,re.data):t.texImage2D(i.TEXTURE_2D,Ie,ne,re.width,re.height,0,V,P,re.data);v.generateMipmaps=!1}else be?(Re&&t.texStorage2D(i.TEXTURE_2D,rt,ne,k.width,k.height),$e&&oe(v,k,V,P)):t.texImage2D(i.TEXTURE_2D,0,ne,k.width,k.height,0,V,P,k.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){be&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ne,Ce[0].width,Ce[0].height,k.depth);for(let Ie=0,je=Ce.length;Ie<je;Ie++)if(re=Ce[Ie],v.format!==Li)if(V!==null)if(be){if($e)if(v.layerUpdates.size>0){let lt=Th(re.width,re.height,v.format,v.type);for(let Ve of v.layerUpdates){let Tt=re.data.subarray(Ve*lt/re.data.BYTES_PER_ELEMENT,(Ve+1)*lt/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,Ve,re.width,re.height,1,V,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,re.width,re.height,k.depth,V,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,ne,re.width,re.height,k.depth,0,re.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,re.width,re.height,k.depth,V,P,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,ne,re.width,re.height,k.depth,0,V,P,re.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{be&&Re&&t.texStorage2D(i.TEXTURE_2D,rt,ne,Ce[0].width,Ce[0].height);for(let Ie=0,je=Ce.length;Ie<je;Ie++)re=Ce[Ie],v.format!==Li?V!==null?be?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,re.width,re.height,V,re.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,ne,re.width,re.height,0,re.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?$e&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,re.width,re.height,V,P,re.data):t.texImage2D(i.TEXTURE_2D,Ie,ne,re.width,re.height,0,V,P,re.data)}else if(v.isDataArrayTexture)if(be){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ne,k.width,k.height,k.depth),$e)if(v.layerUpdates.size>0){let Ie=Th(k.width,k.height,v.format,v.type);for(let je of v.layerUpdates){let lt=k.data.subarray(je*Ie/k.data.BYTES_PER_ELEMENT,(je+1)*Ie/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,k.width,k.height,1,V,P,lt)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,V,P,k.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,k.width,k.height,k.depth,0,V,P,k.data);else if(v.isData3DTexture)be?(Re&&t.texStorage3D(i.TEXTURE_3D,rt,ne,k.width,k.height,k.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,V,P,k.data)):t.texImage3D(i.TEXTURE_3D,0,ne,k.width,k.height,k.depth,0,V,P,k.data);else if(v.isFramebufferTexture){if(Re)if(be)t.texStorage2D(i.TEXTURE_2D,rt,ne,k.width,k.height);else{let Ie=k.width,je=k.height;for(let lt=0;lt<rt;lt++)t.texImage2D(i.TEXTURE_2D,lt,ne,Ie,je,0,V,P,null),Ie>>=1,je>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let Ie=i.canvas;if(Ie.hasAttribute("layoutsubtree")||Ie.setAttribute("layoutsubtree","true"),k.parentNode!==Ie){Ie.appendChild(k),f.add(v),Ie.onpaint=je=>{let lt=je.changedElements;for(let Ve of f)lt.includes(Ve.image)&&(Ve.needsUpdate=!0)},Ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,k);else{let lt=i.RGBA,Ve=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,lt,Ve,Tt,k)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(be&&Re){let Ie=Je(Ce[0]);t.texStorage2D(i.TEXTURE_2D,rt,ne,Ie.width,Ie.height)}for(let Ie=0,je=Ce.length;Ie<je;Ie++)re=Ce[Ie],be?$e&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,V,P,re):t.texImage2D(i.TEXTURE_2D,Ie,ne,V,P,re);v.generateMipmaps=!1}else if(be){if(Re){let Ie=Je(k);t.texStorage2D(i.TEXTURE_2D,rt,ne,Ie.width,Ie.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,V,P,k)}else t.texImage2D(i.TEXTURE_2D,0,ne,V,P,k);E(v)&&v.mipmapsAutoUpdate===!0&&w($),Ee.__version=de.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function me(M,v,O){if(v.image.length!==6)return;let $=xe(M,v),J=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+O);let de=n.get(J);if(J.version!==de.__version||$===!0){t.activeTexture(i.TEXTURE0+O);let Ee=Rt.getPrimaries(Rt.workingColorSpace),D=v.colorSpace===Ni?null:Rt.getPrimaries(v.colorSpace),k=v.colorSpace===Ni||Ee===D?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let V=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,ne=[];for(let Ve=0;Ve<6;Ve++)!V&&!P?ne[Ve]=m(v.image[Ve],!0,s.maxCubemapSize):ne[Ve]=P?v.image[Ve].image:v.image[Ve],ne[Ve]=Ze(v,ne[Ve]);let re=ne[0],Ce=r.convert(v.format,v.colorSpace),be=r.convert(v.type),Re=S(v.internalFormat,Ce,be,v.normalized,v.colorSpace),$e=v.isVideoTexture!==!0,rt=de.__version===void 0||$===!0,Ie=J.dataReady,je=b(v,re);Me(i.TEXTURE_CUBE_MAP,v);let lt;if(v.isDepthTexture){if(Re=y(v.format===bs,v.type),rt)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,re.width,re.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Re,re.width,re.height,0,Ce,be,null)}else if(V){$e&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Re,re.width,re.height);for(let Ve=0;Ve<6;Ve++){lt=ne[Ve].mipmaps;for(let Tt=0;Tt<lt.length;Tt++){let Zt=lt[Tt];v.format!==Li?Ce!==null?$e?Ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt,0,0,Zt.width,Zt.height,Ce,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt,Re,Zt.width,Zt.height,0,Zt.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt,0,0,Zt.width,Zt.height,Ce,be,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt,Re,Zt.width,Zt.height,0,Ce,be,Zt.data)}}}else{if(lt=v.mipmaps,$e&&rt){lt.length>0&&je++;let Ve=Je(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Re,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(P){$e?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ne[Ve].width,ne[Ve].height,Ce,be,ne[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Re,ne[Ve].width,ne[Ve].height,0,Ce,be,ne[Ve].data);for(let Tt=0;Tt<lt.length;Tt++){let Wi=lt[Tt].image[Ve].image;$e?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt+1,0,0,Wi.width,Wi.height,Ce,be,Wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt+1,Re,Wi.width,Wi.height,0,Ce,be,Wi.data)}}else{$e?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Ce,be,ne[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Re,Ce,be,ne[Ve]);for(let Tt=0;Tt<lt.length;Tt++){let Zt=lt[Tt];$e?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt+1,0,0,Ce,be,Zt.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Tt+1,Re,Ce,be,Zt.image[Ve])}}}E(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),de.__version=J.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function q(M,v,O,$,J,de){let Ee=r.convert(O.format,O.colorSpace),D=r.convert(O.type),k=S(O.internalFormat,Ee,D,O.normalized,O.colorSpace),V=n.get(v),P=n.get(O);if(P.__renderTarget=v,!V.__hasExternalTextures){let ne=Math.max(1,v.width>>de),re=Math.max(1,v.height>>de);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,de,k,ne,re,v.depth,0,Ee,D,null):t.texImage2D(J,de,k,ne,re,0,Ee,D,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),we(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,J,P.__webglTexture,0,et(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,J,P.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(M,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,M),v.depthBuffer){let $=v.depthTexture,J=$&&$.isDepthTexture?$.type:null,de=y(v.stencilBuffer,J),Ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(v),de,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(v),de,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,de,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,M)}else{let $=v.textures;for(let J=0;J<$.length;J++){let de=$[J],Ee=r.convert(de.format,de.colorSpace),D=r.convert(de.type),k=S(de.internalFormat,Ee,D,de.normalized,de.colorSpace);we(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(v),k,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(v),k,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,k,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(M,v,O){let $=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(v.depthTexture);J.__renderTarget=v;let de=$?v.depthTexture.image[0]:v.depthTexture.image;(!J.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),$?Pe(v.depthTexture,0):Te(v.depthTexture,0);let Ee=J.__webglTexture,D=et(v),k=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,V=v.depthTexture.format===bs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ws)we(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,k,Ee,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,V,k,Ee,0);else if(v.depthTexture.format===bs)we(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,k,Ee,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,V,k,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(M){let v=n.get(M),O=M.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==M.depthTexture){let $=M.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=$}if(M.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let $=0;$<6;$++)ge(v.__webglFramebuffer[$],M,$);else M.texture.mipmaps.length>0?ge(v.__webglFramebuffer[0],M,0):ge(v.__webglFramebuffer,M,0);else if(O){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),_e(v.__webglDepthbuffer[$],M,!1);else{let J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,de)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),_e(v.__webglDepthbuffer,M,!1);else{let J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function G(M,v,O){let $=n.get(M);v!==void 0&&q($.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&he(M)}function W(M){let v=M.texture,O=n.get(M),$=n.get(v);M.addEventListener("dispose",C),L(M);let J=M.textures,de=M.isWebGLCubeRenderTarget===!0,Ee=J.length>1;if(Ee||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,o.memory.textures++),de){O.__webglFramebuffer=[];for(let D=0;D<6;D++)if(v.mipmaps.length>0){O.__webglFramebuffer[D]=[];for(let k=0;k<v.mipmaps.length;k++)O.__webglFramebuffer[D][k]=i.createFramebuffer()}else O.__webglFramebuffer[D]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let D=0;D<v.mipmaps.length;D++)O.__webglFramebuffer[D]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let D=0,k=J.length;D<k;D++){let V=n.get(J[D]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&we(M)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let D=0;D<J.length;D++){let k=J[D];O.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[D]);let V=r.convert(k.format,k.colorSpace),P=r.convert(k.type),ne=S(k.internalFormat,V,P,k.normalized,k.colorSpace,M.isXRRenderTarget===!0),re=et(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,ne,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,O.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(O.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Me(i.TEXTURE_CUBE_MAP,v);for(let D=0;D<6;D++)if(v.mipmaps.length>0)for(let k=0;k<v.mipmaps.length;k++)q(O.__webglFramebuffer[D][k],M,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,k);else q(O.__webglFramebuffer[D],M,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);E(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let D=0,k=J.length;D<k;D++){let V=J[D],P=n.get(V),ne=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ne=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,P.__webglTexture),Me(ne,V),q(O.__webglFramebuffer,M,V,i.COLOR_ATTACHMENT0+D,ne,0),E(V)&&w(ne)}t.unbindTexture()}else{let D=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(D=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,$.__webglTexture),Me(D,v),v.mipmaps.length>0)for(let k=0;k<v.mipmaps.length;k++)q(O.__webglFramebuffer[k],M,v,i.COLOR_ATTACHMENT0,D,k);else q(O.__webglFramebuffer,M,v,i.COLOR_ATTACHMENT0,D,0);E(v)?w(D):v.mipmaps.length>0&&i.texParameteri(D,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&he(M)}function U(M){let v=M.textures;for(let O=0,$=v.length;O<$;O++){let J=v[O];if(E(J)&&J.mipmapsAutoUpdate===!0){let de=_(M),Ee=n.get(J).__webglTexture;t.bindTexture(de,Ee),w(de),t.unbindTexture()}}}let Qe=[];function Xe(M){if(M.samples>0){if(we(M)===!1){let v=M.textures,O=M.width,$=M.height,J=i.COLOR_BUFFER_BIT,de=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(M),D=v.length>1;if(D)for(let V=0;V<v.length;V++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let V=0;V<v.length;V++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[V]);let P=n.get(v[V]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,O,$,0,0,O,$,J,i.NEAREST),c===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+V),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&Qe.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let V=0;V<v.length;V++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[V]);let P=n.get(v[V]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&c){let v=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function et(M){return Math.min(s.maxSamples,M.samples)}function we(M){let v=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function mt(M){let v=o.render.frame;h.get(M)!==v&&(h.set(M,v),M.update())}function Ze(M,v){let O=M.colorSpace,$=M.format,J=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||O!==lr&&O!==Ni&&(Rt.getTransfer(O)===Ot?($!==Li||J!==ai)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",O)),v}function Je(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=He,this.resetTextureUnits=fe,this.getTextureUnits=ue,this.setTextureUnits=Ue,this.setTexture2D=Te,this.setTexture2DArray=Le,this.setTexture3D=ze,this.setTextureCube=Pe,this.rebindTextures=G,this.setupRenderTarget=W,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=q,this.useMultisampledRTT=we,this.dispose=K}function zw(i,e){function t(n,s=Ni){let r,o=Rt.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ua)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===Ah)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===fa)return i.RGB;if(n===Li)return i.RGBA;if(n===ws)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===da||n===pa||n===Aa||n===ma)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===hl||n===ul||n===fl||n===dl||n===ga||n===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===hl)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===ml||n===gl||n===xl||n===wl||n===yl||n===El||n===Ml||n===vl||n===bl||n===Sl||n===_l||n===Bl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Rl||n===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Pl||n===xa||n===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ww=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:Vw,fragmentShader:Ww,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new _t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends qi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",A=new Qh,g={},m=t.getContextAttributes(),E=null,w=null,_=[],S=[],y=new ve,b=null,L=null,B=new Kt;B.viewport=new Jt;let R=new Kt;R.viewport=new Jt;let C=[B,R],Q=new Wc,F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Te=_[le];return Te===void 0&&(Te=new Yr,_[le]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(le){let Te=_[le];return Te===void 0&&(Te=new Yr,_[le]=Te),Te.getGripSpace()},this.getHand=function(le){let Te=_[le];return Te===void 0&&(Te=new Yr,_[le]=Te),Te.getHandSpace()};function X(le){let Te=S.indexOf(le.inputSource);if(Te===-1)return;let Le=_[Te];Le!==void 0&&(Le.update(le.inputSource,le.frame,l||o),Le.dispatchEvent({type:le.type,data:le.inputSource}))}function Y(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Ae);for(let le=0;le<_.length;le++){let Te=S[le];Te!==null&&(S[le]=null,_[le].disconnect(Te))}F=null,K=null,A.reset();for(let le in g)delete g[le];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,w=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),L!==null){let le=L.camera;le.fov=L.fov,le.zoom=L.zoom,le.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(le){l=le},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Ae),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,ze=null,Pe=null;m.depth&&(Pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=m.stencil?bs:ws,ze=m.stencil?xr:gi);let Ne={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ne),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Wt(u.textureWidth,u.textureHeight,{format:Li,type:ai,depthTexture:new Di(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Wt(d.framebufferWidth,d.framebufferHeight,{format:Li,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Ae(le){for(let Te=0;Te<le.removed.length;Te++){let Le=le.removed[Te],ze=S.indexOf(Le);ze>=0&&(S[ze]=null,_[ze].disconnect(Le))}for(let Te=0;Te<le.added.length;Te++){let Le=le.added[Te],ze=S.indexOf(Le);if(ze===-1){for(let Ne=0;Ne<_.length;Ne++)if(Ne>=S.length){S.push(Le),ze=Ne;break}else if(S[Ne]===null){S[Ne]=Le,ze=Ne;break}if(ze===-1)break}let Pe=_[ze];Pe&&Pe.connect(Le)}}function j(le,Te){Te===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Te.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let Te=le.near,Le=le.far;A.texture!==null&&(A.depthNear>0&&(Te=A.depthNear),A.depthFar>0&&(Le=A.depthFar)),Q.near=R.near=B.near=Te,Q.far=R.far=B.far=Le,(F!==Q.near||K!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),F=Q.near,K=Q.far),Q.layers.mask=le.layers.mask|6,B.layers.mask=Q.layers.mask&-5,R.layers.mask=Q.layers.mask&-3;let ze=le.parent,Pe=Q.cameras;j(Q,ze);for(let Ne=0;Ne<Pe.length;Ne++)j(Pe[Ne],ze);Q.projectionMatrix.copy(B.projectionMatrix),Q.projectionMatrixInverse.copy(B.projectionMatrixInverse),L===null&&le.isPerspectiveCamera&&(L={camera:le,fov:le.fov,zoom:le.zoom}),fe(le,Q,ze)};function fe(le,Te,Le){Le===null?le.matrix.copy(Te.matrixWorld):(le.matrix.copy(Le.matrixWorld),le.matrix.invert(),le.matrix.multiply(Te.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Te.projectionMatrix),le.projectionMatrixInverse.copy(Te.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=ko*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(le){c=le,u!==null&&(u.fixedFoveation=le),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=le)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(Q)},this.getCameraTexture=function(le){return g[le]};let ue=null;function Ue(le,Te){if(h=Te.getViewerPose(l||o),p=Te,h!==null){let Le=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ze=!1;Le.length!==Q.cameras.length&&(Q.cameras.length=0,ze=!0);for(let Z=0;Z<Le.length;Z++){let Me=Le[Z],xe=null;if(d!==null)xe=d.getViewport(Me);else{let oe=f.getViewSubImage(u,Me);xe=oe.viewport,Z===0&&(e.setRenderTargetTextures(w,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(w))}let N=C[Z];N===void 0&&(N=new Kt,N.layers.enable(Z),N.viewport=new Jt,C[Z]=N),N.matrix.fromArray(Me.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(Me.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(xe.x,xe.y,xe.width,xe.height),Z===0&&(Q.matrix.copy(N.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),ze===!0&&Q.cameras.push(N)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Z=f.getDepthInformation(Le[0]);Z&&Z.isValid&&Z.texture&&A.init(Z,s.renderState)}if(Pe&&Pe.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Z=0;Z<Le.length;Z++){let Me=Le[Z].camera;if(Me){let xe=g[Me];xe||(xe=new Ko,g[Me]=xe);let N=f.getCameraImage(Me);xe.sourceTexture=N}}}}for(let Le=0;Le<_.length;Le++){let ze=S[Le],Pe=_[Le];ze!==null&&Pe!==void 0&&Pe.update(ze,Te,l||o)}ue&&ue(le,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),p=null}let He=new hd;He.setAnimationLoop(Ue),this.setAnimationLoop=function(le){ue=le},this.dispose=function(){}}},Yw=new dt,yd=new At;yd.set(-1,0,0,0,1,0,0,0,1);function Xw(i,e){function t(A,g){A.matrixAutoUpdate===!0&&A.updateMatrix(),g.value.copy(A.matrix)}function n(A,g){g.color.getRGB(A.fogColor.value,Sh(i)),g.isFog?(A.fogNear.value=g.near,A.fogFar.value=g.far):g.isFogExp2&&(A.fogDensity.value=g.density)}function s(A,g,m,E,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(A,g):g.isMeshLambertMaterial?(r(A,g),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(A,g),f(A,g)):g.isMeshPhongMaterial?(r(A,g),h(A,g),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(A,g),u(A,g),g.isMeshPhysicalMaterial&&d(A,g,w)):g.isMeshMatcapMaterial?(r(A,g),p(A,g)):g.isMeshDepthMaterial?r(A,g):g.isMeshDistanceMaterial?(r(A,g),x(A,g)):g.isMeshNormalMaterial?r(A,g):g.isLineBasicMaterial?(o(A,g),g.isLineDashedMaterial&&a(A,g)):g.isPointsMaterial?c(A,g,m,E):g.isSpriteMaterial?l(A,g):g.isShadowMaterial?(A.color.value.copy(g.color),A.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(A,g){A.opacity.value=g.opacity,g.color&&A.diffuse.value.copy(g.color),g.emissive&&A.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(A.map.value=g.map,t(g.map,A.mapTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.bumpMap&&(A.bumpMap.value=g.bumpMap,t(g.bumpMap,A.bumpMapTransform),A.bumpScale.value=g.bumpScale,g.side===On&&(A.bumpScale.value*=-1)),g.normalMap&&(A.normalMap.value=g.normalMap,t(g.normalMap,A.normalMapTransform),A.normalScale.value.copy(g.normalScale),g.side===On&&A.normalScale.value.negate()),g.displacementMap&&(A.displacementMap.value=g.displacementMap,t(g.displacementMap,A.displacementMapTransform),A.displacementScale.value=g.displacementScale,A.displacementBias.value=g.displacementBias),g.emissiveMap&&(A.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,A.emissiveMapTransform)),g.specularMap&&(A.specularMap.value=g.specularMap,t(g.specularMap,A.specularMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest);let m=e.get(g),E=m.envMap,w=m.envMapRotation;E&&(A.envMap.value=E,A.envMapRotation.value.setFromMatrix4(Yw.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(yd),A.reflectivity.value=g.reflectivity,A.ior.value=g.ior,A.refractionRatio.value=g.refractionRatio),g.lightMap&&(A.lightMap.value=g.lightMap,A.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,A.lightMapTransform)),g.aoMap&&(A.aoMap.value=g.aoMap,A.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,A.aoMapTransform))}function o(A,g){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,g.map&&(A.map.value=g.map,t(g.map,A.mapTransform))}function a(A,g){A.dashSize.value=g.dashSize,A.totalSize.value=g.dashSize+g.gapSize,A.scale.value=g.scale}function c(A,g,m,E){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,A.size.value=g.size*m,A.scale.value=E*.5,g.map&&(A.map.value=g.map,t(g.map,A.uvTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest)}function l(A,g){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,A.rotation.value=g.rotation,g.map&&(A.map.value=g.map,t(g.map,A.mapTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest)}function h(A,g){A.specular.value.copy(g.specular),A.shininess.value=Math.max(g.shininess,1e-4)}function f(A,g){g.gradientMap&&(A.gradientMap.value=g.gradientMap)}function u(A,g){A.metalness.value=g.metalness,g.metalnessMap&&(A.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,A.metalnessMapTransform)),A.roughness.value=g.roughness,g.roughnessMap&&(A.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,A.roughnessMapTransform)),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)}function d(A,g,m){A.ior.value=g.ior,g.diffuseRoughness>0&&(A.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),g.sheen>0&&(A.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),A.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(A.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,A.sheenColorMapTransform)),g.sheenRoughnessMap&&(A.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,A.sheenRoughnessMapTransform))),g.clearcoat>0&&(A.clearcoat.value=g.clearcoat,A.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(A.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,A.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(A.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===On&&A.clearcoatNormalScale.value.negate())),g.dispersion>0&&(A.dispersion.value=g.dispersion),g.retroreflectivity>0&&(A.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(A.iridescence.value=g.iridescence,A.iridescenceIOR.value=g.iridescenceIOR,A.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(A.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,A.iridescenceMapTransform)),g.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),g.transmission>0&&(A.transmission.value=g.transmission,A.transmissionSamplerMap.value=m.texture,A.transmissionSamplerSize.value.set(m.width,m.height),g.transmissionMap&&(A.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,A.transmissionMapTransform)),A.thickness.value=g.thickness,g.thicknessMap&&(A.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=g.attenuationDistance,A.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(A.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(A.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=g.specularIntensity,A.specularColor.value.copy(g.specularColor),g.specularColorMap&&(A.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,A.specularColorMapTransform)),g.specularIntensityMap&&(A.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,g){g.matcap&&(A.matcap.value=g.matcap)}function x(A,g){let m=e.get(g).light;A.referencePosition.value.setFromMatrixPosition(m.matrixWorld),A.nearDistance.value=m.shadow.camera.near,A.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kw(i,e,t,n){let s={},r={};function o(m,E){let w=E.program;n.uniformBlockBinding(m,w,s[m.id])}function a(m,E){let w=s[m.id];w===void 0&&(p(m),w=c(m),s[m.id]=w,m.addEventListener("dispose",A));let _=E.program;n.updateUBOMapping(m,_);let S=e.render.frame;r[m.id]!==S&&(l(m),r[m.id]=S)}function c(m){let E=i.createBuffer(),w=m.__size,_=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,_),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(m){let E=s[m.id],w=m.uniforms,_=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,y=w.length;S<y;S++){let b=w[S];if(Array.isArray(b))for(let L=0,B=b.length;L<B;L++)h(b[L],S,L,_);else h(b,S,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(m,E,w,_){if(u(m,E,w,_)===!0){let S=m.__offset,y=m.value;if(Array.isArray(y)){let b=0;for(let L=0;L<y.length;L++){let B=y[L],R=x(B,!0);f(B,m.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,m.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,m.__data)}}function f(m,E,w){typeof m=="number"||typeof m=="boolean"?E[w]=m:m.isMatrix3?(E[w]=m.elements[0],E[w+1]=m.elements[1],E[w+2]=m.elements[2],E[w+3]=0,E[w+4]=m.elements[3],E[w+5]=m.elements[4],E[w+6]=m.elements[5],E[w+7]=0,E[w+8]=m.elements[6],E[w+9]=m.elements[7],E[w+10]=m.elements[8],E[w+11]=0):ArrayBuffer.isView(m)?E.set(m.subarray(0,E.length-w),w):m.toArray(E,w)}function u(m,E,w,_){let S=m.value,y=E+"_"+w;if(Array.isArray(S)){_[y]===void 0&&(_[y]=[]);let b=_[y],L=!1;for(let B=0;B<S.length;B++)d(S[B],b,B)===!0&&(L=!0);return L}return d(S,_,y)}function d(m,E,w){if(E[w]===void 0)return typeof m=="number"||typeof m=="boolean"?E[w]=m:ArrayBuffer.isView(m)?E[w]=m.slice():E[w]=m.clone(),!0;{let _=E[w];if(typeof m=="number"||typeof m=="boolean"){if(_!==m)return E[w]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(_.equals(m)===!1)return _.copy(m),!0}}return!1}function p(m){let E=m.uniforms,w=0,_=16;for(let y=0,b=E.length;y<b;y++){let L=Array.isArray(E[y])?E[y]:[E[y]];for(let B=0,R=L.length;B<R;B++){let C=L[B],Q=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(E[y])||Array.isArray(C.value),K=w;for(let Y=0,Ae=Q.length;Y<Ae;Y++){let j=Q[Y],fe=x(j,F),ue=w%_,Ue=ue%fe.boundary,He=ue+Ue;w+=Ue,He!==0&&_-He<fe.storage&&(w+=_-He),Y===0&&(K=w),w+=fe.storage}let X=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new X((w-K)/Float32Array.BYTES_PER_ELEMENT),C.__offset=K}}let S=w%_;return S>0&&(w+=_-S),m.__size=w,m.__cache={},this}function x(m,E){let w={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(w.boundary=4,w.storage=4):m.isVector2?(w.boundary=8,w.storage=8):m.isVector3||m.isColor?(w.boundary=16,w.storage=12):m.isVector4?(w.boundary=16,w.storage=16):m.isMatrix3?(w.boundary=16,w.storage=48):m.isMatrix4?(w.boundary=16,w.storage=64):m.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(w.boundary=16,w.storage=m.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",m),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function A(m){let E=m.target;E.removeEventListener("dispose",A),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let m in s)i.deleteBuffer(s[m]);s={},r={}}return{bind:o,update:a,dispose:g}}var qw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function Jw(){return ts===null&&(ts=new Es(qw,16,16,Ui,Bn),ts.name="DFG_LUT",ts.minFilter=bn,ts.magFilter=bn,ts.wrapS=Xi,ts.wrapT=Xi,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var lo=class{constructor(e={}){let{canvas:t=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ai}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,A=new Set([sl,il,nl]),g=new Set([ai,gi,ro,xr,$c,el]),m=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},_=null,S=null,y=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,R=!1,C=null,Q=null,F=null,K=null;this._outputColorSpace=sn;let X=0,Y=0,Ae=null,j=-1,fe=null,ue=new Jt,Ue=new Jt,He=null,le=new Ye(0),Te=0,Le=t.width,ze=t.height,Pe=1,Ne=null,ee=null,Z=new Jt(0,0,Le,ze),Me=new Jt(0,0,Le,ze),xe=!1,N=new Hs,oe=new Sc,ae=!1,me=!1,q=new dt,_e=new H,ge=new Jt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function W(){return Ae===null?Pe:1}let U=n;function Qe(I,z){return t.getContext(I,z)}let Xe,et,we,mt,Ze,Je,M,v,O,$,J,de,Ee,D,k,V,P,ne,re,Ce,be,Re,$e;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),U===null){let z="webgl2";if(U=Qe(z,I),U===null)throw Qe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(I){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),pt("WebGLRenderer: "+I.message),I}function rt(){Xe=new a1(U),Xe.init(),be=new zw(U,Xe),et=new Jx(U,Xe,e,be),we=new kw(U,Xe),et.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),Q=U.createFramebuffer(),F=U.createFramebuffer(),K=U.createFramebuffer(),mt=new h1(U),Ze=new Bw,Je=new Qw(U,Xe,we,Ze,et,be,mt),M=new o1(B),v=new fm(U),Re=new Kx(U,v),O=new c1(U,v,mt,Re),$=new f1(U,O,v,Re,mt),ne=new u1(U,et,Je),k=new Zx(Ze),J=new _w(B,M,Xe,et,Re,k),de=new Xw(B,Ze),Ee=new Cw,D=new Lw(Xe),P=new Xx(B,M,we,$,p,c),V=new Gw(B,$,et),$e=new Kw(U,mt,et,we),re=new qx(U,Xe,mt),Ce=new l1(U,Xe,mt),mt.programs=J.programs,B.capabilities=et,B.extensions=Xe,B.properties=Ze,B.renderLists=Ee,B.shadowMap=V,B.state=we,B.info=mt}x!==ai&&(L=new p1(x,t.width,t.height,a,s,r));let Ie=new zh(B,U);this.xr=Ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=Xe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Xe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(I){I!==void 0&&(Pe=I,this.setSize(Le,ze,!1))},this.getSize=function(I){return I.set(Le,ze)},this.setSize=function(I,z,ce=!0){if(Ie.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=I,ze=z,t.width=Math.floor(I*Pe),t.height=Math.floor(z*Pe),ce===!0&&(t.style.width=I+"px",t.style.height=z+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,I,z)},this.getDrawingBufferSize=function(I){return I.set(Le*Pe,ze*Pe).floor()},this.setDrawingBufferSize=function(I,z,ce){Le=I,ze=z,Pe=ce,t.width=Math.floor(I*ce),t.height=Math.floor(z*ce),this.setViewport(0,0,I,z)},this.setEffects=function(I){if(x===ai){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let z=0;z<I.length;z++)if(I[z].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ue)},this.getViewport=function(I){return I.copy(Z)},this.setViewport=function(I,z,ce,ie){I.isVector4?Z.set(I.x,I.y,I.z,I.w):Z.set(I,z,ce,ie),we.viewport(ue.copy(Z).multiplyScalar(W()).round())},this.getScissor=function(I){return I.copy(Me)},this.setScissor=function(I,z,ce,ie){I.isVector4?Me.set(I.x,I.y,I.z,I.w):Me.set(I,z,ce,ie),we.scissor(Ue.copy(Me).multiplyScalar(W()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(I){we.setScissorTest(xe=I)},this.setOpaqueSort=function(I){Ne=I},this.setTransparentSort=function(I){ee=I},this.getClearColor=function(I){return I.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(I=!0,z=!0,ce=!0){let ie=0;if(I){let se=!1;if(Ae!==null){let Se=Ae.texture.format;se=A.has(Se)}if(se){let Se=Ae.texture.type,Ge=g.has(Se),pe=P.getClearColor(),De=P.getClearAlpha(),Ke=pe.r,at=pe.g,St=pe.b;Ge?(m[0]=Ke,m[1]=at,m[2]=St,m[3]=De,U.clearBufferuiv(U.COLOR,0,m)):(E[0]=Ke,E[1]=at,E[2]=St,E[3]=De,U.clearBufferiv(U.COLOR,0,E))}else ie|=U.COLOR_BUFFER_BIT}z&&(ie|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ie|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&U.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),P.dispose(),Ee.dispose(),D.dispose(),Je.dispose(),Ze.dispose(),M.dispose(),$.dispose(),O.dispose(),Re.dispose(),$e.dispose(),J.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",br),Ie.removeEventListener("sessionend",Bo),hs.stop()};function je(I){I.preventDefault(),Mh("WebGLRenderer: Context Lost."),R=!0}function lt(){Mh("WebGLRenderer: Context Restored."),R=!1;let I=mt.autoReset,z=V.enabled,ce=V.autoUpdate,ie=V.needsUpdate,se=V.type;rt(),mt.autoReset=I,V.enabled=z,V.autoUpdate=ce,V.needsUpdate=ie,V.type=se}function Ve(I){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Tt(I){let z=I.target;z.removeEventListener("dispose",Tt),Zt(z)}function Zt(I){Wi(I),Ze.remove(I)}function Wi(I){let z=Ze.get(I).programs;z!==void 0&&(z.forEach(function(ce){J.releaseProgram(ce)}),I.isShaderMaterial&&J.releaseShaderCache(I))}this.renderBufferDirect=function(I,z,ce,ie,se,Se){z===null&&(z=he);let Ge=se.isMesh&&se.matrixWorld.determinantAffine()<0,pe=ct(I,z,ce,ie,se);we.setMaterial(ie,Ge);let De=ce.index,Ke=1;if(ie.wireframe===!0){if(De=O.getWireframeAttribute(ce),De===void 0)return;Ke=2}let at=ce.drawRange,St=ce.attributes.position,nt=at.start*Ke,Ct=(at.start+at.count)*Ke;Se!==null&&(nt=Math.max(nt,Se.start*Ke),Ct=Math.min(Ct,(Se.start+Se.count)*Ke)),De!==null?(nt=Math.max(nt,0),Ct=Math.min(Ct,De.count)):St!=null&&(nt=Math.max(nt,0),Ct=Math.min(Ct,St.count));let xn=Ct-nt;if(xn<0||xn===1/0)return;Re.setup(se,ie,pe,ce,De);let Xt,Vt=re;if(De!==null&&(Xt=v.get(De),Vt=Ce,Vt.setIndex(Xt)),se.isMesh)ie.wireframe===!0?(we.setLineWidth(ie.wireframeLinewidth*W()),Vt.setMode(U.LINES)):Vt.setMode(U.TRIANGLES);else if(se.isLine){let kn=ie.linewidth;kn===void 0&&(kn=1),we.setLineWidth(kn*W()),se.isLineSegments?Vt.setMode(U.LINES):se.isLineLoop?Vt.setMode(U.LINE_LOOP):Vt.setMode(U.LINE_STRIP)}else se.isPoints?Vt.setMode(U.POINTS):se.isSprite&&Vt.setMode(U.TRIANGLES);if(se.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))Vt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let kn=se._multiDrawStarts,it=se._multiDrawCounts,Zn=se._multiDrawCount,Ut=De?v.get(De).bytesPerElement:1,nr=Ze.get(ie).currentProgram.getUniforms();for(let Qn=0;Qn<Zn;Qn++)nr.setValue(U,"_gl_DrawID",Qn),Vt.render(kn[Qn]/Ut,it[Qn])}else if(se.isInstancedMesh)Vt.renderInstances(nt,xn,se.count);else if(ce.isInstancedBufferGeometry){let kn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,it=Math.min(ce.instanceCount,kn);Vt.renderInstances(nt,xn,it)}else Vt.render(nt,xn)};function _o(I,z,ce,ie){C!==null&&I.isNodeMaterial&&C.setObject(ie,I),ae===!0&&k.setState(I,ce,!1),I.transparent===!0&&I.side===Nt&&I.forceSinglePass===!1?(I.side=On,I.needsUpdate=!0,ye(I,z,ie),I.side=$i,I.needsUpdate=!0,ye(I,z,ie),I.side=Nt):ye(I,z,ie)}this.compile=function(I,z,ce=null){ce===null&&(ce=I),C!==null&&C.renderStart(I,z,ce),S=D.get(ce),S.init(z),b.push(S),ce.traverseVisible(function(se){se.isLight&&se.layers.test(z.layers)&&(S.pushLight(se),se.castShadow&&S.pushShadow(se))}),I!==ce&&I.traverseVisible(function(se){se.isLight&&se.layers.test(z.layers)&&(S.pushLight(se),se.castShadow&&S.pushShadow(se))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),me=this.localClippingEnabled,ae=k.init(this.clippingPlanes,me),ae===!0&&k.setGlobalState(this.clippingPlanes,z),C!==null&&V.render(S.state.shadowsArray,ce,z);let ie=new Set;return I.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Se=se.material;if(Se)if(Array.isArray(Se))for(let Ge=0;Ge<Se.length;Ge++){let pe=Se[Ge];_o(pe,ce,z,se),ie.add(pe)}else _o(Se,ce,z,se),ie.add(Se)}),S=b.pop(),C!==null&&C.renderEnd(),ie},this.compileAsync=function(I,z,ce=null){let ie=this.compile(I,z,ce);return new Promise(se=>{function Se(){if(ie.forEach(function(Ge){let De=Ze.get(Ge).currentProgram;(De===void 0||De.isReady())&&ie.delete(Ge)}),ie.size===0){se(I);return}setTimeout(Se,10)}Xe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let tr=null;function Ua(I){tr&&tr(I)}function br(){hs.stop()}function Bo(){hs.start()}let hs=new hd;hs.setAnimationLoop(Ua),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(I){tr=I,Ie.setAnimationLoop(I),I===null?hs.stop():hs.start()},Ie.addEventListener("sessionstart",br),Ie.addEventListener("sessionend",Bo),this.render=function(I,z){if(z!==void 0&&z.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(I,z);let ce=Ie.enabled===!0&&Ie.isPresenting===!0,ie=L!==null&&(Ae===null||ce)&&L.begin(B,Ae);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(z),z=Ie.getCamera()),I.isScene===!0&&I.onBeforeRender(B,I,z,Ae),S=D.get(I,b.length),S.init(z),S.state.textureUnits=Je.getTextureUnits(),b.push(S),q.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?oe.setFromArrayCamera(z):N.setFromProjectionMatrix(q,vi,z.reversedDepth),me=this.localClippingEnabled,ae=k.init(this.clippingPlanes,me),_=Ee.get(I,y.length),_.init(),y.push(_),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let Ge=B.xr.getDepthSensingMesh();Ge!==null&&Sr(Ge,z,-1/0,B.sortObjects)}Sr(I,z,0,B.sortObjects),_.finish(),C!==null&&C.updateLights(S.state.lightsArray),B.sortObjects===!0&&_.sort(Ne,ee),G=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,G&&P.addToRenderList(_,I),this.info.autoReset===!0&&this.info.reset(),ae===!0&&k.beginShadows();let se=S.state.shadowsArray;if(V.render(se,I,z),ae===!0&&k.endShadows(),(ie&&L.hasRenderPass())===!1){let Ge=_.opaque,pe=_.transmissive;if(S.setupLights(),z.isArrayCamera){let De=z.cameras;if(pe.length>0)for(let Ke=0,at=De.length;Ke<at;Ke++){let St=De[Ke];Na(Ge,pe,I,St)}G&&P.render(I);for(let Ke=0,at=De.length;Ke<at;Ke++){let St=De[Ke];To(_,I,St,St.viewport)}}else pe.length>0&&Na(Ge,pe,I,z),G&&P.render(I),To(_,I,z)}Ae!==null&&Y===0&&(Je.updateMultisampleRenderTarget(Ae),Je.updateRenderTargetMipmap(Ae)),ie&&L.end(B),I.isScene===!0&&I.onAfterRender(B,I,z),Re.resetDefaultState(),j=-1,fe=null,b.pop(),b.length>0?(S=b[b.length-1],Je.setTextureUnits(S.state.textureUnits),ae===!0&&k.setGlobalState(B.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?_=y[y.length-1]:_=null,C!==null&&C.renderEnd()};function Sr(I,z,ce,ie){if(I.visible===!1)return;if(I.layers.test(z.layers)){if(I.isGroup)ce=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(z);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){let Ge=z.isArrayCamera?oe:N;if(!I.frustumCulled||I.intersectsFrustum(Ge)){ie&&ge.setFromMatrixPosition(I.matrixWorld).applyMatrix4(q);let pe=$.update(I),De=I.material;De.visible&&_.push(I,pe,De,ce,ge.z,null,z)}}else if(I.isMesh||I.isLine||I.isPoints){let Ge=z.isArrayCamera?oe:N;if(!I.frustumCulled||I.intersectsFrustum(Ge)){let pe=$.update(I),De=I.material;if(ie&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ge.copy(I.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ge.copy(pe.boundingSphere.center)),ge.applyMatrix4(I.matrixWorld).applyMatrix4(q)),Array.isArray(De)){let Ke=pe.groups;for(let at=0,St=Ke.length;at<St;at++){let nt=Ke[at],Ct=De[nt.materialIndex];Ct&&Ct.visible&&_.push(I,pe,Ct,ce,ge.z,nt,z)}}else De.visible&&_.push(I,pe,De,ce,ge.z,null,z)}}}let Se=I.children;for(let Ge=0,pe=Se.length;Ge<pe;Ge++)Sr(Se[Ge],z,ce,ie)}function To(I,z,ce,ie){let{opaque:se,transmissive:Se,transparent:Ge}=I;S.setupLightsView(ce),ae===!0&&k.setGlobalState(B.clippingPlanes,ce),ie&&we.viewport(ue.copy(ie)),se.length>0&&us(se,z,ce),Se.length>0&&us(Se,z,ce),Ge.length>0&&us(Ge,z,ce),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Na(I,z,ce,ie){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ie.id]===void 0){let nt=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ie.id]=new Wt(1,1,{generateMipmaps:!0,type:nt?Bn:ai,minFilter:mi,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Se=S.state.transmissionRenderTarget[ie.id],Ge=ie.viewport||ue;Se.setSize(Ge.z*B.transmissionResolutionScale,Ge.w*B.transmissionResolutionScale);let pe=B.getRenderTarget(),De=B.getActiveCubeFace(),Ke=B.getActiveMipmapLevel();B.setRenderTarget(Se),B.getClearColor(le),Te=B.getClearAlpha(),Te<1&&B.setClearColor(16777215,.5),B.clear(),G&&P.render(ce);let at=B.toneMapping;B.toneMapping=es;let St=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),S.setupLightsView(ie),ae===!0&&k.setGlobalState(B.clippingPlanes,ie),us(I,ce,ie),Je.updateMultisampleRenderTarget(Se),Je.updateRenderTargetMipmap(Se),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Ct=0,xn=z.length;Ct<xn;Ct++){let Xt=z[Ct],{object:Vt,geometry:kn,material:it,group:Zn}=Xt;if(it.side===Nt&&Vt.layers.test(ie.layers)){let Ut=it.side;it.side=On,it.needsUpdate=!0,Ha(Vt,ce,ie,kn,it,Zn),it.side=Ut,it.needsUpdate=!0,nt=!0}}nt===!0&&(Je.updateMultisampleRenderTarget(Se),Je.updateRenderTargetMipmap(Se))}B.setRenderTarget(pe,De,Ke),B.setClearColor(le,Te),St!==void 0&&(ie.viewport=St),B.toneMapping=at}function us(I,z,ce){let ie=z.isScene===!0?z.overrideMaterial:null;for(let se=0,Se=I.length;se<Se;se++){let Ge=I[se],{object:pe,geometry:De,group:Ke}=Ge,at=Ge.material;at.allowOverride===!0&&ie!==null&&(at=ie),pe.layers.test(ce.layers)&&Ha(pe,z,ce,De,at,Ke)}}function Ha(I,z,ce,ie,se,Se){C!==null&&se.isNodeMaterial&&C.setObject(I,se),I.onBeforeRender(B,z,ce,ie,se,Se),I.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),se.onBeforeRender(B,z,ce,ie,I,Se),se.transparent===!0&&se.side===Nt&&se.forceSinglePass===!1?(se.side=On,se.needsUpdate=!0,B.renderBufferDirect(ce,z,ie,se,I,Se),se.side=$i,se.needsUpdate=!0,B.renderBufferDirect(ce,z,ie,se,I,Se),se.side=Nt):B.renderBufferDirect(ce,z,ie,se,I,Se),I.onAfterRender(B,z,ce,ie,se,Se)}function te(I){let z=0;for(let ce of I)ce.texture!==null&&z++;return z}function ye(I,z,ce){z.isScene!==!0&&(z=he);let ie=Ze.get(I),se=S.state.lights,Se=S.state.shadowsArray,Ge=se.state.version,pe=J.getParameters(I,se.state,Se,z,ce,S.state.lightProbeGridArray),De=J.getProgramCacheKey(pe),Ke=ie.programs;ie.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?z.environment:null,ie.fog=z.fog;let at=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ie.envMap=M.get(I.envMap||ie.environment,at),ie.envMapRotation=ie.environment!==null&&I.envMap===null?z.environmentRotation:I.envMapRotation,Ke===void 0&&(I.addEventListener("dispose",Tt),Ke=new Map,ie.programs=Ke,ie.programVariants=new Map);let St=Ke.get(De);if(St!==void 0){if(ie.currentProgram===St&&ie.lightsStateVersion===Ge)return ht(I,pe),St}else pe.uniforms=J.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,ce,pe),I.onBeforeCompile(pe,B),St=J.acquireProgram(pe,De),Ke.set(De,St),ie.uniforms=pe.uniforms;let nt=ie.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(nt.clippingPlanes=k.uniform),ht(I,pe),ie.needsLights=zt(I),ie.lightsStateVersion=Ge,ie.needsLights&&(nt.ambientLightColor.value=se.state.ambient,nt.lightProbe.value=se.state.probe,nt.sunLights.value=se.state.sun,nt.sunLightShadows.value=se.state.sunShadow,nt.directionalLights.value=se.state.directional,nt.directionalLightShadows.value=se.state.directionalShadow,nt.spotLights.value=se.state.spot,nt.spotLightShadows.value=se.state.spotShadow,nt.rectAreaLights.value=se.state.rectArea,nt.ltc_1.value=se.state.rectAreaLTC1,nt.ltc_2.value=se.state.rectAreaLTC2,nt.pointLights.value=se.state.point,nt.pointLightShadows.value=se.state.pointShadow,nt.hemisphereLights.value=se.state.hemi,nt.sunShadowMatrix.value=se.state.sunShadowMatrix,nt.sunShadowCascade.value=se.state.sunShadowCascade,nt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,nt.spotLightMatrix.value=se.state.spotLightMatrix,nt.spotLightMap.value=se.state.spotLightMap,nt.pointShadowMatrix.value=se.state.pointShadowMatrix),ie.numLightProbeGrids=te(S.state.lightProbeGridArray),ie.currentProgram=St,ie.uniformsList=null,St}function Fe(I,z,ce,ie,se){let Se=Ze.get(I),Ge=Se.currentProgram.id+","+ie+","+se,pe=Se.programVariants.get(Ge);return pe===void 0?(pe=ye(I,z,ce),Se.programVariants.set(Ge,pe)):(Se.currentProgram=pe,Se.uniformsList=null,Se.outputColorSpace=ie,Se.toneMapping=se),pe}function ot(I){if(I.uniformsList===null){let z=I.currentProgram.getUniforms();I.uniformsList=ao.seqWithValue(z.seq,I.uniforms)}return I.uniformsList}function ht(I,z){let ce=Ze.get(I);ce.outputColorSpace=z.outputColorSpace,ce.batching=z.batching,ce.batchingColor=z.batchingColor,ce.instancing=z.instancing,ce.instancingColor=z.instancingColor,ce.instancingMorph=z.instancingMorph,ce.skinning=z.skinning,ce.morphTargets=z.morphTargets,ce.morphNormals=z.morphNormals,ce.morphColors=z.morphColors,ce.morphTargetsCount=z.morphTargetsCount,ce.numClippingPlanes=z.numClippingPlanes,ce.numIntersection=z.numClipIntersection,ce.vertexAlphas=z.vertexAlphas,ce.vertexTangents=z.vertexTangents,ce.toneMapping=z.toneMapping}function ct(I,z,ce,ie,se){z.isScene!==!0&&(z=he),Je.resetTextureUnits();let Se=z.fog,Ge=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?z.environment:null,pe=Ae===null?B.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Rt.workingColorSpace,De=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Ke=M.get(ie.envMap||Ge,De),at=ie.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,St=!!ce.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),nt=!!ce.morphAttributes.position,Ct=!!ce.morphAttributes.normal,xn=!!ce.morphAttributes.color,Xt=es;ie.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Xt=B.toneMapping);let Vt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,kn=Vt!==void 0?Vt.length:0,it=Ze.get(ie),Zn=S.state.lights;if(ae===!0&&(me===!0||I!==fe)){let hn=I===fe&&ie.id===j;k.setState(ie,I,hn)}let Ut=!1,nr=!1;ie.version===it.__version?it.needsLights&&it.lightsStateVersion!==Zn.state.version||se.isBatchedMesh&&it.batching===!1||!se.isBatchedMesh&&it.batching===!0||se.isBatchedMesh&&it.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&it.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&it.instancing===!1||!se.isInstancedMesh&&it.instancing===!0||se.isSkinnedMesh&&it.skinning===!1||!se.isSkinnedMesh&&it.skinning===!0||se.isInstancedMesh&&it.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&it.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&it.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&it.instancingMorph===!1&&se.morphTexture!==null||it.envMap!==Ke||ie.fog===!0&&it.fog!==Se||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==k.numPlanes||it.numIntersection!==k.numIntersection)||it.vertexAlphas!==at||it.vertexTangents!==St||it.morphTargets!==nt||it.morphNormals!==Ct||it.morphColors!==xn||it.morphTargetsCount!==kn||it.numLightProbeGrids!==te(S.state.lightProbeGridArray)?Ut=!0:(it.outputColorSpace!==pe||it.toneMapping!==Xt)&&(nr=!0):(Ut=!0,it.__version=ie.version);let Qn=it.currentProgram;(Ut===!0||nr===!0)&&(Qn=nr===!0?Fe(ie,z,se,pe,Xt):ye(ie,z,se),C&&ie.isNodeMaterial&&C.onUpdateProgram(ie,Qn,it));let Oa=!1,Is=!1,ir=!1,Pt=Qn.getUniforms(),Un=it.uniforms;if(we.useProgram(Qn.program)&&(Oa=!0,Is=!0,ir=!0),ie.id!==j&&(j=ie.id,Is=!0),Oa||fe!==I){we.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Pt.setValue(U,"projectionMatrix",I.projectionMatrix),Pt.setValue(U,"viewMatrix",I.matrixWorldInverse);let In=Pt.map.cameraPosition;In!==void 0&&In.setValue(U,_e.setFromMatrixPosition(I.matrixWorld)),et.logarithmicDepthBuffer&&Pt.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Pt.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),fe!==I&&(fe=I,Is=!0,ir=!0)}if(it.needsLights&&(Zn.state.sunShadowMap.length>0&&Pt.setValue(U,"sunShadowMap",Zn.state.sunShadowMap,Je),Zn.state.directionalShadowMap.length>0&&Pt.setValue(U,"directionalShadowMap",Zn.state.directionalShadowMap,Je),Zn.state.spotShadowMap.length>0&&Pt.setValue(U,"spotShadowMap",Zn.state.spotShadowMap,Je),Zn.state.pointShadowMap.length>0&&Pt.setValue(U,"pointShadowMap",Zn.state.pointShadowMap,Je)),se.isSkinnedMesh){Pt.setOptional(U,se,"bindMatrix"),Pt.setOptional(U,se,"bindMatrixInverse");let hn=se.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Pt.setValue(U,"boneTexture",hn.boneTexture,Je))}se.isBatchedMesh&&(Pt.setOptional(U,se,"batchingTexture"),Pt.setValue(U,"batchingTexture",se._matricesTexture,Je),Pt.setOptional(U,se,"batchingIdTexture"),Pt.setValue(U,"batchingIdTexture",se._indirectTexture,Je),Pt.setOptional(U,se,"batchingColorTexture"),se._colorsTexture!==null&&Pt.setValue(U,"batchingColorTexture",se._colorsTexture,Je));let Ti=ce.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&ne.update(se,ce,Qn),(Is||it.receiveShadow!==se.receiveShadow)&&(it.receiveShadow=se.receiveShadow,Pt.setValue(U,"receiveShadow",se.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&z.environment!==null&&(Un.envMapIntensity.value=z.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=Jw()),Is){if(Pt.setValue(U,"toneMappingExposure",B.toneMappingExposure),it.needsLights&&jt(Un,ir),Se&&ie.fog===!0&&de.refreshFogUniforms(Un,Se),de.refreshMaterialUniforms(Un,ie,Pe,ze,S.state.transmissionRenderTarget[I.id]),it.needsLights&&it.numLightProbeGrids>0){let hn=w,In=0;for(let fs of S.state.lightProbeGridArray)fs.texture!==null&&(hn.textures[In]=fs.texture,hn.min[In]=fs.boundingBox.min,hn.max[In]=fs.boundingBox.max,hn.resolution[In]=fs.resolution,In++);for(let fs in hn)hn[fs].length=In;Un.probesSH.value=hn.textures,Un.probesMin.value=hn.min,Un.probesMax.value=hn.max,Un.probesResolution.value=hn.resolution}ao.upload(U,ot(it),Un,Je)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ao.upload(U,ot(it),Un,Je),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Pt.setValue(U,"center",se.center),Pt.setValue(U,"modelViewMatrix",se.modelViewMatrix),Pt.setValue(U,"normalMatrix",se.normalMatrix),Pt.setValue(U,"modelMatrix",se.matrixWorld),ie.uniformsGroups!==void 0){let hn=ie.uniformsGroups;for(let In=0,fs=hn.length;In<fs;In++){let mu=hn[In];$e.update(mu,Qn),$e.bind(mu,Qn)}}return Qn}function jt(I,z){I.ambientLightColor.needsUpdate=z,I.lightProbe.needsUpdate=z,I.sunLights.needsUpdate=z,I.sunLightShadows.needsUpdate=z,I.directionalLights.needsUpdate=z,I.directionalLightShadows.needsUpdate=z,I.pointLights.needsUpdate=z,I.pointLightShadows.needsUpdate=z,I.spotLights.needsUpdate=z,I.spotLightShadows.needsUpdate=z,I.rectAreaLights.needsUpdate=z,I.hemisphereLights.needsUpdate=z}function zt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return Ae},this.setRenderTargetTextures=function(I,z,ce){let ie=Ze.get(I);ie.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Ze.get(I.texture).__webglTexture=z,Ze.get(I.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ce,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,z){let ce=Ze.get(I);ce.__webglFramebuffer=z,ce.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(I,z=0,ce=0){Ae=I,X=z,Y=ce;let ie=null,se=!1,Se=!1;if(I){let pe=Ze.get(I);if(pe.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(U.FRAMEBUFFER,pe.__webglFramebuffer),ue.copy(I.viewport),Ue.copy(I.scissor),He=I.scissorTest,we.viewport(ue),we.scissor(Ue),we.setScissorTest(He),j=-1;return}else if(pe.__webglFramebuffer===void 0)Je.setupRenderTarget(I);else if(pe.__hasExternalTextures)Je.rebindTextures(I,Ze.get(I.texture).__webglTexture,Ze.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let at=I.depthTexture;if(pe.__boundDepthTexture!==at){if(at!==null&&Ze.has(at)&&(I.width!==at.image.width||I.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(I)}}let De=I.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Se=!0);let Ke=Ze.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ke[z])?ie=Ke[z][ce]:ie=Ke[z],se=!0):I.samples>0&&Je.useMultisampledRTT(I)===!1?ie=Ze.get(I).__webglMultisampledFramebuffer:Array.isArray(Ke)?ie=Ke[ce]:ie=Ke,ue.copy(I.viewport),Ue.copy(I.scissor),He=I.scissorTest}else ue.copy(Z).multiplyScalar(Pe).floor(),Ue.copy(Me).multiplyScalar(Pe).floor(),He=xe;if(ce!==0&&(ie=Q),we.bindFramebuffer(U.FRAMEBUFFER,ie)&&we.drawBuffers(I,ie),we.viewport(ue),we.scissor(Ue),we.setScissorTest(He),se){let pe=Ze.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe.__webglTexture,ce)}else if(Se){let pe=z;for(let De=0;De<I.textures.length;De++){let Ke=Ze.get(I.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,Ke.__webglTexture,ce,pe)}}else if(I!==null&&ce!==0){let pe=Ze.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,ce)}j=-1};function ln(I){let z=Ze.get(I);return(z.__readFormat!==I.format||z.__readType!==I.type)&&(z.__readFormat=I.format,z.__readType=I.type,z.__formatReadable=et.textureFormatReadable(I.format),z.__typeReadable=et.textureTypeReadable(I.type)),z}this.readRenderTargetPixels=function(I,z,ce,ie,se,Se,Ge,pe=0){if(!(I&&I.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ze.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ge!==void 0&&(De=De[Ge],Array.isArray(De)&&(De=De[0])),De){we.bindFramebuffer(U.FRAMEBUFFER,De);try{let Ke=I.textures[pe],at=Ke.format,St=Ke.type;I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let nt=ln(Ke);if(nt.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=I.width-ie&&ce>=0&&ce<=I.height-se&&U.readPixels(z,ce,ie,se,be.convert(at),be.convert(St),Se)}finally{let Ke=Ae!==null?Ze.get(Ae).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(I,z,ce,ie,se,Se,Ge,pe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ze.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ge!==void 0&&(De=De[Ge],Array.isArray(De)&&(De=De[0])),De)if(z>=0&&z<=I.width-ie&&ce>=0&&ce<=I.height-se){we.bindFramebuffer(U.FRAMEBUFFER,De);let Ke=I.textures[pe],at=Ke.format,St=Ke.type;I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let nt=ln(Ke);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.bufferData(U.PIXEL_PACK_BUFFER,Se.byteLength,U.STREAM_READ),U.readPixels(z,ce,ie,se,be.convert(at),be.convert(St),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let xn=Ae!==null?Ze.get(Ae).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,xn);let Xt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Df(U,Xt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Se),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ct),U.deleteSync(Xt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,z=null,ce=0){let ie=Math.pow(2,-ce),se=Math.floor(I.image.width*ie),Se=Math.floor(I.image.height*ie),Ge=z!==null?z.x:0,pe=z!==null?z.y:0;Je.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,ce,0,0,Ge,pe,se,Se),we.unbindTexture()},this.copyTextureToTexture=function(I,z,ce=null,ie=null,se=0,Se=0){let Ge,pe,De,Ke,at,St,nt,Ct,xn,Xt=I.isCompressedTexture?I.mipmaps[Se]:I.image;if(ce!==null)Ge=ce.max.x-ce.min.x,pe=ce.max.y-ce.min.y,De=ce.isBox3?ce.max.z-ce.min.z:1,Ke=ce.min.x,at=ce.min.y,St=ce.isBox3?ce.min.z:0;else{let Pt=Math.pow(2,-se);Ge=Math.floor(Xt.width*Pt),pe=Math.floor(Xt.height*Pt),I.isDataArrayTexture?De=Xt.depth:I.isData3DTexture?De=Math.floor(Xt.depth*Pt):De=1,Ke=0,at=0,St=0}ie!==null?(nt=ie.x,Ct=ie.y,xn=ie.z):(nt=0,Ct=0,xn=0);let Vt=be.convert(z.format),kn=be.convert(z.type),it;z.isData3DTexture?(Je.setTexture3D(z,0),it=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Je.setTexture2DArray(z,0),it=U.TEXTURE_2D_ARRAY):(Je.setTexture2D(z,0),it=U.TEXTURE_2D),we.activeTexture(U.TEXTURE0),we.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),we.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),we.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Zn=we.getParameter(U.UNPACK_ROW_LENGTH),Ut=we.getParameter(U.UNPACK_IMAGE_HEIGHT),nr=we.getParameter(U.UNPACK_SKIP_PIXELS),Qn=we.getParameter(U.UNPACK_SKIP_ROWS),Oa=we.getParameter(U.UNPACK_SKIP_IMAGES);we.pixelStorei(U.UNPACK_ROW_LENGTH,Xt.width),we.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xt.height),we.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),we.pixelStorei(U.UNPACK_SKIP_ROWS,at),we.pixelStorei(U.UNPACK_SKIP_IMAGES,St);let Is=I.isDataArrayTexture||I.isData3DTexture,ir=z.isDataArrayTexture||z.isData3DTexture;if(I.isDepthTexture){let Pt=Ze.get(I),Un=Ze.get(z),Ti=Ze.get(Pt.__renderTarget),hn=Ze.get(Un.__renderTarget);we.bindFramebuffer(U.READ_FRAMEBUFFER,Ti.__webglFramebuffer),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let In=0;In<De;In++)Is&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.get(I).__webglTexture,se,St+In),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.get(z).__webglTexture,Se,xn+In)),U.blitFramebuffer(Ke,at,Ke+Ge,at+pe,nt,Ct,nt+Ge,Ct+pe,U.DEPTH_BUFFER_BIT,U.NEAREST);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(se!==0||I.isRenderTargetTexture||Ze.has(I)){let Pt=Ze.get(I),Un=Ze.get(z);we.bindFramebuffer(U.READ_FRAMEBUFFER,F),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,K);for(let Ti=0;Ti<De;Ti++)Is?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.__webglTexture,se,St+Ti):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,se),ir?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Un.__webglTexture,Se,xn+Ti):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Un.__webglTexture,Se),se!==0?U.blitFramebuffer(Ke,at,Ke+Ge,at+pe,nt,Ct,nt+Ge,Ct+pe,U.COLOR_BUFFER_BIT,U.NEAREST):ir?U.copyTexSubImage3D(it,Se,nt,Ct,xn+Ti,Ke,at,Ge,pe):U.copyTexSubImage2D(it,Se,nt,Ct,Ke,at,Ge,pe);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ir?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(it,Se,nt,Ct,xn,Ge,pe,De,Vt,kn,Xt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(it,Se,nt,Ct,xn,Ge,pe,De,Vt,Xt.data):U.texSubImage3D(it,Se,nt,Ct,xn,Ge,pe,De,Vt,kn,Xt):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Se,nt,Ct,Ge,pe,Vt,kn,Xt.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Se,nt,Ct,Xt.width,Xt.height,Vt,Xt.data):U.texSubImage2D(U.TEXTURE_2D,Se,nt,Ct,Ge,pe,Vt,kn,Xt);we.pixelStorei(U.UNPACK_ROW_LENGTH,Zn),we.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut),we.pixelStorei(U.UNPACK_SKIP_PIXELS,nr),we.pixelStorei(U.UNPACK_SKIP_ROWS,Qn),we.pixelStorei(U.UNPACK_SKIP_IMAGES,Oa),Se===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(it),we.unbindTexture()},this.initRenderTarget=function(I){Ze.get(I).__webglFramebuffer===void 0&&Je.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Je.setTextureCube(I,0):I.isData3DTexture?Je.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Je.setTexture2DArray(I,0):Je.setTexture2D(I,0),we.unbindTexture()},this.resetState=function(){X=0,Y=0,Ae=null,we.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};function is(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new wt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Ed(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let p=Ed(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Ed(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new qt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);a.setComponent(u+f,p,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var ba=new H;function Si(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ba.copy(e),ba[n]=0,ba.normalize();let l=.5*o/(o+a),h=1-ba.angleTo(i)/c;return Math.sign(ba[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Ol=class i extends It{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,h=new H(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new H,A=.5/o;for(let g=0,m=0;g<f.length;g+=3,m+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*A,l.y-=Math.sign(l.y)*A,l.z-=Math.sign(l.z)*A,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*r,f[g+1]=h.y*Math.sign(c.y)+l.y*r,f[g+2]=h.z*Math.sign(c.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[m+0]=Si(x,l,"z","y",r,n),d[m+1]=1-Si(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[m+0]=1-Si(x,l,"z","y",r,n),d[m+1]=1-Si(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[m+0]=1-Si(x,l,"x","z",r,e),d[m+1]=Si(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[m+0]=1-Si(x,l,"x","z",r,e),d[m+1]=1-Si(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[m+0]=1-Si(x,l,"x","y",r,e),d[m+1]=1-Si(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[m+0]=Si(x,l,"x","y",r,e),d[m+1]=1-Si(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ke=Math.PI*2,Bt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vt=(i,e,t)=>i+(e-i)*t,Lt=i=>(i=Bt(i),i*i*i*(i*(i*6-15)+10)),Sd=(i,e,t,n)=>vt(i,e,1-Math.exp(-t*n)),en=class{constructor(e=0,t=8){this.value=this.target=e,this.speed=0,this.rate=t}set(e){return this.value=this.target=e,this.speed=0,e}step(e,t=this.target){this.target=t;let n=this.rate,s=Math.exp(-n*e),r=this.value-t,o=this.speed+n*r;return this.value=t+(r+o*e)*s,this.speed=(this.speed-n*o*e)*s,this.value}};function gn(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var rs={hall:14015453,dusk:1053723,steel:12173251,dark:2501425,paint:15527660,blue:2905599,orange:15754270,yellow:15971871,ok:1549670,ng:15024172},Be=(i,e=0,t=.45,n=.3,s=0)=>({color:new Ye(i),metal:e,rough:t,grain:n,brush:s}),T={steel:Be(13028045,1,.3,.04,.55),chrome:Be(14475233,1,.13,0,.12),alu:Be(12896459,1,.42,.3,.2),iron:Be(7765121,.9,.5,.75,0),brass:Be(13214026,1,.3,.05,.3),copper:Be(13073234,1,.34,.1,.2),screw:Be(2829874,.85,.42,.1,.1),black:Be(1645343,0,.42,.5),charcoal:Be(3356734,.05,.46,.5),rubber:Be(1710877,0,.88,.7),white:Be(15264490,0,.36,.45),grey:Be(10134183,0,.42,.45),slate:Be(5858155,0,.44,.45),blue:Be(2049752,0,.36,.4),yellow:Be(15773202,0,.42,.45),red:Be(13772827,0,.34,.2),green:Be(1217114,0,.36,.3),hole:Be(329223,0,.95,0)},Ht=(i,e)=>({...i,color:new Ye(e)});function Zw(){let e=gn(7),t=(...l)=>{let h=new Float32Array(262144);for(let[f,u,d]of l){let p=Float32Array.from({length:f*u},()=>(e()-.5)*d),x=new Uint16Array(512*2),A=new Float32Array(512);for(let m=0;m<512;m++){let E=m/512*f;x[m*2]=E,x[m*2+1]=(x[m*2]+1)%f;let w=E-x[m*2];A[m]=w*w*(3-2*w)}let g=new Float32Array(f);for(let m=0;m<512;m++){let E=m/512*u,w=Math.floor(E),_=(w+1)%u,S=E-w,y=S*S*(3-2*S);for(let b=0;b<f;b++)g[b]=p[w*f+b]*(1-y)+p[_*f+b]*y;for(let b=0;b<512;b++)h[m*512+b]+=g[x[b*2]]*(1-A[b])+g[x[b*2+1]]*A[b]}}return h},n=t([37,37,.7],[89,89,.55],[181,181,.4],[256,256,.22]),s=t([2,96,1],[5,220,1],[11,256,.6]),r=t([3,3,1],[7,7,.6],[17,17,.4],[43,43,.25],[128,128,.3]),o=new Uint8Array(512*512*4),a=l=>Bt(127.5+l*127.5,0,255);for(let l=0;l<512;l++)for(let h=0;h<512;h++){let f=l*512+h,u=(l+1)%512*512+h;o[f*4]=a((n[l*512+(h+1)%512]-n[f])*5),o[f*4+1]=a((n[u]-n[f])*5),o[f*4+2]=a((s[u]-s[f])*1.6),o[f*4+3]=a(r[f]*1.1)}let c=new Es(o,512,512);return c.wrapS=c.wrapT=$n,c.minFilter=mi,c.magFilter=bn,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}var jw,Gl=()=>jw??={value:Zw()},Md=.4,$w=`
vec3 tilt(vec3 n, vec3 eye, vec2 at, vec2 by) {
  vec3 a = dFdx(eye), b = dFdy(eye);
  vec2 s = dFdx(at), t = dFdy(at);
  vec3 u = cross(b, n), v = cross(n, a);
  vec3 T = u * s.x + v * t.x, B = u * s.y + v * t.y;
  float most = max(dot(T, T), dot(B, B));
  if (most == 0.0) return n;
  float k = inversesqrt(most);
  return normalize(n - (T * by.x + B * by.y) * k * faceSign);
}`;function Ss(i){return i.vertexColors=!0,i.onBeforeCompile=e=>{e.uniforms.grainMap=Gl(),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 surf;
attribute vec2 lay;
varying vec4 vSurf;
varying vec2 vLay;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSurf = surf;
vLay = lay;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D grainMap;
varying vec4 vSurf;
varying vec2 vLay;
#define faceSign (gl_FrontFacing ? 1.0 : -1.0)
${$w}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec4 fine = texture2D(grainMap, vLay);
        float smudge = texture2D(grainMap, vLay * 0.19 + 0.37).a - 0.5;
        diffuseColor.rgb *= 1.0 + smudge * mix(0.14, 0.2, vSurf.x) + (fine.a - 0.5) * 0.05;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(roughness * (vSurf.y + smudge * 0.22 * (0.4 + vSurf.y) + (fine.b - 0.5) * vSurf.w * 0.3), 0.05, 1.0);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vSurf.x;").replace("#include <normal_fragment_maps>","normal = tilt(normal, -vViewPosition, vLay, (fine.rg - 0.5) * vSurf.z * vSurf.z * 0.32 + vec2(0.0, (fine.b - 0.5) * vSurf.w * 0.5));")},i}var ci={surface:Ss(new gt({roughness:1})),coated:Ss(new Wn({roughness:1,clearcoat:.6,clearcoatRoughness:.1})),glass:new Wn({color:658708,metalness:0,roughness:.04,clearcoat:1,clearcoatRoughness:.03}),lamp:new yt({vertexColors:!0})};function Dt(i,e=ci.surface,t=0,n=0,s=0){let r=new st(i,e);return r.position.set(t,n,s),r.castShadow=!0,r.receiveShadow=!0,r}var vd=0;function ey(i,e){let t=i.attributes.position;i.computeBoundingBox();let n=i.boundingBox.getSize(new H).toArray(),s=n.indexOf(Math.max(...n)),r=new Float32Array(t.count*2),o=new H,a=new H,c=new H,l=vd*.618%1,h=vd++*.414%1;for(let f=0;f<t.count;f+=3){o.fromBufferAttribute(t,f),a.fromBufferAttribute(t,f+1).sub(o),c.fromBufferAttribute(t,f+2).sub(o),a.cross(c);let u=[Math.abs(a.x),Math.abs(a.y),Math.abs(a.z)],d=u[1]>=u[0]&&u[1]>=u[2]?1:u[0]>=u[2]?0:2,[p,x]=d===0?[2,1]:d===1?[0,2]:[0,1];!e&&x===s&&([p,x]=[x,p]);for(let A=f;A<f+3;A++){let g=[t.getX(A),t.getY(A),t.getZ(A)];r[A*2]=g[p]*Md+l,r[A*2+1]=(e&&d===1?Math.hypot(g[0],g[2]):g[x])*Md+h}}i.setAttribute("lay",new qt(r,2))}function ss(i,e,t=0,n=0,s=0,r=0,o=0,a=0){let c=typeof e=="number"?Be(e):e,l=i.index?i.toNonIndexed():i.clone();for(let w of Object.keys(l.attributes))w!=="position"&&w!=="normal"&&l.deleteAttribute(w);ey(l,i.userData.ring),(r||o||a)&&l.applyMatrix4(new dt().makeRotationFromEuler(new Sn(r,o,a))),l.translate(t,n,s);let h=l.attributes.position.count,f=new Float32Array(h*3),u=new Uint8Array(h*4),{r:d,g:p,b:x}=c.color,[A,g,m,E]=[c.metal,c.rough,c.grain,c.brush].map(w=>Math.round(Bt(w)*255));for(let w=0;w<h;w++)f[w*3]=d,f[w*3+1]=p,f[w*3+2]=x,u[w*4]=A,u[w*4+1]=g,u[w*4+2]=m,u[w*4+3]=E;return l.setAttribute("color",new qt(f,3)),l.setAttribute("surf",new qt(u,4,!0)),l}var bd=i=>is(i,!1),We=class{constructor(){jn(this,"parts",[]);jn(this,"lamps",[]);jn(this,"panes",[])}put(e,t,n,s,r,o,a,c){return this.parts.push(ss(e,t,n,s,r,o,a,c)),this}glow(e,t,n,s,r,o,a,c,l){let h=Be(t);return h.color.multiplyScalar(n),this.lamps.push(ss(e,h,s,r,o,a,c,l)),this}pane(e,t,n,s,r,o,a){return this.panes.push(ss(e,T.hole,t,n,s,r,o,a)),this}box(e,t,n,s,r,o,a,c=.012){return this.put(ty(t,n,s,c),e,r,o,a)}rod(e,t,n,s,r,o,a="y",c=24,l=t){return this.put(Gt(t,n,c,l),e,s,r,o,a==="z"?Math.PI/2:0,0,a==="x"?-Math.PI/2:0)}screw(e,t,n,s="y",r=.022,o=T.screw){let[a,c]={y:[0,0],"-y":[Math.PI,0],x:[0,-Math.PI/2],"-x":[0,Math.PI/2],z:[Math.PI/2,0],"-z":[-Math.PI/2,0]}[s];return this.put(ny(r),o,e,t,n,a,0,c),this.put(iy(r),T.hole,e,t,n,a,0,c)}hose(e,t,n=.02,s=t.length*7){return this.put(new jr(new fr(t.map(r=>new H(...r))),s,n,9),e)}conduit(e,t,n=.03,s=.028){let r=new fr(t.map(f=>new H(...f))),o=Math.max(4,Math.round(r.getLength()/s)*2),a=new jr(r,o,n,12),c=a.attributes.position,l=new H,h=new H;for(let f=0;f<=o;f+=2){r.getPointAt(f/o,l);for(let u=f*13;u<f*13+13;u++)h.fromBufferAttribute(c,u).lerp(l,.17),c.setXYZ(u,h.x,h.y,h.z)}return a.computeVertexNormals(),this.put(a,e)}scale(e){for(let t of[this.parts,this.lamps,this.panes])for(let n of t)n.scale(e,e,e);return this}add(e,t=0,n=0,s=0,r=0,o=0,a=0){let c=new dt().makeRotationFromEuler(new Sn(r,o,a)).setPosition(t,n,s);for(let l of["parts","lamps","panes"])for(let h of e[l])this[l].push(h.clone().applyMatrix4(c));return this}get geometry(){return bd(this.parts)}mesh(e=ci.surface){let t=Dt(this.geometry,e);for(let[n,s]of[[this.lamps,ci.lamp],[this.panes,ci.glass]]){if(!n.length)continue;let r=Dt(bd(n),s);r.castShadow=!1,t.add(r)}return t}},_d=i=>(i.userData.ring=!0,i),uo=(i,e,t,n=.02,s=2)=>new Ol(i,e,t,s,Math.min(n,i/2.01,e/2.01,t/2.01)),Gt=(i,e,t=32,n=i)=>_d(new Hn(n,i,e,t));function ty(i,e,t,n=.012){let s=[i/2,e/2,t/2],r=Math.min(n,i/2.2,e/2.2,t/2.2),o=[],a=[],c=(u,d)=>u.map((p,x)=>p*(x===d?s[x]:s[x]-r)),l=u=>{let[d,p,x]=u.map(([w,_])=>c(w,_)),A=p.map((w,_)=>w-d[_]),g=x.map((w,_)=>w-d[_]),m=[A[1]*g[2]-A[2]*g[1],A[2]*g[0]-A[0]*g[2],A[0]*g[1]-A[1]*g[0]],E=u[0][0].reduce((w,_,S)=>w+m[S]*(c(...u[0])[S]+p[S]+x[S]),0);for(let[w,_]of E<0?[u[0],u[2],u[1]]:u)o.push(...c(w,_)),a.push(...[0,1,2].map(S=>S===_?w[S]:0))},h=(u,d,p,x)=>(l([u,d,p]),l([u,p,x]));for(let u=0;u<3;u++){let[d,p]=[(u+1)%3,(u+2)%3],x=(A,g,m)=>{let E=[];return E[u]=A,E[d]=g,E[p]=m,E};for(let A of[-1,1]){h([x(A,-1,-1),u],[x(A,1,-1),u],[x(A,1,1),u],[x(A,-1,1),u]);for(let g of[-1,1])h([x(A,g,-1),u],[x(A,g,1),u],[x(A,g,1),d],[x(A,g,-1),d])}}for(let u of[-1,1])for(let d of[-1,1])for(let p of[-1,1])l([[[u,d,p],0],[[u,d,p],1],[[u,d,p],2]]);let f=new wt;return f.setAttribute("position",new tt(o,3)),f.setAttribute("normal",new tt(a,3)),f}function Oe(i,e=36){let t=[],n=[];for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[c,l]=i[r],h=Math.hypot(c-o,l-a);if(!h)continue;let[f,u]=[(l-a)/h,(o-c)/h];for(let d=0;d<e;d++){let[p,x,A,g]=[Math.cos(d/e*ke),Math.sin(d/e*ke),Math.cos((d+1)/e*ke),Math.sin((d+1)/e*ke)],m=[[o,a,p,x],[c,l,p,x],[c,l,A,g],[o,a,A,g]];for(let E of o===0?[0,1,2]:c===0?[0,1,3]:[0,1,2,0,2,3]){let[w,_,S,y]=m[E];t.push(S*w,_,y*w),n.push(S*f,u,y*f)}}}let s=new wt;return s.setAttribute("position",new tt(t,3)),s.setAttribute("normal",new tt(n,3)),_d(s)}var Bd=i=>{let e=new Map;return t=>e.get(t)??e.set(t,i(t)).get(t)},ny=Bd(i=>Oe([[i,0],[i,i*.95],[i*.88,i*1.08],[0,i*1.08]],14)),iy=Bd(i=>new Hn(i*.52,i*.52,i*.02,6).translate(0,i*1.09,0));function Td(i,e){let t=i/2,[n,s,r,o,a]=[i*.1,i*.06,i*.2,i*.3,i*.05],c=[[-t+a,-t],[-n,-t],[-n,-t+s],[-r,-t+s],[-r,-t+o*.6],[-n,-t+o],[n,-t+o],[r,-t+o*.6],[r,-t+s],[n,-t+s],[n,-t],[t-a,-t]],l=new Ft;for(let h=0;h<4;h++){let[f,u]=[[1,0],[0,1],[-1,0],[0,-1]][h];c.forEach(([d,p],x)=>l[h||x?"lineTo":"moveTo"](d*f-p*u,d*u+p*f))}return l.closePath(),new mn(l,{depth:e,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,-e/2,0)}function yn(i,e,t){let n=new Ft,[s,r]=[i/2,e/2];return n.moveTo(-s+t,-r),n.lineTo(s-t,-r).absarc(s-t,-r+t,t,-Math.PI/2,0),n.lineTo(s,r-t).absarc(s-t,r-t,t,0,Math.PI/2),n.lineTo(-s+t,r).absarc(-s+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-s,-r+t).absarc(-s+t,-r+t,t,Math.PI,Math.PI*1.5),n}function Vs(i,e=28,t=2.4){let n=[],s=[];for(let[a,c,l,h=0,f=0]of i)for(let u=0;u<e;u++){let[d,p]=[Math.cos(u/e*ke),Math.sin(u/e*ke)],x=(Math.abs(d)**t+Math.abs(p)**t)**(-1/t);n.push(d*x*c+f,a,p*x*l+h)}let r=(i.length-1)*e;for(let a of[0,i.length-1])n.push(i[a][4]??0,i[a][0],i[a][3]??0);for(let a=0;a<e;a++){let c=(a+1)%e;for(let l=0;l<r;l+=e)s.push(l+a,l+e+a,l+c,l+c,l+e+a,l+e+c);s.push(r+e,a,c,r+e+1,r+c,r+a)}let o=new wt;return o.setAttribute("position",new tt(n,3)),o.setIndex(s),o.computeVertexNormals(),o}function fo(i,e,t,n=new Ft,s=0){let r=Math.acos((e-t)/i);return n.absarc(s,0,e,r,ke-r,!1),n.absarc(s+i,0,t,-r,r,!1),n.closePath(),n}function an(i,e,t=.008,n=14){return new mn(i,{depth:e-t*2,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:1,curveSegments:n}).translate(0,0,-e/2+t)}function En(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ms(n);return s.colorSpace=sn,s.anisotropy=8,s}function sy({radius:i=.34,bolts:e=6,chip:t=!1}={}){let n=new Ft;t?(n.absarc(0,0,i,.3,ke-.3,!1),n.lineTo(i*.8,-i*.16),n.lineTo(i*.73,i*.05),n.lineTo(i*.84,i*.2),n.closePath()):n.absarc(0,0,i,0,ke,!1);let s=(u,d,p)=>{let x=new dn;x.absarc(u,d,p,0,ke,!0),n.holes.push(x)};s(0,0,i*.32);for(let u=0;u<e;u++){let d=u/6*ke+ke/12;s(Math.cos(d)*i*.7,Math.sin(d)*i*.7,i*.125)}let r=.01,o={bevelEnabled:!0,bevelSize:r,bevelOffset:-r,bevelThickness:r,bevelSegments:2,curveSegments:40},a=new mn(n,{...o,depth:.07}),c=new Ft;c.absarc(0,0,i*.47,0,ke,!1);let l=new dn;l.absarc(0,0,i*.32,0,ke,!0),c.holes.push(l);let h=new mn(c,{...o,depth:.15}),f=is([a,h],!1);return f.rotateX(-Math.PI/2),f.translate(0,r,0),f.userData.ring=!0,f}var yr=(i,e=T.steel)=>ss(sy(i),{...e,rough:.27,brush:.4});function Cd(i,e,t,n){let s={target:i.getRenderTarget(),background:e.background,override:e.overrideMaterial,env:e.environmentIntensity,shadows:i.shadowMap.autoUpdate,tone:i.toneMapping};i.shadowMap.autoUpdate=!1,i.setRenderTarget(t),n(),i.setRenderTarget(s.target),i.shadowMap.autoUpdate=s.shadows,i.toneMapping=s.tone,e.background=s.background,e.overrideMaterial=s.override,e.environmentIntensity=s.env}function Vh(i,e,{blur:t=.01,at:n=[0,0,0],size:s=256}={}){let r=new co(i),{texture:o}=r.fromScene(e,t,.1,100,{size:s,position:new H(...n)});return r.dispose(),e.traverse(a=>{a.geometry?.dispose(),a.material?.dispose()}),o}function Rd(i){let e=new _n,t=gn(21),n=(s,r,o,a,c,l,h,f,u=$i)=>{let d=new st(new It(s,r,o),new yt({color:new Ye(h).multiplyScalar(f),side:u}));d.position.set(a,c,l),e.add(d)};n(46,9,28,0,4.5,0,9082790,.16,On),n(46,.1,28,0,0,0,8226184,.1),n(46,.1,28,0,8.9,0,6121328,.08);for(let s of[-5,-.6,4])for(let r=-5;r<=5;r++)n(2.7,.06,.34,r*4+s*.3,7.6,s,16772824,17);n(4.6,.06,1.8,-2.6,6.4,3.2,16773340,5);for(let s=-5;s<=5;s++)n(3.4,2.4,.1,s*4,5.2,-13.8,7314400,1.5);for(let s=-5;s<=5;s++)n(3.4,2.4,.1,s*4,5.6,13.8,8365272,.7);for(let s=-2;s<=2;s++)n(.1,3.2,3.4,22.8,5,s*5,8826608,2.6);for(let s=0;s<46;s++){let r=t()*Math.PI*2,o=7+t()*5,a=.7+t()*2.4;n(.5+t()*2.6,a,.5+t()*1.8,Math.cos(r)*o*1.7,a/2,Math.sin(r)*o,[2106924,3752522,5660777,12173250,2573224][t()*5|0],.14)}return Vh(i,e,{at:[0,1.5,0],blur:.006})}var po={rows:[-6,-2.6,.8,4.2],y:6.84,light:{value:new Ye(1,.86,.68).multiplyScalar(1.7)}};function kl(i){let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),t.uniforms.uLamps=po.light,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt, vFace;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vAt = (modelMatrix * vec4(transformed, 1.0)).xyz;
vFace = mat3(modelMatrix) * objectNormal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt, vFace;
uniform vec3 uLamps;`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
        {
          float sum = 0.0;
          vec3 face = normalize(vFace);
          for (int i = 0; i < ${po.rows.length}; i++) {
            vec2 to = vec2(${po.y.toFixed(2)} - vAt.y, ${po.rows[0].toFixed(1)} + ${(po.rows[1]-po.rows[0]).toFixed(1)} * float(i) - vAt.z);
            float d2 = dot(to, to) + 0.25;
            sum += (max(0.0, dot(face.yz, to)) + 0.16 * abs(face.x) * sqrt(d2)) / d2;
          }
          // Not every lamp is as bright as the next one.
          sum *= 0.62 + 0.3 * sin(vAt.x * 0.52 + 1.0) * sin(vAt.x * 0.23 + 0.4);
          irradiance += uLamps * sum;
        }`)},i.customProgramCacheKey=()=>`lamps ${e}`,i}function Id(i){let e=xt.shadowmap_pars_fragment,t=e.indexOf("shadow = (",e.indexOf("interleavedGradientNoise( gl_FragCoord.xy )")),n=e.indexOf("* 0.2;",t)+6;if(t<0||n<t)return;let s=Math.ceil(i/2);xt.shadowmap_pars_fragment=`${e.slice(0,t)}
				float lit = 0.0;
				for ( int i = 0; i < ${s}; i ++ ) lit += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, ${s}, phi ) * radius, shadowCoord.z ) );
				if ( lit < ${s.toFixed(1)} ) {
					vec2 beyond = vec2( 0.0 );
					for ( int i = 0; i < ${s}; i ++ ) {
						vec2 at = shadowCoord.xy + vogelDiskSample( i, ${s}, phi ) * radius;
						beyond += vec2( texture( shadowMap, vec3( at, shadowCoord.z - 0.009 ) ), texture( shadowMap, vec3( at, shadowCoord.z - 0.04 ) ) );
					}
					vec3 hit = 1.0 - vec3( lit, beyond ) / ${s.toFixed(1)};
					// Mean distance to whatever blocks the light, from how much of it lies beyond each depth.
					float far = ( ( hit.x - hit.y ) * 0.08 + ( hit.y - hit.z ) * 0.45 + hit.z ) / hit.x;
					radius = max( radius * clamp( far, 0.0, 1.0 ), texelSize * 0.9 );
					shadow = 0.0;
					for ( int i = 0; i < ${i}; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, ${i}, phi ) * radius, shadowCoord.z ) );
					shadow /= ${i.toFixed(1)};
				}
				${e.slice(n)}`}var Pd=new wt;Pd.setAttribute("position",new tt([-1,-1,0,3,-1,0,-1,3,0],3));var Wh=new Fi(-1,1,1,-1,0,1);function Sa(i,e,t){let n=new st(Pd,new fn({uniforms:i,depthTest:!1,depthWrite:!1,toneMapped:!1,...t,vertexShader:"varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv;
${e}`}));return n.frustumCulled=!1,{uniforms:i,mesh:n}}var Ql=i=>new Wt(1,1,{type:Bn,depthBuffer:!1,...i}),Mn=i=>({value:i}),Fd=.006;function _a(i){let e=new Ye(i),t=n=>(n+Math.sqrt(n*n+4*n*Fd))/2;return e.setRGB(t(e.r),t(e.g),t(e.b),lr)}var Dd=`
uniform sampler2D tDepth;
uniform vec4 uEye;
uniform vec2 uClip;
float depthAt(vec2 at) { return uClip.x * uClip.y / (uClip.y - texture2D(tDepth, at).r * (uClip.y - uClip.x)); }
vec3 eyeAt(vec2 at) { float d = depthAt(at); return vec3(((at * 2.0 - 1.0) * uEye.xy + uEye.zw) * d, -d); }`;function Ld(i,{quality:e}){let t=e>1?{}:{type:ua,format:fa},n=Ql({depthBuffer:!0,samples:4,depthTexture:new Di(1,1,gi),...t}),s=e>1?2:3,[r,o]=[Ql({format:Ui}),Ql({format:Ui})],a=Array.from({length:5},()=>Ql()),c={tDepth:Mn(n.depthTexture),uEye:Mn(new Jt),uClip:Mn(new ve)},l=Sa({...c,uTexel:Mn(new ve),uReach:Mn(.55),uScale:Mn(new ve)},`${Dd}
    uniform vec2 uTexel, uScale;
    uniform float uReach;
    void main() {
      vec3 p = eyeAt(vUv);
      float d = -p.z;
      gl_FragColor = vec4(1.0, d, 0.0, 1.0);
      if (d > 26.0) return;
      vec3 l = p - eyeAt(vUv - vec2(uTexel.x, 0.0)), r = eyeAt(vUv + vec2(uTexel.x, 0.0)) - p;
      vec3 b = p - eyeAt(vUv - vec2(0.0, uTexel.y)), t = eyeAt(vUv + vec2(0.0, uTexel.y)) - p;
      vec3 n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(b.z) < abs(t.z) ? b : t));
      vec3 v = normalize(-p);
      p += n * d * 0.0012;
      vec2 span = min(uReach * uScale / d, vec2(0.16));
      float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float start = fract(spin * 7.31 + dot(gl_FragCoord.xy, vec2(0.7548777, 0.5698403)));
      float seen = 0.0;
      for (int s = 0; s < SLICES; s++) {
        float a = (float(s) + spin) * 3.14159265 / float(SLICES);
        vec2 way = vec2(cos(a), sin(a));
        vec3 flat3 = vec3(way, 0.0);
        vec3 side = flat3 - dot(flat3, v) * v;
        vec3 axis = normalize(cross(flat3, v));
        vec3 pn = n - axis * dot(n, axis);
        float len = length(pn) + 1e-5;
        float cn = clamp(dot(pn, v) / len, 0.0, 1.0);
        float g = sign(dot(side, pn)) * acos(cn);
        float low0 = cos(g + 1.5707963), low1 = cos(g - 1.5707963);
        float h0 = low0, h1 = low1;
        for (int i = 0; i < STEPS; i++) {
          float k = (float(i) + start) / float(STEPS);
          vec2 at = way * span * (k * k + 0.012);
          vec3 d0 = eyeAt(vUv + at) - p, d1 = eyeAt(vUv - at) - p;
          float l0 = length(d0), l1 = length(d1);
          h0 = max(h0, mix(low0, dot(d0, v) / l0, clamp(2.0 - 2.0 * l0 / uReach, 0.0, 1.0)));
          h1 = max(h1, mix(low1, dot(d1, v) / l1, clamp(2.0 - 2.0 * l1 / uReach, 0.0, 1.0)));
        }
        float a0 = -acos(h1), a1 = acos(h0);
        seen += len * (cn + 2.0 * a0 * sin(g) - cos(2.0 * a0 - g) + cn + 2.0 * a1 * sin(g) - cos(2.0 * a1 - g)) * 0.25;
      }
      gl_FragColor.r = mix(clamp(seen / float(SLICES), 0.03, 1.0), 1.0, smoothstep(14.0, 26.0, d));
    }`,{defines:{SLICES:e>1?3:2,STEPS:e>1?4:3}}),h=Sa({tMap:Mn(null),uWay:Mn(new ve)},`uniform sampler2D tMap; uniform vec2 uWay;
    void main() {
      vec2 mid = texture2D(tMap, vUv).rg;
      float sum = mid.r, all = 1.0;
      for (int i = -4; i <= 4; i++) {
        if (i == 0) continue;
        vec2 s = texture2D(tMap, vUv + uWay * float(i)).rg;
        float w = exp(-float(i * i) * 0.09) * max(0.0, 1.0 - abs(s.g - mid.g) * 26.0 / mid.g);
        sum += s.r * w;
        all += w;
      }
      gl_FragColor = vec4(sum / all, mid.g, 0.0, 1.0);
    }`),f=Sa({tMap:Mn(null),uTexel:Mn(new ve),uFirst:Mn(0)},`uniform sampler2D tMap; uniform vec2 uTexel; uniform float uFirst;
    vec4 tap(vec2 o) {
      vec3 c = min(texture2D(tMap, vUv + o * uTexel).rgb, vec3(40.0));
      if (uFirst > 0.0) {
        float top = max(c.r, max(c.g, c.b));
        c *= smoothstep(1.0, 2.6, top);
        return vec4(c, 1.0) / (1.0 + top);
      }
      return vec4(c, 1.0);
    }
    void main() {
      vec4 c = tap(vec2(0.0)) * 4.0 + tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0));
      gl_FragColor = vec4(c.rgb / c.a, 1.0);
    }`),u=Sa({tMap:Mn(null),uTexel:Mn(new ve)},`uniform sampler2D tMap; uniform vec2 uTexel;
    vec3 tap(float x, float y) { return texture2D(tMap, vUv + vec2(x, y) * uTexel).rgb; }
    void main() {
      gl_FragColor = vec4((tap(-2.0, 0.0) + tap(2.0, 0.0) + tap(0.0, -2.0) + tap(0.0, 2.0) + 2.0 * (tap(-1.0, 1.0) + tap(1.0, 1.0) + tap(-1.0, -1.0) + tap(1.0, -1.0))) / 12.0, 1.0);
    }`,{blending:Xc,blendSrc:la,blendDst:la,blendEquation:vs,transparent:!0}),d=Sa({...c,tScene:Mn(n.texture),tShade:Mn(r.texture),tGlow:Mn(a[0].texture),uShade:Mn(1),uGlow:Mn(.05),uExposure:Mn(1),uHalf:Mn(new ve)},`${Dd}
    uniform sampler2D tScene, tShade, tGlow;
    uniform float uShade, uGlow, uExposure;
    uniform vec2 uHalf;
    float shadeAt() {
      // The shade is smaller than the picture: take the texels that lie at the same depth.
      float d = depthAt(vUv);
      vec2 cell = vUv / uHalf - 0.5, base = floor(cell), f = cell - base;
      float sum = 0.0, all = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 o = vec2(float(i & 1), float(i >> 1));
        vec2 s = texture2D(tShade, (base + o + 0.5) * uHalf).rg;
        vec2 k = mix(1.0 - f, f, o);
        float w = (k.x * k.y + 0.002) / (0.004 + abs(s.g - d) / d);
        sum += s.r * w;
        all += w;
      }
      return sum / all;
    }
    vec3 film(vec3 c) {
      // Colours stay true: the darkest tones deepen a little, and highlights roll off as in the Khronos neutral curve.
      c = c * c / (c + ${Fd});
      float peak = max(c.r, max(c.g, c.b));
      if (peak < 0.76) return c;
      float to = 1.0 - 0.0576 / (peak - 0.52);
      c *= to / peak;
      return mix(c, vec3(to), 1.0 - 1.0 / (0.15 * (peak - to) + 1.0));
    }
    void main() {
      vec3 c = texture2D(tScene, vUv).rgb;
      #ifdef SHADE
        // Lamps and sunlit faces keep their light; shaded corners lose it.
        float s = mix(1.0, shadeAt(), uShade);
        float light = dot(c, vec3(0.3, 0.5, 0.2));
        c *= mix(s, 1.0, smoothstep(0.35, 1.6, light) * 0.65);
      #endif
      c = film((c + texture2D(tGlow, vUv).rgb * uGlow) * uExposure);
      gl_FragColor = linearToOutputTexel(vec4(c, 1.0));
      // Half a step of noise keeps soft gradients free of bands.
      gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
    }`,{defines:e>0?{SHADE:1}:{}}),p=(g,m)=>{i.setRenderTarget(m),i.render(g.mesh,Wh)},[x,A]=[1,1];return{scene:n,finish:d.uniforms,shade:l.uniforms,resize(g,m){[x,A]=[g,m],n.setSize(x,A);let[E,w]=[Math.ceil(x/s),Math.ceil(A/s)];r.setSize(E,w),o.setSize(E,w),d.uniforms.uHalf.value.set(1/E,1/w),l.uniforms.uTexel.value.set(1/x,1/A),a.forEach((_,S)=>_.setSize(Math.max(2,x>>S+1),Math.max(2,A>>S+1)))},async compile(){i.setRenderTarget(r);let g=[l,h,f,u].map(m=>i.compileAsync(m.mesh,Wh));i.setRenderTarget(null),await Promise.all([...g,i.compileAsync(d.mesh,Wh)])},draw(g,m){let E=i.shadowMap.autoUpdate;i.setRenderTarget(n),i.render(g,m);let w=m.projectionMatrix.elements;c.uEye.value.set(1/w[0],1/w[5],w[8]/w[0],w[9]/w[5]),c.uClip.value.set(m.near,m.far),i.shadowMap.autoUpdate=!1,e>0&&d.uniforms.uShade.value>0&&(l.uniforms.uScale.value.set(w[0]/2,w[5]/2),p(l,r),h.uniforms.tMap.value=r.texture,h.uniforms.uWay.value.set(1/r.width,0),p(h,o),h.uniforms.tMap.value=o.texture,h.uniforms.uWay.value.set(0,1/r.height),p(h,r)),a.forEach((S,y)=>{let b=y?a[y-1]:n;f.uniforms.tMap.value=b.texture,f.uniforms.uTexel.value.set(1/b.width,1/b.height),f.uniforms.uFirst.value=y?0:1,p(f,S)});let _=i.autoClear;i.autoClear=!1;for(let S=a.length-1;S>0;S--)u.uniforms.tMap.value=a[S].texture,u.uniforms.uTexel.value.set(1/a[S].width,1/a[S].height),p(u,a[S-1]);i.autoClear=_,p(d,null),i.shadowMap.autoUpdate=E}}}var vn=-9.2,[Hi,Oi]=[-22,54];function ry(i){let e=new gt({color:3883334,roughness:.4,metalness:0});return e.defines.MIRROR=i?1:0,e.onBeforeCompile=t=>{t.uniforms.grainMap=Gl(),t.uniforms.tMirror={value:i?.texture??null},t.uniforms.uScreen=Ud,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFloor;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFloor = (modelMatrix * vec4(position, 1.0)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D grainMap, tMirror;
uniform vec2 uScreen;
varying vec2 vFloor;`).replace("#include <color_fragment>",`#include <color_fragment>
        float cloud = texture2D(grainMap, vFloor * 0.017).a + texture2D(grainMap, vFloor * 0.071 + 0.31).a - 1.0;
        float speck = texture2D(grainMap, vFloor * 0.9).a - 0.5;
        // Wheels and shoes polish the aisle and leave marks across it.
        float marks = texture2D(grainMap, vFloor.yx * vec2(0.05, 0.022) + 0.17).b - 0.5;
        float aisle = smoothstep(2.6, 3.4, vFloor.y) * (1.0 - smoothstep(4.6, 5.4, vFloor.y));
        diffuseColor.rgb *= 1.0 + cloud * 0.26 + speck * 0.1 - max(marks, 0.0) * 0.5 * (0.25 + aisle);
        vec2 near = abs(fract(vFloor / 3.6 + 0.22) - 0.5) * 3.6;
        vec2 fine = fwidth(vFloor);
        vec2 cut = 1.0 - smoothstep(vec2(0.006), vec2(0.014) + fine, near);
        float joint = max(cut.x * min(1.0, 0.02 / fine.x), cut.y * min(1.0, 0.02 / fine.y));
        diffuseColor.rgb *= 1.0 - 0.5 * joint;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(roughness + cloud * 0.24 + speck * 0.12 + joint * 0.4 - aisle * 0.05, 0.12, 1.0);").replace("#include <opaque_fragment>",`#if MIRROR
          float facing = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float strong = (0.05 + 0.75 * pow(1.0 - facing, 4.0)) * (1.2 - roughnessFactor);
          float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
          vec3 seen = vec3(0.0);
          vec2 at = vec2(1.0 - gl_FragCoord.x / uScreen.x, gl_FragCoord.y / uScreen.y);
          for (int i = 0; i < 9; i++) {
            float r = sqrt((float(i) + 0.5) / 9.0), a = float(i) * 2.3999632 + spin;
            seen += textureLod(tMirror, at + vec2(cos(a), sin(a)) * r * vec2(0.007, 0.02) * (0.5 + roughnessFactor), 1.6).rgb;
          }
          outgoingLight = mix(outgoingLight, seen / 9.0, strong * (1.0 - joint));
        #endif
        #include <opaque_fragment>`)},kl(e)}var Ud={value:new ve(1,1)};function oy(){let i=new We,e=Be(14672867,.1,.5,.25),t=(r,o,a)=>{let c=[],l=[],f=(d,p,x,A)=>{let g=Math.hypot(x-d,A-p),[m,E]=[-(A-p)/g,(x-d)/g];c.push(d,r,p,x,r,A,x,o,A,d,r,p,x,o,A,d,o,p);for(let w=0;w<6;w++)l.push(m,0,E)};for(let d=Hi;d<Oi;d+=.42)f(d,vn,d+.27,vn),f(d+.27,vn,d+.3,vn+.05),f(d+.3,vn+.05,d+.39,vn+.05),f(d+.39,vn+.05,d+.42,vn);let u=new wt;u.setAttribute("position",new tt(c,3)),u.setAttribute("normal",new tt(l,3)),i.put(u,a)};t(.55,3.5,e),t(5.9,9,e);let n=Oi-Hi,s=(Hi+Oi)/2;i.box(Be(10199455,0,.85,.9),n,.55,.16,s,.275,vn+.02,.02),i.box(T.alu,n,.08,.14,s,3.52,vn+.05),i.box(T.alu,n,.08,.14,s,5.9,vn+.05),i.box(Ht(T.white,12831436),n,.05,.09,s,4.7,vn+.03);for(let r=Hi;r<=Oi;r+=1.4)i.box(Ht(T.white,12831436),.06,2.4,.1,r,4.7,vn+.03,.006);for(let[r,o,a]of[[3.02,.06,4157358],[2.84,.045,5016169],[2.68,.035,12172992]]){i.rod(Ht(T.white,a),o,n,s,r,vn+.2,"x",14);for(let c=Hi+1;c<Oi;c+=3.5)i.box(T.alu,.05,.14,.2,c,r,vn+.14,.006)}i.box(T.alu,n,.02,.34,s,3.24,vn+.24,.004);for(let r of[.07,.41])i.box(T.alu,n,.09,.014,s,3.28,vn+r,.004);return i.rod(T.black,.05,n,s,3.29,vn+.2,"x",8),i.rod(Ht(T.black,4869973),.035,n,s,3.28,vn+.31,"x",8),i}function ay(){let i=new We,e=Ht(T.grey,11844800);for(let t of[-.17,.17])i.box(e,.34,9,.03,0,4.5,t,.006);i.box(e,.022,9,.32,0,4.5,0,.004),i.box(e,.62,.04,.62,0,.02,0,.008);for(let t of[-.24,.24])for(let n of[-.24,.24])i.put(Oe([[.032,0],[.032,.03],[0,.03]],6),T.steel,t,.04,n),i.rod(T.steel,.016,.07,t,.08,n,"y",10);for(let t=0;t<6;t++)i.box(t%2?T.charcoal:Ht(T.yellow,14919708),.4,.17,.42,0,.13+t*.17,0,.02);return i}function cy(i){let e=new We,t=gn(i),n=Ht(T.blue,3824278),s=Ht(T.white,14251820),[r,o,a]=[3.2,3.1,1];for(let c of[-r/2,0,r/2])for(let l of[-a/2,a/2])e.box(n,.09,o,.07,c,o/2,l);for(let c of[.12,1.12,2.12]){for(let h of[-a/2,a/2])e.box(s,r,.11,.05,0,c,h);e.box(Ht(T.grey,11770484),r-.1,.03,a,0,c+.07,0,.004);let l=-r/2+.14;for(;l<r/2-.5;){let[h,f]=[.34+t()*.4,.26+t()*.44];if(t()<.8){let u=t()<.62,d=Be(u?[12162152,11372379,12886391][t()*3|0]:[5927825,9411231,7307128][t()*3|0],0,u?.88:.5,.6);e.box(d,h,f,.6+t()*.2,l+h/2,c+.085+f/2,.08*t(),.012),u&&e.box(Be(14206882,0,.4),.07,.004,.7,l+h/2,c+.087+f,0,.001).box(Be(15856108,0,.7),.13,.09,.004,l+h*.68,c+.085+f*.62,.43,.001)}l+=h+.05+t()*.12}}return e}function ly(i){let e=new We,t=Ht(T.white,13620176);for(let n=0;n<i;n++){let s=(n-(i-1)/2)*.86;e.box(T.charcoal,.84,.12,.5,s,.06,0),e.box(t,.85,2.02,.54,s,1.13,0,.012),e.box(t,.78,1.92,.02,s,1.13,.28,.008),e.box(T.charcoal,.03,.2,.03,s+.33,1.2,.3,.008);for(let r=0;r<6;r++)e.box(T.charcoal,.3,.012,.008,s,.38+r*.035,.292,.002);e.put(Gt(.018,.02,14),[T.green,T.red,T.yellow][n%3],s-.2,1.82,.295,Math.PI/2),e.put(Gt(.018,.02,14),T.white,s-.1,1.82,.295,Math.PI/2),e.box(Ht(T.yellow,15909402),.1,.1,.004,s+.2,1.8,.291,.001)}return e}function hy(){let i=new We;return i.put(Oe([[.075,0],[.085,.02],[.085,.36],[.07,.43],[.03,.47],[.03,.5],[0,.5]],24),T.red),i.rod(T.black,.035,.06,0,.52,0).box(T.black,.03,.03,.14,0,.56,.03,.008),i.hose(T.black,[[.02,.54,.03],[.1,.5,.06],[.11,.3,.07],[.1,.12,.07]],.013),i}function Nd({X:i,names:e,quality:t,small:n}){let s=new _n;s.background=_a(790551),s.fog=new hr(0,11,44),s.fog.color.copy(s.background);let r=oy();for(let m=-14;m<=49;m+=7)r.add(ay(),m,0,-7.4);for(let[m,E]of[-7.2,6.4,14.6,23.2,31,38.6].entries())r.add(cy(31+m),E,0,-8.3);for(let[m,E]of[[3,1.2],[2,10.6],[4,19.4],[2,27.2],[3,34.6]])r.add(ly(m),E,0,-8.7);for(let m of[-3.5,7,21,35])r.add(hy(),m+.36,.6,-7.2);for(let m=-14;m<=49;m+=7)r.box(Ht(T.grey,11844800),.2,.42,22,m,7.7,1.5,.01);for(let m of[-6,-2.6,.8,4.2])r.box(T.alu,Oi-Hi,.05,.09,16,6.92,m,.006);let o=r.mesh(kl(Ss(new gt({roughness:1}))));o.castShadow=!1,s.add(o);let a=(m,E)=>new yt({color:new Ye(m).multiplyScalar(E),toneMapped:!1}),c=En(8,128,(m,E,w)=>{let _=m.createLinearGradient(0,0,0,w);for(let[S,y]of[[0,"#16243c"],[.55,"#2c4568"],[.86,"#56718f"],[1,"#7f8f9c"]])_.addColorStop(S,y);m.fillStyle=_,m.fillRect(0,0,E,w)}),l=new st(new _t(Oi-Hi,2.34),new yt({map:c}));l.position.set((Hi+Oi)/2,4.7,vn+.01),s.add(l);let h=new We;for(let m of[-6,-2.6,.8,4.2])for(let E=-12;E<=48;E+=3)h.box(T.white,2.3,.05,.13,E,6.84,m,.01);let f=new st(h.geometry,a(16771532,6));s.add(f);let u=(m,E,w,_,S,y)=>{let b=new gt({color:S,...y&&{map:y},roughness:.55,transparent:!0,depthWrite:!1});b.onBeforeCompile=B=>{B.uniforms.grainMap=Gl(),B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFloor;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFloor = (modelMatrix * vec4(position, 1.0)).xz;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D grainMap;
varying vec2 vFloor;`).replace("#include <alphatest_fragment>","diffuseColor.a *= 0.9 - 0.5 * smoothstep(0.52, 0.66, texture2D(grainMap, vFloor * 0.16).a * 0.6 + texture2D(grainMap, vFloor * 1.3).a * 0.4);")};let L=Dt(new _t(m,E),kl(b),w,.004,_);return L.rotation.x=-Math.PI/2,L.castShadow=!1,s.add(L),L};u(Oi-Hi,.1,16,2.9,15117595),u(Oi-Hi,.1,16,4.9,15117595);for(let[m,E]of Object.entries(e)){let w=En(1024,128,_=>{_.fillStyle="#ffffff",_.font='800 92px "Archivo Variable", sans-serif',"fontStretch"in _&&(_.fontStretch="expanded"),_.textAlign="center",_.fillText(E,512,98,1e3)});u(5.6,.7,i[m]+.2,3.9,16777215,w)}let d=t>1?new Wt(1,1,{type:Bn,generateMipmaps:!0,minFilter:mi,samples:0}):null,p=Dt(new _t(Oi-Hi,40),ry(d),16,0,5);p.rotation.x=-Math.PI/2,p.castShadow=!1,s.add(p);let x=new Kt;x.matrixAutoUpdate=!1;let A=new zs(16770760,560,0,.62,.75,2);A.castShadow=!0,A.shadow.mapSize.set(n?1024:2048,n?1024:2048),A.shadow.camera.near=3,A.shadow.camera.far=20,A.shadow.bias=-4e-4,A.shadow.normalBias=.02,A.shadow.radius=n?9:20;let g=new zs(9417983,130,0,.7,.8,2);for(let m of[A,g])m.layers.enable(4);return s.add(A,A.target,g,g.target),{scene:s,mirror:d,resize(m,E){Ud.value.set(m,E),d?.setSize(Math.ceil(m/2),Math.ceil(E/2))},light(m){A.target.position.set(m,.9,0),A.position.set(m-3.6,8.6,5.2),g.target.position.set(m,1.2,0),g.position.set(m+4.6,5.6,-5.4)},reflect(m,E){if(!d)return;x.projectionMatrix.copy(E.projectionMatrix),x.projectionMatrix.elements[8]*=-1,x.projectionMatrixInverse.copy(x.projectionMatrix).invert();let w=x.matrix.copy(E.matrixWorld).elements;w[0]*=-1,w[2]*=-1;for(let S of[5,9,13])w[S]*=-1;x.matrixWorldNeedsUpdate=!0,x.updateMatrixWorld();let _=m.shadowMap.autoUpdate;m.shadowMap.autoUpdate=!1,p.visible=!1,m.setRenderTarget(d),m.render(s,x),m.setRenderTarget(null),p.visible=!0,m.shadowMap.autoUpdate=_}}}function Ba(i){let e=i.filter(([a],c)=>!c||a>i[c-1][0]+1e-6),t=e.length,n=e[0][1].length,s=(a,c)=>(e[a+1][1][c]-e[a][1][c])/(e[a+1][0]-e[a][0]),r=e.map((a,c)=>Array.from({length:n},(l,h)=>{if(t<2)return 0;if(!c)return s(0,h);if(c===t-1)return s(t-2,h);let[f,u]=[s(c-1,h),s(c,h)];if(f*u<=0)return 0;let[d,p]=[e[c][0]-e[c-1][0],e[c+1][0]-e[c][0]];return 3*(d+p)/((2*p+d)/f+(p+2*d)/u)})),o=Array(n);return a=>{if(a<=e[0][0]||t<2)return e[0][1];if(a>=e[t-1][0])return e[t-1][1];let c=0;for(;a>e[c+1][0];)c++;let l=e[c+1][0]-e[c][0],h=(a-e[c][0])/l,[f,u]=[h*h,h*h*h];for(let d=0;d<n;d++)o[d]=(2*u-3*f+1)*e[c][1][d]+(u-2*f+h)*l*r[c][d]+(3*f-2*u)*e[c+1][1][d]+(u-f)*l*r[c+1][d];return o}}function uy(i){let e=65535;for(let t of i){e^=t;for(let n=0;n<8;n++)e=e&1?e>>1^40961:e>>1}return e}function Hd(i,e){let t=[i,3,e.length*2];for(let s of e){let r=Math.round(s)&65535;t.push(r>>8,r&255)}let n=uy(t);return t.push(n&255,n>>8),t}var Od=i=>i.map(e=>e.toString(16).toUpperCase().padStart(2,"0")).join(" ");var fy={x:[0,0,Math.PI/2],y:[0,0,0],z:[Math.PI/2,0,0]},kd=(i,e)=>Array.from({length:i},(t,n)=>e(n/i*ke,n));function bt(i,e,t,n,s,r,o="y",a=T.alu){i.put(Td(e,t),a,n,s,r,...fy[o]);for(let c of[-1,1]){let l=c*(t+.008)/2,h=e*.98;o==="x"?i.box(T.black,.008,h,h,n+l,s,r,.003):o==="z"?i.box(T.black,h,h,.008,n,s,r+l,.003):i.box(T.black,h,.008,h,n,s+l,r,.003)}return i}function ni(i,e,t,n=.09){return i.put(Oe([[.07,0],[.075,.01],[.07,.026],[.03,.04],[.018,.046],[0,.046]],24),T.charcoal,e,0,t),i.rod(T.steel,.013,n,e,n/2+.03,t,"y",12),i.put(Oe([[.027,0],[.027,.018],[0,.018]],6),T.steel,e,n-.022,t),i}var os=(()=>{let i=new We,e=.085;i.box(T.alu,e,.012,.07,e/2,.006,0,.003).box(T.alu,.012,e,.07,.006,e/2,0,.003);let t=new Ft([[0,0],[e*.92,0],[e*.92,.012],[.012,e*.92],[0,e*.92]].map(([n,s])=>new ve(n,s)));for(let n of[-.031,.031])i.put(an(t,.008,.002,1),T.alu,0,0,n);return i.screw(e*.6,.012,0,"y",.015).screw(.012,e*.6,0,"x",.015),i})();function Ws({accent:i=2905599,cable:e=!0}={}){let t=new We,n=Be(1382171,.35,.36,.2);t.put(Oe([[.074,.02],[.086,0],[.1,0],[.106,.006],[.106,.055],[.1,.06],[.1,.07],[.112,.074],[.112,.142],[.106,.148],[.1,.148],[.1,.162]],48),n),t.put(Oe([[.101,.162],[.104,.164],[.104,.176],[.101,.178]],48),Be(i,.1,.35)),t.put(Oe([[.1,.178],[.109,.182],[.109,.232],[.1,.238],[.082,.25],[.074,.25],[.074,.262]],48),n);for(let[r,o,a]of[[.112,.108,.058],[.109,.207,.04]])kd(44,c=>t.put(new It(.005,a,.008),n,Math.cos(c)*r,o,Math.sin(c)*r,0,-c,0));t.rod(T.steel,.006,.02,.112,.082,0,"x",8),t.put(Oe([[.074,.262],[.09,.264],[.09,.284]],40),T.chrome);let s=Be(3817543,.55,.42,.45);t.box(s,.27,.03,.27,0,.299,0,.012),t.box(Ht(s,2369581),.232,.27,.232,0,.44,0);for(let r=0;r<7;r++)t.box(s,.262,.018,.262,0,.334+r*.033,0,.005);t.box(s,.27,.05,.27,0,.575,0,.012);for(let r of[-.108,.108])for(let o of[-.108,.108])t.screw(r,.284,o,"-y",.013);return t.box(Be(15330283,0,.5),.13,.075,.003,-.02,.578,.1345,.001).box(Be(i,0,.5),.03,.03,.004,.09,.578,.1345,.001),t.pane(new on(.12,32,8,0,ke,0,.66),0,-.079,0).pane(new Nn(.075,40),0,.017,0,Math.PI/2),t.put(Oe([[.03,0],[.03,.03],[.024,.034],[.024,.075],[.012,.085],[0,.085]],20),T.steel,-.06,.6,-.04),t.box(T.black,.062,.07,.05,.055,.635,-.04,.006),t.glow(Gt(.007,.006,10),2883482,2.4,.03,.602,.07),e&&(t.hose(T.black,[[-.06,.67,-.04],[-.06,.76,-.05],[-.05,.8,-.16],[-.04,.72,-.27],[-.03,.62,-.34]],.013),t.hose(Ht(T.black,2973608),[[.055,.66,-.04],[.055,.74,-.05],[.045,.77,-.15],[.035,.7,-.25],[.03,.6,-.33]],.012)),t}function Qd(i=4022163){let e=new We,t=Be(i,.05,.4,.75);e.box(t,.24,.27,.23,.12,0,0,.03).box(t,.05,.3,.26,.035,0,0,.02);for(let n of[-.12,.12])for(let s of[-.1,.1])e.screw(.01,n,s,"-x",.017,T.steel);e.rod(T.steel,.035,.12,-.05,0,0,"x",24),e.put(Oe([[.13,0],[.13,.03],[.108,.036],[.108,.33],[.128,.336],[.128,.4],[.116,.42],[.05,.424],[.045,.418],[0,.418]],36),t,.24,0,0,0,0,-Math.PI/2),kd(24,n=>e.put(new It(.29,.024,.008),t,.42,Math.cos(n)*.117,Math.sin(n)*.117,n,0,0)),e.box(t,.15,.08,.13,.4,.15,0,.012).box(Ht(t,3099252),.156,.014,.136,.4,.194,0,.004);for(let n of[.345,.455])for(let s of[-.05,.05])e.screw(n,.2,s,"y",.009);return e.rod(T.black,.02,.04,.33,.15,.075,"z",12).box(T.alu,.09,.055,.003,.43,.02,.129,.001),e}function zd(i=.5,e=.38){let t=new We,n=Be(14080471,0,.42,.45);t.box(n,i,e,.17,0,0,.085,.014).box(n,i-.03,e-.03,.018,0,0,.176,.006);for(let r of[-e*.3,e*.3])t.rod(T.steel,.01,.06,-i/2-.004,r,.176,"y",10);let s=.185;t.put(Gt(.062,.006,32),T.yellow,-i*.27,.02,s+.003,Math.PI/2),t.put(Oe([[.03,0],[.03,.022],[.043,.03],[.046,.042],[.04,.054],[.02,.06],[0,.061]],32),T.red,-i*.27,.02,s,Math.PI/2),[[0,2424716,1.6],[.105,16773592,.35]].forEach(([r,o,a])=>{t.put(Oe([[.032,0],[.032,.01],[.026,.014],[.022,.012]],28),T.chrome,r,.05,s,Math.PI/2),t.glow(Oe([[.022,0],[.022,.012],[.019,.015],[0,.0155]],24),o,a,r,.05,s,Math.PI/2),t.box(Be(15922162,0,.6),.06,.016,.002,r,.105,s+.001,5e-4)}),t.put(Oe([[.028,0],[.028,.012],[.02,.014],[.02,.03],[0,.03]],28),T.black,.052,-.055,s,Math.PI/2),t.box(T.steel,.008,.03,.02,.052,-.055,s+.036,.002),t.box(Ht(T.white,3231871),i*.8,.028,.002,0,e*.36,s+.001,5e-4);for(let r of[-.12,-.02,.09])t.put(Oe([[.02,0],[.024,.006],[.024,.026],[.016,.034],[.016,.05]],12),T.black,r,-e/2+.002,.09,Math.PI);return t}function Vd(){let i=new We;return i.box(T.black,.05,.1,.07,0,0,.035,.008).box(T.yellow,.052,.022,.072,0,.042,.035,.006),i.pane(Gt(.017,.004,20),0,.006,-.001,Math.PI/2).pane(Gt(.017,.004,20),0,-.032,-.001,Math.PI/2),i.glow(Gt(.005,.004,8),16742943,3,.012,.054,.05).box(T.steel,.012,.18,.06,.034,-.07,.045,.003),i.screw(.04,-.02,.045,"x",.01).hose(T.black,[[0,-.05,.05],[0,-.12,.06],[.02,-.2,.05]],.008),i}function Wd(i,e=.15){let t=new We,n=yn(e,e,e*.2);t.put(an(yn(e*.93,e*.93,e*.16),i-.12,.002,4),T.alu,0,0,-i/2);for(let s of[-.04,-i+.04])t.put(an(n,.08,.005,4),T.charcoal,0,0,s);for(let s of[-1,1])for(let r of[-1,1])t.screw(s*e*.35,r*e*.35,0,"z",.012,T.steel);t.put(Oe([[.045,0],[.045,.02],[.034,.026],[.026,.026]],28),T.black,0,0,0,Math.PI/2);for(let s of[-.04,-i+.04])t.put(Oe([[.02,0],[.02,.018],[.015,.018],[.015,.04],[.019,.04],[.019,.055],[0,.055]],14),T.steel,0,e/2,s);return t}function Ao(i,e=.34){let t=new ut,n=new We;n.put(Oe([[.05,0],[.05,.014],[.026,.024],[.018,.03]],28),T.black),n.rod(T.steel,.018,e,0,e/2,0,"y",20);let s=.105;n.put(Oe([[.02,0],[.052,.012],[.056,.02],[.056,.045]],32),T.black,0,e-.045,0);let r=i.map((a,c)=>{let l=e+c*(s+.01);n.put(Oe([[.057,0],[.057,.01]],32),T.black,0,l+s,0);let h=[];for(let u=0;u<=9;u++)h.push([u%2?.0555:.053,u/9*s]);let f=new st(Oe(h,32),new gt({color:a,emissive:a,roughness:.22}));return f.position.y=l,t.add(f),f.material}),o=e+i.length*(s+.01);return n.put(Oe([[.057,0],[.057,.012],[.04,.026],[0,.03]],32),T.black,0,o,0),t.add(n.mesh()),{group:t,set:(a,c)=>r[a].emissiveIntensity=c}}function zl(i,e,t,n){let s=new We,r=Be(i,0,.42,.5),o=.022;s.box(r,e-.02,o,t-.02,0,.02,0,.008);for(let l of[-1,1]){s.box(r,e,n-.02,o,0,n/2,l*(t/2-.028),.006).box(r,o,n-.02,t,l*(e/2-.028),n/2,0,.006);for(let[u,d,p]of[[n-.022,.044,.012],[n*.72,.02,.004],[.03,.05,0]])s.box(r,e+p,d,.034,0,u,l*(t/2-.016+p/2),.007).box(r,.034,d,t+p,l*(e/2-.016+p/2),u,0,.007);let[h,f]=[Math.round(e/.17),Math.round(t/.17)];for(let u=0;u<=h;u++)s.box(r,.016,n*.7,.03,(u/h-.5)*(e-.05),n*.37,l*(t/2-.012),.004);for(let u=0;u<=f;u++)s.box(r,.03,n*.7,.016,l*(e/2-.012),n*.37,(u/f-.5)*(t-.05),.004);s.box(T.hole,.028,.05,.2,l*(e/2-.013),n*.84,0,.012),s.box(Be(15790314,0,.6),.2,.11,.003,0,n*.55,l*(t/2+.0045),.001)}let a=s.geometry,c=a.attributes.position;for(let l=0;l<c.count;l++){let h=.94+.06*Math.min(1,c.getY(l)/n);c.setX(l,c.getX(l)*h),c.setZ(l,c.getZ(l)*h)}return Dt(a)}function Ys(i,e,t=e){let n=new Ms(i);n.colorSpace=sn,n.anisotropy=8;let s=new We;s.box(T.charcoal,e+.07,t+.07,.05,0,0,0,.012).box(T.black,e+.055,t+.055,.02,0,0,.026,.008).box(T.charcoal,e*.66,t*.66,.09,0,0,-.06,.02);let r=Math.round(t*9);for(let c=0;c<r;c++)s.box(T.black,e*.54,.02,.012,0,(c-(r-1)/2)*.05,-.108,.003);s.glow(Gt(.006,.004,10),3800991,2.2,e/2-.015,-t/2-.009,.038,Math.PI/2),s.box(T.black,.16,.16,.03,0,0,-.118).rod(T.charcoal,.032,.14,0,0,-.17,"z",20).rod(T.charcoal,.045,.12,0,0,-.22,"y",24);let o=s.mesh(),a=new st(new _t(e,t),new yt({map:n}));return a.position.z=.0375,o.add(a),{group:o,texture:n,face:a}}function Yd(i,e,t=.05){let n=En(256,256,r=>{r.clearRect(0,0,256,256),r.fillStyle="#fff";for(let o=0;o<4;o++)r.fillRect(o*64,0,8,256),r.fillRect(0,o*64,256,8)});return n.wrapS=n.wrapT=$n,n.repeat.set(i/(t*4),e/(t*4)),new st(new _t(i,e),new gt({map:n,color:1382428,roughness:.55,transparent:!0,depthWrite:!1,side:Nt}))}function Ta(i=.17,e=.2){let t=new We;t.box(T.black,i,e,i,0,-e/2,0,.012);for(let n of[-.014,-e+.014])t.box(T.alu,i*1.015,.028,i*1.015,0,n,0,.008);for(let n of[-1,1])for(let s of[-1,1])t.screw(n*i*.37,0,s*i*.37,"y",.009,T.steel);return t.put(Oe([[i*.2,0],[i*.2,.01],[.011,.01],[.011,.05]],24),T.steel),t.put(Oe([[.026,.03],[.026,.085],[0,.085]],20),T.alu).box(T.white,.05,.03,.03,i*.52,-e+.03,0,.004),t}function Yh(i,{from:e=0,r:t=.07,width:n=.07,pitch:s=.036}={}){let r=Math.round(i/s),o=new We;for(let l of[-1,1])o.box(T.black,s*1.12,.042,.009,0,0,l*n/2,.003);for(let l of[-.016,.016])o.box(T.charcoal,s*.5,.006,n,0,l,0,.002);let a=new An(o.geometry,ci.surface,r);a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1;let c=new dt;return a.set=l=>{let h=(r*s-Math.PI*t+e+l)/2,[f,u]=[h-e,Math.PI*t];for(let d=0;d<r;d++){let p=(d+.5)*s,x=Math.min(Math.PI,Math.max(0,(p-f)/t)),A=p<f?e+p:h+Math.sin(x)*t-Math.max(0,p-f-u);a.setMatrixAt(d,c.makeRotationZ(x).setPosition(A,t-Math.cos(x)*t,0))}a.instanceMatrix.needsUpdate=!0},a}var Gd;function Vl(i,e,t){Gd??=En(512,512,s=>{let r=gn(31);s.fillStyle="#33373b",s.fillRect(0,0,512,512);for(let o=0;o<9e3;o++)s.fillStyle=["#23262a","#4a4f54","#5e6469","#2b2f33","#7a8085"][r()*4.25|0],s.globalAlpha=.35+r()*.5,s.fillRect(r()*512,r()*512,1+r()*2.5,1+r()*2.5)});let n=Gd.clone();return n.wrapS=n.wrapT=$n,n.repeat.set(i*1.06,t*1.06),Dt(uo(i,e,t,.012),new Wn({map:n,roughness:.32,clearcoat:.3,clearcoatRoughness:.2}))}function _s(i,e){let t=new We,n=new We;e(t,n),i.add(t.mesh(ci.coated),n.mesh())}var Wl=15,Xd=.36;function dy(){let i=h=>[.3+1.05*Math.pow(h,1.55),1.12*Math.pow(1-h,1.7)+.1],e=h=>[.82+.53*Math.pow(h,1.9),.3+.86*Math.pow(1-h,1.25)],t=[],n=[],o=(h,f)=>{let u=t.length/3;for(let A of[-1,1])for(let g=0;g<=40;g++){let m=vt(f,1,g/40),[E,w]=i(m),[_,S]=e(m);for(let y=0;y<=10;y++){let b=y/10,L=vt(E-.02,_,b),B=vt(w-.02,S,b),R=vt(.03,.012,b)*(.35+.65*Math.sin(Math.PI*Bt(g/40+.08,0,1))),C=h-1.25*Math.pow(m,.9)-.28*b*(1-m)+A*R/L;t.push(Math.cos(C)*L,B,Math.sin(C)*L)}}let d=11,p=41*d,x=(A,g,m,E,w)=>w?n.push(A,g,m,g,E,m):n.push(A,m,g,g,m,E);for(let A=0;A<40;A++){for(let m=0;m<10;m++){let E=u+A*d+m;x(E,E+d,E+1,E+d+1,!1),x(E+p,E+p+d,E+p+1,E+p+d+1,!0)}let g=u+A*d+10;x(g,g+d,g+p,g+p+d,!1)}for(let A of[0,40])for(let g=0;g<10;g++){let m=u+A*d+g;x(m,m+1,m+p,m+p+1,A===40)}};for(let h=0;h<7;h++)o(h/7*ke,0),o((h+.5)/7*ke,.36);let a=new wt;a.setAttribute("position",new tt(t,3)),a.setIndex(n),a.computeVertexNormals();let c=[[.11,1.34],[.24,1.34],[.27,1.31]];for(let h=0;h<=26;h++)c.push(i(h/26));c.push([1.37,.08],[1.37,0],[.11,0],[.11,1.34]);let l=new Os(c.reverse().map(([h,f])=>new ve(h,f)),120);return{blades:a,body:l}}var py=`
vec3 turbo(float x){
  x = clamp(x, 0.0, 1.0);
  vec4 v4 = vec4(1.0, x, x*x, x*x*x); vec2 v2 = v4.zw * v4.z;
  return vec3(
    dot(v4, vec4(0.13572138, 4.61539260, -42.66032258, 132.13108234)) + dot(v2, vec2(-152.94239396, 59.28637943)),
    dot(v4, vec4(0.09140261, 2.19418839, 4.84296658, -14.18503333)) + dot(v2, vec2(4.27729857, 2.82956604)),
    dot(v4, vec4(0.10667330, 12.64194608, -60.58204836, 110.36276771)) + dot(v2, vec2(-89.90310912, 27.34824973)));
}`;function Ay(){let i=new We,e=Be(3949387,.1,.46,.7);i.put(Oe([[0,0],[1.42,0],[1.42,.03],[1.36,.045],[1.36,.078],[0,.078]],96),e);for(let o=0;o<4;o++){let a=(o+.5)*(ke/4);i.box(e,.24,.035,.2,Math.cos(a)*1.8,.018,Math.sin(a)*1.8,.012).screw(Math.cos(a)*1.84,.036,Math.sin(a)*1.84,"y",.03,T.steel)}i.box(e,.42,.24,.3,1.36,.12,-1.36,.03).add(Ta(.26,.32),1.6,.15,-1.36,0,0,Math.PI/2),i.hose(T.black,[[1.93,.15,-1.22],[2.02,.12,-1.1],[2.05,.03,-1.3],[2.02,.03,-1.5]],.02),i.box(T.alu,.24,.13,.12,0,.066,1.81,.01).box(T.red,.008,.002,.1,0,.132,1.8,5e-4);let t=new ut,n=new We;n.put(Oe([[0,.086],[1.7,.086],[1.72,.1],[1.72,.128],[1.71,.138],[1.49,.14],[1.485,.133],[1.462,.133],[1.457,.14],[.6,.14],[.595,.156],[.12,.16],[0,.16]],128),Be(10331048,.85,.42,.1,.5));for(let o=0;o<12;o++)n.put(Oe([[.03,0],[.03,.002],[0,.002]],16),T.hole,Math.cos(o/12*ke)*1.415,.1395,Math.sin(o/12*ke)*1.415);t.add(n.mesh());let s=En(2048,2048,o=>{o.clearRect(0,0,2048,2048),o.translate(1024,1024),o.fillStyle="#0d1014",o.beginPath(),o.arc(0,0,1022,0,ke),o.arc(0,0,900,0,ke,!0),o.fill(),o.fillStyle="#f2f4f5",o.font='600 34px "Archivo Variable", sans-serif',o.textAlign="center";for(let a=0;a<360;a++){o.save(),o.rotate(a/180*Math.PI);let c=a%10?a%5?26:38:52;o.fillRect(-2,-1018,a%5?3:5,c),a%10===0&&o.fillText(a,0,-924),o.restore()}}),r=Dt(new Pi(1.5,1.705,128,1),new gt({map:s,roughness:.42,metalness:.2}),0,.1405,0);return r.rotation.x=-Math.PI/2,r.castShadow=!1,t.add(r),{base:i.mesh(),turn:t}}function my(){let i=new We,e=Be(13883609,0,.4,.3);i.box(e,.62,.38,.56,0,0,-.29,.035).box(T.charcoal,.56,.32,.03,0,0,0,.012).box(T.black,.626,.03,.566,0,.09,-.29,.006);for(let o of[-.24,.24])for(let a of[-.13,.13])i.screw(o,a,.015,"z",.013);for(let o=0;o<9;o++){for(let a of[-1,1])i.box(T.black,.004,.16,.02,a*.3105,-.05,-.5+o*.045,.001);i.box(T.black,.3,.004,.02,0,-.1905,-.5+o*.045,.001)}let t=Be(1513757,.4,.34,.15);i.put(Oe([[.17,0],[.17,.02],[.142,.026],[.142,.075],[.156,.08],[.156,.145],[.142,.15],[.142,.178],[.128,.182],[.112,.15]],56),t,0,0,.012,Math.PI/2);for(let o=0;o<48;o++)i.put(new It(.008,.055,.008).translate(.157,0,0).applyMatrix4(new dt().makeRotationY(o/48*ke)),t,0,0,.125,Math.PI/2);i.put(Oe([[.143,0],[.145,.002],[.145,.01],[.143,.012]],48),Be(2905599,.1,.35),0,0,.166,Math.PI/2),i.glow(new on(.009,10,8),2883482,2.6,.25,-.06,.016),i.box(T.black,.16,.08,.05,-.12,.02,-.59,.008).put(Oe([[.032,0],[.032,.04],[.024,.044],[.024,.08],[0,.08]],20),T.steel,.12,.02,-.57,-Math.PI/2),i.box(T.charcoal,.2,.02,.24,0,.198,-.3,.004);let n=i.mesh(),s=new yt({color:16777215}),r=new st(new on(.2,32,8,0,ke,0,.62),s);return r.rotation.x=Math.PI/2,r.position.z=-.012,n.add(r),{group:n,light:s}}function Kd({renderer:i,environment:e,small:t}){let n=new _n,s=724757;n.background=new Ye(s),n.fog=new hr(s,9,21),n.environment=e,n.environmentIntensity=.24;let r=new Pn(new H(1,0,0),10),o=Ss(new gt({roughness:1,side:Nt,clippingPlanes:[r],clipShadows:!0})),{base:a,turn:c}=Ay(),{blades:l,body:h}=dy();h.userData.ring=!0;for(let he of[Dt(ss(l,Be(13620182,.4,.4,.12)),o),Dt(ss(h,Be(13620182,.4,.4,.12,.4)),o)])he.position.y=.16,he.layers.enable(3),c.add(he);n.add(a,c);let f=Vl(4.6,.34,3.9);f.position.y=-.17;let u=-1.4,d=new We;for(let he of[-1.9,1.9]){for(let G of[-1.55,1.55]){d.box(T.charcoal,.16,.94,.16,he,-.81,G,.014).box(T.charcoal,.26,.03,.26,he,-.355,G,.006);let W=ni(new We,0,0,.12);d.add(W,he,u,G)}d.box(T.charcoal,.12,.12,2.96,he,-.98,0,.012)}for(let he of[-1.55,1.55])d.box(T.charcoal,3.66,.12,.12,0,-.98,he,.012);let p=Dt(new Nn(18,64),new gt({color:1777704,roughness:.6,metalness:0}),0,u,0);p.rotation.x=-Math.PI/2;let x=new _t(26,9,240,1);{let he=x.attributes.position,G=gn(4),W=Array.from({length:3},()=>[2.2+G()*5,G()*ke,.05+G()*.1]);for(let U=0;U<he.count;U++)he.setZ(U,W.reduce((Qe,[Xe,et,we])=>Qe+Math.sin(he.getX(U)*Xe+et)*we,0));x.computeVertexNormals()}let A=Dt(x,new gt({color:4871784,roughness:.95}),0,u+4.4,-4.8),g=new H(-1.55,2.9,1.35),m=new H(1.4,2.95,1.35),E=new H(0,.55,0),w=.54,_=3.42,S=new We;for(let he of[-2.08,2.08]){bt(S,.14,_-.1,he,(_-.06)/2,-1.6),bt(S,.14,3.02,he,_,-.17,"z"),S.box(T.alu,.3,.03,.3,he,.015,-1.6,.006).add(os,he,_-.07,-1.53,Math.PI,Math.PI/2,0);for(let G of[-.11,.11])for(let W of[-.11,.11])S.screw(he+G,.03,-1.6+W,"y",.017)}bt(S,.14,4.02,0,_,1.27,"x"),bt(S,.14,4.02,0,_,-1.6,"x");let y=(he,G,W)=>{let U=an(yn(.16,_-G+.1,.03),.03,.004,3);S.put(U,T.charcoal,he,(_+G)/2,1.355).rod(T.steel,.045,Math.abs(W-1.355)+.12,he,G+.02,(W+1.355)/2,"z",20);for(let Qe of[-.045,.045])S.screw(he+Qe,_,1.37,"z",.014,T.steel)};y(-1.32,3.22,1.4),y(1.52,3.36,1.46),S.conduit(T.black,[[-1.86,3.38,1.6],[-1.95,3.52,1.5],[-1.84,3.53,1.3],[-1.4,3.515,1.25],[0,3.515,1.26],[1.6,3.515,1.25],[2.04,3.52,1.1],[2.07,3.515,0],[2.06,3.515,-1.3],[2.12,3.46,-1.7],[2.1,3.1,-1.71],[2.1,.2,-1.71]],.03,.03),S.hose(Be(13658652,0,.4),[[1.62,3.6,1.62],[1.7,3.66,1.5],[1.82,3.54,1.3],[2,3.52,1.05],[2,3.51,-1.2]],.014,60);for(let he of[-1.2,-.3,.6,1.4])S.box(T.black,.012,.074,.074,he,3.512,1.255,.004);let b=(he,G)=>{he.position.copy(G),he.lookAt(E),n.add(he)},L=my(),B=L.light;b(L.group,g),b(new We().add(Ws({accent:2905599}),0,0,0,-Math.PI/2,Math.PI,0).scale(1.08).mesh(),m);let R=En(512,400,he=>{he.fillStyle="#0b0c0e",he.fillRect(0,0,512,400),he.fillStyle="#f4f5f5";for(let G=0;G<11;G++)for(let W=0;W<8;W++)he.beginPath(),he.arc(56+G*40,60+W*40,G===5&&W===3||G===7&&W===3||G===5&&W===5?15:9.5,0,ke),he.fill()}),C=new ut;C.add(new We().box(T.alu,.72,.57,.02,0,.3,0,.004).box(T.black,.1,.24,.02,0,.12,-.1,.004).mesh()),C.add(Dt(new _t(.69,.54),new gt({map:R,roughness:.6}),0,.3,.011)),C.rotation.set(-.32,.25,0,"YXZ"),C.position.set(-1.72,0,-1.25),n.add(f,d.mesh(),p,A,S.mesh(),C);let Q=74,F=1024,K=new Es(new Uint8Array(F*4),F,1);K.colorSpace=sn,K.magFilter=K.minFilter=bn;let X=new zs(16777215,Q,12,w,.06,1.7);X.position.copy(g),X.target.position.copy(E),X.castShadow=!0,X.shadow.mapSize.set(t?1024:2048,t?1024:2048),X.shadow.camera.near=.9,X.shadow.bias=-4e-4,X.shadow.normalBias=.012,X.map=K,n.add(X,X.target);let Y=new ti(8232191,.9);Y.position.set(3.5,3,-5);let Ae=new ti(16769732,.42);Ae.position.set(4.5,4,6),n.add(Y,Ae);let j=g.distanceTo(E),fe=new st(new ur(Math.tan(w)*j,j,48,1,!0).translate(0,-j/2,0).rotateX(-Math.PI/2),new fn({transparent:!0,depthWrite:!1,side:Nt,blending:Yn,uniforms:{uPower:{value:1}},vertexShader:"varying float vZ; varying vec3 vN, vE; void main(){ vZ = position.z; vec4 e = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vE = -e.xyz; gl_Position = projectionMatrix * e; }",fragmentShader:`uniform float uPower; varying float vZ; varying vec3 vN, vE; void main(){ float d = clamp(vZ / ${j.toFixed(2)}, 0.0, 1.0); float f = abs(dot(normalize(vN), normalize(vE))); gl_FragColor = vec4(vec3(0.42, 0.55, 1.0), 0.16 * uPower * pow(1.0 - d, 1.5) * f * f); }`}));fe.position.copy(g),fe.lookAt(E),n.add(fe);let ue=t?230:380,Ue=new Kt(56,1,.5,9);Ue.position.copy(m),Ue.lookAt(E.x,.62,E.z),Ue.layers.set(3),Ue.updateMatrixWorld();let He=new Wt(ue,ue,{type:Bn,minFilter:pn,magFilter:pn}),le=new dt,Te=new fn({side:Nt,uniforms:{uTable:{value:le}},vertexShader:"uniform mat4 uTable; varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = (uTable * w).xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"varying vec3 vP; void main(){ gl_FragColor = vec4(vP, 1.0); }"}),Le=new Float32Array(ue*ue*3);for(let he=0;he<ue*ue;he++)Le.set([(he%ue+.5)/ue,(Math.floor(he/ue)+.5)/ue,Math.random()],he*3);let ze=new wt;ze.setAttribute("position",new qt(Le,3));let Pe=new fn({uniforms:{tPos:{value:He.texture},uWipe:{value:-10},uSize:{value:1},uTime:{value:0}},vertexShader:`
      uniform sampler2D tPos; uniform float uWipe, uSize, uTime;
      varying vec3 vColor;
      ${py}
      void main(){
        vec4 p = texture2D(tPos, position.xy);
        vec4 w = modelMatrix * vec4(p.xyz, 1.0);
        float behind = uWipe - w.x;
        if (p.a < 0.5 || behind < 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
        float fresh = exp(-behind * 7.0);
        w.xyz += fresh * vec3(0.10 * position.z, 0.32 * position.z * position.z, 0.0);
        vec4 view = viewMatrix * w;
        vColor = mix(turbo(0.08 + 0.84 * (p.y - 0.16) / 1.34), vec3(1.0), fresh * 0.85);
        gl_Position = projectionMatrix * view;
        gl_PointSize = uSize * (1.0 + fresh * 1.3) / -view.z;
      }`,fragmentShader:"varying vec3 vColor; void main(){ vec2 d = gl_PointCoord - 0.5; if (dot(d, d) > 0.25) discard; gl_FragColor = vec4(vColor, 1.0); }"}),Ne=new Wo(ze,Pe);Ne.frustumCulled=!1,c.add(Ne);let ee="";function Z(he,G){let W=he+G;if(W===ee)return;ee=W;let U=K.image.data;for(let Qe=0;Qe<F;Qe++){let Xe=Qe/F,et=1;he==="code"&&(et=Math.floor(Xe*2**(G+2)+.5)%2?1:.02),he==="phase"&&(et=.5+.5*Math.cos(Xe*ke*34+G*ke/4)),U[Qe*4]=255*et*.74,U[Qe*4+1]=255*et*.84,U[Qe*4+2]=255*et,U[Qe*4+3]=255}K.needsUpdate=!0}function Me(){c.updateMatrixWorld(!0),le.copy(c.matrixWorld).invert();let he={target:i.getRenderTarget(),shadows:i.shadowMap.autoUpdate,bg:n.background},G=new Ye;i.getClearColor(G);let W=i.getClearAlpha();i.shadowMap.autoUpdate=!1,n.background=null,n.overrideMaterial=Te,i.setClearColor(0,0),i.setRenderTarget(He),i.clear(),i.render(n,Ue),i.setRenderTarget(he.target),i.setClearColor(G,W),i.shadowMap.autoUpdate=he.shadows,n.overrideMaterial=null,n.background=he.bg}let xe=6,oe=(xe+8)*Xd,ae=oe+1.55,me=!1,q=1.75,_e=new en(0,2.6);function ge(he){ae+=he,ae>=Wl&&(ae-=Wl,me=!1);let G=ae,W=-q;if(G<oe){let Qe=Math.floor(G/Xd);Qe<xe?Z("code",Qe):Z("phase",(Qe-xe)%4)}else{me||(Me(),me=!0),Z("phase",Math.floor(G*2.5)%4);let Qe=G-oe,Xe=.56*Lt(Qe/2.2)+.44*Lt((Qe-3.4)/1.5),et=Lt((G-(Wl-1.7))/1.6);W=vt(-q,q,Xe*(1-et))}c.rotation.y+=_e.step(he,G>oe+.5&&G<Wl-2.2?.3:0)*he;let U=Math.exp(-Math.pow((G-oe)*5,2));X.intensity=Q*(1+U*1.4),fe.material.uniforms.uPower.value=1+U*2,B.color.setRGB(2.6+U*5,3.1+U*5,4.2+U*5),r.constant=-W,Pe.uniforms.uWipe.value=W<=-q+.001?-10:W,Pe.uniforms.uTime.value+=he}return{scene:n,update:ge,setPointScale(he){Pe.uniforms.uSize.value=he*(t?.021:.0135)},core:new H(0,1.3,0)}}var _i=Be(1711136,.5,.36,.2,.1),gy=Be(2500910,.15,.52,.3),qd=Be(3093304,.75,.3,.08,.35),xy=Be(12172996,1,.24,.02,.1),Er=Be(12831182,.85,.36,.06,.25),Jd=Be(14066500,.9,.32,.06,.25),Yl=(i,e,t,n,s=.01)=>[[i+s,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[i+s,n],[i,n-s],[i,t+s],[i+s,t]];function Xl(i,e,t,n=.012,s=10){return new mn(i,{depth:t-e-n*2,bevelEnabled:!0,bevelSize:n,bevelOffset:-n,bevelThickness:n,bevelSegments:1,curveSegments:s}).translate(0,0,e+n)}function Zd(i,e,t,n,s=.012,r=.008,o=118){let a=new Ft,c=ke/o;for(let l=0;l<o;l++)for(let[h,f]of[[0,e-s],[.22,e],[.58,e],[.8,e-s]]){let u=(l+h)*c;a[l||h?"lineTo":"moveTo"](Math.cos(u)*f,Math.sin(u)*f)}return a.closePath(),a.holes.push(new dn().absarc(0,0,i,0,ke,!0)),Xl(a,t,n,r,64)}var Xh=(i,e,t,n,s)=>Array.from({length:s},(r,o)=>[[i+e,t+(o+.25)/s*(n-t)],[i,t+(o+.75)/s*(n-t)]]).flat(),wy=[[[[.462,.66],[.497,.66],[.505,.668],[.505,1.565],[.512,1.572],[.512,1.592],[.504,1.6],[.434,1.6],[.426,1.592],[.426,1.55],...Xh(.426,-.011,1.55,1.47,4),[.414,1.46],[.44,1.454],[.44,.95],[.462,.945]],_i,Er],[[[.225,-.055],[.25,-.055],...Xh(.25,.012,-.052,.022,4),[.25,.03],[.445,.03],[.47,.045],[.495,.075],[.495,.64],[.462,.64],[.462,.1],[.27,.1],[.24,.06],[.225,.05]],_i,Er],[[[.44,.4],[.45,.4],...Xh(.45,.011,.41,.925,14),[.45,.935],[.44,.935]],Jd,Jd],[[[.3,.87],[.438,.87],[.438,1.395],[.418,1.395],[.418,1.278],[.366,1.262],[.366,1.056],[.334,1.052],[.334,.915],[.3,.905]],_i,Er],[[[.392,1.4],[.437,1.4],[.437,1.45],[.406,1.45],[.392,1.434]],_i,Er],[[[.318,.695],[.438,.695],[.438,.8],[.43,.8],[.43,.725],[.318,.725]],_i,Er],[[[.25,.135],[.438,.135],[.438,.66],[.266,.66],[.266,.485],[.313,.475],[.313,.345],[.302,.33],[.302,.155],[.25,.15]],_i,Er]],yy=[[.518,1.215,1.562],[.529,.7,1.085],[.533,.17,.515]],Ca=[[.415,[1.47,.11],[1.33,.045]],[.362,[1.255,.125],[1.06,0]],[.33,[1.06,0],[1.03,.11]],[.262,[.52,-.09],[.47,0]],[.31,[.47,0],[.285,-.08]],[.3,[.262,.045],[.125,-.045]]],Kh=.125,Kl=1.4,qh=i=>.284*(Kl/i)**.8,Ey=i=>e=>{e.fillStyle="#e8ecee",e.textAlign="center",e.textBaseline="middle",e.translate(512,512),i.forEach(([t,n])=>{let s=[...t].map(o=>e.measureText(o).width+6),r=n-s.reduce((o,a)=>o+a,0)/2/440;[...t].forEach((o,a)=>{r+=s[a]/2/440,e.save(),e.rotate(r),e.fillText(o,0,-440),e.restore(),r+=s[a]/2/440})})},jd=(i,e)=>(t,n,s)=>{t.fillStyle="#e8ecee",t.textAlign="center";let r=n/(i.length*e);for(let o=0;o<i.length*e;o++)t.fillText(i[o%i.length],(o+.5)*r,62),t.fillRect((o+.5)*r-2,84,4,s-84)};function My(i){let e=(o,a,c,l)=>{let h=Array.from({length:21},(f,u)=>new ve(u/20*o,a-c*(u/20)**2));return new Os(l?h.reverse():h,72).rotateX(Math.PI/2)},t=[[],[]],n=[];Ca.forEach(([o,a,c],l)=>{(f=>Ca.some((u,d)=>d!==l&&(u[1][0]===f||u[2][0]===f)))(a[0])||t[l%2].push(e(o,...a,!0)),t[l%2].push(e(o,...c,!1)),n.push(new Os([new ve(o,c[0]-c[1]),new ve(o,a[0]-a[1])],72).rotateX(Math.PI/2))});let s=(o,a,c)=>{let l=Dt(o,a);return l.castShadow=l.receiveShadow=!1,l.renderOrder=c,i.add(l),l};s(is(n),new gt({color:11850714,roughness:.6,transparent:!0,opacity:.4,side:Nt,depthWrite:!1}),2),s(is(t.flat()),new fn({transparent:!0,depthWrite:!1,side:Nt,vertexShader:"varying vec3 vN, vV; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 vN, vV;
        void main() { float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(mix(vec3(0.03, 0.055, 0.09), vec3(0.26, 0.38, 0.46), f), 0.07 + 0.6 * f * f * f); }`}),3),t.forEach((o,a)=>{let c=[330,210][a];s(is(o),new Wn({color:0,metalness:0,roughness:.03,ior:1.7,transparent:!0,blending:Yn,envMapIntensity:1.5,side:Nt,iridescence:1,iridescenceIOR:1.75,iridescenceThicknessMaximum:c,iridescenceThicknessMinimum:c,depthWrite:!1}),4)});let r=new fn({transparent:!0,depthWrite:!1,blending:Yn,uniforms:{uLook:{value:new ve},uPower:{value:1}},vertexShader:"varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vAt; uniform vec2 uLook; uniform float uPower;
      float spot(vec2 at, float size) { vec2 d = (vAt - at) / size; return exp(-dot(d, d)); }
      void main() {
        float r = length(vAt) / ${Ca[0][0].toFixed(3)};
        float side = smoothstep(-0.15, 0.95, dot(normalize(vAt + 1e-5), normalize(uLook + 1e-5)) * -1.0) * min(1.0, length(uLook) * 1.6);
        vec3 ring = vec3(smoothstep(0.025, 0.0, abs(r - 0.93)), smoothstep(0.022, 0.0, abs(r - 0.955)), smoothstep(0.03, 0.0, abs(r - 0.98)));
        vec3 c = ring * vec3(0.5, 0.42, 0.95) * side;
        c += vec3(0.30, 0.02, 0.03) * spot(-uLook * 0.26, 0.085) + vec3(1.0, 0.42, 0.16) * spot(-uLook * 0.27, 0.02);
        c += vec3(0.10, 0.012, 0.03) * spot(-uLook * 0.12 + vec2(0.05, 0.09), 0.11) + vec3(0.02, 0.05, 0.13) * spot(uLook * 0.1 - vec2(0.03, 0.12), 0.14);
        gl_FragColor = vec4(c * uPower, 1.0);
      }`});return s(e(Ca[0][0],...Ca[0][1],!0),r,5),r}function $d({lettering:i,font:e,small:t}){let n=new ut,s=[new Pn,new Pn],r={clippingPlanes:s,clipIntersection:!0,clipShadows:!0},o=new We,a=[new We,new We],c=(B,R,C=t?72:112)=>o.put(Oe(B,C),R,0,0,0,Math.PI/2),l=(B,R)=>{let C=new ji(new Ft(B.map(([X,Y])=>new ve(X,Y)))).rotateX(Math.PI/2);a[1].put(C,R);let Q=C.toNonIndexed(),F=Q.attributes.position,K=Q.attributes.normal;for(let X=0;X<F.count;X+=3){let[Y,Ae,j]=[F.getX(X+1),F.getY(X+1),F.getZ(X+1)];F.setXYZ(X+1,F.getX(X+2),F.getY(X+2),F.getZ(X+2)),F.setXYZ(X+2,Y,Ae,j)}for(let X=0;X<K.count;X++)K.setXYZ(X,-K.getX(X),-K.getY(X),-K.getZ(X));a[0].put(Q,R)};for(let[B,R,C]of wy)c([...B,B[0]],R),l(B,C);for(let[B,R,C]of yy)o.put(Zd(.465,B,R,C),_i).put(Zd(.465,B-.001,C-.004,C+.008,.012,.004),xy),l([[.505,R],[B-.006,R],[B-.006,C],[.505,C]],Er);c([[.516,1.092],[.517,1.1],[.509,1.2],[.504,1.206]],qd),c([[.52,.522],[.521,.53],[.508,.632],[.496,.64]],qd),c([[.513,1.571],[.513,1.592],[.5045,1.6005],[.4335,1.6005]],gy);for(let[B,R,C]of[[.506,2.2,1.15],[.492,2.5,.12]])o.put(Oe([[.014,0],[.014,.032],[.031,.032],[.035,.036],[.035,.08],[.031,.084],[0,.084]],18),T.steel,Math.cos(R)*B,Math.sin(R)*B,C,0,0,R-Math.PI/2);n.add(o.mesh(Ss(new gt({roughness:1,...r}))));let h=a.map(B=>{let R=new ut;return R.add(B.mesh()),n.add(R),R}),f=(B,R,C,Q,F)=>{let K=i(R,C,Y=>{Y.font=`600 ${Q}px ${e}`,F(Y,R,C)}),X=Dt(B,new gt({map:K,roughness:.6,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...r}));X.castShadow=X.receiveShadow=!1,n.add(X)},u=(B,R,C,Q)=>new Hn(R,B,Q-C,96,1,!0).rotateX(Math.PI/2).translate(0,0,(C+Q)/2);f(u(.5178,.5098,1.1,1.2),2048,128,54,jd(["0.2","0.3","0.5","1","2","\u221E"],3)),f(u(.5218,.5088,.53,.632),2048,128,54,jd(["16","11","8","5.6","4","2.8","2","1.4"],2)),f(new Pi(.42,.512,96).translate(0,0,1.6015),1024,1024,50,Ey([["25 mm  1:1.4",0],["C-MOUNT",Math.PI]]));let d=My(n),p=new ut;p.scale.set(.86,.86,1),p.position.z=.19,n.add(p);let x=.445,A=9,g=.345,m=new Ft;m.absarc(0,0,.5,-.12,2.35,!1),m.absarc(0,0,g,2.35,-.12,!0);let E=is([ss(new mn(m,{depth:.002,bevelEnabled:!1,curveSegments:40}),Be(10134185,.9,.34,.05,.4),-x),ss(Oe([[.014,0],[.014,.018],[.01,.022],[0,.022]],16),T.steel,0,0,.002,Math.PI/2)]),w=new An(E,Ss(new gt({roughness:1,side:Nt})),A);w.receiveShadow=!0,w.frustumCulled=!1,p.add(w);let _=new dt,S=new dt,y=.47,b=.98,L=new H;return{group:n,setHole(B){let R=2*Math.asin(Bt((g-B/.86)/(2*x),0,1));for(let C=0;C<A;C++){let Q=C/A*ke;w.setMatrixAt(C,_.makeTranslation(Math.cos(Q)*x,Math.sin(Q)*x,.542+C*.0035).multiply(S.makeRotationZ(Q+R)))}w.instanceMatrix.needsUpdate=!0},update(B){let[R,C]=[y-b*B,y+b*B];h[0].rotation.z=R,h[1].rotation.z=C,h[0].visible=h[1].visible=B>.002,n.updateWorldMatrix(!0,!0),s[0].setComponents(Math.sin(R),-Math.cos(R),0,0).applyMatrix4(n.matrixWorld),s[1].setComponents(-Math.sin(C),Math.cos(C),0,0).applyMatrix4(n.matrixWorld),L.set(0,0,1).transformDirection(_.copy(n.matrixWorld).invert()),d.uniforms.uLook.value.set(L.x,L.y).divideScalar(Math.max(.35,L.z)),d.uniforms.uPower.value=Bt(L.z*2.4)}}}function jl(i,e,t,n=new Ft){return[[-i+t,-e],[i-t,-e],[i,-e+t],[i,e-t],[i-t,e],[-i+t,e],[-i,e-t],[-i,-e+t]].forEach(([s,r],o)=>n[o?"lineTo":"moveTo"](s,r)),n.closePath(),n}function ep(i){let e=[],t=([s,r,o,a])=>jl(s,r,o).getPoints().slice(0,8).map(c=>[c.x,c.y,a]);for(let s=1;s<i.length;s++){let[r,o]=[t(i[s-1]),t(i[s])];for(let a=0;a<8;a++){let c=(a+1)%8;e.push(...r[a],...r[c],...o[c],...r[a],...o[c],...o[a])}}let n=new wt;return n.setAttribute("position",new tt(e,3)),n.computeVertexNormals(),n}var ii=.62,[mo,xo]=[-1.05,.765],Fn={low:-.985,top:.7,front:-.2,back:-.89,deep:.024};function tp(i,e){let t=new Ft,n=.06,s=ii-n;t.moveTo(-s,i),t.lineTo(s,i),t.absarc(s,i+n,n,-Math.PI/2,0);let r=ii-Fn.deep;if(e)for(let[o,a]of[[ii,Fn.low],[r,Fn.low],[r,Fn.top],[ii,Fn.top]])t.lineTo(o,a);if(t.absarc(s,xo-n,n,0,Math.PI/2),t.absarc(-s,xo-n,n,Math.PI/2,Math.PI),e)for(let[o,a]of[[-ii,Fn.top],[-r,Fn.top],[-r,Fn.low],[-ii,Fn.low]])t.lineTo(o,a);return t.absarc(-s,i+n,n,Math.PI,Math.PI*1.5),t}function vy(i){let e=n=>-i*n,t=new Ft;return t.moveTo(e(Fn.front),Fn.low),t.lineTo(e(Fn.back),Fn.low),t.lineTo(e(Fn.back),Fn.top),t.lineTo(e(Fn.front),Fn.top),t.closePath(),[.13,.2,.265,.205,.135].forEach((n,s)=>{let r=e(-.41-s*.105),o=.019;for(let[a,c]of[[.664-n,.664],[-.952,-.952+n]]){let l=new dn;l.absarc(r,c-o,o,0,Math.PI,!1),l.absarc(r,a+o,o,Math.PI,ke,!1),l.closePath(),t.holes.push(l)}}),new mn(t,{depth:Fn.deep-.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelOffset:0,bevelSegments:2,curveSegments:6})}function by(i){let e=new _n;e.background=new Ye(.05,.058,.07);let t=(n,s,r,o,a,c,l=[1,1,1])=>{let h=new st(new _t(n,s),new yt({color:new Ye(...l.map(f=>f*c)),side:Nt}));h.position.set(r,o,a),h.lookAt(0,0,0),e.add(h)};return t(9,4.4,-1,8,2.5,5.2,[1,.97,.93]),t(2,9,-8,1.5,3.5,6,[1,.96,.9]),t(1.2,9,8,1.5,1.5,7,[.7,.84,1.2]),t(2.6,2.6,3.6,3.4,9,3.4,[.86,.93,1.1]),t(7,9,-5,1,9,.3,[.9,.95,1.1]),t(14,2.2,0,3.2,-9,2.6,[.6,.76,1.2]),t(18,18,0,-8,0,.09),Vh(i,e,{blur:.012})}var Xs='"Archivo Variable", sans-serif',rp=[];function go(i,e,t){let n=En(i,e,t);return rp.push(()=>{let s=n.image.getContext("2d");s.reset(),t(s,i,e),n.needsUpdate=!0}),n}var Sy=(i,e=1)=>go(1024,Math.round(1024*e),(t,n,s)=>{let r=gn(i);t.lineCap=t.lineJoin="round";for(let o=0;o<74*e;o++){let[a,c]=[60+r()*(n-120),60+r()*(s-120)],l=r()<.4?4:1,[h,f]=r()<.5?[1,0]:[0,1],[u,d,p]=[60+r()*170,30+r()*70,r()<.5?1:-1];t.strokeStyle="rgb(66 150 110 / 0.55)",t.lineWidth=l>1?5:7;for(let x=0;x<l;x++){let[A,g]=[a+f*x*13,c+h*x*13];t.beginPath(),t.moveTo(A,g),t.lineTo(A+h*u,g+f*u),t.lineTo(A+h*u+d,g+f*u+p*d),t.lineTo(A+h*(u+90)+d,g+f*(u+90)+p*d),t.stroke(),t.fillStyle="#c9a24c",t.beginPath(),t.arc(A,g,8,0,ke),t.fill(),t.fillStyle="#07130f",t.beginPath(),t.arc(A,g,3.6,0,ke),t.fill()}}t.fillStyle="rgb(238 243 240 / 0.85)",t.font=`600 24px ${Xs}`;for(let o=0;o<34;o++)t.fillText(`${"RCUL"[r()*4|0]}${1+(r()*60|0)}`,50+r()*(n-130),60+r()*(s-110))}),np=[{name:"lens",out:1.25},{name:"screws",out:.68},{name:"plate",out:.4},{name:"filter",out:-.08},{name:"sensor",out:-.42},{name:"board",out:-1},{name:"shell",out:-1.85}],Zh=[{name:"lens",on:"lens",at:[0,-.52,1.25]},{name:"iris",on:"lens",at:[.24,.3,.76]},{name:"sensor",on:"sensor",at:[0,-.43,-.38]},{name:"board",on:"board",at:[0,.63,-.585],upright:[-.6,.34,-.585]},{name:"plugs",on:"shell",at:[.25,-1.3,-.42]}],ip=16,jh=i=>ip*(Kl/ip)**i,sp=790551,ql=Be(758756,0,.36,.2),Jl=Be(14209992,1,.22,.02,.15),Zl=Be(14264650,1,.3,.05),Jh=Be(1513756,0,.48,.18),_y=Be(735786,0,.32,.1);function op({renderer:i,small:e}){let t=new _n;t.background=_a(sp),t.environment=by(i);let n=new ti(16774374,2);n.position.set(-3.5,6,5),n.castShadow=!0,n.shadow.mapSize.set(e?1024:2048,e?1024:2048),Object.assign(n.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),n.shadow.bias=-4e-4,n.shadow.normalBias=.012,n.shadow.radius=9;let s=new ti(10469631,3);s.position.set(5,2.5,-4);let r=new ti(15134975,.9);r.position.set(5,1.5,4),t.add(n,s,r);let o=new st(new _t(44,26),new fn({depthWrite:!1,uniforms:{uPower:{value:1},uEdge:{value:_a(sp)},uMid:{value:new Ye(3095887)}},vertexShader:"varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vAt; uniform vec3 uEdge, uMid; uniform float uPower; void main() { float r = length(vAt * vec2(0.72, 1.0)) / 3.6; gl_FragColor = vec4(mix(uEdge, uMid, min(1.0, uPower * exp(-r * r))), 1.0); }"}));o.position.z=-6,o.renderOrder=-2,t.add(o);let a=new ut;t.add(a);let c=new ut;a.add(c);let l=[...np.map(M=>M.name),"window"],h=-.339,f=Object.fromEntries(l.map(M=>{let v=new ut;return v.name=M,c.add(v),[M,v]})),u=Object.fromEntries(l.map(M=>[M,new We])),d=(M,v,O,$=96,J=0,de=0)=>u[M].put(Oe(v,$),O,J,de,0,Math.PI/2),p=(M,v,O)=>{let $=Dt(v,O);return $.castShadow=$.receiveShadow=!1,f[M].add($),$},x=(M,v,O,$)=>new gt({color:M,metalness:v,roughness:O,...$}),A=M=>x(16777215,0,.6,{map:M,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),g=$d({lettering:go,font:Xs,small:e});f.lens.add(g.group);let m=(M,v)=>{let O=yn(ii*2,1.55,.05);O.holes.push(v()),u[M].put(Xl(O,-.13,-.075,.007,40),_i)},E=M=>{for(let v of[-.553,.553])for(let O of[-.708,.708]){d(M,[[0,-.33],[.012,-.33],[.019,-.318],[.019,-.076]],T.steel,14,v,O).screw(v,O,-.076,"z",.036,T.screw);for(let $=0;$<9;$++)d(M,[[.019,-.318+$*.018],[.023,-.311+$*.018],[.019,-.304+$*.018]],T.steel,14,v,O)}};E("screws"),E("window");let w=M=>()=>new dn().absarc(0,0,M,0,ke,!0);m("plate",w(.34));let _=Be(1908772,.35,.4,.3),S=jl(.54,.695,.132);S.holes.push(w(.34)()),u.plate.put(ep([[.585,.74,.15,-.08],[.54,.695,.132,0]]),_).put(new ji(S,48),_),d("plate",Yl(.264,.4,-.12,.028,.008),T.steel);for(let M=0;M<4;M++)d("plate",[[.264,.012-M*.03],[.254,.002-M*.03],[.264,-.008-M*.03]],T.steel);d("plate",Yl(.264,.35,-.16,-.12,.006),_i);for(let M of[-.41,.41])for(let v of[-.625,.625])d("plate",[[.075,5e-4],[.075,.001],[0,.001]],T.hole,28,M,v).screw(M,v,-.02,"z",.06,T.screw);m("window",()=>jl(.46,.64,.09,new dn)),u.window.put(ep([[.585,.74,.15,-.08],[.525,.68,.125,.03],[.472,.652,.1,.03],[.455,.635,.09,.012],[.455,.635,.09,-.11]]),_),u.window.box(Be(921619,0,.4,.15),.98,1.4,.02,0,0,-.11,.003);let y=[];for(let M of[-1,1]){for(let v of[-.31,-.06])for(let O of[.33,.49])y.push([v,O*M]);for(let v of[.25,.395,.54])y.push([.2,v*M])}let b=[];for(let[M,v]of y)u.window.box(Be(15921642,0,.4,.05),.076,.076,.026,M,v,-.088,.004),b.push(new Hn(.029,.029,.008,20).rotateX(Math.PI/2).translate(M,v,-.073));let L=x(15981700,0,.45,{emissive:16773330});p("window",is(b),L);let B=go(700,1e3,M=>{M.fillStyle=M.strokeStyle="rgb(230 235 238 / 0.8)",M.lineWidth=3,M.font=`600 17px ${Xs}`,y.forEach(([v,O],$)=>{let[J,de]=[350+v*714,500-O*714];M.beginPath(),M.moveTo(J-38,de-14),M.lineTo(J-38,de-34),M.lineTo(J-16,de-34),M.stroke(),M.fillText(`D${$+1}`,J+34,de+6),M.fillText("+",J-4,de-38)})}),R=A(B);p("window",new _t(.98,1.4).translate(0,0,-.0995),R);let C=Be(3883335,0,.34,.2);u.window.put(an(yn(.5,.45,.05),.05,.008),C,0,0,-.072).box(C,.94,.17,.034,0,0,-.08,.006),d("window",[[.165,-.05],[.165,-.034],[.158,-.028],[.06,-.03],[.045,-.044],[.036,-.044],[0,-.044]],Be(6054504,.2,.42,.2,.3),64),u.window.pane(new on(.05,28,8,0,ke,0,.8),0,0,-.079,Math.PI/2),d("window",Yl(.03,.052,-.064,-.045,.004),T.steel,32,.345,0),u.window.pane(new on(.034,20,8,0,ke,0,1.2),.345,0,-.074,Math.PI/2),p("window",new ji(jl(.456,.636,.09)).translate(0,0,-.012),new Wn({color:658964,roughness:.04,transparent:!0,opacity:.16,envMapIntensity:1.7,depthWrite:!1}));let Q=(M,v,O,$,J,de,Ee,D=_y)=>{let k=yn(v,O,.04),[V,P]=[v/2-.065,O/2-.065];for(let ne of[-V,V])for(let re of[-P,P])k.holes.push(new dn().absarc(ne,re,.028,0,ke,!0));u[M].put(new mn(k,{depth:.032,bevelEnabled:!1}),D,$,J,de-.032);for(let ne of[-V,V])for(let re of[-P,P])u[M].put(new Pi(.029,.05,24),Zl,$+ne,J+re,de+6e-4);p(M,new _t(v-.05,O-.05).translate($,J,de+3e-4),A(Sy(Ee,O/v))).receiveShadow=!0},F=(M,v,O,$,J,de,Ee,D,k=.006)=>u[M].box(D,v,O,$,J,de,Ee,k),K=gn(11);function X(M,v,O,$,J,de,Ee){let D=[10189650,1908772,9277329,3356218].map(k=>Be(k,0,.5,.1));for(let k=-v;k<v;k+=.052)for(let V=-O;V<O;V+=.045){if(Ee.some(([re,Ce,be,Re])=>Math.abs(k-re)<be/2+.03&&Math.abs(V-Ce)<Re/2+.025)||Math.abs(k)>v-.09&&Math.abs(V)>O-.09||K()>.5)continue;let P=K(),ne=P>.7?Math.PI/2:0;u[M].put(new It(.026,.016,.014),D[P*40%4|0],$+k,J+V,de+.007,0,0,ne).put(new It(.038,.0165,.011),T.steel,$+k,J+V,de+.0056,0,0,ne)}}let Y=yn(.5,.44,.03);Y.holes.push(new dn(yn(.36,.3,.015).getPoints(6).reverse())),u.filter.put(Xl(Y,-.27,-.23,.006,6),_i),p("filter",new It(.37,.31,.012).translate(0,0,-.25),new Wn({color:8376536,metalness:0,roughness:.03,transparent:!0,opacity:.3,envMapIntensity:1.8,depthWrite:!1,iridescence:1,iridescenceIOR:2,iridescenceThicknessMaximum:420,iridescenceThicknessMinimum:420})),Q("sensor",.86,.86,0,0,-.38,5),F("sensor",.44,.38,.036,0,0,-.362,Be(2829875,0,.5,.2)),F("sensor",.36,.29,.004,0,0,-.343,Be(789776,0,.25,.05),.001);let Ae=new Wn({color:4874160,metalness:1,roughness:.14,iridescence:1,iridescenceIOR:2.1,iridescenceThicknessMaximum:380,iridescenceThicknessMinimum:380});p("sensor",new _t(.31,.235).translate(0,0,h),Ae).receiveShadow=!0;for(let M=0;M<56;M++)u.sensor.put(new It(.007,.03,.006),Zl,(M%28-13.5)*.0148,(M<28?1:-1)*.2,-.377);X("sensor",.4,.4,0,0,-.38,[[0,0,.46,.46]]);for(let M of[-.365,.365])for(let v of[-.365,.365])u.sensor.put(new Hn(.03,.03,.12,6),Zl,M,v,-.472,Math.PI/2).screw(M,v,-.379,"z",.026,T.steel);F("sensor",.4,.08,.05,0,-.3,-.437,T.black);let j=-.12;Q("board",1.04,1.5,0,j,-.585,9),F("board",.62,.09,.07,0,j-.66,-.55,Be(15328986,0,.5,.2)),F("board",.57,.035,.004,0,j-.66,-.5145,T.hole,.001);for(let M=0;M<30;M++)u.board.put(new It(.007,.014,.006),Zl,(M-14.5)*.0185,j-.66,-.513);for(let M of[-.3,.42])F("board",.5,.05,.05,0,M,-.56,T.black,.004);Q("board",.8,1.06,0,.06,-.5,17,Be(1002036,0,.32,.1)),F("board",.38,.38,.05,-.08,.1,-.475,Be(13225424,1,.32,.05,.35),.01),F("board",.3,.2,.028,.03,.42,-.486,Jh,.004),F("board",.2,.24,.026,.25,.02,-.487,Jh,.004),F("board",.22,.22,.045,-.23,-.3,-.4775,Be(14080475,1,.26,.02,.1),.006),F("board",.24,.24,.026,.13,-.27,-.487,Jh,.004);for(let[M,v]of[[.32,.25],[.32,-.42],[.22,-.42]])F("board",.07,.07,.045,M,v,-.4775,Be(6053988,.3,.5,.2),.008);X("board",.36,.49,0,.06,-.5,[[-.08,.04,.4,.4],[.03,.36,.32,.22],[.25,-.04,.22,.26],[-.23,-.36,.24,.24],[.13,-.33,.26,.26],[.32,.19,.09,.09],[.27,-.48,.18,.09]]),X("board",.48,.71,0,j,-.585,[[0,.18,.84,1.1],[0,-.66,.66,.13]]);let fe=M=>{let[v,O,$,J]=[ii-.075,M+.08,xo-.07,.04],de=new dn;return de.absarc(v-J,$-J,J,0,Math.PI/2,!1),de.absarc(-v+J,$-J,J,Math.PI/2,Math.PI,!1),de.absarc(-v+J,O+J,J,Math.PI,Math.PI*1.5,!1),de.absarc(v-J,O+J,J,Math.PI*1.5,ke,!1),de.closePath(),de},ue=(M,v,O,$)=>{let J=tp(M,$);J.holes.push(fe(Math.max(M,-.95))),u.shell.put(new mn(J,{depth:O-v,bevelEnabled:!1,curveSegments:8}),ql,0,0,v)};ue(mo,-.895,-.19,!0),ue(-.775,-.19,-.13,!1),u.shell.put(new mn(tp(mo),{depth:.02,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelOffset:-.035,bevelSegments:4,curveSegments:8}),ql,0,0,-.915),u.shell.put(new _t(1.1,1.66),Be(2764339,0,.6,.4),0,-.13,-.858).box(Be(12172994,1,.4,.2,.3),.5,.5,.09,-.08,.1,-.815,.01);for(let M of[-.47,.47])for(let v of[-.8,.56])u.shell.rod(T.steel,.04,.2,M,v,-.76,"z",20);let Ue=yn(1.17,1.45,.05);Ue.holes.push(new dn(yn(1.13,1.41,.04).getPoints(6).reverse())),u.shell.put(new mn(Ue,{depth:.012,bevelEnabled:!1}),T.rubber,0,-.005,-.134);let He=new Ft;[[-ii,-.3],[-ii,-.185],[-.5,-.05],[.5,-.05],[ii,-.185],[ii,-.3]].forEach(([M,v],O)=>He[O?"lineTo":"moveTo"](M,v)),He.closePath(),u.shell.put(new mn(He,{depth:.234,bevelEnabled:!0,bevelThickness:.016,bevelSize:.016,bevelOffset:-.016,bevelSegments:3}),ql,0,-.8,0,Math.PI/2);let le=(M,v,O,$)=>{let J=gn(77),de=25,Ee=$/de;M.fillStyle="#fff",M.fillRect(v-Ee,O-Ee,$+2*Ee,$+2*Ee),M.fillStyle="#17120e";for(let D=0;D<de;D++)for(let k=0;k<de;k++)J()<.5&&M.fillRect(v+D*Ee,O+k*Ee,Ee+.5,Ee+.5);for(let[D,k]of[[0,0],[de-7,0],[0,de-7]])for(let[V,P]of[[-1,"#fff"],[0,"#17120e"],[1,"#fff"],[2,"#17120e"]])M.fillStyle=P,M.fillRect(v+(D+V)*Ee,O+(k+V)*Ee,(7-2*V)*Ee,(7-2*V)*Ee)},Te=go(1024,412,(M,v,O)=>{M.fillStyle="#f26200",M.beginPath(),M.roundRect(0,0,v,O,26),M.fill(),M.fillStyle="#fff",M.font=`800 118px ${Xs}`,"fontStretch"in M&&(M.fontStretch="expanded"),M.fillText("VizBot",44,140),"fontStretch"in M&&(M.fontStretch="normal"),M.font=`600 54px ${Xs}`,M.fillText("Smart camera",48,226),M.font=`500 38px ${Xs}`,M.fillText("Input 12-24 V DC",48,296),M.fillText("Trigger in, result out",48,350),le(M,v-270,80,224)}),Le=x(16120058,0,.3,{emissive:15923455});for(let M of[-1,1])u.shell.put(vy(M),ql,M*(ii-.018),0,0,0,M*(Math.PI/2)),p("shell",an(yn(.13,.63,.022),.016,.004).rotateY(M*(Math.PI/2)).translate(M*ii,0,-.3),Le),p("shell",new _t(.77,.33).rotateZ(-M*(Math.PI/2)).rotateY(M*(Math.PI/2)).translate(M*(ii+.0025),-.012,-.63),x(16777215,0,.5,{map:Te,transparent:!0,envMapIntensity:.5})).receiveShadow=!0;p("shell",an(yn(.63,.13,.022),.016,.004).rotateX(-Math.PI/2).translate(0,xo,-.3),Le);let ze=new Ft;[[-.43,.2],[-.43,-.12],[-.35,-.2],[.35,-.2],[.43,-.12],[.43,.2]].forEach(([M,v],O)=>ze[O?"lineTo":"moveTo"](M,v)),ze.closePath(),u.shell.put(an(ze,.014,.004),_i,0,xo+.003,-.63,-Math.PI/2);let Pe=go(860,400,M=>{M.strokeStyle=M.fillStyle="#f2f5f7",M.lineWidth=7,M.lineJoin=M.lineCap="round";let v=(O,$,J)=>{M.beginPath(),$.forEach(([de,Ee],D)=>M[D?"lineTo":"moveTo"](O+de,86+Ee)),J&&M.closePath(),M.stroke()};v(150,[[-22,24],[-22,4],[22,4],[22,24]]),v(150,[[0,4],[0,-22]]),v(335,[[-26,-20],[0,22],[26,-20]],!0),v(520,[[-28,22],[0,-24],[28,22]],!0),M.beginPath(),M.arc(710,86,24,-1,Math.PI+1),M.stroke(),v(710,[[0,-28],[0,-4]]),[["#ffc23d",150],["#46e08a",335],["#5a2622",520],["#ff4b3a",710]].forEach(([O,$])=>{M.fillStyle=O,M.beginPath(),M.arc($,146,11,0,ke),M.fill()}),M.strokeStyle="#f2f5f7",M.lineWidth=6,M.beginPath(),M.roundRect(110,214,250,116,22),M.stroke(),M.fillStyle="#f2f5f7",M.beginPath(),M.roundRect(500,214,250,116,22),M.fill(),M.font=`700 62px ${Xs}`,M.textAlign="center",M.fillText("TUNE",235,294),M.fillStyle="#17191c",M.fillText("TRIG",625,294)});p("shell",new _t(.86,.4).rotateX(-Math.PI/2).translate(0,xo+.0108,-.63),x(16777215,0,.45,{map:Pe,transparent:!0,depthWrite:!1,emissive:16777215,emissiveMap:Pe,emissiveIntensity:.35}));let Ne=[[[[0,0],[.125,0],[.125,.03],[.11,.032]],T.rubber,-.25],[[[.12,.032],[.142,.034],[.146,.042],[.146,.2],[.14,.21],[.105,.21],[.105,.17]],Jl,-.25],[[[.1,.15],[.1,.24],[.094,.246],[0,.246]],T.black,-.25],[[[0,0],[.13,0],[.13,.022],[.108,.024],[.108,.24],[.102,.247],[.088,.247],[.088,.2],[0,.2]],Jl,.25]];for(let[M,v,O]of Ne)u.shell.put(Oe(M,40),v,O,mo,-.42,Math.PI);for(let M=0;M<13;M++)u.shell.put(Oe([[.106,0],[.117,.006],[.117,.008],[.106,.014]],40),Jl,.25,mo-.032-M*.0155,-.42,Math.PI);for(let M=0;M<20;M++){let v=M/20*ke;u.shell.put(new It(.012,.13,.02),Jl,-.25+Math.cos(v)*.144,mo-.12,-.42+Math.sin(v)*.144,0,-v)}u.shell.put(new Nn(.087,32),T.hole,.25,mo-.2005,-.42,Math.PI/2);for(let[M,v]of Object.entries(u))v.parts.length&&f[M].add(v.mesh());let ee=new fn({transparent:!0,depthWrite:!1,side:Nt,blending:Yn,uniforms:{uGlow:{value:0}},vertexShader:`varying vec3 vN, vV; varying float vZ;
      void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; vZ = position.z; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec3 vN, vV; varying float vZ; uniform float uGlow;
      void main() { float f = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(0.55, 0.72, 1.0) * f * f * uGlow * smoothstep(2.75, 1.5, vZ), 1.0); }`}),Z=(M,v)=>{let O=new st(Oe(v,64).rotateX(Math.PI/2),ee);return O.frustumCulled=!1,O.renderOrder=1,M.add(O),O},Me=Z(f.lens,[[.235,Kh],[.25,.45],[.284,.75],[.3,1.05],[.35,1.4],[.35,3.2]]),xe=Z(f.sensor,[[.002,0],[.235,1]]),N=new st(new _t(.2,.2),new fn({transparent:!0,depthWrite:!1,blending:Yn,uniforms:ee.uniforms,vertexShader:"varying vec2 vAt; void main() { vAt = uv - 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vAt; uniform float uGlow; void main() { float r = length(vAt); gl_FragColor = vec4(vec3(0.8, 0.9, 1.0) * uGlow * (9.0 * exp(-r * r * 900.0) + 0.9 * exp(-r * r * 60.0)), 1.0); }"}));N.position.z=h+.004,N.renderOrder=1,f.sensor.add(N);let oe=28,ae=new _t(.34,1,1,oe),me=En(256,1024,M=>{M.fillStyle="#e9ecec",M.fillRect(0,0,256,1024),M.fillStyle="rgb(120 130 136 / 0.5)";for(let v=0;v<15;v++)M.fillRect(14+v*16,0,5,1024);M.fillStyle="#1f5fae",M.fillRect(0,0,256,46),M.fillRect(0,978,256,46)}),q=Dt(ae,x(16777215,0,.5,{map:me,side:Nt}));q.frustumCulled=!1,c.add(q);let _e=new Jr,ge=new H;function he(){let M=f.sensor.position.z-.455,v=f.board.position.z-.515,O=.06+Math.max(0,M-v)*.62;_e.v0.set(0,-.3,M),_e.v1.set(0,-.32,M-O),_e.v2.set(0,j-.63,v+O),_e.v3.set(0,j-.66,v);let $=ae.attributes.position;for(let J=0;J<=oe;J++)_e.getPoint(J/oe,ge),$.setXYZ(J*2,-.17,ge.y,ge.z),$.setXYZ(J*2+1,.17,ge.y,ge.z);$.needsUpdate=!0,ae.computeVertexNormals()}let G="ABHISHEK C",W=7,U=go(4096,640,(M,v,O)=>{M.fillStyle="#fff",M.textBaseline="alphabetic",M.font=`800 400px ${Xs}`,"fontStretch"in M&&(M.fontStretch="expanded"),"letterSpacing"in M&&(M.letterSpacing="-8px");let $=M.measureText(G),J=$.actualBoundingBoxLeft+$.actualBoundingBoxRight,de=$.actualBoundingBoxAscent+$.actualBoundingBoxDescent;W=J/de,M.setTransform(v/J,0,0,O/de,0,0),M.fillText(G,$.actualBoundingBoxLeft,$.actualBoundingBoxAscent)}),Qe=new st(new _t(1,1),new yt({map:U,color:14673644,transparent:!0,depthWrite:!1}));Qe.renderOrder=-1,t.add(Qe);let Xe=2.6;function et(M,v){let O=new _n;O.environment=t.environment,O.environmentIntensity=1.5;let $=new ti(16777215,1.7);$.position.set(-2,3,3),O.add($);let J=yr().rotateX(Math.PI/2),de=new st(J,ci.surface);de.position.set(-.13,-.05,0),de.rotation.set(-.35,.3,.2);let Ee=new ut;for(let[Ce,be,Re,$e]of[[.55,.3,-1.3,.6],[-.85,.55,-1.9,-.4],[.5,-.75,-1.6,1.2]]){let rt=new st(J,ci.surface);rt.position.set(Ce,be,Re),rt.rotation.set(-.3,.35,$e),Ee.add(rt)}O.add(de,Ee);let D=new Kt(26,4/3,.1,20);D.position.set(0,0,2.15);let k=480,V=360,P=new Wt(k,V,{samples:4}),ne=new Uint8Array(k*V*4),re=i.getClearAlpha();for(let[Ce,be,Re,$e]of[[v,Ee,de,1],[M,de,Ee,0]]){be.visible=!0,Re.visible=!1,Cd(i,O,P,()=>{i.setClearColor(1712167,$e),i.clear(),i.render(O,D)}),i.readRenderTargetPixels(P,0,0,k,V,ne),Ce.width=k,Ce.height=V;let rt=Ce.getContext("2d"),Ie=rt.createImageData(k,V);for(let je=0;je<V;je++)for(let lt=0;lt<k;lt++){let Ve=((V-1-je)*k+lt)*4,Tt=(je*k+lt)*4;for(let Zt=0;Zt<3;Zt++)Ie.data[Tt+Zt]=255*(ne[Ve+Zt]/255)**(1/2.2);Ie.data[Tt+3]=ne[Ve+3]}rt.putImageData(Ie,0,0)}i.setClearColor(0,re),P.dispose()}let we=0,mt=.62,Ze=mt,Je=9;return{scene:t,name:Qe,photograph:et,parts:f,body:a,get open(){return mt},set open(M){mt=M},fontReady(){rp.forEach(M=>M())},snap(){Je=0},fitName({distance:M,fov:v,aspect:O,top:$,height:J,margin:de,high:Ee,shift:D}){let k=Math.tan(v*Math.PI/360)*(M+Xe),V=2*k*O*(1-2*de),P=Math.min(V/W,k*.9);Qe.scale.set(V,P,1),Qe.position.set(-2*D*k*O,k*(1-2*$/J-2*Ee)-P/2,-Xe)},update(M,{yaw:v,pitch:O,apart:$,dark:J,look:de,follow:Ee,tight:D=0,cover:k=!1}){we=M?we+M:Math.max(we,2),Je+=M,a.rotation.order="YXZ",a.rotation.set(O-de.y.value*.2*Ee,v+de.x.value*.42*Ee,0),a.position.y=Math.sin(we*.9)*.025*Ee,c.position.set(0,vt(.14,.16,$),k?.4:vt(-.36,0,$)),np.forEach(be=>{let Re=.3*(1-Math.abs(be.out)/1.85);f[be.name].position.z=be.out*Lt(Bt(($-Re)/.7)),f[be.name].visible=!k||be.name==="shell"}),f.window.visible=k,q.visible=!k&&$>.05,q.visible&&he(),a.updateMatrixWorld(),k||g.update(Lt(($-.3)/.6)),Ze=Sd(Ze,mt,9,M||1);let V=Je<.42?Math.sin(Je/.42*Math.PI):0,P=qh(jh(Ze));g.setHole(P*(1-Math.max(D,V)));let ne=Lt((we-.5)/.9),re=Je<.7?Math.exp(-Je*7):0;L.emissiveIntensity=3.4*ne+re*12,Le.emissiveIntensity=.95*ne+re*5,t.environmentIntensity=vt(1.05,.95,J),n.intensity=vt(1.9,1.7,J),o.material.uniforms.uPower.value=vt(1,.55,J)*vt(.6,1,ne)+re*.3,Qe.visible=J<1,Qe.material.opacity=1-J;let Ce=P/qh(Kl);Me.scale.set(Ce,Ce,1),xe.position.z=h,xe.scale.set(Ce,Ce,f.lens.position.z+Kh-f.sensor.position.z-h),ee.uniforms.uGlow.value=.34*J*Lt(($-.7)/.3)*vt(.7,1.2,Ze),Me.visible=xe.visible=N.visible=ee.uniforms.uGlow.value>.002},anchor(M,v,O){return f[M.on].localToWorld(v.set(...O&&M.upright||M.at))}}}var ap=[1,0,-1,0,0,1,0,-1];function $h(i,e,t){let n=new Int32Array(e*t),s=new Int32Array(e*t),r=[];for(let o=0;o<i.length;o++){if(!i[o]||n[o])continue;let a=r.length+1,c={id:a,area:0,x0:e,y0:t,x1:0,y1:0,sx:0,sy:0,border:!1},l=0;for(s[l++]=o,n[o]=a;l;){let h=s[--l],f=h%e,u=h/e|0;c.area++,c.sx+=f,c.sy+=u,f<c.x0&&(c.x0=f),f>c.x1&&(c.x1=f),u<c.y0&&(c.y0=u),u>c.y1&&(c.y1=u),(f===0||u===0||f===e-1||u===t-1)&&(c.border=!0);for(let d=0;d<8;d+=2){let p=f+ap[d],x=u+ap[d+1];if(p<0||x<0||p>=e||x>=t)continue;let A=x*e+p;i[A]&&!n[A]&&(n[A]=a,s[l++]=A)}}c.cx=c.sx/c.area,c.cy=c.sy/c.area,r.push(c)}return{labels:n,list:r}}function cp(i,e,t,n,{minHole:s=12}={}){let r=new Uint8Array(e*t),o=new Uint8Array(e*t);for(let S=0;S<r.length;S++){let y=i[S*4]<128;r[S]=y?1:0,o[S]=y?0:1}let a=$h(r,e,t);if(!a.list.length)return null;let c=a.list.reduce((S,y)=>y.area>S.area?y:S),h=$h(o,e,t).list.filter(S=>!S.border&&S.area>=s),f=c.area,u=c.sx,d=c.sy;for(let S of h)f+=S.area,u+=S.sx,d+=S.sy;let p=u/f,x=d/f,A=120,g=new Float32Array(A),m=[];for(let S=c.y0;S<=c.y1;S++)for(let y=c.x0;y<=c.x1;y++){let b=S*e+y;if(a.labels[b]!==c.id||y>0&&S>0&&y<e-1&&S<t-1&&r[b-1]&&r[b+1]&&r[b-e]&&r[b+e])continue;m.push(b);let B=y-p,R=S-x,C=Math.floor((Math.atan2(R,B)+Math.PI)/(2*Math.PI)*A)%A,Q=Math.hypot(B,R);Q>g[C]&&(g[C]=Q)}let E=Array.from(g).sort((S,y)=>S-y),w=E[A>>1],_=Math.max(0,1-E[1]/w);return{diameter:2*Math.sqrt(f/Math.PI)*n,holes:h.length,dip:_,cx:p,cy:x,radius:w,edge:m,holeRegions:h}}function lp(i,e){if(!i)return{ok:!1,reason:"No part in view"};if(i.dip>e.maxDip)return{ok:!1,reason:"Chipped edge"};if(i.holes!==e.holes)return{ok:!1,reason:`${i.holes} holes, needs ${e.holes}`};let t=i.diameter-e.diameter;return Math.abs(t)>e.tolerance?{ok:!1,reason:`${Math.abs(t).toFixed(1)} mm ${t<0?"under":"over"} size`}:{ok:!0,reason:"Within tolerance"}}function hp(i,e,t,n,{threshold:s=60,minArea:r=24}={}){let o=new Uint8Array(t*n);for(let a=0;a<o.length;a++){let c=a*4;Math.abs(i[c]-e[c])+Math.abs(i[c+1]-e[c+1])+Math.abs(i[c+2]-e[c+2])>s&&(o[a]=1)}return $h(o,t,n).list.filter(a=>a.area>=r)}function up({width:i,back:e,onObject:t}){let n=[],s=0,r=(o,a)=>Math.abs(o[a]-e[0])+Math.abs(o[a+1]-e[1])+Math.abs(o[a+2]-e[2])<90;return function(a){let c=[];for(let h=0;h<i;h++){if(r(a,h*3))continue;let f={x0:h,x1:h,n:0,sx:0,light:0,tint:0,dark:0,darkX:0};for(;h<i&&!r(a,h*3);h++){let[u,d,p]=[a[h*3],a[h*3+1],a[h*3+2]],x=(u+d+p)/3;f.x1=h,f.n++,f.sx+=h,f.light+=x,f.tint+=u-p,x<188&&(f.dark++,f.darkX+=h)}c.push(f)}let l=[];for(let h of c){let f=null;for(let u of n)if(!(u.gone||!u.last.some(d=>d.x0<=h.x1+1&&d.x1>=h.x0-1)))if(!f)f=u;else{for(let d of["n","sx","sy","light","tint","dark","darkX","darkY"])f[d]+=u[d];f.x0=Math.min(f.x0,u.x0),f.x1=Math.max(f.x1,u.x1),f.y0=Math.min(f.y0,u.y0),f.now.push(...u.now),f.last.push(...u.last),u.gone=!0}f||(f={n:0,sx:0,sy:0,light:0,tint:0,dark:0,darkX:0,darkY:0,x0:h.x0,x1:h.x1,y0:s,last:[],now:[],gone:!1},n.push(f));for(let u of["n","sx","light","tint","dark","darkX"])f[u]+=h[u];f.sy+=h.n*s,f.darkY+=h.dark*s,f.x0=Math.min(f.x0,h.x0),f.x1=Math.max(f.x1,h.x1),f.now.push(h)}for(let h of n)h.gone||(h.now.length?(h.last=h.now,h.now=[],l.push(h)):t({area:h.n,x:h.sx/h.n,y:h.sy/h.n,x0:h.x0,x1:h.x1,y0:h.y0,y1:s-1,light:h.light/h.n,tint:h.tint/h.n,dark:h.dark/h.n,darkX:h.dark?h.darkX/h.dark:0,darkY:h.dark?h.darkY/h.dark:0}));n=l,s++}}function fp(i,e){return i.area<e*.12?{ok:!0,reason:"Dust"}:i.dark>.24?{ok:!1,reason:i.tint<34?"Stone":"Discoloured",x:i.darkX,y:i.darkY}:i.area<e*.62?{ok:!1,reason:"Broken",x:i.x,y:i.y}:{ok:!0,reason:"Whole grain"}}var eu=.09,Ra=.17,Ap=.47,t0=.058,By=1/400,Ty=9.8,[Gi,Ks,xi,$l,e0,dp,cn]=Array.from({length:7},()=>new H),[qs,tu]=[new rn,new rn];function Cy(i){let e=[],t=(n,s,r,o=0)=>{for(let a=0;a<r;a++)e.push(new H(Math.cos((a+o)/r*ke)*n,s-t0,Math.sin((a+o)/r*ke)*n))};return t(i,0,16),t(i,eu,16,.5),t(i*Ap,Ra,8),e}function pp(i,e,t){let n=e.y+t0,s=Math.hypot(e.x,e.z);if(n<=0||n>=Ra||s>=i)return 0;let r=i*Ap,o=s<r?Ra:eu;if(n>=o)return 0;let a=(n<eu?i:r)-s,c=o-n;return a<n&&a<c?t.set(e.x/(s||1),0,e.z/(s||1)):t.set(0,c<n?1:-1,0),Math.min(a,c,n)}var nu=class{constructor(e){jn(this,"p",new H);jn(this,"q",new rn);jn(this,"v",new H);jn(this,"w",new H);jn(this,"p0",new H);jn(this,"q0",new rn);jn(this,"quiet",0);jn(this,"still",!1);jn(this,"touched",!1);jn(this,"landed",!1);this.r=e,this.skin=Cy(e),this.axial=2/(e*e),this.across=1/(e*e/4+Ra*Ra/14)}ease(e,t){return this.still?0:(cn.crossVectors(e,t).applyQuaternion(tu.copy(this.q).conjugate()),1+(cn.x*cn.x+cn.z*cn.z)*this.across+cn.y*cn.y*this.axial)}push(e,t,n){if(this.still)return;this.p.addScaledVector(t,n),cn.crossVectors(e,t).applyQuaternion(tu.copy(this.q).conjugate()),cn.set(cn.x*this.across,cn.y*this.axial,cn.z*this.across).applyQuaternion(this.q).multiplyScalar(n*.5);let{x:s,y:r,z:o,w:a}=this.q;this.q.set(s+cn.x*a+cn.y*o-cn.z*r,r+cn.y*a+cn.z*s-cn.x*o,o+cn.z*a+cn.x*r-cn.y*s,a-cn.x*s-cn.y*r-cn.z*o).normalize()}};function mp({at:i,turn:e=0,wide:t,deep:n,rim:s,floor:r=.034,edge:o,most:a,onLeave:c}){let l=new Yt;l.position.fromArray(i),l.rotation.y=e,l.updateMatrix();let h=l.quaternion.clone().conjugate(),f=[];function u(B,R,C,Q,F,K,X){Gi.copy(R).applyQuaternion(B.q),C&&Ks.copy(Q).applyQuaternion(C.q);let Y=C?C.p.y<B.p.y-.02?.25:C.p.y>B.p.y+.02?4:1:0,Ae=B.ease(Gi,F)+(C?C.ease(Ks,F)*Y:0);if(!Ae)return;xi.copy(Gi).add(B.p).sub($l.copy(R).applyQuaternion(B.q0).add(B.p0)),C&&xi.sub(Ks).sub(C.p).add($l.copy(Q).applyQuaternion(C.q0).add(C.p0));let j=Math.min(K,Math.max(0,-xi.dot(F))+.0012)/Ae;B.push(Gi,F,j),C?.push(Ks,F,-j*Y),B.touched=!0,C&&(C.touched=!0),Gi.copy(R).applyQuaternion(B.q),xi.copy(Gi).add(B.p).sub($l.copy(R).applyQuaternion(B.q0).add(B.p0)),C&&(Ks.copy(Q).applyQuaternion(C.q),xi.sub(Ks).sub(C.p).add($l.copy(Q).applyQuaternion(C.q0).add(C.p0))),xi.addScaledVector(F,-xi.dot(F));let fe=xi.length();if(fe<1e-7)return;xi.multiplyScalar(-1/fe);let ue=B.ease(Gi,xi)+(C?C.ease(Ks,xi)*Y:0),Ue=Math.min(fe/ue,j*X);B.push(Gi,xi,Ue),C?.push(Ks,xi,-Ue*Y)}let[d,p,x,A,g]=[[0,1,0],[0,0,-1],[0,0,1],[-1,0,0],[1,0,0]].map(B=>new H(...B)),m=(n+o.z)/(o.y-s),E=new H(0,-m,1).normalize();function w(B){for(let R of B.skin){let C=e0.copy(R).applyQuaternion(B.q).add(B.p);if(C.z<o.z&&C.y>o.y-.12){C.y<o.y&&u(B,R,null,null,d,o.y-C.y,.1);continue}C.y<r&&(u(B,R,null,null,d,r-C.y,.2),B.landed=!0),C.z>n&&u(B,R,null,null,p,C.z-n,.08),C.x>t?u(B,R,null,null,A,C.x-t,.08):C.x<-t&&u(B,R,null,null,g,-t-C.x,.08);let Q=C.y>s?-n+(C.y-s)*m:-n;C.z<Q&&u(B,R,null,null,C.y>s?E:x,(Q-C.z)*(C.y>s?E.z:1),.08)}if(!(B.p.z>o.z+.5))for(let R=-2;R<=2;R++){e0.set(B.p.x+R*.13,o.y,o.z).sub(B.p).applyQuaternion(qs.copy(B.q).conjugate());let C=pp(B.r,e0,dp);C&&u(B,e0.clone(),null,null,dp.applyQuaternion(B.q).negate().clone(),C,.1)}}let _=new H,S=new H;function y(B,R){for(let C of B.skin){_.copy(C).applyQuaternion(B.q).add(B.p).sub(R.p).applyQuaternion(qs.copy(R.q).conjugate());let Q=pp(R.r,_,S);Q&&(u(B,C,R,_,S.applyQuaternion(R.q),Q,.12),B.landed||([R.still,R.quiet]=[!1,0]),R.landed||([B.still,B.quiet]=[!1,0]),B.landed=R.landed=!0)}}function b(B){for(let R of f){if(R.still)continue;R.p0.copy(R.p),R.q0.copy(R.q),R.v.y-=Ty*B,R.p.addScaledVector(R.v,B);let C=R.w.length();C>1e-6&&R.q.premultiply(qs.setFromAxisAngle(Gi.copy(R.w).divideScalar(C),C*B)).normalize(),R.touched=!1}for(let R=0;R<f.length;R++){let C=f[R];for(let Q=R+1;Q<f.length;Q++){let F=f[Q];C.still&&F.still||C.p.distanceToSquared(F.p)>(C.r+F.r+.06)**2||(y(C,F),y(F,C))}}for(let R of f){if(R.still)continue;w(R),R.v.subVectors(R.p,R.p0).divideScalar(B),qs.copy(R.q).multiply(tu.copy(R.q0).conjugate()),R.w.set(qs.x,qs.y,qs.z).multiplyScalar((qs.w<0?-2:2)/B),R.touched&&(R.v.multiplyScalar(1-3*B),R.w.multiplyScalar(1-(R.landed?12:1)*B));let C=R.touched&&R.v.lengthSq()<.004&&R.w.lengthSq()<.06;if(R.quiet=C?R.quiet+B:0,!(R.quiet<.2))if(R.quiet=0,R.p.y<s+.08)R.still=!0,R.v.set(0,0,0),R.w.set(0,0,0);else{R.v.set(0,.5,1);for(let Q of f)Q.still=!1}}}function L(B){let{position:R,quaternion:C}=B.item.mesh;R.set(0,-t0,0).applyQuaternion(B.q).add(B.p).applyMatrix4(l.matrix),C.multiplyQuaternions(l.quaternion,B.q)}return{bodies:f,take(B,R,C){let Q=new nu(R);return Q.item=B,Q.q.multiplyQuaternions(h,B.mesh.quaternion),Q.p.copy(B.mesh.position).sub(l.position).applyQuaternion(h).add(Gi.set(0,t0,0).applyQuaternion(Q.q)),Q.v.copy(C).applyQuaternion(h),Q.fresh=!0,f.push(Q),Q},update(B){if(!B||f.every(C=>C.still))return;let R=Math.ceil(B/By);for(let C=0;C<R;C++){b(B/R);let Q=f.at(-1);if(Q.fresh&&Q.landed&&(Q.fresh=!1,f.length>a)){let F=f.slice(0,-1).reduce((K,X)=>X.p.y<K.p.y?X:K);f.splice(f.indexOf(F),1),c(F.item);for(let K of f)[K.still,K.quiet]=[!1,0]}}f.forEach(L)},fill(B,R){B.forEach((C,Q)=>{let F=K=>Math.sin(Q*12.9+K*78.2);C.mesh.position.set(F(1)*.05,s+.25,F(2)*.05).applyMatrix4(l.matrix),C.mesh.rotation.set(F(3)*.35,F(4)*3,F(5)*.35),this.take(C,R,Gi.set(0,0,0)).fresh=!1;for(let K=0;K<2&&!f.every(X=>X.still);K+=.05)this.update(.05);for(let K of f)K.still=!0})}}}var r0={diameter:48,tolerance:.8,holes:7,maxDip:.07},Js=.34,Ry=r0.diameter/(Js*2),qn=256,Ia=.92,n0=.82,i0=1.62,kt=1.02,yo=1.72,gp=-.62,xp=.7,Iy=.05,ki={x:yo+.36,z:1.14,wide:.6,deep:.5,rim:.54},wo=4.25,s0={hole:{label:"Missing hole",geometry:{bolts:5}},small:{label:"Too small",geometry:{radius:Js*.955}},chip:{label:"Chipped edge",geometry:{chip:!0}}};function Dy(i,e,t,n){let s=[],r=(u,d,p,x)=>s.push([u,d,p,x]);for(let u=0;u<=10;u++){let d=Math.PI/2+u/10*Math.PI;r(i+Math.cos(d)*n,Math.sin(d)*n-n,Math.cos(d),Math.sin(d))}for(let u=0;u<=10;u++){let d=-Math.PI/2+u/10*Math.PI;r(e+Math.cos(d)*n,Math.sin(d)*n-n,Math.cos(d),Math.sin(d))}s.push(s[0]);let o=new wt,[a,c,l,h]=[[],[],[],[]],f=0;return s.forEach(([u,d,p,x],A)=>{A&&(f+=Math.hypot(u-s[A-1][0],d-s[A-1][1]));for(let g of[-1,1])a.push(u,d,g*t/2),c.push(p,x,0),l.push(-f/2,g/2+.5);A&&h.push(A*2-2,A*2,A*2-1,A*2,A*2+1,A*2-1)}),o.setAttribute("position",new tt(a,3)),o.setAttribute("normal",new tt(c,3)),o.setAttribute("uv",new tt(l,2)),o.setIndex(h),o}function Py(){let i=new We,e=.12,t=kt-.02-e/2;for(let o of[-.565,.565])bt(i,e,9.1,.1,t,o,"x");for(let o=-4.2;o<4.6;o+=.8)Math.abs(o)>.55&&i.box(T.alu,.06,.03,1.02,o,kt-.075,0);for(let o of[-4.1,-2.35,-.62,.62,2.72,4.35]){let a=t-e/2;for(let c of[-.565,.565]){bt(i,.085,a-.09,o,.09+(a-.09)/2,c),ni(i,o,c);let l=Math.sign(c);i.add(os,o+.043,a,c,Math.PI,0,0).add(os,o-.043,a,c,Math.PI,Math.PI,0),i.add(os,o,.36,c-l*.043,0,l*Math.PI/2,0)}bt(i,.06,1.045,o,.33,0,"z")}for(let o of[-4.4,-.555,.555,4.6]){i.rod(T.steel,.022,1.2,o,kt-.065,0,"z",16);for(let a of[-1,1]){i.box(T.charcoal,.13,.13,.03,o,kt-.072,a*.638,.03),i.put(Oe([[.045,0],[.045,.014],[.03,.02],[.03,.03],[.022,.03]],20),T.steel,o,kt-.065,a*.652,a*Math.PI/2);for(let c of[-.042,.042])i.screw(o+c,kt-.072+c,a*.653,a>0?"z":"-z",.011,T.steel)}}for(let o of[-.47,.47])for(let[a,c]of[[-4.2,-.62],[.6,yo-.52],[yo+.52,4.45]]){i.rod(T.steel,.013,c-a,(a+c)/2,kt+.085,o,"x",12);let l=Math.max(1,Math.round((c-a)/.95));for(let h=0;h<=l;h++){let f=a+.08+h/l*(c-a-.16),u=Math.sign(o);i.box(T.black,.035,.045,.05,f,kt+.085,o+u*.02,.008),i.rod(T.steel,.01,.1,f,kt+.085,o+u*.075,"z",10),i.box(T.steel,.034,.17,.012,f,kt+.045,o+u*.125,.003).box(T.black,.05,.05,.03,f,kt+.085,o+u*.145,.012)}}for(let[o,a]of[[-1.5,1],[3.1,1]])i.add(Qd(),o,.66,.32,0,0,0),i.box(T.charcoal,.09,.42,.2,o-.1*a,.76,.32,.02).box(T.steel,.5,.02,.36,o+.2,.515,.3),i.rod(T.rubber,.06,1,o-.1*a,.84,0,"z",24),i.hose(T.black,[[o+.33,.81,.42],[o+.33,.74,.5],[o+.2,.58,.54],[o-.3,.52,.5],[o-.6,.4,.2],[o-.72,.36,0]],.014);i.box(T.black,1,.13,1,0,kt-.095,0,.01).box(T.charcoal,1.04,.026,1.04,0,kt-.045,0,.004);for(let o=0;o<9;o++)i.box(T.black,.96,.07,.022,0,kt-.19,-.44+o*.11,.004);i.hose(T.black,[[.3,kt-.2,0],[.32,.6,.05],[.45,.42,0],[.62,.36,-.1]],.012);let n=.085;for(let o of[-.42,.42])bt(i,n,2.86,o,.09+1.43,-.8),ni(i,o,-.8),i.add(os,o,t-e/2+.005,-.8+.043,0,-Math.PI/2,0);bt(i,n,.755,0,2.9,-.8,"x"),bt(i,n,.755,0,2.12,-.8,"x"),i.add(os,-.377,2.857,-.8,Math.PI,0,0).add(os,.377,2.857,-.8,Math.PI,Math.PI,0),bt(i,n,1,0,2.9,-.255,"z"),i.add(os,0,2.857,-.757,Math.PI,-Math.PI/2,0),i.box(T.black,.14,.2,.04,0,2.62,-.155,.008).box(T.alu,.09,.36,.03,0,2.72,-.19,.006);for(let[o,a]of[[-.045,.07],[.045,.07],[-.045,-.07],[.045,-.07]])i.screw(o,2.62+a,-.175,"-z",.012);i.put(Oe([[.03,0],[.034,.01],[.034,.035],[.02,.05],[0,.05]],7),T.black,.045,2.78,-.19,0,0,-Math.PI/2),i.add(Ws({cable:!1}),0,2.16,0);for(let[o,a,c]of[[-.06,T.black,.013],[.055,Ht(T.black,2973608),.012]])i.hose(a,[[o,2.83,-.04],[o,2.93,-.06],[o*.9,3,-.2],[o*.7,2.965,-.42],[o*.7,2.96,-.7],[o*.7,2.93,-.87],[o*.7+.1,2.75,-.87],[.36,2.5,-.87],[.39,2,-.865],[.39,1.4,-.865]],c);for(let o of[-.36,-.62])i.box(T.black,.1,.02,.014,0,2.975,o,.003);i.add(zd(.5,.38),-.02,1.72,-.86),bt(i,.05,.755,0,1.72,-.86,"x"),i.add(Vd(),-.62,kt+.1,.56).box(T.black,.06,.07,.014,-.62,kt+.1,-.53,.004).box(Be(14176558,0,.25),.048,.058,.004,-.62,kt+.1,-.521,.001);let[s,r]=[yo,kt+.13];i.add(Wd(.62),s,r,-.72),bt(i,.1,r-.17,s,.09+(r-.17)/2,-1.06),ni(i,s,-1.06),i.box(T.alu,.2,.024,.5,s,r-.088,-1.03,.004),i.box(T.charcoal,.12,.13,.09,s+.12,r-.3,-1.06).box(T.steel,.05,.05,.1,s+.12,r-.27,-.97,.01).box(T.blue,.06,.05,.02,s+.12,r-.33,-1.005,.006);for(let[o,a]of[[-.76,.09],[-1.3,.15]])i.hose(Ht(T.blue,3110104),[[s,r+.12,o],[s,r+.2,o-.01],[s+.09,r+.21,o-.03],[s+.19,r+.05,o-.06],[s+.2,r-.16,-1.08],[s+a,r-.24,-1.06]],.011);return i}var wi={y:kt+.35,long:.34,strips:13,step:.094};function Fy(){let i=new We,e=Be(13620178,0,.42,.45),[t,n]=[wo,wo+1.45],[s,r]=[(t+n)/2,n-t],[o,a,c]=[kt-.17,wi.y+.012,1.74];for(let l of[-1,1])i.box(e,r,c-.12,.05,s,(c+.12)/2,l*.755,.012);i.box(e,r,.05,1.56,s,c,0,.012).box(e,.05,c-.12,1.5,n-.025,(c+.12)/2,0,.01),i.box(e,.05,c-a,1.5,t+.025,(c+a)/2,0,.008).box(e,.05,o-.12,1.5,t+.025,(o+.12)/2,0,.008);for(let l of[-1,1])i.box(e,.05,a-o+.02,.1,t+.025,(a+o)/2,l*.705,.004);i.box(T.charcoal,r-.06,.1,1.46,s,.07,0,.01),i.box(T.hole,.02,1.4,1.46,t+.86,1,0,.001).box(T.hole,.8,.02,1.46,t+.46,1.6,0,.001);for(let l of[-1,1])i.box(T.hole,.8,1.4,.01,t+.46,1,l*.725,.001);i.box(T.charcoal,.03,.05,1.4,t-.008,a+.012,0,.006);for(let l of[-1,1])i.box(T.charcoal,.03,a-o+.04,.05,t-.008,(a+o)/2,l*.665,.006);i.box(e,r-.2,1.3,.02,s,.86,.786,.01);for(let l of[.42,1.3])i.box(T.steel,.03,.12,.03,n-.085,l,.79,.006);i.box(T.charcoal,.04,.2,.035,t+.2,.92,.81,.01),i.box(Be(238e4,0,.36,.3),r+.004,.1,1.566,s,1.62,0,.012);for(let l=0;l<7;l++)i.box(T.black,.42,.014,.006,n-.45,.32+l*.03,.797,.002);return i.glow(Gt(.022,.012,20),3800991,1.6,t+.2,1.4,.8,Math.PI/2),i}function wp({renderer:i}){let e=new ut,t={good:yr()};for(let[N,oe]of Object.entries(s0))t[N]=yr(oe.geometry);e.add(Py().mesh(),Fy().mesh());let n=gn(12),s=En(1024,512,(N,oe,ae)=>{N.fillStyle="#26292d",N.fillRect(0,0,oe,ae);let me=N.createLinearGradient(0,0,0,ae);for(let[q,_e]of[[0,.16],[.16,.05],[.5,.13],[.84,.05],[1,.16]])me.addColorStop(q,`rgba(150,156,160,${_e})`);N.fillStyle=me,N.fillRect(0,0,oe,ae);for(let q=0;q<5200;q++)N.fillStyle=n()<.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.12)",N.fillRect(n()*oe,n()*ae,1+n()*3,1+n()*2);N.lineWidth=1;for(let q=0;q<46;q++){N.strokeStyle=`rgba(190,196,200,${.03+n()*.09})`;let[_e,ge]=[n()*oe,n()*ae];N.beginPath(),N.moveTo(_e,ge),N.lineTo(_e+20+n()*150,ge+(n()-.5)*9),N.stroke()}N.strokeStyle="rgba(0,0,0,0.6)",N.lineWidth=3,N.beginPath(),N.moveTo(300,0),N.lineTo(420,ae),N.stroke(),N.strokeStyle="rgba(255,255,255,0.12)",N.lineWidth=1.5,N.beginPath(),N.moveTo(303,0),N.lineTo(423,ae),N.stroke()});s.wrapS=s.wrapT=$n;let r=new gt({map:s,roughness:.62});for(let[N,oe]of[[-4.4,-.555],[.555,4.6]]){let ae=Dt(Dy(N,oe,.96,.052),r,0,kt,0);ae.castShadow=!1,e.add(ae)}let o=new yt({color:16777215}),a=Dt(new It(.93,.03,.96),o,0,kt-.018,0);a.castShadow=a.receiveShadow=!1,e.add(a);let c=document.createElement("canvas");c.width=c.height=384;let l=c.getContext("2d"),{group:h,texture:f,face:u}=Ys(c,.93);u.material.color.setScalar(1.12),h.position.set(1.26,2.3,-.66),h.rotation.set(-.05,-.2,0);let d=new We;d.rod(T.charcoal,.026,.72,.8,2.3,-.85,"x",20).box(T.black,.06,.15,.13,.445,2.3,-.83,.01).rod(T.charcoal,.045,.12,1.18,2.3,-.86,"y",24),d.hose(T.black,[[1.3,2.05,-.76],[1.28,1.96,-.8],[1.05,1.98,-.86],[.7,2.2,-.88],[.48,2.1,-.89],[.46,1.6,-.88]],.012),e.add(h,d.mesh());let p=new We;p.rod(T.chrome,.022,.86,0,0,-.44,"z",20).rod(T.steel,.034,.05,0,0,-.03,"z",6),p.box(T.alu,.44,.15,.024,0,0,.004,.006).box(T.rubber,.42,.12,.034,0,0,.032,.012);for(let N of[-.16,.16])p.screw(N,.045,-.008,"-z",.012).screw(N,-.045,-.008,"-z",.012);let x=p.mesh();x.position.set(yo,kt+.13,gp);let A=zl(rs.ng,(ki.wide+.053)*2,(ki.deep+.053)*2,ki.rim);A.position.set(ki.x,0,ki.z);let g=Ao([1623927,16756768,16726562]);g.group.position.set(-.42,2.99,-.8),e.add(x,A,g.group);let m=new _n;m.background=new Ye(16777215);let E=new st(t.good,new yt({color:0}));m.add(E);let w=new Fi(-Ia/2,Ia/2,Ia/2,-Ia/2,.1,5);w.position.y=2,w.up.set(0,0,-1),w.lookAt(0,0,0);let _=new Wt(qn,qn),S=new Uint8Array(qn*qn*4),y=document.createElement("canvas");y.width=y.height=qn;let b=y.getContext("2d"),L=b.createImageData(qn,qn);function B(N){E.geometry=N.mesh.geometry,E.rotation.y=N.mesh.rotation.y,E.position.set(N.mesh.position.x,0,N.mesh.position.z);let oe=i.getRenderTarget();i.setRenderTarget(_),i.render(m,w),i.readRenderTargetPixels(_,0,0,qn,qn,S),i.setRenderTarget(oe);let ae=cp(S,qn,qn,Ia*Ry/qn);return{m:ae,verdict:lp(ae,r0)}}function R({m:N,verdict:oe}){let ae=L.data;for(let W=0;W<qn*qn;W++){let U=S[W*4]/255;ae[W*4]=16+U*208,ae[W*4+1]=19+U*212,ae[W*4+2]=24+U*214,ae[W*4+3]=255}let me=oe.ok?[23,190,110]:[240,60,40];for(let W of N.edge)for(let U of[W,W+1,W+qn])U*4<ae.length&&ae.set(me,U*4);b.putImageData(L,0,0);let q=c.width/qn;l.imageSmoothingEnabled=!0,l.drawImage(y,0,0,c.width,c.height);let _e=`rgb(${me})`;l.strokeStyle=_e,l.fillStyle=_e,l.lineWidth=2;let ge=(N.cx-N.radius)*q,he=(N.cx+N.radius)*q,G=(N.cy+N.radius)*q+18;l.beginPath(),l.moveTo(ge,G-7),l.lineTo(ge,G+7),l.moveTo(he,G-7),l.lineTo(he,G+7),l.moveTo(ge,G),l.lineTo(he,G);for(let W of N.holeRegions)l.moveTo(W.cx*q+4,W.cy*q),l.arc(W.cx*q,W.cy*q,4,0,ke);l.stroke(),l.fillRect(0,0,74,40),l.fillStyle="#fff",l.font='700 24px "Archivo Variable", sans-serif',l.fillText(oe.ok?"OK":"NG",14,29),f.needsUpdate=!0}l.fillStyle="#10141b",l.fillRect(0,0,384,384);let C=[],Q=[],F=new Pi(.405,.43,72).rotateX(-Math.PI/2),K=N=>new yt({color:new Ye(N).multiplyScalar(1.5),transparent:!0});function X(){let N=Q.pop()??{mesh:Dt(t.good),ring:new st(F,K(rs.ok)),shown:0};return N.mesh.parent||e.add(N.mesh,N.ring),N.mesh.visible=!0,N.ring.visible=!1,N}let Y=N=>{N.mesh.visible=N.ring.visible=!1,Q.push(N)},Ae=mp({at:[ki.x,0,ki.z],wide:ki.wide,deep:ki.deep,rim:ki.rim,edge:{z:.625-ki.z,y:kt-.01},most:4,onLeave:Y}),j=new An(uo(.012,wi.long,wi.step-.008,.004,1).translate(0,-wi.long/2,0),new gt({color:1382170,roughness:.55}),wi.strips);j.receiveShadow=!0,j.frustumCulled=!1,e.add(j);let fe=Array.from({length:wi.strips},(N,oe)=>({z:(oe-(wi.strips-1)/2)*wi.step,angle:new en(0,11)})),ue=new Yt;function Ue(N){fe.forEach(({z:oe,angle:ae},me)=>{let q=0;for(let{mesh:{position:_e}}of C){let ge=Math.sqrt(Math.max(0,Js**2-(oe-_e.z)**2)),he=_e.x+ge-wo;if(!ge||he<0)continue;let G=Math.hypot(_e.x-wo-.12,oe-_e.z)<Js*.5,W=Math.acos(Bt((wi.y-kt-(G?.18:.1))/wi.long));he-2*ge<Math.sin(W)*wi.long&&(q=Math.max(q,Math.min(W,Math.asin(Bt(he/wi.long)))))}ae.rate=q>ae.value?30:9,ae.step(N,q),ue.position.set(wo-.02+me%2*.012,wi.y,oe),ue.rotation.z=ae.value,ue.updateMatrix(),j.setMatrixAt(me,ue.matrix)}),j.instanceMatrix.needsUpdate=!0}let He=[],le={ok:0,ng:0},Te=[],Le=new en(0,9),ze=i0,Pe=0,Ne=0,ee=0,Z=!0;function Me(N=-4.1){let oe="good";He.length?oe=He.shift():++Pe>=6&&(oe=Object.keys(s0)[Math.random()*3|0]),oe!=="good"&&(Pe=0);let ae=X();return Object.assign(ae,{kind:oe,state:"belt",seen:!1,fired:!1,ok:!0,slide:0,shown:0}),ae.mesh.geometry=t[oe],ae.mesh.rotation.set(0,Math.random()*ke,0),ae.mesh.position.set(N,kt,(Math.random()-.5)*.1),C.push(ae),ae}for(let N=0;N<5;N++)Me(-4.1+(5-N)*i0-.5);C.forEach(N=>{N.mesh.position.x>0&&(N.seen=!0)}),Ue(0),Ae.fill(["chip","hole"].map(N=>{let oe=X();return oe.mesh.geometry=t[N],oe}),Js);function xe(N){ze+=N*n0,ze>=i0&&(ze-=i0,Me()),s.offset.x=(s.offset.x+N*n0/2)%1,Ne=Math.max(0,Ne-N*5.5),o.color.setScalar(1.25+Ne*Ne*5),ee=Math.max(0,ee-N),Le.rate=ee?10.5:6,Le.step(N,ee?1:0),x.position.z=gp+xp*Le.value;let oe=x.position.z+Iy;for(let ae=C.length-1;ae>=0;ae--){let me=C[ae],q=me.mesh.position,_e=q.x;if(q.x+=N*n0,!me.seen&&_e<0&&q.x>=0){me.seen=!0;let ge=B(me);me.ok=Z=ge.verdict.ok,le[me.ok?"ok":"ng"]++,me.ring.material.color.set(me.ok?rs.ok:rs.ng).multiplyScalar(1.5),me.ring.visible=!0,Ne=1,R(ge),Te.forEach(he=>he({...ge,count:le}))}if(!me.ok&&!me.fired&&q.x>yo-.1&&(me.fired=!0,ee=.34),me.fired&&(oe>q.z-Js?(q.z=oe+Js,me.slide=Math.max(me.slide,Le.speed*xp)):(q.z+=me.slide*N,me.slide=Math.max(0,me.slide-2.4*N)),q.z>.5&&(me.ring.visible=!1,C.splice(ae,1),Ae.take(me,Js,new H(n0*.7,0,Math.max(1.9,me.slide))))),q.x>wo+.5&&(C.splice(ae,1),Y(me)),me.ring.visible){me.shown=Math.min(1,me.shown+N*3.4);let ge=1-(1-me.shown)**3;me.ring.position.set(q.x,kt+.006,q.z),me.ring.scale.setScalar(1.3-.3*ge),me.ring.material.opacity=ge*(1-Lt((q.z-.12)/.3))}}Ae.update(N),Ue(N),g.set(0,Z?3:.04),g.set(1,.04),g.set(2,Z?.04:4)}return{group:e,update:xe,view:c,send(N){He.length=0,He.push(N);let oe=C.filter(ae=>ae.state==="belt"&&!ae.seen&&ae.mesh.position.x<-2.5).sort((ae,me)=>me.mesh.position.x-ae.mesh.position.x)[0];return oe?(He.length=0,oe.kind=N,oe.mesh.geometry=t[N],oe.mesh.position):null},onResult:N=>Te.push(N),rejected:Ae.bodies,items:C}}var Ln=240,zi=.56,c0=2*zi/Ln,Jn=1/240,iu=2.2,Rn=24,Qi=1.62,li=1.3,su=[24,58,128],as={x0:-1.42,x1:-.66,y:3.05,speed:.46},tn={x0:-.64,y0:2.98,x1:-.16,y1:1.96,v:.35,a:1.9},Zs=Math.hypot(tn.x1-tn.x0,tn.y1-tn.y0),Bs={x:(tn.x1-tn.x0)/Zs,y:(tn.y1-tn.y0)/Zs},Pa=Math.sqrt(tn.v**2+2*tn.a*Zs),vp=i=>{let e=-Bs.y*Pa,t=Math.sqrt(e*e+2*iu*(tn.y1-i));return{t:(t-e)/iu,speed:t}},ru=vp(Qi),bp=vp(li),Ly=bp.t-ru.t,o0=.66,Da=i=>-zi+(i+.5)/Rn*2*zi,Fa={good:{long:.043,wide:.0155,color:[240,231,206]},dark:{long:.042,wide:.0155,color:[122,82,44]},broken:{long:.019,wide:.0145,color:[238,229,204]},stone:{long:.026,wide:.021,color:[128,128,124]}},yp=Math.PI*Fa.good.long*Fa.good.wide/(c0*ru.speed*Jn);function Uy(i,e){for(let t=0;t<Ln;t++)e.set(su,t*3);for(let t of i){let n=Qi-t.y;if(Math.abs(n)>.05)continue;let s=Fa[t.kind],[r,o]=[Math.cos(t.tilt),Math.sin(t.tilt)],a=(o/s.long)**2+(r/s.wide)**2,c=2*n*r*o*(1/s.long**2-1/s.wide**2),l=n*n*((r/s.long)**2+(o/s.wide)**2)-1,h=c*c-4*a*l;if(h<=0)continue;let f=t.z-c/(2*a),u=Math.sqrt(h)/(2*a),d=Math.max(0,Math.ceil((f-u+zi)/c0-.5)),p=Math.min(Ln-1,Math.floor((f+u+zi)/c0-.5));for(let x=d;x<=p;x++){let A=.86+.14*Math.sqrt(Math.max(0,1-(((x+.5)*c0-zi-f)/u)**2));for(let g=0;g<3;g++)e[x*3+g]=Bt(s.color[g]*t.shade*A,0,255)}}}function Ny({rate:i=115,seed:e=5,onDecision:t=()=>{},onRow:n=()=>{}}={}){let s=gn(e),r=[],o=new Uint8Array(Ln*3),a=new Float32Array(Rn),c=[],l=[],h=Array(Rn).fill(-1),f={checked:0,removed:0,lost:0,missed:0},u=0,d=0,p=0,x=up({width:Ln,back:su,onObject(m){let E=fp(m,yp);if(E.reason!=="Dust"){if(f.checked+=Math.max(1,Math.round(m.area/yp)),!E.ok){let w=Bt(Math.floor(E.x/Ln*Rn),0,Rn-1),_=(m.y1-m.y0)*Jn/2,S=(E.y+.5)*Jn+Ly-_*.8-.012,y=E.x/Ln*Rn-w,b=y<.22?w-1:y>.78?w+1:w;for(let L of new Set([w,Bt(b,0,Rn-1)]))c.push({n:L,at:S,open:_*1.6+.024});E.nozzle=w+1}t(m,E)}}});function A(m){let E=Math.floor(s()*Rn);for(let w=0;w<Rn&&u-h[E]<.15;w++)E=(E+7)%Rn;h[E]=u,r.push({kind:m,state:"tray",shade:.95+s()*.07,tilt:(s()-.5)*.5,spin:0,roll:s()*ke,x:as.x0,y:as.y+s()*.03,z:Da(E)+(s()-.5)*.005,vx:0,vy:0,vz:0,blown:!1,speed:.97+s()*.06})}function g(){for(u+=Jn,p+=i*Jn;p>=1;){p--;let m=s();A(l.length&&m<.4?l.pop():m>.985?"dark":m>.975?"broken":m>.97?"stone":"good")}for(let m=c.length-1;m>=0;m--)u<c[m].at||(a[c[m].n]=Math.max(a[c[m].n],c[m].open),c.splice(m,1));for(let m of r)if(m.state==="tray")m.x+=as.speed*m.speed*Jn,m.x>as.x1&&Object.assign(m,{state:"chute",s:0,v:tn.v});else if(m.state==="chute")m.v+=tn.a*Jn,m.s+=m.v*Jn,m.x=tn.x0+Bs.x*m.s,m.y=tn.y0+Bs.y*m.s,m.s>=Zs&&Object.assign(m,{state:"fall",vx:Bs.x*Pa*(.98+s()*.04),vy:Bs.y*Pa});else if(m.state==="fall"){if(m.vy-=iu*Jn,m.x+=m.vx*Jn,m.y+=m.vy*Jn,m.z+=m.vz*Jn,m.roll+=m.spin*Jn,!m.blown&&Math.abs(m.y-li)<.02){let E=Math.floor((m.z+zi)/(2*zi)*Rn);a[E]>0&&(m.blown=!0,m.vx+=2.2+s()*.5,m.vz=(s()-.5)*.3,m.spin=14,f.removed++,m.kind==="good"&&f.lost++)}m.x>1.24&&(m.x=1.24,m.vx=-.15*Math.abs(m.vx)),m.y<.5&&(m.state="landed",m.kind!=="good"&&!m.blown&&f.missed++)}for(let m=0;m<Rn;m++)a[m]=Math.max(0,a[m]-Jn);Uy(r,o),n(o,d++),x(o)}return{grains:r,valves:a,count:f,step:g,drop:(m,E=14)=>l.push(...Array(E).fill(m)),collect(m){for(let E=r.length-1;E>=0;E--)r[E].state==="landed"&&(m(r[E]),r[E]=r.at(-1),r.pop())}}}var Ep=620,a0=1500;function Mp(i,e,t,n,s,r,o,a){for(let c of[-1,1])for(let l of[0,1]){let h=(n[1-l]-t[1-l])/2,f=Math.hypot(s,h),u=Math.atan2(h,s),[d,p]=[t[l]/2,n[l]/2],x=an(new Ft([[-d,0],[d,0],[p,f],[-p,f]].map(A=>new ve(...A))),.012,.002,2);l?i.put(x.rotateY(Math.PI/2),e,r+c*t[0]/2,o,a,0,0,-c*u):i.put(x,e,r,o,a+c*t[1]/2,c*u)}}function Sp(){let i=new ut,e=tn.x1+Bs.x*Pa*ru.t,t=tn.x1+Bs.x*Pa*bp.t,n=Be(13686228,0,.42,.35),s=Be(3752523,0,.5,.3),r=new We;for(let[D,k]of[[-1.51,-.79],[1.51,-.79],[-1.51,.77]])r.box(n,.1,3.16,.1,D,1.68,k,.01),ni(r,D,k,.1);ni(r,1.51,.77,.1),r.box(n,2.92,.1,.1,0,.15,-.79,.01).box(n,3.12,.1,.1,0,.15,.77,.01);for(let D of[-1.51,1.51])r.box(n,.1,.1,1.46,D,.15,-.01,.01);r.box(s,2.92,2.3,.02,0,2.08,-.79,.004).box(n,2.94,3,.02,0,1.68,-.825,.004).box(n,2.92,.72,.02,0,.56,-.79,.004),r.box(n,.02,3,1.46,-1.545,1.68,-.01,.004).box(s,.02,2.96,1.46,-1.47,1.7,-.01,.004),r.box(T.black,3.12,.02,1.66,0,3.265,-.01,.004).box(n,3.26,.11,1.8,0,3.33,-.01,.016),r.box(T.blue,3.262,.036,1.802,0,3.33,-.01,.002);for(let[D,k]of[[-1.5,.78],[1.5,.78],[1.5,-.8]])r.put(Oe([[.05,0],[.05,.012],[.03,.02],[0,.02]],24),T.black,D,3.385,k);r.box(n,1.16,.86,1.36,-.88,.66,-.04,.012).box(n,1.08,.78,.02,-.88,.66,.648,.006).box(T.black,1.18,.02,1.38,-.88,1.1,-.04,.005);for(let D=0;D<9;D++)r.box(T.black,.36,.012,.004,-.62,.4+D*.026,.659,.001),r.box(T.black,.004,.012,.5,-.299,.4+D*.026,.2,.001);r.box(T.black,.03,.14,.03,-.42,.78,.67,.008).box(T.yellow,.09,.09,.003,-1.2,.88,.6595,.001);let o=-.78,a=Ht(T.grey,8226187),c=(D,k,V,P)=>{r.box(a,D,k,.075,V,P,o+.0375,.005);let ne=Math.round(Math.max(D,k)/.045);for(let re=0;re<ne;re++){let Ce=((re+.5)/ne-.5)*Math.max(D,k);D>k?r.put(new _t(.014,k*.6),T.hole,V+Ce,P,o+.076):r.put(new _t(D*.6,.014),T.hole,V,P+Ce,o+.076)}};c(1.3,.08,.76,3.1),c(1.3,.08,.76,2.6),c(.08,1.02,.07,2.63),c(1.3,.08,.76,2.16),r.box(T.steel,1.22,.036,.012,.76,2.85,o+.01,.003).box(T.steel,1.22,.036,.012,.76,2.38,o+.01,.003);let l=.2;[[.13,2764854],[.17,2764854],[.075,12173250],[.075,12173250],[.075,12173250],[.075,12173250],[.12,3099252],[.09,2764854],[.09,13225163]].forEach(([D,k],V)=>{let P=l+D/2;r.box(Be(k,0,.45,.4),D-.006,.27,.16,P,2.85,o+.09,.006).box(T.black,D*.7,.07,.01,P,2.765,o+.172,.002);for(let ne=0;ne<4;ne++)(V*3+ne)%5&&r.glow(new _t(.012,.009),ne===3&&V===1?16753958:3014550,1.8,P-D*.24,2.95-ne*.022,o+.1712);l+=D});for(let D=0;D<9;D++)r.box(T.white,.052,.17,.13,.22+D*.056,2.38,o+.075,.005).box(D===4?T.red:T.black,.022,.042,.03,.22+D*.056,2.395,o+.15,.004);for(let D=0;D<20;D++)r.box([T.grey,T.grey,T.blue,T.grey,Ht(T.yellow,9416236)][D%5],.021,.12,.09,.84+D*.0225,2.38,o+.055,.003);let h=[1.16,1.86];r.box(T.black,.24,.11,.11,h[0],h[1],o+.1,.012).rod(T.charcoal,.042,.09,h[0]-.055,h[1]+.09,o+.1,"y",24),r.pane(new qo(.043,.11,6,20),h[0]+.06,h[1]-.11,o+.1),r.put(Oe([[.062,0],[.062,.028],[.056,.032],[.053,.026],[0,.026]],36),T.chrome,h[0]-.055,h[1],o+.155,Math.PI/2),r.put(new Nn(.053,30),T.white,h[0]-.055,h[1],o+.1815).box(T.red,.006,.05,.002,h[0]-.04,h[1]+.012,o+.183,5e-4);let f=Be(2778068,0,.32);r.hose(f,[[h[0]-.12,h[1],o+.1],[.86,1.84,-.64],[.55,1.6,-.68],[.1,1.36,-.72],[t-.16,li,-.68],[t-.16,li,-.6]],.018),r.hose(T.black,[[.07,2.12,o+.06],[.06,1.8,-.7],[-.02,1.5,-.66],[t-.27,li+.05,-.6]],.02),r.hose(f,[[h[0]+.12,h[1],o+.1],[1.4,1.85,-.7],[1.43,1.5,-.7],[1.43,.3,-.72]],.018),i.add(r.mesh());let u=Ao([1566852,16753951],.13);u.group.position.set(1.36,3.385,-.55),u.set(0,1.7),u.set(1,0),i.add(u.group);let d=Be(13883354,.62,.36,.1,.5),p=new We;Mp(p,d,[.5,1.12],[1.08,1.5],.5,-1.12,3.54,0),Mp(p,d,[.5,1.12],[.5,1.12],.36,-1.12,3.18,0),p.box(d,.66,.014,1.28,-1.12,3.392,0,.003);for(let D of[-1,1]){p.box(d,1.18,.012,.05,-1.12,4.045,D*.77,.003).box(d,.05,.012,1.58,-1.12+D*.565,4.045,0,.003);for(let k of[-.3,.3])for(let V of[-.62,.62])D>0&&p.screw(-1.12+k,3.399,V,"y",.016,T.steel)}i.add(p.mesh());let x=new We;bt(x,.08,1.5,-1.05,2.6,-.02,"z"),x.box(Ht(T.blue,3495295),.56,.08,.66,-1.05,2.68,0,.014).box(T.charcoal,.2,.16,.24,-1.05,2.8,0,.012).rod(T.copper,.085,.09,-1.05,2.9,0,"y",28).rod(T.steel,.04,.12,-1.05,2.93,0,"y",20);for(let D of[-.22,.22])for(let k of[-.24,.24])x.put(new It(.014,.32,.1),T.black,-1.05+D,2.86,k,0,0,.16).screw(-1.05+D+.03,2.74,k,"x",.014,T.steel);i.add(x.mesh());let A=new We;A.box(d,.8,.014,1.2,-1.05,as.y-.022,0,.003).box(T.charcoal,.56,.03,.62,-1.05,as.y-.045,0,.006).box(d,.012,.13,1.2,-1.444,as.y+.035,0,.003);for(let D of[-.6,.6])A.box(d,.8,.13,.012,-1.05,as.y+.035,D,.003).box(d,.8,.012,.04,-1.05,as.y+.1,D*1.03,.003);let g=A.mesh();i.add(g);let m=new ut,E=new We;E.box(d,.016,Zs+.05,1.18,.006,0,0,.003).box(T.charcoal,.03,Zs*.8,1,-.018,0,0,.004);for(let D=0;D<=Rn;D++)E.box(d,.03,Zs+.04,.007,.022,0,Da(D-.5),.002);for(let D of[-.6,.6]){E.box(T.charcoal,.09,Zs+.06,.022,.014,0,D,.005);for(let k of[-.42,0,.42])E.screw(.014,k,D+Math.sign(D)*.011,D>0?"z":"-z",.014,T.steel)}bt(E,.08,1.44,-.08,.06,-.06,"z"),m.add(E.mesh()),m.position.set((tn.x0+tn.x1)/2-.045,(tn.y0+tn.y1)/2-.02,0),m.rotation.z=Math.atan2(tn.x1-tn.x0,-(tn.y1-tn.y0)),i.add(m);let w=new We,_=.93,S=.16,y=Ws({accent:2905599}).scale(.8),b=Math.atan2(S,_);for(let D of[-1,1]){let[k,V]=[e+D*_,Qi+S];w.add(y,k,V,0,0,0,D*(b-Math.PI/2)),bt(w,.08,.98,k+D*.33,V-.115,-.3,"z"),w.box(T.charcoal,.2,.02,.16,k+D*.33,V-.066,0,.004);for(let ne of[.21,-.2]){let re=e+D*.33;bt(w,.062,1.42,re,Qi+ne,-.06,"z",T.charcoal),w.box(T.alu,.05,.05,1.2,re-D*.05,Qi+ne,0,.006).glow(new It(.004,.034,1.16),16054271,3.4,re-D*.076,Qi+ne,0)}w.box(T.black,.02,.12,1.24,e+D*.4,Qi-.075,0,.004).glow(new It(.004,.1,1.2),1852822,1.5,e+D*.388,Qi-.075,0);let P=new wt;P.setAttribute("position",new tt([k,V,0,e,Qi,-zi,e,Qi,zi],3)),P.setAttribute("color",new tt([.16,.3,1,.03,.07,.3,.03,.07,.3],3)),i.add(new st(P,new yt({vertexColors:!0,transparent:!0,opacity:.6,side:Nt,depthWrite:!1,blending:Yn})))}let L=Dt(new It(.005,.005,zi*2),new yt({color:new Ye(.35,.75,4),transparent:!0,opacity:.85}),e,Qi,0);L.castShadow=!1,i.add(L);let B=t-.16;w.box(T.alu,.09,.09,1.24,B,li,0,.006).box(T.charcoal,.03,.12,1.2,B-.2,li-.01,0,.005),bt(w,.08,1.46,B-.16,li-.1,-.03,"z");let R=Oe([[.014,0],[.014,.02],[.0095,.024],[.0095,.05],[.005,.06],[0,.06]],12);for(let D=0;D<Rn;D++){let k=Da(D);w.put(R,T.brass,B+.045,li,k,0,0,-Math.PI/2),w.box(T.black,.11,.064,.038,B-.102,li+.012,k,.004).box(T.steel,.02,.05,.03,B-.166,li+.012,k,.003).screw(B,li+.045,k,"y",.007,T.steel)}i.add(w.mesh());let C=new An(new It(.034,.006,.02),new yt,Rn),Q=new ur(.06,.5,14,6,!0).rotateZ(Math.PI/2).translate(.25,0,0),F=new Float32Array(Q.attributes.position.count*3);for(let D=0;D<F.length;D++)F[D]=(1-Q.attributes.position.getX(D/3|0)/.5)**1.6*[.75,.9,1][D%3];Q.setAttribute("color",new qt(F,3));let K=new An(Q,new yt({vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,side:Nt,blending:Yn}),Rn),X=new dt;for(let D=0;D<Rn;D++)C.setMatrixAt(D,X.makeTranslation(B-.09,li+.0465,Da(D)));C.frustumCulled=K.frustumCulled=!1,i.add(C,K);let Y=Array(Rn).fill(0),Ae=new We,j=(D,k,V,P)=>Ae.put(new It(.012,D,1.28),d,k,V,0,0,0,P);j(.4,o0,.79,0),Ae.rod(d,.012,1.28,o0,.99,0,"z",14),j(.46,-.1,.8,.12),j(.34,1.35,.77,-.06),Ae.box(d,1.5,.52,.012,.6,.85,-.645,.003);for(let D of[o0,1.36,-.13])Ae.box(T.charcoal,.05,.05,.14,D,.72,-.71,.006);i.add(Ae.mesh());let fe=(D,k)=>{let V=En(512,512,P=>{let ne=gn(k);P.fillStyle="#6b5a38",P.fillRect(0,0,512,512);for(let re=0;re<6400;re++)P.save(),P.translate(ne()*512,ne()*512),P.rotate(ne()*ke),P.fillStyle="rgb(50 38 18 / 0.4)",P.beginPath(),P.ellipse(1.5,2.2,10,4.4,0,0,ke),P.fill(),P.fillStyle=D[ne()*D.length|0],P.beginPath(),P.ellipse(0,0,9,3.4,0,0,ke),P.fill(),P.restore()});return V.wrapS=V.wrapT=$n,new gt({map:V,bumpMap:V,bumpScale:1.5,roughness:.7})},ue=fe(["#d9cda9","#e2d6b6","#cdbf98","#e8dfc4"],3),Ue=fe(["#6d4826","#7c7c78","#d9cda9","#533619","#95683d"],4),He=(D,k,V,P,ne,re,Ce)=>{let be=new on(1,40,14,0,ke,0,Math.PI/2),Re=be.attributes.position;for(let rt=0;rt<Re.count;rt++){let[Ie,je]=[Re.getX(rt),Re.getZ(rt)],lt=Math.hypot(Ie,je)/Math.max(Math.abs(Ie),Math.abs(je),1e-6);Re.setXYZ(rt,Ie*lt*D/2,(1-Math.hypot(Ie,je)**2)*V,je*lt*k/2)}be.computeVertexNormals();let $e=be.attributes.uv;for(let rt=0;rt<Re.count;rt++)$e.setXY(rt,Re.getX(rt)*1.1,Re.getZ(rt)*1.1);i.add(Dt(be,P,ne,re,Ce))};He(.96,1.4,.24,ue,-1.12,3.9,0);let le=.3,Te=.15,Le=[{x:.27,w:.72,color:rs.blue,heap:ue},{x:1.02,w:.68,color:rs.ng,heap:Ue}].map(D=>{let k=zl(D.color,D.w,1.3,.52);return k.position.set(D.x,0,0),i.add(k),He(D.w-.09,1.2,Te,D.heap,D.x,le,0),D}),ze=Ln,Pe=document.createElement("canvas");Pe.width=Pe.height=Ln*2;let Ne=Pe.getContext("2d",{willReadFrequently:!0}),ee=document.createElement("canvas");ee.width=Ln,ee.height=ze;let Z=ee.getContext("2d",{willReadFrequently:!0}),Me=Z.createImageData(Ln,ze);for(let D=0;D<Me.data.length;D+=4)Me.data.set([...su,255],D);let xe=0,N=[],oe=[],ae=null,me=Ny({onRow(D,k){xe=k+1;let V=Me.data,P=k%ze*Ln*4;for(let ne=0;ne<Ln;ne++)V[P+ne*4]=D[ne*3],V[P+ne*4+1]=D[ne*3+1],V[P+ne*4+2]=D[ne*3+2]},onDecision(D,k){k.ok||(N.push(D),ae=k)}});function q(){Z.putImageData(Me,0,0);let D=xe%ze;Ne.save(),Ne.scale(2,-2),Ne.imageSmoothingEnabled=!1,D&&Ne.drawImage(ee,0,0,Ln,D,0,-D,Ln,D),D<ze&&Ne.drawImage(ee,0,D,Ln,ze-D,0,-ze,Ln,ze-D),Ne.restore(),Ne.lineWidth=3,Ne.strokeStyle="#ff4a33";for(let k=N.length-1;k>=0;k--){let V=N[k],P=(xe-1-V.y1)*2;if(P>Ln*2){N.splice(k,1);continue}Ne.strokeRect(V.x0*2-5,P-5,(V.x1-V.x0+1)*2+10,(V.y1-V.y0+1)*2+10)}_e.texture.needsUpdate=!0}let _e=Ys(Pe,.46);_e.group.position.set(.12,3.78,-.1),_e.group.rotation.set(0,.42,0);let ge=new We().put(Oe([[.1,0],[.1,.012],[.04,.026],[.034,.05]],28),T.charcoal,.03,3.385,-.3).rod(T.charcoal,.03,.4,.03,3.6,-.3,"y",20);i.add(_e.group,ge.mesh());let he=new sa(1,1);{let D=he.attributes.position;for(let k=0;k<D.count;k++){let V=Math.min(.999,Math.abs(D.getY(k))),P=(1-V**2.7)**(1/2.7)/Math.sqrt(1-V*V);D.setX(k,D.getX(k)*P),D.setZ(k,D.getZ(k)*P)}}let G=new gt({roughness:.46}),W=new An(he,G,Ep),U=new An(he,G,a0);W.castShadow=W.receiveShadow=U.castShadow=U.receiveShadow=!0,W.frustumCulled=U.frustumCulled=!1,U.count=0,i.add(W,U);let Qe=new Ye,Xe=D=>Qe.setRGB(...Fa[D.kind].color.map(k=>k/255*D.shade),sn),et=new Sn,we=new rn,mt=new H,Ze=new H,Je=(D,k,V,P,ne,re,Ce,be,Re)=>{let $e=Fa[V.kind];D.setMatrixAt(k,X.compose(mt.set(P,ne,re),we.setFromEuler(et.set(Ce,be,Re)),Ze.set($e.wide*1.12,$e.long*1.12,$e.wide*1.12))),D.setColorAt(k,Xe(V))};W.setColorAt(0,Qe),U.setColorAt(0,Qe);let M=0,v=gn(9);function O(D){let k=Le[D.x>o0?1:0],[V,P]=[(v()-.5)*1.92,(v()-.5)*1.92],ne=M++%a0;U.count=Math.min(M,a0);let re=Math.max(Math.abs(V),Math.abs(P));Je(U,ne,D,k.x+V*(k.w-.12)/2,le+.012+Te*(1-re*re)+v()*.022,P*1.16/2,Math.PI/2+(v()-.5)*.8,v()*ke,0),U.instanceMatrix.needsUpdate=U.instanceColor.needsUpdate=!0}let $=0,J=0,de=0;function Ee(D){for($=Math.min($+D,.1),J+=D;$>=Jn;)$-=Jn,me.step();me.collect(O),g.position.x=D?Math.sin(J*110)*.0035:0;let k=0;for(let V of me.grains){if(k>=Ep)break;V.state==="tray"?Je(W,k++,V,V.x+as.speed*V.speed*$,V.y-.006,V.z,0,V.tilt*2,Math.PI/2):V.state==="chute"?Je(W,k++,V,V.x+Bs.x*V.v*$,V.y+Bs.y*V.v*$,V.z,V.tilt,0,m.rotation.z):Je(W,k++,V,V.x+V.vx*$,V.y+V.vy*$,V.z+V.vz*$,V.tilt,0,V.blown?V.roll:0)}W.count=k,W.instanceMatrix.needsUpdate=W.instanceColor.needsUpdate=!0;for(let V=0;V<Rn;V++){Y[V]=me.valves[V]>0?1:Math.max(0,Y[V]-D*5),C.setColorAt(V,Qe.setRGB(.05+Y[V]*3,.09+Y[V]*.5,.06+Y[V]*.05));let P=Y[V]>.02?.5+Y[V]*.5:0;K.setMatrixAt(V,X.makeScale(P,P*Y[V],P*Y[V]).setPosition(B+.1,li,Da(V)))}C.instanceColor.needsUpdate=K.instanceMatrix.needsUpdate=!0,D&&q(),de+=D,de>.12&&(de=0,oe.forEach(V=>V({count:me.count,last:ae})))}for(let D=0;D<a0;D++){let k=D%5===0||D%5===2,V=k?["dark","stone","dark","broken","good"][v()*5|0]:"good";O({kind:V,shade:.9+v()*.1,x:k?1:0})}for(let D=0;D<1e3;D++)me.step(),D%20===0&&me.collect(O);return N.length=0,Object.assign(me.count,{checked:0,removed:0,lost:0,missed:0}),Ee(0),q(),{group:i,update:Ee,view:Pe,drop:me.drop,onCount:D=>oe.push(D)}}var Mo=.72,vo=.17,Bi=1.12,ls=1.06,Bp=.36,Ts=.74,Tp=.6,js=Ts+.05,La=js+.18*Tp,Eo=Ts+.62,si=Be(15294228,0,.36,.22);function _p(i,e=0){let t=Math.hypot(i.x,i.z),n=Math.atan2(-i.z,i.x),s=t-vo,r=i.y+Bp-Mo,o=Bt(Math.hypot(s,r),Math.abs(Bi-ls)+.02,Bi+ls-.004),a=Math.acos(Bt((Bi*Bi+o*o-ls*ls)/(2*Bi*o),-1,1)),c=Math.atan2(r,s)+a,l=c-Math.PI+Math.acos(Bt((Bi*Bi+ls*ls-o*o)/(2*Bi*ls),-1,1));return{q1:n,upper:c,elbow:l-c,wrist:-Math.PI/2-l,spin:e-n}}var yi=Math.PI/2,cs=-Math.PI/2;function ou(i,e,t,n,s,r,o=8){i.put(Oe([[e,0],[e,.012],[e*.93,.02],[e*.5,.02],[e*.46,.028],[0,.028]],44),T.charcoal,t,n,s,r*yi);for(let a=0;a<o;a++){let c=(a+.5)/o*ke;i.screw(t+Math.cos(c)*e*.76,n+Math.sin(c)*e*.76,s+r*.02,r>0?"z":"-z",Math.max(.007,e*.07))}}function au(i,e){let t=new We;return t.put(Oe([[0,0],[i*1.12,0],[i*1.12,.02],[i,.024],[i,e*.62],[i*1.04,e*.64],[i*1.04,e*.7],[i,e*.72],[i*.98,e*.96],[i*.88,e],[0,e]],36),T.black),t.box(T.black,i,i*.7,i*.7,i*.75,e*.82,0,.008).put(Gt(i*.24,i*.5,14),T.steel,i*1.4,e*.82,0,0,0,cs),t.box(Be(14277852,0,.5),i*.8,e*.16,.002,0,e*.3,i,5e-4),t}function Cp(){let i=new ut,e=new ut;e.position.set(0,.34,-.25),i.add(e),_s(e,(ee,Z)=>{ee.put(Oe([[0,0],[.345,0],[.352,.008],[.352,.045],[.345,.052],[.31,.056],[.285,.085],[.268,.16],[.268,.235],[.284,.255],[.284,.29],[0,.29]],64),si);for(let xe=0;xe<10;xe++)Z.screw(Math.cos(xe/10*ke)*.33,.052,Math.sin(xe/10*ke)*.33,"y",.017,T.steel);Z.box(T.charcoal,.86,.034,.86,0,-.323,0,.008).box(T.charcoal,.5,.28,.5,0,-.18,0,.03).box(T.charcoal,.76,.034,.76,0,-.017,0,.008);let Me=an(new Ft([[0,0],[.16,0],[.12,.27],[0,.27]].map(([xe,N])=>new ve(xe,N))),.016,.003);for(let xe=0;xe<4;xe++){let[N,oe]=[Math.cos(xe*yi),Math.sin(xe*yi)];for(let ae of[-.14,.14])Z.put(Me,T.charcoal,N*.25-oe*ae,-.306,-oe*.25-N*ae,0,xe*yi,0)}for(let xe of[-.37,.37])for(let N of[-.37,.37])Z.rod(T.steel,.012,.06,xe,-.285,N,"y",12).put(Oe([[.028,0],[.028,.02],[0,.02]],6),T.steel,xe,-.306,N);Z.box(T.charcoal,.14,.17,.26,-.3,.14,0,.015);for(let xe of[-.06,.06])Z.put(Oe([[.034,0],[.034,.03],[.028,.034],[.028,.08],[0,.08]],20),T.steel,-.368,.14,xe,0,0,yi);Z.conduit(T.black,[[-.44,.14,.06],[-.56,.11,.05],[-.66,-.08,-.06],[-.6,-.3,-.3],[-.2,-.31,-.72],[.7,-.31,-.88],[1.6,-.31,-.9],[1.95,-.24,-.9]],.026),Z.hose(T.black,[[-.44,.14,-.06],[-.54,.1,-.07],[-.6,-.1,-.14],[-.52,-.31,-.34],[-.1,-.32,-.66],[.8,-.32,-.8],[1.6,-.32,-.82],[1.95,-.24,-.82]],.016,60)});let t=new ut;e.add(t),_s(t,(ee,Z)=>{Z.put(Oe([[.27,0],[.272,.002],[.272,.036],[.27,.038]],64),T.black,0,.29,0),ee.put(Oe([[0,0],[.3,0],[.306,.01],[.306,.075],[.296,.088],[0,.088]],64),si,0,.328,0),ee.box(si,.46,.1,.32,.02,.455,0,.03);let Me=new Ft().moveTo(-.225,.41).lineTo(.29,.41);Me.absarc(vo,Mo,.205,-.3,Math.PI+.12,!1).closePath();for(let xe of[-.19,.19])ee.put(an(Me,.085,.014,22),si,0,0,xe);ee.put(Oe([[.17,0],[.17,.02],[.13,.03],[0,.03]],44),si,vo,Mo,.23,yi),Z.add(au(.1,.3),vo,Mo,.258,yi).add(au(.082,.36),-.2,.415,0,0,Math.PI,0),ou(Z,.17,vo,Mo,-.2325,-1),Z.box(Be(15909403,0,.5),.11,.05,.002,.03,.5,.2335,5e-4)});let n=new ut;n.position.set(vo,Mo,0),t.add(n),_s(n,(ee,Z)=>{let Me=fo(Bi,.195,.15);Me.holes.push(fo(Bi-.5,.108,.082,new dn,.25)),ee.put(an(Me,.25,.02,24),si).put(an(fo(Bi-.02,.18,.135,void 0,.01),.1,.01,20),Ht(si,14243599));for(let[xe,N]of[[.42,.2],[.62,.19],[.82,.17]])ee.box(si,.016,N,.21,xe,0,0,.004);Z.conduit(T.black,[[.27,.12,.17],[.42,.125,.185],[.66,.1,.18],[.9,.11,.185],[1.04,.19,.185]],.03);for(let[xe,N]of[[.27,.12],[.6,.105],[1.03,.185]])Z.box(T.charcoal,.055,.1,.1,xe,N,.165,.012).screw(xe,N+.03,.215,"z",.009,T.steel).screw(xe,N-.03,.215,"z",.009,T.steel)});let s=new ut;s.position.x=Bi,n.add(s),_s(s,(ee,Z)=>{for(let Me of[-1,1])ee.put(an(fo(.32,.145,.17),.062,.012,20),si,0,0,Me*.166),ou(Z,.105,0,0,Me*.197,Me,8);ee.box(si,.2,.34,.39,.38,0,0,.045).box(si,.56,.15,.37,.1,.236,0,.04);for(let Me of[-.095,.095])Z.add(au(.06,.25),-.178,.236,Me,0,0,yi);Z.box(T.charcoal,.3,.02,.24,.1,.315,0,.006);for(let Me of[-.02,.22])for(let xe of[-.09,.09])Z.screw(Me,.325,xe,"y",.01,T.steel);ee.put(Oe([[0,0],[.152,0],[.158,.01],[.158,.045],[.148,.056],[.118,.095],[.1,.34],[.1,.366],[0,.366]],48),si,.475,0,0,0,0,cs),Z.put(Oe([[.103,0],[.103,.018]],40),T.black,.841,0,0,0,0,cs),ee.put(Oe([[0,0],[.104,0],[.109,.006],[.109,.03],[.1,.038],[0,.038]],40),si,.859,0,0,0,0,cs);for(let Me of[-1,1])ee.put(an(fo(ls-.9,.094,.077),.044,.008,18),si,.9,0,Me*.088),ou(Z,.058,ls,0,Me*.11,Me,6);Z.conduit(T.black,[[.4,.1,.21],[.52,.12,.215],[.66,.1,.17],[.8,.08,.135],[.9,.05,.135]],.018,.02),Z.box(T.charcoal,.05,.06,.05,.4,.1,.205,.01).box(T.charcoal,.04,.05,.05,.9,.05,.128,.01)});let r=new ut;r.position.x=ls,s.add(r),_s(r,(ee,Z)=>{Z.put(Oe([[0,0],[.07,0],[.073,.006],[.073,.122],[.07,.128],[0,.128]],40),T.charcoal,0,0,-.064,yi),ee.put(Oe([[0,0],[.066,0],[.069,.006],[.069,.085],[.061,.094],[0,.094]],40),si,.035,0,0,0,0,cs),Z.put(Oe([[.057,0],[.057,.014]],36),T.black,.128,0,0,0,0,cs)});let o=new ut;r.add(o);let a=new We;a.put(Oe([[0,0],[.062,0],[.062,.022],[.056,.026],[0,.026]],40),T.steel,.142,0,0,0,0,cs),a.put(Oe([[0,0],[.047,0],[.047,.024],[0,.024]],32),T.black,.168,0,0,0,0,cs),a.put(Oe([[0,0],[.084,0],[.091,.008],[.091,.084],[.085,.092],[0,.092]],44),T.charcoal,.192,0,0,0,0,cs);for(let ee=0;ee<3;ee++){let Z=ee/3*ke;a.put(new It(.03,.09,.05).translate(.298,.055,0),T.steel,0,0,0,Z,0,0),a.put(Oe([[.014,0],[.014,.014],[.009,.014],[.009,.026],[0,.026]],12).translate(.215,.09,0),T.steel,0,0,0,Z+.5,0,0)}for(let ee of[-.024,.024])a.hose(Be(3108822,0,.35),[[.215,.105,ee],[.205,.14,ee],[.165,.142,ee],[.142,.1,ee],[.15,.058,ee]],.007);let c=new yt({color:16777215}),l=new st(Oe([[.0915,0],[.0925,.002],[.0925,.01],[.0915,.012]],44).rotateZ(cs),c);l.position.x=.262,o.add(a.mesh(),l);let f=new We().box(T.charcoal,.036,.05,.042,.326,.113,0,.005).box(T.steel,.09,.02,.034,.3615,.1085,0,.004).box(T.rubber,.036,.004,.03,.387,.0975,0,.001).geometry,u=[0,1,2].map(ee=>{let Z=new ut;Z.rotation.x=ee/3*ke;let Me=Dt(f);return Z.add(Me),o.add(Z),Me}),d=new Yt;d.position.x=Bp,d.rotation.z=Math.PI/2,o.add(d);let p=new We;p.box(T.alu,4.3,.05,1.25,0,Ts-.025,1.02,.006);for(let ee=-10;ee<=10;ee++)for(let Z=0;Z<6;Z++){let[Me,xe]=[ee*.205,.5+Z*.208];(Math.abs(Math.abs(Me)-1.2)>.76||Math.abs(xe-1)>.49)&&p.put(Gt(.014,.002,12),T.hole,Me,Ts+2e-4,xe)}for(let ee of[-2,0,2])for(let Z of[.5,1.54])bt(p,.09,Ts-.15,ee,(Ts-.05+.1)/2,Z),ni(p,ee,Z,.1);for(let ee of[.5,1.54]){for(let Z of[-1,1])bt(p,.08,1.9,Z,Ts-.095,ee,"x");bt(p,.08,1.9,-1,.2,ee,"x"),bt(p,.08,1.9,1,.2,ee,"x")}for(let ee of[-2,0,2])bt(p,.08,.94,ee,.2,1.02,"z");let x=[];for(let ee of[-1,1]){let Z=ee*1.2,Me=ee<0?Be(2377942,.5,.36,.3):Be(3225406,.5,.4,.3);p.box(Me,1.42,.05,.94,Z,Ts+.025,1,.008);for(let xe of[-.66,0,.66])for(let N of[-.43,.43])p.screw(Z+xe,js,1+N,"y",.014,T.steel);for(let xe=0;xe<2;xe++)for(let N=0;N<3;N++){let oe={side:ee,x:Z+(N-1)*.455,z:1+(xe-.5)*.44,item:null};p.put(Oe([[.229,0],[.229,.014],[.223,.02],[.214,.02],[.208,.012],[.208,0]],56),Ht(Me,ee<0?3824880:4870747),oe.x,js,oe.z),p.put(Gt(.207,.001,48),T.black,oe.x,js+6e-4,oe.z).put(Gt(.055,.03,24),T.steel,oe.x,js+.015,oe.z),x.push(oe)}}i.add(p.mesh());let A=yr();x.forEach((ee,Z)=>{if(ee.side>0)return;let Me=Dt(A,ci.surface,ee.x,js,ee.z);Me.scale.setScalar(Tp),Me.rotation.y=Z*1.7,i.add(Me),ee.item=Me});let g=new We;for(let ee=0;ee<=4;ee++){let Z=-2.9+ee*1.45;g.box(T.yellow,.07,1.94,.07,Z,.98,-1.75,.008).box(T.yellow,.2,.014,.14,Z,.007,-1.75,.004).box(T.black,.072,.014,.072,Z,1.957,-1.75,.005);for(let N of[-.075,.075])g.screw(Z+N,.014,-1.75,"y",.014,T.steel);if(ee===4)break;let Me=Z+.725;for(let N of[.16,1.88])g.box(T.black,1.33,.03,.03,Me,N,-1.75,.005);for(let N of[-1,1]){g.box(T.black,.03,1.75,.03,Me+N*.65,1.02,-1.75,.005);for(let oe of[.4,1.6])g.box(T.steel,.05,.05,.05,Me+N*.675,oe,-1.75,.006)}let xe=Yd(1.28,1.7);xe.position.set(Me,1.02,-1.75),i.add(xe)}i.add(g.mesh());let m=new We,E=Be(13620178,0,.42,.45),[w,_]=[2.32,-1.15];m.box(T.black,.7,.1,.48,w,.05,_,.01).box(E,.74,1.2,.5,w,.7,_,.014).box(E,.68,1.1,.02,w,.7,_+.255,.008);for(let ee=0;ee<9;ee++)m.box(T.black,.42,.012,.004,w,.2+ee*.026,_+.266,.001);m.box(T.black,.03,.14,.03,w+.29,.72,_+.275,.008).rod(T.steel,.012,.1,w-.348,1.1,_+.26,"y",12).rod(T.steel,.012,.1,w-.348,.34,_+.26,"y",12),m.put(Gt(.055,.008,32),T.yellow,w+.2,1.1,_+.269,yi).put(Gt(.03,.03,24),T.red,w+.2,1.1,_+.285,yi).box(T.red,.022,.085,.022,w+.2,1.1,_+.305,.005),m.box(Ht(T.white,3231871),.3,.05,.002,w-.12,1.16,_+.266,5e-4);for(let ee of[.07,-.09])m.put(Oe([[.04,0],[.04,.03],[.03,.036],[.03,.07],[0,.07]],20),T.steel,w-.37,.24,_+.32-.07+ee-.07,0,0,yi);m.box(T.black,.26,.36,.05,w-.12,.84,_+.31,.02).box(T.charcoal,.2,.05,.05,w-.12,1.02,_+.29,.01).box(T.yellow,.27,.03,.054,w-.12,.98,_+.31,.012),m.glow(new _t(.2,.13),7316735,.9,w-.12,.89,_+.3365).put(Gt(.022,.02,20),T.red,w-.04,.75,_+.34,yi);for(let ee=0;ee<8;ee++)m.box(T.grey,.018,.012,.006,w-.21+ee%4*.032,.79-Math.floor(ee/4)*.03,_+.337,.002);m.hose(T.black,[[w-.12,.66,_+.31],[w-.13,.52,_+.36],[w-.05,.4,_+.38],[w+.12,.42,_+.36],[w+.2,.52,_+.27]],.012),i.add(m.mesh());let S=Ao([1566852,16753951],.12);S.group.position.set(w+.24,1.3,_),i.add(S.group);let y=e.position,b=new H(0,Eo,.95),L=b.clone(),B=new en(1,20),R={x:new en(0,6.5),z:new en(0,6.5),down:new en(0,9),yaw:new en(0,6)},C=0,Q=null,F=-1,K=null,X=!1,Y=null,Ae=_p(new H(.9,1,.9));function j(ee){Q=ee.item,ee.item=null,i.updateMatrixWorld(!0),d.attach(Q),Q.position.set(0,js-La,0),Q.rotation.x=Q.rotation.z=0}function fe(ee){i.updateMatrixWorld(!0),i.attach(Q),Q.position.set(ee.x,js,ee.z),Q.rotation.x=Q.rotation.z=0,ee.item=Q,Q=null}function ue(ee,Z){let Me=(me,q)=>[Math.atan2(me-y.x,q-y.z),Math.hypot(me-y.x,q-y.z)],xe=Math.max(Eo,b.y),N=.3+(xe-b.y)*.75,oe=.4+(xe-La)*.8,ae=.6+Math.hypot(ee.x-b.x,ee.z-b.z)*.46;return{slot:ee,top:xe,up:N,down:oe,over:ae,t:0,from:Me(b.x,b.z),to:Me(ee.x,ee.z),low:b.y,y0:C,y1:Z,start:N*.45,time:N*.45+ae+oe*.5}}function Ue(){let ee=(Z,Me)=>x.find(xe=>xe.side===Z&&!!xe.item===Me);return Q?ue(ee(-F,!1)??ee(F,!1),.7*F):(ee(F,!0)||(F*=-1),ue(ee(F,!0),0))}function He(ee){K??=Ue();let Z=K;Z.t+=ee;let Me=Lt((Z.t-Z.start)/Z.over),xe=vt(Z.from[0],Z.to[0],Me),N=vt(Z.from[1],Z.to[1],Me);b.set(y.x+Math.sin(xe)*N,Z.top-(Z.top-Z.low)*(1-Lt(Z.t/Z.up))-(Z.top-La)*Lt((Z.t-Z.time+Z.down)/Z.down),y.z+Math.cos(xe)*N),C=vt(Z.y0,Z.y1,Me),!(Z.t<Z.time)&&(Z.act||(Z.act=Q?"drop":"grab",Q&&fe(Z.slot),B.target=Z.act==="grab"?0:1),!(Z.t<Z.time+.26)&&(Z.act==="grab"&&j(Z.slot),Z.act==="drop"&&!x.some(oe=>oe.side===F&&oe.item)&&(F*=-1),K=null))}function le(ee){Y&&L.set(Y.x,0,Y.z),b.x=R.x.step(ee,L.x),b.z=R.z.step(ee,L.z),C=R.yaw.step(ee,0);let Z=Y&&Math.hypot(Y.x-b.x,Y.z-b.z)<.02;if(b.y=vt(Eo,La,R.down.step(ee,Z?1:0)),Z&&R.down.value>.9&&(B.target=Q?1:0),Z&&R.down.value>.992){let Me=Y.slot;Me&&!Q&&Me.item?j(Me):Me&&Q&&!Me.item&&fe(Me),B.target=Q?0:1,Y=null}}let Te=new H,Le={hold:new Ye(.35,2.6,1.1),free:new Ye(.5,.9,2.8)};function ze(ee){X?le(ee):He(ee),Te.copy(b).sub(y),Ae=_p(Te,C),t.rotation.y=Ae.q1,n.rotation.z=Ae.upper,s.rotation.z=Ae.elbow,r.rotation.z=Ae.wrist,o.rotation.x=-Ae.spin;let Z=B.step(ee)*.03;for(let Me of u)Me.position.y=Z;c.color.lerp(Q?Le.hold:Le.free,ee?1-Math.exp(-9*ee):1),S.set(0,X?0:1.7),S.set(1,X?1.9:0)}let Pe=ee=>((ee+Math.PI)%ke+ke)%ke-Math.PI,Ne=180/Math.PI;return{group:i,update:ze,joints:()=>[Ae.q1,Ae.upper-Math.PI/2,Ae.elbow,0,Ae.wrist,Pe(Ae.spin)].map(ee=>ee*Ne),frame(){return Hd(1,this.joints().map(ee=>ee*100))},plane:new Pn(new H(0,1,0),-(Ts+.1)),aim(ee){Y||L.set(Bt(ee.x,-1.72,1.72),Eo,Bt(ee.z,.62,1.4))},press(){if(!X||Y)return;let ee=xe=>Math.hypot(xe.x-L.x,xe.z-L.z),Z=x.filter(xe=>Q?!xe.item:xe.item).sort((xe,N)=>ee(xe)-ee(N))[0];Y=Z&&ee(Z)<.27?{x:Z.x,z:Z.z,slot:Z}:null},setManual(ee){X=ee,L.copy(b),R.x.set(b.x),R.z.set(b.z),R.yaw.set(C),R.down.set(Bt((Eo-b.y)/(Eo-La))),B.target=Q?0:1,Y=K=null},get manual(){return X},get holding(){return!!Q},get trays(){return[-1,1].map(ee=>x.filter(Z=>Z.side===ee&&Z.item).length)},reach:()=>({tool:d.getWorldPosition(new H),part:Q?.getWorldPosition(new H)})}}var vr=3.2,bo=2.1,h0=4,fu=3,$s=vr/h0,er=bo/fu,hi=150,Ei=Math.round(hi*er/$s),Cs=.98,Mr=Cs+.12,Vi=Be(12830923,1,.34,.15,0),cu=Be(14267484,1,.3,.05,0),u0=Be(1776929,0,.52,.55),l0=(()=>{let i=new Ft([[0,.05],[.02,.05],[.036,.012],[.068,.012],[.068,0],[.029,0],[.014,.038],[0,.038]].map(([e,t])=>new ve(e,t)));return new mn(i,{depth:.018,bevelEnabled:!1}).translate(0,0,-.009)})(),Hy=(()=>{let i=new Ft([[0,0],[.024,0],[.008,.008],[0,.026]].map(([e,t])=>new ve(e,t)));return new mn(i,{depth:.044,bevelEnabled:!1}).translate(0,0,-.022)})();function lu(i,e,t,n,s=4){let r=new We;r.box(u0,i,t*.5,e,0,.014+t*.25,0,.008).box(u0,i-.012,t*.52,e-.012,0,.014+t*.74,0,.01),r.put(Gt(.014,.002,16),Ht(u0,3356476),-i/2+.045,t+.0145,e/2-.045);for(let o=0;o<n;o++){let a=(o-(n-1)/2)*(i-.05)/n,c=(o-(n-1)/2)*(e-.05)/n;r.put(l0,Vi,a,0,e/2-.006,0,-Math.PI/2,0).put(l0,Vi,a,0,-e/2+.006,0,Math.PI/2,0),s===4&&r.put(l0,Vi,i/2-.006,0,c).put(l0,Vi,-i/2+.006,0,c,0,Math.PI,0)}return r}function hu(i,e,t){let n=new We().box(i,.062,e,.05,0,e/2+.002,0,.004);t&&n.box(t,.05,.004,.047,0,e+.003,0,.001);for(let s of[-1,1])n.box(Vi,.017,e+.004,.053,s*.031,e/2+.002,0,.004).put(Hy,Vi,s*.037,0,0,0,s<0?Math.PI:0,0);return n}var Rp={cpu:()=>lu(.56,.56,.05,14),flash:()=>lu(.34,.24,.045,8,2),soic:()=>lu(.2,.15,.04,4,2),resistor:()=>hu(T.white,.02,u0),capacitor:()=>hu(Be(11569755,0,.45,.2),.038),electrolytic:()=>{let i=new We().box(T.black,.185,.03,.185,0,.015,0,.012);i.put(Oe([[.086,0],[.086,.024],[.079,.032],[.086,.04],[.086,.186],[.08,.195],[0,.195]],40),T.alu,0,.026,0),i.put(new Nn(.078,24,-.9,1.8),T.black,0,.2216,0,-Math.PI/2);for(let e of[-1,1])i.box(Vi,.05,.012,.035,e*.1,.007,0,.003);return i},inductor:()=>{let i=new We().box(Be(4869714,.1,.62,.8),.25,.11,.25,0,.057,0,.022);i.put(Oe([[.1,0],[.1,.004],[.09,.008],[0,.008]],36),Be(6054246,.15,.55,.8),0,.111,0);for(let e of[-1,1])i.box(Vi,.02,.05,.12,e*.125,.026,0,.004);return i},crystal:()=>new We().put(an(yn(.24,.1,.049),.012,.003),Vi,0,.007,0,Math.PI/2).put(an(yn(.216,.086,.042),.06,.01,18),Be(13225423,1,.24,0,.35),0,.038,0,Math.PI/2),led:()=>hu(T.white,.024).put(Oe([[.019,0],[.017,.006],[.009,.011],[0,.0125]],20),Be(16766554,0,.2,0),0,.025,0),usb:()=>{let i=new We,e=yn(.32,.12,.045);e.holes.push(yn(.29,.09,.034)),i.put(an(e,.28,.003,10),T.steel,0,.066,0).box(T.black,.29,.09,.02,0,.066,-.12,.004).box(T.black,.2,.026,.16,0,.066,-.02,.006);for(let t=0;t<8;t++)i.box(cu,.012,.003,.09,-.077+t*.022,.0805,.012,.001);for(let t of[-.165,.165])for(let n of[-.08,.08])i.box(Vi,.026,.03,.05,t,.014,n,.004);return i},header:()=>{let i=new We;for(let t=0;t<10;t++)i.box(T.black,.076,.07,.16,-.36+t*.08,.036,0,.012);let e=new Hn(.004,.0125,.012,4).rotateY(Math.PI/4).translate(0,.2,0);for(let t=0;t<10;t++)for(let n of[-.04,.04])i.put(new It(.018,.17,.018),cu,-.36+t*.08,.11,n).put(e,cu,-.36+t*.08,0,n);return i},terminal:()=>{let i=Be(2326606,0,.42,.3),e=new We;for(let t=0;t<4;t++){let n=-.21+t*.14;e.box(i,.137,.2,.24,n,.1,0,.01).box(T.hole,.08,.07,.004,n,.07,.1195,.001).box(Vi,.07,.012,.01,n,.075,.12,.002),e.put(Gt(.046,.004,24),T.hole,n,.2,0).put(Oe([[.04,0],[.04,.012],[.036,.016],[0,.016]],24),T.steel,n,.19,0).box(T.hole,.064,.004,.01,n,.2055,0,.001)}return e}},Oy={cpu:"processor",flash:"flash memory",soic:"driver chip",resistor:"resistor",capacitor:"capacitor",electrolytic:"electrolytic capacitor",inductor:"inductor",crystal:"crystal",led:"LED",usb:"USB connector",header:"pin header",terminal:"screw terminal"},Ip={cpu:[["AC107","CV-32 CORE","2652 KOCHI"],.4,.4,.0657,"#a9afb3"],flash:[["QF128","2650"],.24,.13,.0607,"#a9afb3"],soic:[["TX485","2649"],.15,.09,.0557,"#a9afb3"],inductor:[["100"],.12,.07,.1202,"#dfe3e4"],crystal:[["16.000"],.15,.05,.0685,"#4a4f53"]},du=[["cpu",-.28,-.1],["flash",.42,-.2],["crystal",-.26,.42],["header",-.35,-.86],["usb",1.42,.42,Math.PI/2],["terminal",-1.42,.2,-Math.PI/2],["electrolytic",-1.02,.6],["electrolytic",-.8,.6],["inductor",-.92,.18],["inductor",.98,-.72],["soic",-.98,-.28],["soic",.98,-.28],["soic",.62,.42],["soic",.62,.72],["electrolytic",.62,-.72],["led",1.42,-.86],["led",1.42,-.74],["led",1.42,-.62],...[-.52,-.38,-.02,.12].map(i=>["capacitor",i,.24+.05]),...[0,1,2].map(i=>["resistor",-.68,-.3+i*.13,Math.PI/2]),...[.12,.26,.4,.54].map(i=>["resistor",i,-.48]),...[.88,1,1.12].map(i=>["resistor",i,.02,Math.PI/2]),...[-1.3,-1.16,-1.02].map(i=>["capacitor",i,-.62,Math.PI/2]),...[0,.14,.28].map((i,e)=>[e%2?"resistor":"capacitor",i,.62]),["resistor",.92,.42,Math.PI/2],["resistor",1.04,.42,Math.PI/2],["capacitor",.92,.72,Math.PI/2],["capacitor",-.5,.72],["resistor",-.36,.72]],f0={color:{mask:"#0e4438",trace:"#176050",pad:"#c9cdcf",gold:"#d8b45a",hole:"#06120f",silk:"#e4ebe7"},metal:{mask:"#004c00",trace:"#004c00",pad:"#0062ff",gold:"#0054ff",hole:"#00e600",silk:"#00a000"},height:{mask:"#707070",trace:"#909090",pad:"#a8a8a8",gold:"#989898",hole:"#000000",silk:"#a0a0a0"}};function uu(i){let e=En(2048,1344,(t,n,s)=>{let r=gn(11),o=n/vr,a=p=>(p+vr/2)*o,c=p=>(p+bo/2)*o;t.fillStyle=i.mask,t.fillRect(0,0,n,s),t.lineCap=t.lineJoin="round";let l=(p,x,A=1)=>{t.fillStyle=i.gold,t.beginPath(),t.arc(p,x,7.5*A,0,ke),t.fill(),t.fillStyle=i.hole,t.beginPath(),t.arc(p,x,3.4*A,0,ke),t.fill()};for(let[,p,x]of du)for(let A=0;A<2;A++){let g=r()<.2,m=g?1:1+(r()*4|0),[E,w]=[a(p)+(r()-.5)*60,c(x)+(r()-.5)*60],_=r()<.5,[S,y]=[(r()-.5)*420,(r()-.5)*420],b=(r()<.5?-1:1)*(26+r()*30);for(let L=0;L<m;L++){let B=L*13,[R,C]=_?[E,w+B]:[E+B,w];t.strokeStyle=i.trace,t.lineWidth=g?15:5,t.beginPath(),t.moveTo(R,C),_?R+=S:C+=S,t.lineTo(R,C),R+=Math.abs(b)*Math.sign(_?S:b),C+=Math.abs(b)*Math.sign(_?b:S),t.lineTo(R,C),_?C+=y*.6:R+=y*.6,t.lineTo(R,C),t.stroke(),l(R,C)}}let h={cpu:[.7,.7],flash:[.36,.4],soic:[.22,.31],electrolytic:[.27,.22],inductor:[.3,.28],crystal:[.28,.13],usb:[.37,.31],header:[.84,.2],terminal:[.6,.28]},f={cpu:14,flash:8,soic:4},u={cpu:"U",flash:"U",soic:"U",resistor:"R",capacitor:"C",electrolytic:"C",inductor:"L",crystal:"Y",led:"D",usb:"J",header:"J",terminal:"J"},d={};for(let[p,x,A,g=0]of du){let[m,E]=h[p]??[.15,.085];t.save(),t.translate(a(x),c(A)),t.rotate(-g);let[w,_]=[m*o,E*o];if(t.fillStyle=i.pad,f[p]){let[y,b]=p==="cpu"?[.56,.56]:p==="flash"?[.34,.24]:[.2,.15];for(let L=0;L<f[p];L++){let B=(L-(f[p]-1)/2)*(y-.05)/f[p]*o;for(let R of[-1,1])t.fillRect(B-8,R*(b/2+.04)*o-19,16,38),p==="cpu"&&t.fillRect(R*(b/2+.04)*o-19,B-8,38,16)}}else if(p==="header"||p==="terminal"){let[y,b]=p==="header"?[10,.08]:[4,.14];for(let L=0;L<y;L++)for(let B of p==="header"?[-.04,.04]:[0])l((L-(y-1)/2)*b*o,B*o,p==="header"?1.9:3)}else for(let y of[-1,1])t.fillRect(y*(w/2-11-w*.1)-w*.14,-_/2+6,w*.28,_-12);t.strokeStyle=i.silk,t.lineWidth=3,t.strokeRect(-w/2-5,-_/2-5,w+10,_+10),t.restore(),d[u[p]]=(d[u[p]]??0)+1,t.fillStyle=i.silk,t.font='700 21px "Archivo Variable", sans-serif';let S=Math.abs(g)>1?w:_;t.textAlign="center",t.fillText(u[p]+d[u[p]],a(x),c(A)-S/2-13)}for(let p of[-1.5,1.5])for(let x of[-.95,.95])t.fillStyle=i.gold,t.beginPath(),t.arc(a(p),c(x),38,0,ke),t.fill(),t.fillStyle=i.hole,t.beginPath(),t.arc(a(p),c(x),21,0,ke),t.fill();for(let[p,x]of[[-1.25,-.95],[1.25,.95]])t.fillStyle=i.hole,t.beginPath(),t.arc(a(p),c(x),26,0,ke),t.fill(),t.fillStyle=i.gold,t.beginPath(),t.arc(a(p),c(x),11,0,ke),t.fill();t.fillStyle=i.silk,t.textAlign="left",t.font='700 44px "Archivo Variable", sans-serif',t.fillText("AC-107D",a(-1.32),c(.98)),t.font='600 24px "Archivo Variable", sans-serif',t.fillText("REV C",a(-.98),c(.98)),t.fillRect(a(.98),c(-1),190,62),t.fillStyle=i.hole;for(let p=0,x=8;p<34&&x<180;p++){let A=2+(r()*3|0)*1.5;t.fillRect(a(.98)+x,c(-1)+8,A,46),x+=A+2+(r()*3|0)}});return i!==f0.color&&(e.colorSpace=Ni),e}function Dp({renderer:i}){let e=new ut,t=uu(f0.color),n=uu(f0.metal),s=new We;for(let G of[-2.12,2.12]){for(let W of[-1.35,1.35])bt(s,.11,.6,G,.4,W),ni(s,G,W,.1);bt(s,.1,2.56,G,.76,0,"z"),bt(s,.1,2.56,G,.2,0,"z")}for(let G of[-1.35,1.35])for(let W of[.2,.76])bt(s,.1,4.1,0,W,G,"x");let r=Be(13028298,0,.42,.45);s.box(r,1.7,.44,1.9,-.95,.48,.1,.012).box(r,1.62,.36,.02,-.95,.48,1.058,.006).box(T.charcoal,.9,.36,1.5,.95,.44,.1,.01);for(let G=0;G<10;G++)s.box(T.black,.5,.012,.004,-.6,.38+G*.024,1.069,.001).box(T.black,.7,.014,.004,.95,.34+G*.026,.852,.001);s.rod(T.steel,.012,.12,-1.5,.48,1.085,"y",12).glow(Gt(.012,.006,14),2883482,2.4,-1.3,.58,1.07,Math.PI/2).glow(Gt(.007,.004,12),5939455,2.4,.66,.56,.852,Math.PI/2),e.add(s.mesh());let o=Vl(4.7,.16,3.1);o.position.y=Cs-.08,e.add(o);let a=new We;a.box(T.charcoal,3.46,.02,2.4,0,Cs+.01,0,.005);for(let G of[-1,1]){a.box(T.alu,3.44,.09,.1,0,Cs+.065,G*1.1,.008).box(T.black,3.44,.022,.05,0,Cs+.121,G*1.115,.005);for(let W of[-1.45,-.5,.5,1.45])a.box(T.black,.09,.022,.17,W,Mr+.016,G*1.09,.006).put(Oe([[.034,0],[.034,.02],[.03,.026],[0,.026]],24),T.steel,W,Mr+.027,G*1.125),a.put(new Hn(.015,.015,.002,6),T.hole,W,Mr+.054,G*1.125);a.box(T.alu,.07,.07,.5,G*1.645,Cs+.055,.5,.008)}e.add(a.mesh());let c=new ut;c.position.y=Mr,e.add(c),c.add(Dt(uo(vr,.05,bo,.004),new gt({color:5073477,roughness:.6}),0,-.026,0));let l=Dt(new _t(vr,bo),new Wn({map:t,roughnessMap:n,metalnessMap:n,metalness:1,bumpMap:uu(f0.height),bumpScale:1.4,clearcoat:.35,clearcoatRoughness:.22}),0,.001,0);l.rotation.x=-Math.PI/2,l.castShadow=!1,c.add(l);let h=new _n;h.background=new Ye(934968),h.add(new pr(16777215,10134701,2.3));for(let G of[-1,1]){let W=new ti(16777215,.8);W.position.set(G*2,3,G),h.add(W)}let f=new $r({vertexColors:!0}),u=new st(new _t(vr,bo),new $r({map:t}));u.rotation.x=-Math.PI/2,h.add(u);let d=du.map(([G,W,U,Qe=0],Xe)=>({id:Xe,kind:G,name:Oy[G],x:W,z:U,turn:Qe,present:!0,lift:0})),p=Object.keys(Rp).map(G=>{let W=d.filter(we=>we.kind===G),U=Rp[G]().geometry,Qe=new An(U,ci.surface,W.length);Qe.castShadow=Qe.receiveShadow=!0,c.add(Qe);let Xe=new An(U,f,W.length);h.add(Xe);let et=[Qe];if(Ip[G]){let[we,mt,Ze,Je,M]=Ip[G],v=En(256,Math.round(256*Ze/mt),(J,de,Ee)=>{J.fillStyle=M,J.textAlign="center",J.textBaseline="middle";let D=Ee/we.length;we.forEach((k,V)=>{J.font=`${V?500:700} ${Math.min(D*.62,de*1.5/k.length)}px "Archivo Variable", sans-serif`,J.fillText(k,de/2,(V+.5)*D)})}),O=new _t(mt,Ze).rotateX(-Math.PI/2).translate(0,Je,0),$=new An(O,new gt({map:v,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2}),W.length);$.receiveShadow=!0,c.add($),et.push($)}if(G==="led"){let we=new An(Oe([[.02,0],[.018,.0062],[.0095,.0114],[0,.013]],18).translate(0,.025,0),new yt({color:new Ye(.35,2.4,1)}),W.length);c.add(we),et.push(we)}return W.forEach((we,mt)=>Object.assign(we,{slot:mt,set:et,twin:Xe})),Qe.userData.list=W,Qe}),x=new Yt;function A(G){x.position.set(G.x,Lt(G.lift)*.62,G.z),x.rotation.y=G.turn,x.scale.setScalar(Math.max(1e-4,1-Lt(G.lift*1.6-.6))),x.updateMatrix();for(let W of G.set)W.setMatrixAt(G.slot,x.matrix),W.instanceMatrix.needsUpdate=!0}function g(G){x.position.set(G.x,0,G.z),x.rotation.y=G.turn,x.scale.setScalar(G.present?1:1e-4),x.updateMatrix(),G.twin.setMatrixAt(G.slot,x.matrix),G.twin.instanceMatrix.needsUpdate=!0}for(let G of d)A(G),g(G);let m=1.72,E=m+.235,w=new We;for(let G of[-2.05,2.05]){for(let W of[-1.3,1.3]){w.box(T.alu,.2,.62,.2,G,Cs+.31,W,.01).box(T.alu,.3,.03,.28,G,Cs+.015,W,.006);for(let U of[-.12,.12])w.screw(G+U,Cs+.03,W,"y",.014)}w.box(T.alu,.22,.12,2.95,G,m-.06,0,.01).box(T.steel,.075,.055,2.86,G,m+.0275,0,.01);for(let W=-7;W<=7;W++)w.put(Gt(.013,.002,12),T.hole,G,m+.0555,W*.19);for(let W of[-1.42,1.42])w.box(T.black,.12,.1,.04,G,m+.05,W,.01)}w.rod(Be(11844029,1,.35,.8,0),.02,2.6,-2.25,m-.05,0,"z",16);for(let G of[-1.32,1.32])w.box(T.charcoal,.12,.12,.08,-2.24,m-.05,G,.01);w.add(Ta(.18,.24),-2.25,m-.05,-1.46,Math.PI/2,0,0),w.box(T.alu,.13,.012,1.9,2.27,m-.1,.35,.004).box(T.charcoal,.05,.04,.05,2.17,m-.1,.9,.006).box(T.charcoal,.05,.04,.05,2.17,m-.1,-.3,.006),e.add(w.mesh());let _=new ut;_.position.set(2.27,m-.072,0),_.rotation.y=-Math.PI/2;let S=Yh(Math.PI*.085+1,{r:.085,width:.09,from:0});_.add(S),e.add(_);let y=new ut,b=new We;bt(b,.2,4.24,0,E,0,"x");for(let G of[-.066,.066])b.box(T.steel,3.9,.044,.034,0,E+G,.115,.008);b.box(T.rubber,3.9,.034,.006,0,E,.112,.002).box(T.blue,3.9,.07,.012,0,E+.01,-.106,.004);for(let G of[-2.05,2.05]){b.box(T.steel,.17,.065,.34,G,m+.09,0,.012).box(T.charcoal,.24,.024,.38,G,m+.13,0,.006);for(let W of[-.13,.13])b.screw(G+Math.sign(G)*.08,m+.142,W,"y",.013,T.steel);b.box(T.charcoal,.14,.22,.09,Math.sign(G)*1.98,E,.145,.012)}b.add(Ta(.17,.2),-1.98,E,.19,Math.PI/2,0,0).box(T.alu,1.9,.01,.1,.7,E+.106,-.02,.003),b.box(T.charcoal,.16,.03,.12,2.2,E-.13,0,.006).box(T.charcoal,.03,.2,.1,2.27,E-.2,0,.006),y.add(b.mesh());let L=Yh(Math.PI*.075+1.36,{r:.075,width:.08,from:0});L.position.set(0,E+.134,-.02),y.add(L);let B=new ut,R=new We;R.box(T.charcoal,.34,.32,.028,0,E,.166,.01).box(T.alu,.18,.44,.04,0,E+.01,.2,.008);for(let G of[-.11,.11])for(let W of[-.066,.066])R.box(T.steel,.09,.07,.034,G,E+W,.142,.006).screw(G*1.25,E+W*1.8,.18,"z",.011,T.steel);R.box(T.charcoal,.07,.25,.02,.12,E+.17,.12,.006).box(T.charcoal,.1,.02,.16,.1,E+.292,.05,.004);let C=[m-.15,.3];R.add(Ws({accent:2905599,cable:!1}).scale(.62),0,C[0],C[1]),R.box(T.charcoal,.12,.06,.05,0,C[0]+.27,.23,.006).screw(-.04,C[0]+.3,.232,"y",.008,T.steel),R.hose(T.black,[[-.037,C[0]+.42,.275],[-.037,C[0]+.5,.26],[0,C[0]+.56,.18],[.07,C[0]+.57,.08]],.011),R.put(Oe([[.105,0],[.2,0],[.206,.006],[.206,.012]],56),T.black,0,m-.23,C[1]),R.put(Oe([[.206,.034],[.206,.062],[.198,.07],[.112,.07],[.105,.062],[.105,0]],56),T.charcoal,0,m-.23,C[1]);for(let G of[-.15,.15])R.rod(T.steel,.009,.3,G,m-.02,C[1]-.06,"y",12).box(T.charcoal,.05,.03,.1,G,m+.12,C[1]-.09,.006);B.add(R.mesh());let Q=new yt({color:16777215}),F=new st(Oe([[.203,.012],[.203,.034]],56),Q);F.position.set(0,m-.23,C[1]),B.add(F),y.add(B),e.add(y);let K=(G,W)=>{B.position.x=G,y.position.z=W-.3,L.set(G+.1),S.set(W-.3)},X=En(128,128,G=>{let W=G.createRadialGradient(64,64,6,64,64,64);W.addColorStop(0,"rgb(255 255 255)"),W.addColorStop(.45,"rgb(150 150 150)"),W.addColorStop(1,"rgb(0 0 0)"),G.fillStyle=W,G.fillRect(0,0,128,128)}),Y=new st(new _t($s*1.9,er*2.1),new yt({map:X,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Yn}));Y.rotation.x=-Math.PI/2,Y.position.y=Mr+.02,e.add(Y);let Ae=(G,W,U)=>{let Qe=new Ft().moveTo(-G/2,-W/2).lineTo(G/2,-W/2).lineTo(G/2,W/2).lineTo(-G/2,W/2).closePath();return Qe.holes.push(new dn().moveTo(-G/2+U,-W/2+U).lineTo(-G/2+U,W/2-U).lineTo(G/2-U,W/2-U).lineTo(G/2-U,-W/2+U).closePath()),new ji(Qe).rotateX(-Math.PI/2)},j=new ut;j.position.y=Mr+.012,e.add(j);let fe=new yt({color:new Ye(rs.ng).multiplyScalar(1.6),transparent:!0}),ue=new Fi(-$s/2,$s/2,er/2,-er/2,.1,6);ue.up.set(0,0,-1);let Ue=new Wt(hi,Ei,{samples:4}),He=[];for(let G=0;G<fu;G++)for(let W=0;W<h0;W++){let U=G%2?h0-1-W:W;He.push({col:U,row:G,x:(U+.5)*$s-vr/2,z:(G+.5)*er-bo/2,golden:null,found:[],mark:[]})}function le(G){let W=new Uint8Array(hi*Ei*4);ue.position.set(G.x,3,G.z),ue.lookAt(G.x,0,G.z);let U=i.getRenderTarget();return i.setRenderTarget(Ue),i.clear(),i.render(h,ue),i.readRenderTargetPixels(Ue,0,0,hi,Ei,W),i.setRenderTarget(U),W}for(let G of He)G.golden=le(G);let Te=document.createElement("canvas");Te.width=h0*hi,Te.height=fu*Ei;let Le=Te.getContext("2d");Le.fillStyle="#10141b",Le.fillRect(0,0,Te.width,Te.height);let ze=Uint8Array.from({length:256},(G,W)=>Math.round(255*Math.pow(W/255,1/2.2)));function Pe(G,W){let U=Le.createImageData(hi,Ei);for(let et=0;et<Ei;et++)for(let we=0;we<hi;we++){let mt=((Ei-1-et)*hi+we)*4,Ze=(et*hi+we)*4;for(let Je=0;Je<3;Je++)U.data[Ze+Je]=ze[W[mt+Je]];U.data[Ze+3]=255}let Qe=G.col*hi,Xe=G.row*Ei;Le.putImageData(U,Qe,Xe),Le.strokeStyle="rgba(255,255,255,0.28)",Le.lineWidth=1,Le.strokeRect(Qe+.5,Xe+.5,hi-1,Ei-1),Le.strokeStyle="#ff5a40",Le.lineWidth=3;for(let et of G.found)Le.strokeRect(Qe+et.x0-5,Xe+(Ei-1-et.y1)-5,et.x1-et.x0+10,et.y1-et.y0+10);Ne.texture.needsUpdate=!0}let Ne=Ys(Te,1.3,1.3*Te.height/Te.width);Ne.group.position.set(1.15,2.78,-1.7),Ne.group.rotation.set(-.04,-.16,0);let ee=new We;ee.rod(T.charcoal,.045,2.75,1.1,1.375,-1.98,"y",24).put(Oe([[.26,0],[.26,.014],[.06,.03],[.05,.06]],40),T.charcoal,1.1,0,-1.98),e.add(Ne.group,ee.mesh());function Z(G){for(let W of G.mark)W.geometry.dispose(),j.remove(W);G.mark=G.found.map(W=>{let U=(W.x1-W.x0+1)/hi*$s+.08,Qe=(W.y1-W.y0+1)/Ei*er+.08,Xe=new st(Ae(U,Qe,.025),fe);return Xe.position.set(G.x-$s/2+((W.x0+W.x1)/2+.5)/hi*$s,0,G.z+er/2-((W.y0+W.y1)/2+.5)/Ei*er),j.add(Xe),Xe})}let Me=[],xe=.26,N=0,oe=0,ae={x:He[0].x,z:He[0].z},me=.01,q=!1,_e=0,ge=0;K(ae.x,ae.z);function he(G){_e+=G,oe+=G;let W=He[N],U=Lt(oe/me);if(K(vt(ae.x,W.x,U),vt(ae.z,W.z,U)),oe>=me&&!q){q=!0;let Qe=le(W);W.found=hp(W.golden,Qe,hi,Ei,{threshold:70,minArea:18}),Pe(W,Qe),Z(W),Y.position.set(W.x,Mr+.02,W.z),ge=1;let Xe=d.filter(et=>!et.present).length;Me.forEach(et=>et({index:N,tiles:He.length,found:He.reduce((we,mt)=>we+(mt.found.length?1:0),0),missing:Xe,done:N===He.length-1}))}oe>=me+xe&&(ae={x:W.x,z:W.z},N=(N+1)%He.length,me=.42+Math.hypot(He[N].x-ae.x,He[N].z-ae.z)*.3,oe=0,q=!1),ge*=Math.exp(-7*G),Y.material.opacity=ge*.55,Y.visible=ge>.01,Q.color.setRGB(1.5+ge*5,1.55+ge*5,1.7+ge*5),fe.opacity=.7+.3*Math.sin(_e*7);for(let Qe of d){let Xe=Qe.present?0:1;Qe.lift!==Xe&&(Qe.lift=Bt(Qe.lift+(Xe?1.9:-1.9)*G),A(Qe))}}return{group:e,update:he,view:Te,components:d,onTile:G=>Me.push(G),toggle(G){return G.present=!G.present,g(G),G},restore(){for(let G of d)G.present||this.toggle(G)},pick(G){let W=G.intersectObjects(p,!1).find(U=>U.object.userData.list[U.instanceId].present);return W?W.object.userData.list[W.instanceId]:null}}}var oi=(i,e,t)=>new H(i,e,t),Up=[{base:oi(-.3,.2,.08),bones:[.42,.33,.27]},{base:oi(-.28,.94,0),bones:[.42,.26,.2]},{base:oi(-.06,.99,.01),bones:[.47,.3,.21]},{base:oi(.15,.94,0),bones:[.43,.28,.2]},{base:oi(.34,.83,-.03),bones:[.33,.2,.18]}],Pp=[[.85,0,.08,.05],[-.16,.05,.08,.05],[-.02,.03,.06,.04],[.12,.05,.08,.05],[.3,.08,.1,.06]],Gy=[0,1.45,1.75,1.1],ri=i=>[i,...Gy.slice(1)],d0=[.35,1.15,.75,.75],So={palm:{label:"Open palm",angles:Pp},fist:{label:"Fist",angles:[d0,ri(-.06),ri(0),ri(.05),ri(.12)]},point:{label:"Pointing",angles:[d0,Pp[1],ri(0),ri(.05),ri(.12)]},victory:{label:"Victory",angles:[d0,[-.24,.03,.05,.03],[.14,.03,.05,.03],ri(.05),ri(.12)]},thumb:{label:"Thumbs up",angles:[[.5,-.1,.02,.02],ri(-.06),ri(0),ri(.05),ri(.12)]},love:{label:"I love you",angles:[[1.05,0,.05,.03],[-.2,.05,.06,.04],ri(0),ri(.05),[.34,.06,.08,.05]]}},ky=new rn().setFromAxisAngle(oi(0,1,0),Math.PI/2);function Qy(i,e,t){e[0].set(0,0,0),Up.forEach((n,s)=>{let r=i[s],o=n.base.clone(),a=new rn;s===0?a.setFromEuler(new Sn(r[1]*.35,r[1]*1.1,r[0],"ZYX")):a.setFromAxisAngle(oi(0,0,1),-r[0]),e[1+s*4].copy(o);for(let c=0;c<3;c++){let l=s===0?c?r[c+1]:0:r[c+1];a.multiply(new rn().setFromAxisAngle(s===0?oi(0,0,1):oi(1,0,0),s===0?-l:l)),t&&t[s*3+c].copy(a),t&&s===0&&t[c].multiply(ky),o.add(oi(0,n.bones[c],0).applyQuaternion(a)),e[2+s*4+c].copy(o)}})}function zy(i){let e=[1,2,3,4].map(o=>{let a=1+o*4;return i[a+3].distanceTo(i[0])>i[a+1].distanceTo(i[0])*1.08}),t=i[5].distanceTo(i[17]),n=i[4].distanceTo(i[13])>t*1.35,s=[n,...e].map(Number).join(""),r={11111:"Open palm","01111":"Four","00000":"Fist","01000":"Pointing",11e3:"Pointing","01100":"Victory",1e4:"Thumbs up",11001:"I love you"}[s]??"Unknown";return{fingers:[n,...e],label:r}}var pu=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Fp=[16742958,5209599,2345340,16760878,15752368],Lp=[.094,.08,.082,.079,.07],Np=Be(15001834,0,.32,.12);function Vy(i,e,t,n,s,r,o){_s(i,(a,c)=>{let l=t*.74,h=e-n*.74,f=(x,A,g,m=1,E=.94,w=0)=>[x,vt(t,n,g)*A*m,vt(t,n,g)*A*E,vt(t,n,g)*w];a.put(Vs(o?[f(l,.8,0),f(l+.008,.94,0),f(l+.026,1,.1),f(e*.55,1,.6),f(e-.045,.98,1),f(e-.018,.86,1),f(e+.004,.64,1),f(e+.018,.34,1)]:[f(l,.8,0),f(l+.008,.94,0),f(l+.026,1,.05),f((l+h)/2,.93,.5),f(h-.026,1,.95),f(h-.008,.94,1),f(h,.8,1)]),Np);let[u,d]=[l+.03,o?e-.012:h-.03],p=(x,A,g)=>f(x,1,g,.7*A,.5*A,.55);c.put(Vs([p(u,.7,0),p(u+.012,.94,.1),p(u+.03,1,.2),p(d-.03,1,.8),p(d-.012,.92,.9),p(d,.66,1)],22),T.rubber),c.rod(T.charcoal,t*.76,t*1.56,0,0,0,"x",30);for(let x of[-1,1])c.box(T.charcoal,.016,l*1.5,t*.95,x*t*.62,l*.72,0,.004),c.put(Oe([[t*.5,0],[t*.5,.008],[t*.38,.013],[t*.16,.013],[t*.14,.008],[0,.008]],24),T.steel,x*t*.78,0,0,0,0,-x*(Math.PI/2));if(r){let x=l+.045,[A,g]=[vt(t,n,.15)*1.012,vt(t,n,.15)*.952];c.glow(Vs([[x,A*.98,g*.98],[x+.003,A,g],[x+.013,A,g],[x+.016,A*.98,g*.98]],32),s,1.1)}})}function Wy(i){_s(i,(e,t)=>{let n=Vs([[0,.15,.09],[.012,.172,.112],[.04,.19,.125],[.14,.245,.134,0,-.012],[.3,.318,.136,0,-.002],[.52,.366,.13,0,.026],[.76,.376,.116,0,.03],[.87,.368,.104,0,.03],[.905,.352,.088,0,.03],[.922,.318,.056,0,.03]],56,3.1),s=n.attributes.position;for(let o=0;o<s.count;o++){let a=Math.min(1,Math.max(0,(s.getY(o)-.35)/.5));s.setY(o,s.getY(o)-a*a*(s.getX(o)+.06)**2)}n.computeVertexNormals(),e.put(n,Np),t.put(Vs([[.24,.1,.02,.115,.1],[.26,.17,.05,.11,.1],[.34,.205,.058,.108,.1],[.62,.232,.054,.098,.082],[.7,.222,.048,.094,.078],[.725,.17,.02,.094,.078]],32,3),T.rubber);for(let o=0;o<5;o++)t.box(T.hole,.34,.006,.004,.09,.36+o*.07,.1645-o*.003,.001);t.put(Vs([[.07,.05,.02,.118,-.06],[.09,.09,.042,.112,-.07],[.16,.115,.05,.11,-.1],[.22,.1,.044,.112,-.13],[.24,.055,.02,.114,-.14]],24,2.6),T.rubber);for(let[o,a]of[[-.24,.62],[.35,.34],[-.13,.03],[.13,.03]])t.screw(o,a,.122,"z",.014,T.steel);let r=[[.13,-.17]];for(let o=0;o<=8;o++)r.push([o%2?.168:.142,-.165+o*.02]);t.put(Oe([...r,[.13,.01],[0,.01]],44),T.rubber),t.put(Oe([[0,-.235],[.2,-.235],[.206,-.229],[.206,-.178],[.198,-.17],[.13,-.17]],56),T.steel);for(let o=0;o<8;o++)t.screw(Math.cos((o+.5)/8*ke)*.183,-.17,Math.sin((o+.5)/8*ke)*.183,"y",.012)})}var Qt=1;function Hp({renderer:i,quality:e=2}){let t=new ut,n=new We;n.box(Be(2830391,0,.42,.25),4.1,.06,2.6,.25,Qt-.03,.38,.012).box(T.black,4.11,.012,2.61,.25,Qt-.036,.38,.004);for(let q of[-1.7,2.2]){for(let _e of[-.82,1.58])bt(n,.09,Qt-.17,q,(Qt-.06+.1)/2,_e),ni(n,q,_e,.1);bt(n,.08,2.3,q,Qt-.11,.38,"z"),bt(n,.08,2.3,q,.2,.38,"z")}for(let q of[-.82,1.58])bt(n,.08,3.8,.25,Qt-.11,q,"x");bt(n,.08,3.8,.25,.2,-.82,"x"),n.box(T.black,.42,.82,.86,1.72,.46,.3,.02).box(T.charcoal,.38,.78,.02,1.72,.46,.735,.008).glow(Gt(.012,.006,14),9418495,2.4,1.86,.78,.748,Math.PI/2);for(let q=0;q<12;q++)n.box(T.hole,.26,.01,.004,1.72,.2+q*.03,.7455,.001);n.box(T.charcoal,1.02,.03,.36,1,Qt+.017,.92,.01);for(let q=0;q<5;q++)for(let _e=0;_e<14;_e++)q===4&&_e>3&&_e<9||n.box(T.black,.06,.022,.055,1+(_e-6.5)*.069,Qt+.04,.785+q*.066,.008);n.box(T.black,.335,.022,.055,1-.0345,Qt+.04,.785+4*.066,.008),n.put(Vs([[0,.055,.09],[.02,.06,.098],[.04,.05,.085],[.052,.028,.055]],24,2.2),T.black,1.78,Qt,.92).hose(T.black,[[1.78,Qt+.02,.83],[1.8,Qt+.01,.6],[1.7,Qt+.01,.2],[1.75,Qt+.01,-.5]],.008);let s=oi(-.52,1.5,.05),r=1.08;n.put(Oe([[.36,0],[.36,.022],[.35,.03],[.21,.034],[.19,.05],[.17,.09],[.17,.2],[.2,.212],[.215,.218],[.215,.242],[.2,.248],[0,.248]],64),T.charcoal,s.x,Qt,s.z);for(let q=0;q<6;q++)n.screw(s.x+Math.cos(q/6*ke)*.3,Qt+.031,s.z+Math.sin(q/6*ke)*.3,"y",.018,T.steel);n.conduit(T.black,[[s.x-.1,Qt+.12,s.z-.12],[s.x-.2,Qt+.1,s.z-.3],[s.x-.24,Qt+.03,s.z-.5],[s.x+.1,Qt+.03,-.75],[s.x+.3,Qt+.02,-.95],[s.x+.3,Qt-.3,-.98]],.026),t.add(n.mesh());let o=new ut;o.position.copy(s),o.scale.setScalar(r),t.add(o),Wy(o);let a=Up.flatMap((q,_e)=>q.bones.map((ge,he)=>{let G=new ut,[W,U]=[Lp[_e]*(1-he*.06),Lp[_e]*(.96-he*.07)];return Vy(G,ge,W,U,Fp[_e],he===0,he===2),o.add(G),G}));o.traverse(q=>q.layers.enable(4));let c=oi(-.26,1.36,1.5),l=oi(-.54,2.36,.05),h=new rn().setFromRotationMatrix(new dt().lookAt(c,l,oi(0,1,0))),f=new We;f.box(T.black,.3,.1,.09,0,0,.05,.03).box(T.charcoal,.27,.074,.01,0,0,.004,.004),f.put(Oe([[.036,0],[.036,.012],[.03,.016],[.026,.01]],32),T.black,0,0,0,-Math.PI/2).pane(new Nn(.027,28),0,0,-.009,0,Math.PI),f.glow(new on(.007,10,8),3538831,3,.09,0,-.002).glow(new on(.006,10,8),3538831,2.4,-.11,.03,.0955);let u=f.mesh();u.position.copy(c),u.quaternion.copy(h);let d=new We;d.put(new on(.034,20,14),T.charcoal,c.x,c.y-.075,c.z+.06).rod(T.black,.022,.1,c.x,c.y-.14,c.z+.06,"y",16);for(let q=0;q<3;q++){let _e=q/3*ke+.5,ge=[c.x+Math.cos(_e)*.16,Qt+.012,c.z+.06+Math.sin(_e)*.16];d.hose(T.black,[[c.x,c.y-.17,c.z+.06],[(c.x+ge[0])/2,(c.y-.17+ge[1])/2,(c.z+.06+ge[2])/2],ge],.013,8).put(new on(.02,12,8),T.rubber,...ge)}d.hose(T.black,[[c.x+.03,c.y-.02,c.z+.14],[c.x+.12,c.y-.14,c.z+.2],[c.x+.3,Qt+.01,c.z+.02],[.3,Qt+.01,.6],[.36,Qt+.01,-.5]],.009,40),t.add(u,d.mesh());let p=640,x=480,A=e>1?1:.7,g=new Wt(p*A,x*A,{type:Bn,samples:4}),m=new Kt(70,p/x,.2,9);m.position.copy(c),m.quaternion.copy(h),m.layers.set(4),t.add(m);let E=document.createElement("canvas");E.width=p,E.height=x;let w=E.getContext("2d"),_=Ys(E,1.86,1.395);_.face.material.transparent=!0,_.face.position.z+=.001;let S=new st(_.face.geometry,new yt({map:g.texture}));S.position.z=.0375,_.group.add(S),_.group.position.set(1.17,2.3,-.42),_.group.rotation.y=-.1;let y=new We().rod(T.charcoal,.05,1.3,1.19,Qt+.65,-.64,"y",24).put(Oe([[.34,0],[.34,.014],[.08,.026],[.06,.05]],48),T.charcoal,1.19,Qt,-.6);t.add(_.group,y.mesh());let b=Array.from({length:21},()=>new H),L=Array.from({length:15},()=>new rn),B=(q,_e,ge,he)=>{let G=new An(q,new yt({transparent:!0,opacity:ge,depthTest:!1,depthWrite:!1}),_e);return G.renderOrder=he,G.frustumCulled=!1,o.add(G),G},R=B(new Hn(.0075,.0075,1,8),pu.length,.7,5),C=B(new on(.031,16,12),21,.95,6),Q=B(new on(.024,16,12),21,1,7),F=new Ye,K=q=>q?Fp[Math.floor((q-1)/4)]:16777215;for(let q=0;q<21;q++)C.setColorAt(q,F.set(724757)),Q.setColorAt(q,F.set(K(q)).multiplyScalar(1.25));let X=So.palm.angles.map(q=>q.map(_e=>new en(_e,8))),Y=So.palm.angles.map(q=>[...q]),Ae=So.palm.angles,j=[0,0,0,0,0],fe=0,ue=0,Ue="",He={label:"",for:0},le="palm",Te=!0,Le=0,ze=[],Pe=oi(0,1,0);function Ne(q){let _e=So[q].angles[0]===d0;le=q,Ae=So[q].angles,fe=0,j.forEach((ge,he)=>j[he]=he?(_e?0:.13)+(4-he)*.045:_e?.3:0)}let ee=new H,Z=new H,Me=new H,xe=new rn,N=new dt,oe=new H;function ae(){let q=t.parent;if(!q)return;let _e=[i.getRenderTarget(),i.shadowMap.autoUpdate];i.shadowMap.autoUpdate=!1,i.setRenderTarget(g),i.render(q,m),i.setRenderTarget(_e[0]),i.shadowMap.autoUpdate=_e[1],w.clearRect(0,0,p,x);let ge=b.map(we=>(oe.copy(we).applyMatrix4(o.matrixWorld).project(m),[(oe.x+1)/2*p,(1-oe.y)/2*x]));w.lineWidth=3,w.strokeStyle="rgb(255 255 255 / 0.85)",w.beginPath();for(let[we,mt]of pu)w.moveTo(...ge[we]),w.lineTo(...ge[mt]);w.stroke(),ge.forEach(([we,mt],Ze)=>{w.beginPath(),w.arc(we,mt,6.5,0,ke),w.fillStyle=`#${K(Ze).toString(16).padStart(6,"0")}`,w.fill(),w.lineWidth=2,w.strokeStyle="#0b0f15",w.stroke()});let[he,G]=[ge.map(we=>we[0]),ge.map(we=>we[1])],[W,U,Qe,Xe]=[Math.min(...he)-34,Math.min(...G)-30,Math.max(...he)+34,Math.max(...G)+14];w.strokeStyle="#35e08a",w.lineWidth=3,w.strokeRect(W,U,Qe-W,Xe-U),w.font='700 26px "Archivo Variable", sans-serif';let et=w.measureText(Ue).width+24;w.fillStyle="#35e08a",w.fillRect(W-1.5,Math.max(0,U-38),et,38),w.fillStyle="#06130c",w.fillText(Ue,W+10,Math.max(0,U-38)+28),_.texture.needsUpdate=!0}function me(q){if(ue+=q,fe+=q,Te&&fe>3.5){let ge=Object.keys(So);Ne(ge[(ge.indexOf(le)+1)%ge.length])}X.forEach((ge,he)=>ge.forEach((G,W)=>Y[he][W]=G.step(q,fe>=j[he]?Ae[he][W]:G.target))),Qy(Y,b,L),a.forEach((ge,he)=>{let G=Math.floor(he/3);ge.position.copy(b[1+G*4+he%3]),ge.quaternion.copy(L[he])}),o.rotation.y=Math.sin(ue*.45)*.24+.02,b.forEach((ge,he)=>{C.setMatrixAt(he,N.makeTranslation(ge.x,ge.y,ge.z)),Q.setMatrixAt(he,N)}),pu.forEach(([ge,he],G)=>{ee.subVectors(b[he],b[ge]);let W=ee.length()||1e-4;R.setMatrixAt(G,N.compose(Z.addVectors(b[ge],b[he]).multiplyScalar(.5),xe.setFromUnitVectors(Pe,ee.divideScalar(W)),Me.set(1,W,1)))});for(let ge of[R,C,Q])ge.instanceMatrix.needsUpdate=!0;let _e=zy(b);He=_e.label===He.label?{label:_e.label,for:He.for+q}:{label:_e.label,for:0},_e.label!==Ue&&(He.for>.12||!Ue)&&(Ue=_e.label,ze.forEach(ge=>ge(_e,b))),(q?Le++%(e>1?2:3)===0:!Le)&&ae()}return{group:t,update:me,points:b,show(q){Te=!1,Ne(q)},onRead:q=>ze.push(q),get pose(){return le}}}var Op=[1900,3800,"ps83qfb75M+HqQD+yc98qeX48M/erE/3Kc9orPj6zM+TrOP+ms9Kr9X5zs8ir+X969CYpnD5/9Cjpnf9SdEfqIkA7tB7qJv2vdA2q+YAf9Ehrg0ChtEosEIB+9BHsHj2wdBHsg38+NBQsiH5ANGlsdf+U9KPpvP1gtKMphUBDtOZqhQEkdFeq1P0qtGlrUD08tLesij1ytLFskQBU9OutM32JtOutUT6LtQwp+oDG9NeqDzzctQKrZkFLtMFsPryDdTRrukE4NJytDf/V9PMtdn89dEspkf66NMppucArtRwpnID7dSTqsbw19MbsmLzXNRBstcDKtaWtrkBpNXqtmr2RNVupl7y/tTDpiby/taIp7YGDdWIrqvwUdZLsvjw/dZxsiYGMtcStRTyCdd+trvzXNdstV8EC9YiuMH4q9YnuI//eNbDuHv7gdh2pg8HRtc+p+LvYNbbqhUHLte9rN/uNtccsD4Hq+UppioM4NdlqbTugtnsrTUJqdgPsarulNnts1DvPtjmuBT2PNqFt+UEXtktpmLwvtgopjz2hNnXrWftJtpqsmYIM9r7tAsHLttBuQXzR9oeu+n4SduEuoUBItp7pmDuLts5p0kJxdrdqJQJhtz7sEwKhdvTufoC8dswu971A9xFvLv6hdo5u+b9gNoopuTzq9x3pogJptspqlXsz92FsJLrIdxItxDwmtxwpi7trt0qph3u8ttbp9rsI9+3rBgMRd1brV/ret9YrwMMnd5pszfsbt+rta8Jdd6ktXbtat6Lt8UHVd62uYYF69wb9RT139x89UH3i9yB+BD2z9yk+T/1udzP/P34vtzy/AD3OeDluRDw2t/zu3EDZd9HvfX2Vt9SvYv/392N79j1992f8fjzA94G9drznt2e9Vj0PN2X+fX5ZN2s+fT0wN1G/AH2bN0n/mz7kt2b/pj3wd2zALf5T92F/1X6893K/174Gt7hAD78EN9+puPrvN5Tp3rr7N4dqbcL9uC2t6Dt1t/Xu//yruBZvjn6SeAsvnP84N4Q7Qn2RN/N7fz0X94T8Er5Yd7x8Ev0Rd7t8ef5td7Z9Xv0kt6B+Sj1/N+Z/HQA4N5j/Kj2xN7J/uT3Bd9xAJz+fN7kAKj5sN53AYj7S98QAh/8BeAxpqTsKOCbpmMLVeERqs7pUuLpuqYGc+B96mD3TOCE6nf4AOCk60n2rd/T6zD5m99V8Kb0feDj7lz1n9/q88P0Vt+h9tb8R+DF/Kz4LOALAb/7RN/8AUz9U+DKALj/HeMopv3vfN8zprgJs+KepmwMneHJsvULFeNztUfrTeE+6tv6u+CN6272uOHy7Af38OHt7GP+XeCA73n9o+E18okAWuHS8sf2W+H59UIB9+Ck+Nn3lOG/+jUCt+BS/hwB7eGG/63+1uD3AKv+IOKSpnbq6eN1p2/pDuZUq4QO3uKjrSPpxeWZrlsOjOSxvsr0ieSbv+L3wuFp6jD4E+IM6lv6zuJg6kj8EeIW68j8iOK97Wn/0uO89Or7RON2+7f91+IS/Fv9m+FW/eUB++LT/QcA0OLA/WgBo+GZ/8YAneLLFZn+juUrpo/qCOTEqIwNGOMasuDpPuT4tAgM6ePxuFwJT+ZMulntaOY9vFHvQ+WYvejx8OdcviEFj+X+v9H+WOUCv7AB1+KP6vb5/OM97Lf7YuMt66f8R+Te6/L91uMB8PT6DePr7+4Ai+IY9UcCA+SK9RQDouMI+I787OOP+DT9NORT93kD0+Pz+5L+H+NO/RH/3OPf/BH/SuOs/EICP+MRCIoGzOJ2CgX8Y+OzCqYJFeNaC1348+OJDJ4MwuKiCtYCvuKxFf4DnOOxFcIK8uLfFW/5ZOONF0kIluPiGA749eIgGIUB/eLMF6f7rOOdGoX+ueM3Gv0E/eSTpnHpEOaipoMNXehRsl4Ok+VxwH77luQ97br77ORb7Jf8KuSP7FT/b+SZ7zn7I+U07bQA8uQU8qcCpuST8wb8euRj9On7d+Rt9CH8BOVi9jn7I+Tn93j8r+QH+Vz7AeR9+7799+TB/QEJAuSM/NsCeeR2/tL51OPn/WwB3OP4/Q4AEOQgAMIDz+MOBzD21OMeANX/s+TdA0oMAORGCjHzueScCRkP/eRhCyjvw+M5FRD04eT7DfcP/uTuE1vv2OQlF38ONuW2GGvwQOVNGtUM7eTCGc7yq+ViHuP3CeUiHqj82+kbq/zmGucrt9ELk+eMwZ/42OVT62MB+eWD6tT8LuWd65r+MOa/7KsDSeUU7gP7v+Vv8j75/+Td8677AeXg8xL8+uQ999kESuW6/mX0AOa0/5kO3eblBNsTp+XGBfDun+Z9CcPquubPCzDqFubrFYjstOU8FYYRjeYIGW0RyOYCHwz0y+U3HoUIpeYtITb8f+UMH50DNehfptboGurarv/moOg+tLgNAepWtibpB+nhuaLrKenPvNsHYOjkwIX00ecowA8CQegfwhH8M+cE5NIEcOdB40wCbuYR6JIAMucD5/f9L+iG5lIJmebN7Zv4UubT700IBuYc91wLGedg9wUQTOYv9lf0PeZy/snwKOel/B8RoebfCIIUv+deFV8VleepFnfphOdJHSvvT+fqH7AK1OfbITr3TOerIYMFWujBpi3op+qPpp4O7ejSp80OAenAv5zxGekwwhr/kejI4JEEhuiN4YoBjehQ4soHpOgT6LT3SOfm7GkLSOie6uz1YOek8NvzaOgk9iPuzedK8moQc+jG9TMWfedR+IXv6ehw/VkWuOfTAG3rYOnF/28X2+fkAsIVhuiEBOka1+i9B3LmiuiPBrMbfOiJCO0aQeeoC90VqugmDRcY4+fmDq3nFekoFVPmeOiLGCIV7+cTGRHqVOn+HNbq/Og9Hy3ub+ieHoQPXekKIiHyPumVIpAKHOmUJJz97uccI3gBlukopvH1/utDu5QKYuo0wqEBhen7wm73QOpBxID7w+n+4NkJMOpb4pMN1ugh5J/9bej06doNwegs7+0RkOk69AMZuejc93YXmell+MUZ3Okx+d/pduljAesYiek6BJQcJupVBvQdI+qgCFQd0upDDLkbqequDmsaWOreFsDk/emIG+kUbeprIf8O3OqTJAv0yen1JC76FOp4Jd0CDOlzI5YHZeoopiftVOqEpzznGe1usNoPculPvT7uy+sAwvDwXetXwTsEuOp2w9H0CetvxYn5zuv/xOv/g+pk37kIMeqQ5bgQ8elJ5h73Aetg6ZcUvumi6pzy9uqY7TTuUOtA7YMXA+m47u3wsunr7RIUvuqW8moa3uoF9ffpzOrpBAzku+o7/+0Z8+s1Ad8cJeuVB68eQ+rjC2jjv+p0FUcZ5usYGF4ZI+q+GaHmReuwHkDpdevZJuz90OxrpvXmFOwopjz2muwOrRwQaeq8sqvn+u0WuE4N8OsOv9ztAuwav1IH3OxJw/sDG+zcxRb1DexOxwH4Juzax9r7vev53aUIaunq3xkDVOyq3gERA+td4W79a+s75dYTyOxF9N4d7uxY91seUOvP+IMckOt3+x/mk+ty/U0bWeyG/1gcNew/B0jhZOzEEL/gG+qTEOzjHOwfHJXlQOvtHmMTnusQIiftAew9JskH8ezOJ6MDqOwrpkboM+6rpmoP1+5dqUXlR+/oqGAQ0uwau1LqU+47v78I+O2gwfrtuO3CwTcGN+2fxS3yku1NxToDKe2TyKz/N+34yOD0H+0ay/P21uyyy5/5/ezZy8n8be1qzDL/YO0D3KEA5+y/3Yf9OO0A4IP44+zy3WL7QOx33oEAjuyL3dYDXe2z3fcT4eyM4bgUBOzF4TX69O7o5w0cmuvK6DvxIe606jUbLOu4880by+1I9mLl9u1y+e4eXutYBKQeOu2HBmkgZ+49B67eg+07CxTfne0BCQMgQu5yDLIe4exHGPzh7usTJPUM0O3FI2fsVO3WJZTxo+wmJyX4H+4oprTpZu6npuTlvPNWrFkRKPG/vLTo1vGjujoNvO7jvm7rke9BxWDuqO4ix5rw1O5jx/wDbu6Fy5ryme3xyw31D+/Iyn0DTu4ozOQBMe5n4Vz1Fu6j2wMN+u2B2xUTye0O3E8D0Ozy3NwNf+6p3LYVTu6I4xYZTu034971gfHj5PggXu0s7QAbA+818jbmbOyx8Bjq0+1M/bAdd+4p/wceze1dA/Afme/gBJwhkO6tDhHesO3+Dk0ddO6xFDHf/u0EFgcce++6GIbfn+/YGTwb6++FHJXhpux6G9QXB+4mH/Dlk+7+IZTo1OzmINsSEO5aJEIP2u9UJVXsjO7lJrkK7e8nKEXzFfBpKSb44O5JKfj8+PQMsSURo/BgvqYKj+/EykjwqO+N2NgFce+A4cXya+4G2osD2+432lcSYO/2374Yau4p6a/tgO1d7QTr/e5D7oUdbu6X9E8fwu3r+/ni8u7wANIeNPGLA6QhWvAFBh4iLfCQB+ghnO4+HkMX5u9wIrETHvCPKbcEdPFcpkbl0/AxphwPB/GbphMQ1vPnrHrjuPYOtkIQP/QYttjko/GEwZDqZvBWxDUH8fAhx8UGN/F6ybjtnPClyusFdvCC4kHxRPH11v0H+vAA2YIUY++i2uAGye+M2nULf/Dk2N8R1e9a2nQVV/GH2+0Yn/HV4VwfyfAa5HDwRe845TzxufDp57QfUfAY7XLojvDK8K4fffBX9tIgIPDl+TQg6e9f/Akf7/B4/moeqfAaC/LbsPH8C/AgjvD1EHXc3++iFVsdxPH8ExXc2fFGGdscDvIxIQzk/vC+JZ4PZPF5KV8HsPGnpqTkbvTbsdXjX/OPv2cLxfEpwk0JHvLVxd7rR/MDxh8JlfIyyjIIzfG+4pbvavLO4mIh8PG56Jghy/Bz7GofRPJC8eEgIfFy9AXjCvFJ+aLgQPKC/FQfmfD2/uHey/HQDvkfQPNtFs8eovJAGTbddPHCHq0YzvLsI+HmFfJ1JxvuN/MZKWsKNPGiKrb/gvQCp3TjxfUSvuTmh/T0xLXpgfMGyVDrZvN51RAKafFr2LoI4/K615wKCPOx2PIXJvKE5oztS/En6U/rq/P/6wfncPPz7rwhAvI073jlb/PQ+X4h/fKD/u8d4PITADMePPJnAqsgHPTeCI7ZDvJMBoXb8PZBCvgjavMSDc/Z/fMiFi7br/L7HXrgC/SHJ18O9vIWKzUDtfdUpmYQEvbAwfDnBPXFyTIKC/XT1cALXfPo18wMK/M22ZQZqvPf4r7tVvLY2xIbX/Rl3dQg+vKt5DfuRvPj6MYi8fR16bMj/PNF8s0hnvPC9+4hDvUU+mfdgvMS/tzc0PUK/6MdGfcfCMMkx/MoD8Mgp/WSERjZSPX0GccdH/XhHfoalPRfIIwYkPKyIgQVjfXoJH0T8fLSKYfzg/MXKx343/UDKxQHCvUqLBkAXfVzppbjwfMopmvngfcoplsCLvlAp3MRU/qDrB8SsvWHwA0MLfZfxEYLn/XDyKzpmfWY1K8Ln/Wv42DsyfSk1m0M8/eS1d0VofUe2HEfLfNG5JgipfXA5fTrpfXF8JYi9PNl9PLg/fZP88Iii/f/+oQhIvbv/f8da/bjAJ8eLPWiBNgjbPb/F37a+fXAG8bcRPbBHu3ervZkIlDi0fX7JrDpFvZ8KeTujfYpLHn4VfkrpmPjMPqzsNQRUfkkv7ANJfdSyGALavf62EHqmPeB1AsN3POQ15kPkvRG17kWTPdq1UYegfZW1qUeF/eu11khQfVT5NYjh/VW6p/nd/fR//odqPXOAKnah/U8A7Eic/fIC4/XYvUXDqMh9vW+E3sgy/bTF14fJ/ivGYjaPPd5JK/kZfcJK0HyZPcrLP4DA/iYrW3izPvDtQARK/m6vGkOhPlpwDLmYvjaxvfnufdg08MMTfeJ1aUOkvcX1WcbZ/Zk3M8i2Pev5vUk5Paw6ycksPa+7hXjdvgd7/8jrfZu9ePeePhs/fcetPeaBhjYjvaOBbEkm/eEBhclcPhqEKjXi/g/Fg/ZsPnQIVvgXPjTIDIZj/mGKZrs9/d0KRUM/vlGLaP9IPl4pnHib/mGpiwRRPh3p0nicvp+soXiIfm6t9/j7/gEyUYM3vm71xbpZvmK1V8h/veW2NAi5vg+2hokDPge5AHrOvjL5cPqn/Z45ybqpfpt6JclPfiX8e8js/i78+Aj9/eq+LIih/ju+dHbAfio/gYe3PjuAIcf2/jpApcjtPlbD2Uih/l5FdEgQvhKG6od+vmFHLPb//p8I6IWXPiEJtwRCPosLDT0avthp7ThOv0Gv18O0/nkw8QM1fqKyN4Mj/qVxibnffqp0zsc8Pn00wsesvoR1LYf1fqv2zMlw/oy7dYkQvmw7jHiTfko8MAkgfom8dEm8/mT8pYmKfr59RIkCvrv+JMjxvmI9ZzdAvq8+sUiOPqa/hwfTPpNAKEf/vo+DoXWifvtFyIgTfrpJaDlGvouKLHpVPsKK6vvUPt5KooKhPs3LKQFoPYopmD3DPwopuf/N/0opvQBwPpX0toNpfoS1MgOhvsL1B0Qhvrx1oEjZ/yd5Y/ppPw06N3nEPrd6n3ly/oy7w8lY/zb75jgYvsj9MEnWvvN+o/aLfv9+p0jFPu8/T4g/Pga/vPZgvscAj0kyPsrA3wlx/ySBqXWofsdGTXZhfwuG0geCfs0HgocbfyFH4zdsfxeJLribvx7JQ8UqfwiKLAPq/1OLR73YPtBLSj5Gf1PLfYB3/pQLY4A2wIoptwGAABLqSQS1/ydtcTi2v3sw4kNC/1W1zzoRv3X0ssOq/s31CAWHv0z2VAllvzB44vpifvC5krp0P6e8ZspuP0F88Ip7fxG9swo8vs4+c8lmvyo+igmYvw//lkhD/yy/wMh1fpdBJnXOPyfBFcmZvydCj4lmv3DDPfVOv2qD8AiB/2wIOQZPP3VJyHoo/0xLGPyjvwxLmv9Hvz4rbbhefyRxZHmLP7/x3kNe/1j0/AP3P1q0wcXhf1f1BUiiv2m1j4kYv3l3NUlxf067HzjqP0N7hwluv3q9OkpRP2d9c3c6f2L+pEnWv6x/eklpf2g/tYj5v2SABwlK/0B/6XYOf1aB2Am/PuRCUTWkv1gEGrWF/yKFJXXe/2AFSUhYv4IGdXYIP4/HLva2v0lItzfIP4BLpAAAAAophzxAAB3p2zhAACWqljh8f5buYLjiv3HwHXlsP5kxmDmXv3W0D0OI/760i8aqP380u4dq/3u6N4lAACb5UXpAABb5gDpAADr7h0mAACJ8OEo8P6O9u4p4v5o+YMoR/7l+6HZyf69/+olW/87AXUmRP5/KSrrAAAZK97ukv76Lcn4AABMpiriAAAoptTlAAAopoTqAAAopiftuP4opgz9AAAophYNAAAopkIOAAAppnIPAABapjcRAACKp9ARAAAisC4SAAD8rY7hAACtshPiAADqtFURAADRvCIPAABJuXrjAAD6vabkAADjwZPlJgLsw4kNAAA+xoENAAAW0oDnAAAD0XAOAAC90usOAAAE0z8fAAAe06UPAAA/040QAADJ0v0aAADs05khAADe1PoiAABc19skAADD2tAlAAC25FzpAADV3AAmAAC55gAmAACN50DoAACx6OglAAAy7VklAADV7iPhAABT8AXgAACC8bYpAAAN9JfdAABn82YqAAD19HMqAAAQ+djaAACa/HUnbv83/pMmAABI/2PYAAAzBbjWAABlA9MmAADrBbkmAAC3Ce3VAABkCEQmAAAQC1clZgLDDPfVAAD4D8ciAABJE+nWAACAEgIiAABmFuIgAACPF2wgAADQGMkfAAAYGg8fsADcGSHZ9wQ0HgocAAC8HZAcAAAJILfdAAALH34bAABtHgMcAAAFIJoaAAA0I/3gAAA1IlcYAABZJdnjAAAJJcwUAAAlJPsVAAABJlsTAABEJXcUAABkJzLnVwMiKLAPAACcKNcOAADJKbzrAADdKTkMAAA+LOQFAAAOKz4JAABFLWT2bgH6Lcn4AABALsD6AABPLs/+4AEBLpAAdgLHwHXlUAFkxmDm6QFM6IznOwI67HzjEAGO9u4pHgFo+YMokgA3/pMmNwG9/+olpQA7AXUmJgIlItzfkgN7JQ8UvAF/KSrrXQIxLGPy5wJPLfYBqwYrpmPjvAMoppT4LQ8xphwPSwhUpmYQkQaGpiwR0gZAp3MR4gP4rbbhNATDtQARDwFbuYLjxgIGv18O1AH/x3kNogLW0D0O9QJW1zzougLX0ssO3QH60i8aJAJq0wcXewJf1BUidgKm1j4kngLl3NUlagPB44vpVQLu6N4lmQOd5Y/pWAIN7hwlnQPb75jgRgLq9OkpvAKd9c3cuQHl+6HZFwKL+pEnWwKg/tYjyAOfBFcmxwJaB2AmBASRCUTWmgOdCj4lxgKqD8AibgJgEGrW6QOKFJXXhQKAFSUhdwTtFyIg4AE/HLvaewMuG0ge+QKwIOQZTwNeJLrixALVJyHofAQ3LKQFsAR5KooKVQJOLR73cgMxLmv94AZ4pnHinQQopt3yQAQopqH6pAAopu/5lgRhp7ThrQWDrB8SKQOdtcTihwORxZHmgwWp0zscWAL80u4dhQJj0/AP4gIz2VAlWwVt6JcldwTC5krpPQUy7dYkSAIF88IpEwNG9swoZgOo+igmpgGx/ekl1QIB/6XYngM//lkhGgKSABwlXwQdGTXZAQV8I6IWrAQKK6vvjgV+soXiKwWKyN4MWwUS1MgOegQL1B0QVQQ31CAWEAb00wseegXx1oEj8AXd6n3lMAGe8ZspOgaI9ZzdDgQ4+c8lpgTN+o/a0wT9+p0j7AS8/T4g8QOy/wMhfgQcAj0kKwVdBJnXOQOSBqXWeQZ5FdEgBgaFHLPbUAbQIVvgswXpJaDlcQaGKZrsoARBLSj5IQVQLY4A3wa6t9/jfAZpwDLmLQbkw8QMcQWVxibnQAVX0toNIga71xbpvgaw7jHiNQUy7w8lfwUm8dEmDQaT8pYmngQj9MEn1wX59RIk9gXv+JMj/gW8+sUiyAWa/hwftAVNAKEfOAQrA3wlAgU+DoXWTAZbD2UikwOFH4zdpAfTIDIZpAeEJtwR5gUuKLHp+AUsLDT0AgZGLaP9qQgopk/s0AWzsNQR1Qa6vGkOngfaxvfnaAiB1AsNTgUR1LYfDQiS1d0VmgaK1V8hGgc+2hokKwWv2zMl9Ace5AHrxgfL5cPqYQl45ybqigcd7/8jswYo8MAkeQfu+dHbiAds/fceJQfpApcjZQiEBhclTAiaBhjY5wgfCMMkkAdqEKjXdQc/Fg/ZvgdKG6odxAh5JK/knAgrLP4DvAd3p0ni/QeYrW3irwYkv7ANEQcEyUYMRwhg08MMlgj62EHqswiJ1aUObggX1WcbwweX8e8jTQe78+AjCQiq+LIidQj/+oQhBAca/vPZ/weo/gYeiQjR//odJAfuAIcfcgmOBbEkjQjIC4/XngoXDqMhUglkIlDiLwr7JrDpCQh0KRUMmwgJK0HyIQoDKxQHcwkpLHn49goqLBkA2gUopt3qIRMqpvQNkgvbsdXj2whSyGAL6Qiu11khAgiW2NAivwpT5NYjKAiv5vUkWwrA5fTreQpW6p/nHAmw6yckUwlu9ePeAwlP88Ii3gnv/f8dMAoK/6MdWArOAKnaEAlBCvgjCgq+E3sgNQnTF14flAn/F37a2QevGYjauAr0GccdBwrAG8bc4QrhHfoacwroJH0T6gl8KeTuowpzppbjKgznrHrjSAkOtkIQTgqHwA0M0wlfxEYLeQv0xLXptAhq1UYeJAyQ15kPoQtl3dQgmQlk3M8iDwt16bMjUAm+7hXjWwrF8JYiYgzC9+4h8goU+mfdkQzQ+X4hlQnjAJ8eeQo8A7Ei1AqiBNgj5AveCI7ZWQqSERjZbAtfIIwY9QuHJ18OyQwZKWsKfgsCp3TjuRDoqGAQCAsMsSURKg6jujoNOwoSvuTm7gnAwfDnYQrDyKzp/ArFyTIKZwqY1K8LVgzf4r7tYQqv42Ds9QrT1cALHQ2615wKNwuk1m0MbgtG17kWfwlW1qUeXwoe2HEfBg2t5DfuVQz/6wfnkAzz7rwhDAxl9PLgfgwS/tzcAw2D/u8dIA0TADMelgwSDc/ZvAnBHu3eDw3SKYfzCg0WKzUDRAxWrFkRoQyPv2cLXQ6EwZDqfwwGyVDrgQ/k2N8R+Ayx2PIX1Qw22ZQZlg3O4mIh0wxG5Jgi2g2E5oztugzj6MYi/g0073jlBAxF8s0hxA1nAqsg8g1MBoXbpg8FBh4iOQwoD8MgwAxtFs8eXg1AGTbdJw5GGdscUQ37HXrg8g0xIQzkMg3sI+Hm6w11JxvufQwXKx34UA6npqTkmQwopjH9+Q6bphMQwQsYttjk4g3Vxd7ruQwDxh8Jaw0yyjIIyQ56ybjtmgx51RAKMw6+4pbvowzo18wMqg3Y2xIbtQ4n6U/rEA656Jghgw9X9tIg9g5J+aLgwA2C/FQfEQ94/moeZxDgBJwh0w+QB+ghNQ7QDvkfPA78ExXcAwwiFi7bjA7CHq0YFRCFHJXhcA2yIgQVzA6iKrb/nA55KV8HjA5cpkblYg8opmbxKRFdqUXl2A6/vLToXQ9gvqYKOw4pwk0Jmg9WxDUHbxBBxWDuDw8hx8UGZA+lyusFvA711v0Hlw5r2LoIBg8A2YIUqQ6H2+0YNw8a5HDwRw/p57Qfrw8Y7XLoNQ9z7GofvA1C8eEg3w5y9AXj4A/l+TQgZw/2/uHezA6LA6QhVw8aC/LbUA78C/AgYRDYGTwbGhBwIrETJhBUJVXsAg++JZ4P6w9pKSb44g+PKbcEMBNrpvXm+REophT9RBHjvm7rcRDEykjwig+C4kHxjxCA4cXyKxBa2nQVoBD2374YYQ7V4Vwffw7j5PggDBHo5w0ccg/K8K4f/RA18jbmFxBf/AkfDhHwANIemRE9B67eIRCiFVsdcg/1EHXchRC6GIbfZBE+HkMXbRH+IZToExAnKEXzIBFJKfj8mhGnpuTlzRGrpmoPJRYbq/zm5hXarv/m5xJusNoPlxW8sqvnrRE7v78IWBEix5rwkhGFy5ryWBCN2NgFzxFn4Vz1nRCi2uAGJRE32lcSBhKB2xUTgRGp3LYVshI34971uxA45TzxlhEp6a/tkhGX9E8fNRJI9mLlChJy+e4eiREp/wceMxJdA/AfvhFyDLIecBGtDhHeUBL+Dk0dAhIEFgccjBGxFDHf+REmH/DlMBLFI2fs8BFaJEIPrBLWJZTxdBHlJrkKBA8opiz2BhIWuE4NCBKgwfrtSBLCwTcGyRKfxS3yLBFjx/wDyRL4yOD08RDIyn0DZxLxyw31kxJqzDL/shEozOQBlREG2osDoBID3KEAyBIA4IP4NxIO3E8DNxCM2nUL6hGj2wMNshGI4xYZ3xG06jUbgBJd7QTrAxFD7oUdlBOx8BjqOBNF9N4dEhNY91seLRJM/bAdPhLr+/niyxM/B0jhxhKHBmkgYxIBCQMgfRI7CxTfGhQYGF4Z5BMfHJXl/xM9JskHXRMmJyX4GBUoprn4ZhMOrRwQAhRDu5QKLhMau1Lq/hMav1IHJBNJw/sD5RPcxRb1bhJNxToD8xNOxwH44RIay/P22hPax9r71xKTyKz/AxPZy8n8KhOyy5/5HRPy3WL7GRO/3Yf9MBPy3NwNoxKz3fcTwBN33oEAchOL3dYDQxT53aUIrBOq3gERHxOM4bgU/BPF4TX6ZhTK6DvxohIs7QAbIhUF9ffpcBR3+x/mpxOG/1gcDRQ1Ad8cLhVDDLkbnBPEEL/gHxNHGPzhWhN6G9QXLBPmINsSYhQQIiftJBWTJAv0EhQTJPUMixTZJuz9rBWEpzzn+RbhuaLrEBQOv9ztNRQAwvDwoxRXwTsEnhU0wqEBMhT/xOv/9xRvxYn5/RRd4W79lRQ75dYTChWY7TTusBRA7YMX1BS4880bsBTP+IMcbRRy/U0bohRYBKQeNBXpBAzk2hVVBvQd2xSVB68evRXjC2jj5RWTEOzjAxaIG+kUwBTtHmMTuxSwHkDpDxPOJ6MDyxdfptboahYopvH1WRWPpp4O8hlUq4QOoxdRsl4OjhZPvT7uSBV2w9H0exb7wm73wBVBxID7lhbq3xkDfRVk37kIPRb+4NkJ0BVb4pMNDxZJ5h73zxWQ5bgQ/xRg6ZcUQhai6pzyThbr7RIU/Ra47u3wcBY69AMZQhWW8moaZxZl+MUZJBYx+d/pRRU7/+0Z3RWgCFQdVxWuDmsaQRV0FUcZ6xYoFVPmqBXeFsDk3RW+GaHmBBc9Hy3ukxVrIf8OoxYKIiHywhaVIpAKNxb1JC767BV4Jd0CphfBpi3oExfSp80O1xbPvNsH/xbAv5zxoBfkwIX0bRiMwZ/4vxcfwhH85xYwwhr/eheN4YoBbxfI4JEEcxdQ4soHKhch5J/9XBcT6LT3Pxcs7+0RuBee6uz1mBck9iPujRfG9TMWFxdw/VkWSBjTAG3roBbF/28XihZjAesYdxY6BJQceheEBOkaKRe9B3LmdhePBrMbhBeJCO0aHRjmDq3nVhcmDRcYERgTGRHqrBb+HNbq9BZzI5YH5BaUJJz9EhgcI3gBYBc+tLgN/xVWtibp5hgrt9ELmBk9vFHvvRqYvejxkBhB40wC0ReG5lIJzhgD5/f9kxf06doNoBik8NvzMxhK8moQgxhR+IXv2Bil/B8RRxfc93YXYRl9CcPqvxioC90VRhnPCzDqaxipFnfpiBeLGCIVfBhJHSvvkReeHoQPOBkCHwz0sRjqH7AKWxktITb8tBirIYMFLBjbITr36BsopuH+FxzxuFwJLxgowA8CzRgE5NIEkhkR6JIAKBpT62MBuBjm7GkLBxqD6tT8rhnT700IZxnN7Zv4tBkv9lf05xhg9wUQwxly/snwWRrGBfDuJRjkAsIVXxnfCIIU6hnrFYjsQRheFV8VcxkIGW0Ryhq2GGvwAxuTpnHpVRoppioM8BmipoMN+BvEqIwNOxqZrlsOIh2jrSPpwhv4tAgMCh+2t6DtsRlMulntEBhcviEFdBuxvsr0dxubv+L3bRpxwH77cRr+v9H+qBoCv7AB0Bm/7KsDtxoU7gP7FBtb7Jf80hqd65r+3Ro07bQADhsU8qcCARvd8677/xrg8xL8Bhs999kE/Bpi9jn7+hkc91wLQRpv8j75ABq0/5kOthq6/mX0IxnlBNsTRxucCRkPAxthCyjvAhvuE1vvTBo8FYYRExvCGc7yVRpiHuP39xoiHqj8NRo3HoUIgRoMH50DFxx1p2/pqx4Rqs7prh3puqYGnhwt66f8uRve6/L9ahs97br7kRuZ7zn7WhuT8wb8/RuK9RQDhhtj9On7iRtt9CH83Rvn93j8FByP+DT9zBtT93kDURsH+Vz7/xt9+779CRvB/QEJLRzz+5L+/huM/NsCJBzf/BH/LBzn/WwBhxt2/tL5JBz4/Q4A8BsgAMIDLBweANX/wRwRCIoGTRvdA0oMMRwOBzD2ABxGCjHzDRyJDJ4MHxv7DfcPPRw5FRD0KBslF38OahziGA74wBpNGtUMVBydGoX+6BwasuDp6xxztUfrUh9Zvjn6tx8svnP8Mh1g6kj8KR2P6vb5BBw97Lf71huP7FT/eB297Wn/KhwB8PT6Lhy89Or7XhwI+I78vBx2+7f9thys/EIC4RxO/RH/BR3T/QcAMB3A/WgBPh2iCtYCNB12CgX86xxaC134nRyzCqYJDh3fFW/5ZByxFcIKQh2xFf4DAx3MF6f7nByNF0kICx0gGIUBRxw3Gv0E4B2SpnbqTR2epmwMFCEdqbcL3SC3rBgMMSKFsJLrYx7JsvULKiDXu//y7R0M6lv67x0W68j8SB7y7Af3EB7t7GP+8xzr7+4Aph7S8sf2dR0Y9UcCCR+k+Nn3KR0S/Fv9ZR5W/eUBEx6G/63+XR6Z/8YAYx3LFZn++x8xpqTsRCFTp3rrxx/luRDwJiDzu3EDqiBSvYv/myBHvfX2jR996mD3sx4+6tv6RR+N6272Ph5p6jD4XR418okAbB6/+jUCpR759UIBuR/F/Kz4SR9S/hwB1B8LAb/7Kh/3AKv+rR/KALj/8CB+puPr2B+bpmMLuyJbrV/rYyFpszfskiCrta8JiyGktXbtliGLt8UHqyG2uYYFtB+E6nf4ACCk60n2UyDT6zD5vCDN7fz0ox+A73n9ZSBV8Kb0gx/j7lz1YSDq88P0qiCh9tb8biGB+Sj1ICFj/Kj2BCCZ/HQAPCHJ/uT3+yBxAJz+tSAQAh/8vCD8AUz9eiP7sEwKDyQwu971ICEQ7Qn2ISKN79j1nyHx8Ev0oSET8Er5CSKf8fjzuyHt8ef5/SEG9drzSyHZ9Xv0QCJG/AH2DSLK/174hCHkAKj5UCF3AYj7hCAzprgJVSN3pogJDiRbp9rs0iQ5p0kJWiQpqlXshiBYrwMM3yNItxDwtySEuoUB/SNFvLv6FSMb9RT1ISN89UH3YiKe9Vj0nCKs+fT0xCKX+fX5lCIn/mz7biKb/pj3PyKzALf5sSKF/1X65iHhAD78ZiNwpi7tOyXdqJQJ2iVqsmYIxCWFt+UE0iRBuQXzdSOB+BD2MSOk+T/1RyPP/P34QiPy/AD3RScppoIFFye4q+kIzSX7tAsHeyTTufoCeyU5u+b93iV7pmDufyd2pg8HIChlqbTufibsrTUJfCbXrWftVycPsarubCbts1DvwifmuBT2uSUeu+n4uig+p+LvAimIp7YG9yh+trvziCnDuHv7vCpupl7yAivDpibyoCnbqhUHyigcsD4HAylxsiYGrylLsvjwzigStRTy9SkiuMH4VSknuI//EyuTqsbw0ii9rN/u8yqIrqvwpChstV8EXCrqtmr2UitwpnID0iswp+oD5SxeqDzz8yvRrukEpCtBstcDrSyutM321imWtrkBCy4spkf6rS2PpvP1jisKrZkFKSwbsmLzDi3esij1fi2MphUB8iyZqhQEby5eq1P0Vi6lrUD00iwFsPryNi3FskQB2iyutUT6IC1ytDf/qSzMtdn8FS+YpnD5Ei97qJv2gS4hrg0CBS9HsHj2ei4osEIBCC9QsiH5AC+lsdf+AS+jpnf9ty4fqIkAWjA3qfb7HDCHqQD+NzB8qeX4Qy82q+YAEDDerE/3Py9Hsg381zBorPj6NDCTrOP+ZjBKr9X5MjAir+X9AgAEAAMABgAEAAcACwAIAAIACAAAAAIACQABAAAAAgADAAsAFgADABcADAANAAUABQANAAcADwADAAYAEAAHABIADAAVAA0AFwAPAB8AEgAZACEAGgARABsAEQAQABsAGwAQACIALgAmABcAKwATACwAFAAlABwANAAqABsAOwAwACAAKAAzACkAMgAaACoAIQApADUAHAAlAC0AVwAxAEgASABBAFAANQBKAFIAZABxAGUAZQBnAGYAQgBhAGIAbwBuAGMAYwBuAGQAgwCFAG0AAQf/Bv0GbwBjAHAAhQCaAGQAdgB4AHcAdwB0AHkAfQBXAGkAhACXAG0AbQCBAIMANQLzAasBigB4AIwAdACLAHkAlACWAJMAggBtAJgAhQCoAJoArACHAIkAigCMAJsAuACTAKUApAC7AJYApgClAJgAGAa9BdkFqwCaAKkArgDDAJ4ArwCcALAAtgBrALcApAC6ALsApgDUAPUAvgDYAKwAwQCvAMMAxADkAOUAygBpAMsAywBpAMwA0QDSANAATwMUA+EC2QDYAL4AwQADAdwA3wDhAOQA5ADhAOUA5gDlAOMAtwa2BpkG5wDrAOkA6gDsAMQA6gDlAO0A7ADqAO0A7AATAesAfQDKAKMA0wDSAPMA1QC8APYA+AD5APoA9wA8AdcA+wD8AP0A2gAfAQABbQZvBksG3QABAdsABAEAAf8ATwNnAxQDBAEGAQIBIAEBAQUBAwEGAQEB3wAHAeEACgEIAQ0BJwEOAQwBDQELAQ8BDgEQAeYADwELAREBEAEqAegA6QATARIBEwHsACwBOAEXARkBGQHTABgB9gD0ABcBAwL8AdcBGwH1ADsBFwEaAfYAZAZGBmgGGgE8AfcAHAEdAfsA/wAhAQcBIQEiAQcBBwEiAQkBJAEjAQoBCQFCAQwBJgFjAQ0BJgENAQ8BDgEoARABEgETASsBNwE2ATgBGAE5ATgBNgEaARcBUwE7AVQBUgFWATwBPgE9AVYBVgE9ATwBWAFVAT8BPQE+AUEBWgFAASMBWgEjASQBUQEYATsBZgEmAQ8BEAFpAUYBKgFGAUgBywDMAEwBNwFOATYBTgFQATYBTwE3AXUBdQE3ATkBdgF3AVIBVgF3AVcBVgFXAT4BVwF5AUEBWwFcAVkBXAFdASIBXwFgAUIBQgFgAWEBYQFgAWIBXgElAWMBYQFiAUMBZAFjAUQBZwFmAUUBZQGDASgBKQFqAUUBagEpAUcBFgE1AXIBdAGTAToB2gJjAw8DlAF1AVEBlAFRAZYBkwGVAXYBdwGaAVcBnAFVAXsBeQF4AXoBeQF6AVkBVQFYAXsBXwF/AWABYAF/AYABXgFjAaEBoQFjAb8BpAFmAWcBawFGAYQBagFHAYUBbQFIAYcBbQGHAWwBjAFMAawBjQEzAY8BkAGvAXEBTQGRAXIBTQFwAZEBtQF1Ad0B3wGWAZcBmgGVAZgBmQFVAZcBmAGbAZoBeAGbAeEBugHiAXsBegG7AVkBegG5AbsBewFaAboBfAGeAZ8BfAGfAX0BvQGdAV4BggG/AWQBogGjAWUBgwHBAWkBpQFnAWgBwgFoAWoBMgFvAa0BcAGOAa4BrwHNAY8BcAGuAZEBcgGRAbEBsAGQAbEBkgGyAQACtAG2AZMBngG7AbwBvQGhAecB5wGhAb4BvgG/AYIBgwETAsEBhgGmAe4BjgHMAa4BkQHOAc8BsQHSAbAB0gGxAdMB0wHUAdUB0gHYAdEB1gHVAdkBsgH9AQAC1gG1AdgBuQXRBbAF2wHcAbQB3QEDAtcBlQECAt4B4QGbAScC4QEnArcBXQZcBqEGuAHjAbkBugGdASkCfwHpAYABogENAg8CEwIuAsEB7AHCAe0BzgH3Ac8B0AH5AfgB1AHPAfsB1QHUASIC/AEhAvkBQAL9AbIBBgJIAgcCnwEJAioC5gFmAr0BDgIMAr4BygFaAswBrgE4As4BHwL2AfgBHwL4ASEC+gE9AvsBIgIgAj8CQQIjAv0B/gFCAgECAwJGAiECYQInAuABlAU6BZIFZAIpAmYCUAIMAg4CygEeAloCywH1ATcCOgL2AR8CBwMGAyID3gEEAkcCewIGAmMCBgLiAWMCZgLmAYECUgJQAg4CHgJZAloCOAJcAjkCWwL1AToCOQJdAjsCXQJzAjsCQAKMAkECQgJ2AkMCQwKPAiQCRgJ3AkUCRwIEAmACcQI3AlsCkQThBBYFcwJ1Aj0CQwKNAo8CRAKQAl8CYAKSAnoCtQJjAmQCLQKCAk8CWgKrAlwCXQJcAooCigKtAl0CkgKTAnoCegKUAmICgwJQApsCiwKvAnUC4ALIAq8CzQKTApICxQLfAooCxgJyAjoCyQLhAnYCrQLfAscC+QJNA6wCYwPaAvYCEwPdAt4CGgM0AxsDHgNWAzgDVgNXAzgDOQNYA1kDOwMHA1kDhAMUA2cDVwNWA28DWAM4A3EDOwNyAzwDhwMxA4gDcAPAA44DQwPaA90D8AM5BPED2gP0A90DDQSHA4gDLwQGBAcENwRKBBMEOQRMBBQEPARPBGkEOARKBEwEOwRNBE4EaASDBE4EYASABGEESgRlBEwEjQT+A0AEWgRcBHUE+QKsAnICkATgBHYE4ASQBN8E4gThBJEE+QT6BJME5QTjBOQEFwXHBOUEygSsBP4ExAQuBRIFEgUTBd8EFQXgBBMFygT+BOsEAAXrBDsFIgVZBdQE9gTFBBEF9wSRBBQFNAXkBDMF+gQ2BRgFyARQBfsE/gQaBesEPAXsBBwFtgQgBUEF9QQtBS4FEgUvBTEFMAURBRQFEwUxBTIFMwUVBTIFxwQXBfgE+QROBTYFGAU2BU8F6QT9BDcFUQU4BRoFLQVlBS4FEQUwBfYEZgUUBUsFMgWHBTMFUQVSBTgFVAX/BDwFHAVyBTwFVwU+BQIFWQUiBXoFLgVlBYMFLwWnBakFZgVLBWcFZwVLBU0FiwVoBYoFaAWLBWoFawX4BJAFTgVsBW0FTAVvBU0FuwWUBZIFvQLuAkEDmQUcBT4FdwVZBXoFhQWpBa0FiAWGBWcFrQWJBYoFigWJBYsFZwVNBYgFkAWPBbYFkwU5BZUFdAW/BVYFwwSOBHQEdwV6BcEFgwXNBacFqQXPBa0FqwWvBaoFrAWvBa4FiQWuBYwFSQMrAyoDjAWxBbQFkAW2BbIFjQW5BbAFnwCgAFQAuAWzBbcFaQVuBY0FkQXxBVIFuwX2BZQFlAXVBZYFmQW9BXIFcwWXBdYFmQU+BdkFdgX6BcAFeAX8BXkFWwXDBd8FxQV8BX4FpAUIBqYFzQXOBacFzAWEBegFpwXOBc8FzwXqBawF0AWqBawFtgXsBbIF0gW3BfAF1wX5Bb4F3AWaBZ0F3AWdBcEF3QXBBf4FwwXeBd8FyAUEBqEFzAUJBssFCgbMBegF6AWoBekFzwUNBuoFzgUNBs8FEQbRBbkF8gW6BdMF8QXzBdQFsgC0ABQB9QX2BfMF9gX1BdUFvAVyBfgF1wX3BRcG1gX3BdcFhQBkAG0A+QUaBr8FvwUaBhsG2QWaBR0G3QX+Bf0FngX8BTkG3wXeBTsGIwbgBQAGAAbFBQIGDAYLBuoFLwbwBS0GkwF2AToBEQbvBRIGEgbvBfIFdgGVAZoB9QXzBRYGFQa8BfgF9QU0BvcF9wU0BhcGewFYAUAB+gUeBh8G+gUfBsAFIAYdBtwFIAbcBd0FIgb/BSMGOwY9BgEGQAYCBsYFJAY/BgUGBQYmBiUGKwYqBgkGDwYsBkQGEAYPBkQGLAYOBhEGLAYRBi4GEwYvBkcGEwYxBhYGFgYxBkwGNAYWBjMGMwZPBhcGHAZPBnIGHwYeBlAGHwZQBjYGHwY2BiEGNwYdBiAGIQY2BlIGIAb9BTgGIgYjBjoGOwbeBVMGAAYCBjoGPAYCBkAGRAYsBkUGLgZIBkUGZAZEBkYGSgYUBjAGbgYxBkkGQQZJBaIFMQZHBkkGMAYVBksGTAZuBjMGTQYYBk4GTgYYBjUGUQZ1BiAGUQYiBlQGOwaeBj0GPQZ6Bj8GRgZFBmcGZgaABkgGZwanBkYGSAZKBmYGbwaCBkoGaQZkBmgGBQcYBxkHPAEfAdcAagZvBm0GcAaMBpYGcgZwBpYGcgaWBnMGTgY1BnQGUAZzBpoGYwElAQ0BdQZRBlQGUwacBp4GeQZ4Bj4GQQYIB+MGfwaABmYGpwaoBmgGhQaDBoYGiQZsBoQGhwZtBooGbAaJBo4GbQZLBooGiwaRBo0GbAaOBowGkgaPBpEGkgaUBpAGkQZxBpcGlAaSBpEGlgaVBrQGmwaYBnUGtgacBpoGmwZ1BlQGuQaeBrYGnQabBncGuwZ6BrkGeQadBngGnwZ5BnsG0gZdBioG0gYqBisGpAZ/BqUG0gC6ANAAqwaIBqwGjwaSBq4GtAaVBrEGtAaxBrcGtAa3BpkG2watBo4GuAa1Bp0GuAafBs8GuQa3BrsGugafBrsGnQZ5BrgG1QZfBmAGpAbXBsQGqQZvBsgGqgarBsoGzQavBs4GsQbPBrcG1gbZBtgGxgbEBuwG2AbFBvAG2gbHBu4G7gbyBtoGzgbeBuEG3wbNBuAG6wbsBtYG7wb9BvAG7gYBB/IG8wbKBvQG3wYGB90GDgdcBtIGlwZxBk4G7Ab8Bv8GAQcSB/IGBQf2BgYH9wYWBxoH6AYeB+kGAAcCBxEH7QKbAoQCEgcBB/0GVAVyBbwFEQcCBxMHmgBxAGQAOgOWApcCFgcZBxoHIgcVByAHIwciByEHPAcOBx8HMAcfB/sGDwc+BygHJQCfAC0ASAc6B0cHQgdIB0oHSQc0B0MHSgdXBz4HTAc2BzcHRAdQB0UHSQdDB1YHUgc/B1MHUQdlB1sHXAdTB1QHVQdfB1cHXgdJB1YHZwdeB1YHZwdWB1gHWQdaB2QHYgdZB2QHYwdgB2IHUgdmB1oHZgdSB1MHZQdpB1sHWwdpB2sHZgdcB2oHawdnB18HaAdkB2YHaAdqB2sHEAAGAAcAIwAkAAkACgAJABQAAwAWAAsAFAAkACUAQwc9B1YHIgAhADUAJACfACUANgA0ABsANgAiADUAnwBUAEwAQQAyACoAKwA4AEMANQApAEoASQBBADQASQA0ADYASgApAE8ANgBSAEkAgQXCBNoE0AbjBbwG5AK0AnoCQwBLAFkAQwBZAFMAQgBHAGEATwBCAGIAnwA3AC0AUQBSAGwAdATbBPUEjwBZAHoASgBPAGoAfwBrAFEAhgBvAHAAeAB2AIwAkAB8AKAAawB+AFAAbABKAGoAiQCKAJsABgf2Bt0GngCwAIsAoABuAZAAkwC4AJQAlgCUAKQAxQCfALEAtgB+AGsApACUALkApAC5ALoA1gDaAKsAnwBuAaAAgABsAM4AzgBsAM8A0wCnANIA3gDCAMAA7wDGADwAXwDIAMkAagCSAM8A8QC3AH8A8QCAAM4A0QDyAPMA+QC9APoAFgEzAbcAAwO2AgID0wAZAfQApwZoBkYGIAEFASMBowDKADEBzQCSADIBzwDNADQBMwHMALYAzgDPADQBFgG3APEAPwFUARwBxQGJAS0BxQCJAZ8AbgE8AKEA7wA8AEoBNQHOAE0BIgEhAVwByQAVATIBjAHKAMsATQE0AXABcQEzARYBTgGSAVABFQb0BdMFhgFHASsBPwYmBgUG6gbXBsMGNAHNAI4BcAE0AY4BTgGzAZIBEAbtBewFLQFJAcUBbgGJASoDzQAyAa0BjgHNAK0BkgEAAnMBtAF0AQACtQMyA2sDwwFrAesBpgGHAcQB2QW9BZkFrQFvAcoBjgGtAcwBsQGRAc8BsgGSAdoBAwLdAZQBFgIXAoQBxQHvAYkBKgOnAqgBywH0AawBzAGtAcoB/gEAAiMC/wHaAdUB2gE/ArIBGQLrARcCygFvAR4CKQZCBggGLgITAhECxAHDATACGQJWAsMBwAPwA/EDxgSTBOcEagKfAi4CbgLEATACdQJAAnQCQgI+AnYCWwVDBSYFawJUAhUCogIbAhwCSAJ5AngCVQIvAp8CogKhAhsCRwR+BDQE0gQDBYYEMwIyAogCjAJ1Aq8CQQLIAj4C/wKzAngCZQJ8ArcCZQJ9Ak0CawIYAr8ChgJVAqAChwJWAqMCowJWAm0CpAKiAm4CqAGnAjICsALJAsgCuAJ9AmUCoAKfAp4CjQLhAssCjQLLArECuAJlArcCfwK5AtECvgJUAtcC2ALAAqEC2AKhAqICpAKHAtkC2QKHAqMClAOVA8IC8AK/AsAC8QKGAg0D8QKjAm0C2AKiAsEC9wL2AjYCygLhAhUDyALgArAC5QIzA84C0QIGAwcD7wKdAkADDQOgAgwDJQPXAr8C4ALHAi4DygIVAxYDIAMDAx4DIAM5A7cCJgMlA78CJgO/AvAC8ALAAicDKAOjAvEC8gLBAqQCLwOwAi4DHwM1AxkDAgMcAx0DIQPoAjkDBARNA1EDCwO9AkEDQwMNAwwDKAPxAkQDJwPYAg4DwQJGAw4DVwSkBHAE2QIpA0gDLANJA6cCHQLxAakCGQNrAzMDDAPvAl8DRAMNA0MDYgNGA/ICTwNmA2cDFQMUA4UDTAQ7BBQEYAMmA5ADRQNhAw4DYgNIA3wDfANIA0cDhAOFAxQDqgNoA4UDaAMWA4UDMgAxACcAkQOQAycDmQOYA/wDhAOtA4UDhQOtA6oDZgOrA6wDBwRnA6wDZwOtA4QDaAOqA64DaQOwA1ADhwOyAzEDzwM/AyQD1wN7A0IDDAPbA0MDQgMlA9kD3ANDA90DQwPcA0QD4wMpA+QDYQNFA+UDRwMpA+MD5gOSA+cD5wNiA+gDfANHA/cDpgSVA5QDDgX6A0kDfwamBqUGgQOkA6MDXgPHA8kDQAM/A9IDkAPhA94DRAPcA+AD9gORA2ED5QOSA+YDAQSlA0wDKgQpBJcDnwa6Bs8GrQMGBDAErQMwBKoDqwMxBKwDrAMxBAcErQNnAwYEqgMIBK4DsAMJBDIEsgOHAw0EHwTPAx0E8wPXAyEE2gPbA/QDIgRVBNkD9APcA90DJAQjBOQDJQT2A+UDIwT3A+MDJgTnA+gDlgOmBHIEfQMoBCoE+QMpBCoEMAQGBC8EdwQIBDAENAQNBOwDDgRhBIkD9QORAz8EMQREBAcELwRFBDAEJAAUAAkAVgRvBPUD9gMlBHAEWAQmBOkDWATpA/cDKASWA3IEsAWvBasF3gR1BKcD7QNfBEcEbQQ+BCAEbgTfA/QDVwQmBHEEKASABfkDkgR4BEIEDwRJBF8EYwRiBGQEggRnBE0EmwSDBGgEVATxBGwEbgT0Az4EoQQkBN8DogQ/BHAEJQRXBHAERAckB0EG9wMjBFgEdgSSBEIERQTGBHcElgRmBGUEggRNBJcEVQRvBKAEoARvBFYEogS/BD8EowQkBKEEpARxBKUElwMpBEkDqARABBAFkwTGBEUEkgTHBHgERwTLBK8EmwTRBIMEvQRtBNEDvgRuBD4EigRVBKAEqwNmA04DoARWBL8E1gShBG4EowShBNcEDAWiBKQEOQPoArcC5wT6BOgEHQWzBJcE0AQBBdEECgUJBYoEvwSiBPIE8gSiBAwF8wSlBIsE8wSLBKMEcgTABNgEyALJAj4C7gSzBB0FJgW+BNUEKgUpBV8F+gMPBfsD5AQXBeUE5gTHBDUF/QSuBBkFzwQdBZcE7gQdBR4FCwVEBaAERQXWBL4EKAXzBKMEKAWjBNcEDAWlBCcFewB6AFgAgAVJBQ4F6gQ5BRkFQwVFBSYF8gQMBUYFVgbkBUkFagWPBTQFNQVOBfkEJAVbBSYFCQUKBVwFRgUMBV4FpwRgBfoD4gFkAmMC/wWfBeAF4QUnBUcFpAVlBS0FjgW1BWoFwwVbBUIFoAXhBUcFRwUoBaAFSgWCBcsFpgWDBWUFsgVsBWsFtAW1BYwFjwVqBbYFxwV/BX0F5AWjBacEpAWmBWUFpgXNBYMFzwWsBa0F6wXsBbUFuQVuBe8FxwV9BQEGVQbjBeIFcgSABSgECAZeBqYFXgbNBaYFsgXsBe0F7QXuBbIFdAFzAQACAwagBccFBQbIBeEFXgZDBs0FQwbOBc0F6wUPBuwFDwYQBuwFQQbjBdAGnAZ2BpoGpAUpBggGXQbnBSoGQwYNBs4FCgbpBQsG9AAZARcBgwFpASgBQAYEBj4GXgSRBPcEVgZJBUEGVgZXBuQFYgYMBg0G3AQQBVkEXQahBsoFfgZeBggGXgZjBkMGKwYKBl8GYwZiBkMGYAYLBmEGSgYwBm8GJAcLB0EGXwYKBmAG0wDzABgBZwaABqcGmwZUBncGmAaXBk4GvQZYBlYGKQZbBkIGXgZ+BmMGYAZhBqIGowZhBmIGgQamBmYGqgaFBoYGVgZBBr0G1AajBmIG1AZiBmMGxAbGBn8GsAatBswGjgaTBowGwgZfBtUG2QbqBsMGwwbXBqQG2waJBtwGvQZBBuMG/wPCBHQE6gbsBtcGCQe+BggHwgbVBvsGDwfUBtMG9gb0Bt0Gvwa+BhwH+QbgBvcG0AbiBhsHxwEUAS4BJwcPB9MG1QaiBhAHAgcDBxMHGAcFBwYHKAcQB9QGcQBnAGUAJgceB+gGHgcnB+kGCwcJB0EGCQcIB0EGSgcPBycHEAcoBzEH+AUYBk0GSgc+Bw8HMAcxBz0HPQcxBzUHRAATACsANAcwB0MHpgJXAm8CPQc1B1YHWAc1Bz4HoAHoAekBVwdYBz4HRAdBBlAHUAdBBmAHYAdhB1AHagdnB2sHHwAYACcAWAV5BUIFLQA5ABwAHwAnAC8AGAAyACcAGAAaADIAXAFBAVkBOAAsACYARQdRBzgHJgA6AD0AIAAeADsALwAxAEAAMAA7AEYAPwAvAEAAMgBBAEgAOAA9AEsALQA3AE0ARQA/AFYATgBGAD4AQAAxAFcANwCfAEwAPQBVAFoAPgBNAFsAVgBAAF4ARwBGAF8AWgB7AFgAWgBVAHsAcgBmAHMAZwBxAHQAdQCJAGgAcgCHAIYAcgBzAIcAiQB1AIoAdQB4AIoAgQCCAJUAjQCOAJwAogBOAF0AXgBgAKMAOgFQAXMBfACQAKEAswBbAMYAXwCiAMgAFQcSByAHwwCuAMIAsQCyAO4AtQBbALMAtABWAMcAfQBpAMoAaQB+AMwAuwC6ANIApgDRANAAvACnAPQApgD1ABsB1QD3AKkA1wDaANYA2gAAAa0AWAZXBlYGWQYNB8EG0gDRAPMAqAbHBmgG9wDVAPYA+ACqAPkA/AD7AL0A2gCtAKsAvgD+ANkA5QDoAO0AigFJARQBHAH1ANQAIwEIAQoBLQHuAEkBkgDJADIBOwHzAPIAJwEMAWEB7wBKAUsBFAG0AC4BSgIoAkkCFQYyBksGFQGrAW8BMQHKAIwBTgFPAbMBXAFbAXwBXQFcAXwBYwFkAb8BpwHFAYoBdwF2AZoBogFDAYEBigEUAccBswBLAakBFQEvAasBMAExAckBMQGMAckBrwGPAXEBswFPAdkBlAHfAQMCnwGeAbwB5AF9AZ8BgwGjARMCowXZBGAFSwJ8AmUCJgIlApcBCgLkAZ8BfwGgAekBpQHCARUCwgFqAe0B8AGnAccBqQHIAfEB8gE2AskBbwGrAfMBAgLcASQCBwKcAQYCuAG3ASgCnwG8AQkCCgKfASoC5AEKAuUBoAHlAegBgAHpAQ0CEwKjAREC6gHAARICNALHAS4ByQH0AfIBbwHzAR4COQVUBZUFSQK3AScCKAK3AUkCCAJMAgkCZgIpAp0B5QEsAi0C8AHHATECMwLGATICLgFYAjQCrAJNA6cD9wE4AjkCPwIgAnQCJAIBAkMCAgIkAkQCJQImAngC4AHeAWECYgJKAkkCGwU7BVMFCwIKAisC6AEtAk8C6QHoAU8CTgIMAlACTwJnAukBPwH9AAEBUwIRAlECHQKLAfEBHgLzAVkCBALeAUQCYQJ6AkkClAJKAmICKgJNAn4CfwIqAn4CUgIQAmkCEAISAmkCWAKqATYCNgIwAckBvAD0APYAWwI6AnICQwJ2Ao0CYAIEArICSAJ7AnkCYQJgAnoCZgKXAmQCZgKBApcCTgKDAoAC0wKaAk8CUgBRAEkAaAJRAmcCaQISAoUCpQKmAm8C3ALzATUCpwC7ANIAeALOAv8CeAJ5As4CSgKUApUCZAKWArUCZAKXApYCQQUhBQQFaAJnApoCmwJSAoQCUwJoApwCagKdAp4CqALxAYgCWgJZAqoCWgKqAqsCiwJzAq0CWQXwBNQEewLlAnkClAJ6ArQCewK1AuUCgALpAoECaAKaAtQCvAKFAr0CqQLxAagCxAKqAtwCigJcAsUCeQLlAs4CtgKUArQCtQKWAucCfAKVAgMDmQLqAusCgAKDAtIC1AKaAtMCaALUAtUCaQK8ArsCNALaAvUCNAJYAtoCHQLDAjUC4wLNAhcDkwLjAuQCtALkAuYClgIEA+cCfAIDA7cClgI6AwQDBgO5As8CgALSAukC2gJYAvYCQARZBBAFxQKrAhED5QLnAhkDtgIBAwID5wIEAx8DzwKYAgUD6QJaA9ACugIHA+oC0wKCAggDmwLtAuwCCQPUAggDnALVAgoD9QLaAg8DwwIdAqkCwgT/A3MEqwKqAhEDEgP4AhED3wL4Ai0DLQMuA98C/AL7AjADGAPkAgADAQMaAxwDAgMBAxwDHQMDAwIDlgCVAJMA6QLSAnUD0gLsAiMD7ALtAncD7QK7AtYCCgPVAiQD1wJCA74CEgODA/gCMQP+AlID/wIzA1ID9AT7Aw8F5gIYAzQDLwYTBvMFIAMeAzgDIgMFAyEDPAMHAzsDdAPrAlsDPQPpAnUDdwPtAj4DPwMKAyQDCgM/A0ADgQOjA/cCdAQBBKEDxALcAhADxAIQAxEDEwPeAqcDTgMtA4MDLgMtA04DMAP6AmgD+QJRA00DFwP8AlADGQM1A2sDHAMbAzYDHQM2A1YDWAM5AzgDIQM5A1kDcwM6A1oDSwOfA/YCWwSlAwEEAwQCBEEEFwNQA2oDGAOGA2wDVAMbA1MDbQM2A1QDNgNtA1UDjQO+AzcDPQPCA1oDeQM+A3oDVQQhBNkDfgMPA38D7gbHBqgGAANqA4YDMQMyA4gDVQNtA4sDVQOLA4wDXgNcA8cDkwMPA34DqQJKA50DYwOeA38DYwOfA54DnwNLA4ADoQPbAqADoQMBBBADgwNlA6gDrwNoA64DigNTAxsDagOzA7QDtgOGA7QDbAO3A4kDuAM1A7kDbgO+A7sDbwOMA78DcAO/A8ADcwPCA8EDwgM9A8UDygMaBHYDXgPJA8sDzAN4A8sDJAPNA84DJAPOA88DeQN6A9AD2AC9AKwAegNBA9MDQAPSA9UDXwPWA9gDQgPZA9cDDAPYA9sDxwT4BDUF5AMoA+ID6gNZBKMDmgJnAk8CpAOCA+sDggOnA+sDqANlAwIEDAS3A7YDawO4A+0DSAS8A7oD9QAcATsBiwO9A+4DjQPBAxIEFgTGA8QDHwHaANcA0AN6Ax4EegPTAx4EewPXA9MD5QDhAOMASgOcA/0DLQRABJ8D/wN0BKED6wMuBKQDpgOlAwIE7AW2BbUFrwMIBAkEBASyAwsEDAS0AwoEsgMNBAsEtwMMBA4E7QO4Aw8EvANIBDYE7gO9AxAEEgRLBL4DOQS/AxMEEgTBAzoEUQRQBMID8gNpBMMDwgPFA1EExQPIAxcEygMbBBoEHATLAxkEygPQAxsE0wPzA2wE2AMgBD4EJwT4AysEKwR/A/4DnQMsBHMESAImAgcCBATeBKcDcABjAGUAYQSKA4kDEwTvAzcEOQQTBDgEGwTQAz0ECQQIBEYEMgQJBEYEDgQ1BGAEEQRLBEkEWQBYAHoAEgQ6BEsEPAQUBE8EGgRqBMgDGwSHBBoEUgQcBBkEHARSBB0EHgRTBD0EHgRsBFME8wNUBGwE8wMhBFQEQAQtBFkE6gNaBFkE6gMuBFoE3APfA+ADMgRGBHoENQQMBDMEMwc4ByUHYgRjBGEEDwQRBEkESwQ6BJgETgRnBGgEFgSEBBgEFwTIA2oEawQZBBgEUgQZBGsEbQQgBNEDIgRvBFUELARKA/0DLgRcBFoEdQRcBKcDXQSQBEIEyAKMAq8CfASRBAsEYAR/BIAESQRLBIEEgQRLBJgEgwRPBE4EUQSFBFAEXAOZAusCFwRqBJ0EawQYBLYEwwLbAjUCPQS6BIgEPQRTBLoEJwQrBIwEjAQrBI0EVgIwAsMBQQRbBI8EqgSrBHkEUQP5AsYCfQQ0BH4ENQSwBH8EgAR/BJQElwRmBJYEmgSbBJkEhQS1BFAEPANbA+sCGASGBLYEuAQdBFIE2ATABIwEWgTcBFkEWgTdBNwEWgR1BN0EjwSpBJAEegSrBMkErAR7BMkEEgcVB/IGfgRHBK8EMwStBLAEywRfBLEEfwTMBJQEtASZBLMEmwTQBNEEtwRrBJ4EUwS8BLoEUwTxBLwEvgQ+BG0E0QWxBbAF/AP7A/0D3QR1BMUExQR1BN4EkgR2BOAEkQR8BOIElgSyBM0EtQTtBJgEnQSHBNQEuQQjBYgEuARSBLcEvQSJBLsE1QRtBL0EjATBBNgEcwQsBNoE9wI2AnACwwR0BPUE8wHcAlkCqQTEBBIFxQTeBPcEyQTIBPsErATJBPwEygStBKwEygTrBLAEywSxBOwEOgAuAD8AtASzBO4E7wTQBLQE0wQCBYUEnQTUBPAEBgW5BLwE8QHIATMCLAT9A/QE3QT2BNwE3QTFBPYEEwHpAOsA6QSuBP0E/gSsBPwEnATSBIYEtgSGBCAFuQQGBSMFuwS4BAUFvAQIBQYFvQS7BAcF8QSfBAgFVAJrAtcCKwUNBcEEyAAVAckA/AT7BFEF/gT8BBoFGwXNBAAF7wS0BO4E0QQBBT8FhgQDBSAFngS2BEEFBwVCBb0EJgXVBCQF0gHRAbABYwWBBdoEEAUsBaUFFgXpBDcFOgVTBesE/wTsBDwF7wTuBB4FAgXTBEAFIwUGBSIFnQJqAhECLAX2BEoFNAUzBWgFVQUdBT0FHgUdBVUF8ARZBUAFBwUFBVgFCAUJBSUFCgVEBVwFKAXXBH8FXwUpBSsFwQRiBSsFMgWFBYcFMwWHBYoF+ASPBZAFTAU3BW8FbwX9BHAFOQX/BFQFPQUbBXMFHgVVBXQFVgUeBXQFVwVABZ0FQAV3BZ0FIgVaBXoFBwVYBUIFCQVcBXsF2gT0BGMFZAUQBSgGGwVxBZcFcwUbBZcFPwVWBXUFAwUfBZsFnAUgBZsFRgVeBaEFXwUrBUgFgQVjBScGbwVwBboFdAWYBb4F2AWbBXUFnQV3BcEFxAVbBd8FqARkBWIF0wWTBZUF2gXbBdgFoAF+AeQB+gV2BdsFeAXABfsF/AV4BfsFBwajBeQF5QWjBQcGWQbmBaMF4AXFBQAGAQbfBTsGAgY8BjoG7wW6BfIF+gXbBdoFWQajBeUFJAYDBj0GKQYnBlsGWAblBVcGswDGAO8AYgVkBaAGWwYnBuYFKgVIBeIFBgZhBVUGWgZiBaAGggbFBmUGHAHUAKoAgwZrBoYGQAI/AnQCagZtBoUGZwNmA6wDiwGrAS8BAgW1BIUE5gVZBlsGcgVUBTwFKwZfBsIGqgaHBqsGiQbbBo4GrgbLBo8GSQZpBoQGkAatBrAGlwaYBrMGWAa9Br4GWQblBb8GyAbwBqkGxgbuBqgGzAatBtsGfAZ9BrwGIwcEB/QG5QVYBr8GDQdZBr8GoAahBuUGoQZcBucGfgZCBugG2QbFBtgGvAbRBuIGfQZaBuQGWgbABuQGoAblBsAG6AZCBuYG0wZ+BukG1gbYBusG8QbvBsgGygYDB/EG5gbBBvoG/QbtBvAGmQCEAG4AAgfxBgMHCgcbB9EGCwe+BgkH0QZ9BgwHfQbkBgwHEwcDBxQH9QYVBxYHFwcjB/QGLAf6Br8G5gb6Bh0H5QbnBi8H6AbmBiYHBAcjByEHGwcKBykHJQe/BhwHWwBdAE4A5AbABi0H5wYOBy8HKQcKBysHDAfkBi0HwAYvBy4HMwccByoHHAczByUH+gYsBx0HJgcdBzoHEgNlA4MDQgcmBzoHMgcrBz8HLAclBzkHLgc7B0EHMgc/BzcHPwdAB0EHQQc7B1QHOAdRB00HRgc/B1IHQQdUB1MHWwdNB1EHUwdcB2YHaQdlB2MHBAACAAAADgAgACgABgADAAQABAAFAAcACAAjAAAAAQAJAAoADAABAAoAZgdkB1oHBwANAA4ABwAOABIADwAGABEAEQAGABAAHQATAAsAFgAdAAsADAAKABUAGAAfAA8AGAAPABEAEgAOABkAGgAYABEAEAASACEAHAAVABQAowOiA4ADDQAeACAAOAArACwADgAoABkAIQAZACkAGQAoACkAJQNgA9kDMQAvACcATgc8BzQHGwAiADYAmgObA/QCRQA6AD8AKQAzAEIASAAxADIAMwBHAEIAUABBAEkAZQBjAGQAZgBwAGUAXwRJBLEEfQBgAFcAaQBXAEgAawBQAFEAZABuAIQAeQCOAI0AZwB0AHcABQcZBxcHdgB3AHkAfgBpAEgA/Ab9Bv8GggCBAG0AbwCZAG4A8gFwAjYCcQCaAIgAiQCHAHMAdACIAIsA7AbqBtYGeQCLAJ0AYgBhAJIAwACIAK0AgwCWAKgAhQCDAKgAmQCqAJcAqwCtAJoAiwCIAK4AiwCuAJ4AqACWAKcAqgDUAJgA8gb1BtsGvwDbAL4AvwCbAJwArwC/AJwA0AC4AKYAFAROBE8EqwCpANYAvQCqAKwAvgCsAL8ArwDcAL8AwQDcAK8AwwDCAMEAxADgAOQAfgbTBmMGqwasBsoG5wDgAMQABgEEAeQA4AAFAQYB5AAEAd8AOgc5B0cH4AAGAeQA4gAFAeAACwEIAeIA+gD7APkACwHiAOcA6wDnAMQA6ADlAOYA6QALAecAxADlAOoAtwa6BrsGOwEYAfMAGAFRATkB/QD8ANkA/gD9ANkA/gbxBgAHIAE/AQEBAQH9AP4AvANTA7oDAgEAAQQB8gbcBtoG/wAHAQQBtAXRBQ4GngacBrYG4QAHAQkB4wDhAAkB4wAJAQwB8AXuBS0G5gDjAAwBSQXkBacEUQdFB1AHEQHpABIBQAT+A58DeQafBrgGLAHsAO0ALAHtACoBMAGqAccAGAE4ARkBRAczByQHxwMZBMkDHwE8AT0BHAH7AD8B/wAfAT0BQAE/ASAB/wA9ASEBIwFAASABCQEiAUIBJAEKASUBJQEKAQ0BNgZQBpoGDgEnASgBKQFFAREBKQERARIBEwEsASsBTAHMADMBFgHxADUBOQE3ATgBFwE4ATYBNgE6ARoBKAFDAWUBGgE6AVIBUwFRATsBGgFSATwBhgCHAKwAQAFYAT8BWgF7AUABIQE9AUEBJwFhAUMBRAFjASYBXQFCASIBZgFEASYBRQFmAQ8BEAEoAWkBdwZUBjoGKgEQAUYBKQESAUcBRwESASsBLAEqAUgBbQEsAUgBTwFOATcBUQF1ATkBOgF2AVIBmQGWAVQBVQGZAVQBUgF3AVYBQQE+AVcBpwJJA5gDQQF5AVkBTwYZBhcGcAZyBk8GXwF9AX4BXgFaASQBXgEkASUBaAFnAUUBbgZMBjEGPQYDBgEGSAFGAYgBbAErAW0BcQEWAXIBcgE1AU0BtQFPAXUBdAE6AXMBLQbuBe0FlgFRAVMBMAYUBvIFVQGcAQcChQJUAr4CVwF4AXkBGAb4Bb0FfAFbAZ4BXQF8AX0B4QF6AXgBXwF+AX8BYgFgAYABYgGAAYEBpgKVA5YDRAGkAWQBQwGiAWUBdQY3BiAGcQFyAZABlAHdAXUBkwG2AZUB8QXwBS8GlwGWAZkB9gXUBfMFuAHhAbcBWQG7AZ4BWQGeAVsBugFaAZ0BfgF9AeQBvQFeAaEBZQGjAYMBwAGkAaUBawGEAesBhwGIAcMBiAFrAcMBpgGGAWwBbAGHAaYBqAXQBekFsAGvAZABkAFyAbEB2QHaAbMBkwF0AbQBtgG0AdwBmwGYAQUClwFVAQcC9gXVBZQFdQJzAosCVQFUAT8BvgGhAb8B6gG+AYIBwAHqAaQB9AHJAawB0AHNAa8B0AGvAbAB0AGwAdEBrwWsBaoF0wGxAc8B+QHQAdEB0wHPAdQB1gHTAdUB1gHYAdMBsAWxBa4F2AHXAfkBtAEAAv4BtAH+AdsB0QW0BbEFbgW5BY0FtgHcAQIClQG2AQICRgIDAt8BmAGVAeAB5QUHBlcG4gGcAXsBuwG5AQgCvAG7AQgC5wHmAb0B6gEOAr4BogEPAqMBFALAAaUBFQIUAqUB7AEVAsIBlgFTAVQBwwHrARkC7gGmARwC9QHLAY0B9QGNAc0B9gH1Ac0B9gHNAdABzwH3AfoB+AH2AdABzwH6AfsBiQWMBYsF0QHYAfkB/AH5AdcB1QEiAv8BAAL9ASMCPwJAArIB2wH+AQEC2wEBAiQC3AHbASQCUAWRBVIF4AGVAd4BEAIOAuoBowEPAhECFAISAsABFgIuAi8CGALsAe0BGgLtAe4ByAHGATMCNwL0AcsBMAWCBfYEzgE4AvcBggZlBkoGRQEPAREB/wEiAj8CIQL8AQMCxgN0A8QDEgIQAuoBGAIVAuwBGwIaAu4BzAFaAjgCOgL1AfYB9wE5AjsCPAJeAh8CIwJBAj4CAQJCAkMCYQLeAUcCJwJhAkkCgQLmAU4CLgIRAmoCVAISAhQCkAJEAo8CUAXIBBgFXgI8AkUCBAJEAl8C/QRvBTcFRwJgAmECOAJaAlwCOQJcAl0CFQUTBTIFjgJeApECcgJxAlsC4wTlBJIEjwKNArEC0AKXAoECpgIxAlcCjQJ2AuECsgJfAuICrgKOApECrgKRArMCkwLkAnoCvQKFAr4CcQNZA1gDyQKwAuECsQLLAswCzALiArECuwLtAoQCWwSOBMMErwKLAuAC/gKzAv8C5gIBA7QCGgMbAxwDHgMdA1YDNgNVA1YDOANXA3ADTgQUBDsEjwPDAzwDcQNwA44DcgNxA44DPANyA48DUwOKA7oDwAPxA44DugOKA0gE2QT0BA8F8QM5BBQE8QMUBDwE8gM8BGkEOQQ4BEwEkwT6BOcEdQJ0Aj0CSgQ3BGMESgRkBGUEYgRhBIAExARbBMMEqwRGBHkEfgSuBH0EAQO2ArQC3gECAkQCkwR4BOYEqgTnBOgEyATJBOgEEANMAxEDjgKuAsYC4QLKAssCyQT7BPwE6QThBOIErgTpBOIEkgDNAM8ArQJzAl0CEQXFBPcElwXVBdYF6AT6BBgFAgXtBLUEEgUuBS8FEwUSBTEFPgVXBZoF6QQWBeEETwVQBRgFUABJAFEANwVMBRYF+wRQBVEFhAQVBGkEOgUaBTgFLwUuBYMFZgUwBRQFMgUxBYUFAAcRBxIHNQX4BGsFNgVOBW0FOAVSBToFUwU6BZQFQAVXBQIFJAVCBVsFewUlBQkFDwVgBdkEggVKBfYExgL5AnIChQUvBakFIAIiAvsBIQL4AfkBagWLBY4FbgVpBU0FRgI8AiECwgVaBSUFfAVcBUQFoQVdBUYFzAWCBTAFhAXMBTAFhAUwBWYFhgWEBWYFhwWFBa0FhgVmBWcFigWHBa0FKQdBBhsHjQWwBYgFjQWIBWkFjgWLBYwFawWQBbIFagW1BbYFbQVsBbMFTwVtBbMFTwWzBbgFUQVQBVIFUgXxBZIFwgV6BVoFQgV5BZ4FnwUlBXsFQwVbBcQFfgV8BUQFoQV+BV0FywWlBUoFqAWEBYYFqgWoBYYFqwWqBYYFWQQtBAAErQWsBa4FqwWGBYgFiQWtBa4FjAWuBbEFrwWwBa4FCQWfBIoEsAWrBYgFbAWyBbcFswVsBbcFtQHdAdgByAGpAcYBkQW4BdIFkQXSBfEFugVuBW8FkgXxBdQFlQVUBbwFcgW9BfgFmAXWBdcFmAXXBb4FmgVXBZ0FwQV6BcIFngV5BfwF4AWfBXsF4AV7BVwFxQVcBXwFFwLrAYQBfwXHBaAFXgXIBaEF7wHFAacB0AWoBaoFrAXqBdAF6wW1BbQFtwXuBfAFuAW3BdIFuwXUBfYFvAUVBpUFbQCXAJgA9wXVBfUFvQFmAp0B3QXcBcEF/gXBBcIF/wXCBZ8F0AXqBekFEQa5Be8F8QXSBfAFYgSVBGQE9AXyBdMFSAGIAYcBHgYbBhwG+QXXBRcGGQb5BRcGHQYYBtkF2AUbBtoF3AUdBpoF3gWeBTkGIwb/BeAFxwUBBgMGoAUkBgUGoAUDBiQGJQYEBsgFyAUFBiUG6gULBukFDQYMBuoFEQYOBtEFEAYtBu0FdwKRAkUCFAYSBvIF9AUwBvIFFQbTBZUFmgF4AVcBNAb1BRYG5gR4BMcE+QUZBhoGGwYaBhwGUAYcBnIG+gXaBR4GwAUfBiEG+wXABSEG/AX7BVIG/gX/Bf0FOQb8BVIGIgY4Bv8FLAYPBg4GLgYRBhIGRwYvBi0G1AH7ASICMAb0BRUGMQYTBkcGFgZMBjMGmwF4AZoBFwY0BjMGcAZPBjMG+wD6AL0AEgZIBi4GNQYYBh0GNwY1Bh0GOgYjBgAGagFoAUUBlgaMBpMGJAY9Bj8GJgY+BiUGCgYrBgkGDAZhBgsGRQYsBi4GRAZFBkYGZAYtBkQGUwZSBnYGRwYtBmQGSAYSBkoGSQZHBmQGVAE7ARwBSwYyBk0GMgb4BU0GMwZuBnAGUgY2BnYGUQYgBjgGbQaGBoUGUQY4BiIGVAYiBjoGOwZTBp4GPAZ3BjoGPQaeBnoGQAZ4BjwGPgZ4BkAGPwZ6BnsGPwZ7BiYGoAZkBSgGZwZFBkgGigMbA4kDyAZvBmoGbgZJBmwGSwZxBpEGbgZsBowGcQZLBk0GcAZuBowGcQZNBk4GUAZyBnMGNwZ0BjUGdQZ0BjcGdgY2BpoGUwZ2BpwGWQCfAFMAeAZ3BjwGPgZ7BnkGjQbLBqwGiAaHBooGiAaKBosGAAEfAf8AigZLBpEGiwaKBpEG3QADAQEBkwaOBpAGBgEDAQIBlQaWBpMGBwHfAAQBBQEIASMBcwaWBrQGcwa0BpkGmgZzBpkGCAELAQ0BmgaZBrYGDgHmAAwBEAHoAOYAeAadBncGKgHtAOgA9gJYAjYCuwafBnsGega7BnsGFwWPBfgEbgGhAJAAtQayBrMGsQaTBpQGkQaXBpQGlQaTBrEGBQEBAQYBsQaUBrIGsgaXBrMGswaYBpsG9QbMBtsGtQazBpsGzwa1BrgGtga3BrkGtQabBp0Guga3Bs8GzQGNAY8B7ADrAMQAxQbZBqUG1QCpAKgAyQbaBtwGygbIBqoGywbKBqwGywauBs0GzQauBq8GrwawBs4GsQayBs8GxgbsBu4GTQVpBYgF3AbyBtsG7AbrBvwG3wbdBssG3wbLBs0GfgboBukG+AYaBwcH7gbsBv8G7gb/BgEHqgCYAJcANwBMAE0A3gb1BvcG4QbeBvcGHwfSBsIG0gPPAx8E/Qb8Bu0GnwCPALEA/gbvBvEG9QbyBhUHBAfzBvQG9wb1BhYHFwciByMH+Qb3BhoHDgfnBlwGHwcOB9IGMQf7BhAHEgf9Bv4GNgdBBjIHGQcWByIHGQciBxcHGgcZBxgHEgcRByAHEQcTByAHZwBoAGYAHgcmB0IHMQcwB/sGNAc8Bx8HXQdHB1sHQQdABy4HHgdCB0oHMAAoACAATgc7BzwHTwdOBzQHNQdYB1YHSgdVB1cHSgdIB1UHYQdRB1AHFQAKABQARwdNB1sHaAdjB2IHVQdIB10HWgdMB0YHWgdGB1IHUQdhB2UHXAdUB08HXgdcB08HVQddB18HXgdPB0kHVwdfB2cHYAdLB2IHYQdgB2MHYQdjB2UHeQTGBOcEXQdbB2sHXwddB2sHXgdqB1wHZwdqB14HYgdkB2gHRABTAJ8AaAdmB2oHawdpB2gHCAATACMASwdZB2IHCwATAAgAIgAQACEAUwBEACsAHQAsABMAxAbXBuwGQActBy4HMwAoADAANABBACoAIwBEACQAUgA2ADUAjQB2AHkARACfACQATwApAEIAKAc1BzEHjACcAJsAagBPAGIAUAB+AEgA+wbVBhAHbABSAEoA9QFbAjcC8wUTBhYGgAB/AFEAgABRAGwAbQBkAIQA8AHvAacBrACqAJkAnACMAI0AegCxAI8AnQCcAI4AWgFeAZ0BrACJAJsAngCvALAA4wSSBOAEtwBrAH8A2QbWBuoGrACbAL8AwgCuAMAAwQACAQMBsQDuAMUAzwBsAGoAuQC4ANAAugC5ANAAiQFuAZ8AowAwAccA8QB/AIAA2QD8ANgA/gC+ANsAAAECAd4AHgH5AB0BGwE7AfIAHgEdAfgADQJRAg8C7gAtAcUAOQAVABwAzgA1AfEAbQErASwBKQSABQ4FTQHOADQBTAGMAcsAOgE2AVABpAGCAWQBhgGFAUcBhgErAWwBxQFJAYoBCQbnBcsFMwGNAUwBcQGPATMBbwQiBPUD2wM+BPQDbgEqA6gBbgGoATwApAHqAYIBfgXGBQIGhgHuAYUBxAGHAcMBrAHJAYwBjQHLAawBhAWoBegFzgGRAa4BFgKEAcEB7gHtAYUBaAUzBYoFrgR+BBkFBQKYAeABCAK5AeMBHAKmAcQBVgNVA28DKQJkAuIBLwIXAhYCxAFuAhwCsQNQA7ADOAKuAcwBIQI8Ah8CJQJ4AncC7QFsAhgCVQIXAi8CVQIZAhcCjwXkBDQFKAV/BaAF7wbwBsgGwgKmAqUCHwJeAsYCKwIqAn8CVQKGAhkCGwKhAhoCbgKiAhwCjgLGAl4CTAJLAmUCfQXEBQEGOQMgAzgDoQJsAhoChwJuAjAChwIwAlYCygL6AssCSQZkBmkG2gH/AT8CdgI+AskCfwJ+ArkCoAJVAp8CGwNUAzYD0wW6BXAFkAKPArECvwLXAmsCwAK/AmwCoQLAAmwCpALBAqICpAJuAocCxwSSBOUEfgKYArkCpQLzAsICIQVBBXYFkwTmBPkE6AK4ArcCvgLuAr0C7wKgAp4CDQOGAqAC8QJtAoYCSAPyAqQCsAJPA+ECBwO6AtECBQO4AugCowIpA9kCQAOdAgoDvwRWBD8EwQIOA9gCSAOkAtkCFQPhAhQD+gLKAhYDzAL6AvsC5QIZAzMDIQMFA+gCzwIFAwYD8QRTBGwEpwIrAywD8gJGA8ECsAIvA08DTgMvAy4DTQRmBJcE1ACmAJgAJQNCA9cCRAPxAg0DIwSLBFgElwNJAyoDpwKYA/QC+gIWA2gDTARmBE0EiAIyAqcCYQMnAw4DYgPyAkgDPACoAUoBgwMtA/gCxgGoATICTwMvA2YDFQOFAxYDMwNrAzIDJwOQA/ACkgNFA0YDYgOSA0YD8wIPA8ICKgQqA30DKgPvAaYCKAR9A5YDCASqAzAEMQNSAzIDkQMnA2EDwgIPA5QDiQHvASoDfQMqA6YCKgMqBJcDmALPArkCRAPiAygDiAKnAvQC2wWbBdgFaQOvA7AD7AO1A2sDjwNyA44DTAGNAawB1QPUA0ADKgAaABsA3gPZA2ADkAPeA2ADfAPoA2IDkQPhA5ADIwTjA+QDkgPlA0UD5wOSA2IDcALyATcC1wPzA9MDpwT6Aw4FPwdGBzcHdgMjA+wC9gNhA+UD9wNHA+MD6QN8A/cDkwMrBJQDlgOVA6YESQP6A/sDAASiA6MD/AOYA0kD4gPfAyQEmwOaA/wDsAOvAwkE8QM8BPID0QPSAx8E0QPUA9UD2wPaA0MDIgTZA94DIgTeA/UDQwQFBEIE9QPhA5EDcwT/A6ADJQTlA+YDJgTmA+cDJgToA+kDKwT4A5QD+QMqBCgEPwH7AP0AiAO1Aw0E9gM/BJEDlAP4A6YE9ASjBWMFKgXjBaIFMQRDBEQEdwQwBEUE7APtA0cEVgT1Az8EVwQlBOYDVwTmAyYECAR3BHkEOwRMBE0EJgPwApADcAQ/BPYDWARxBCYESQMsAysDwwNbAzwDowQjBCQEWQQABKMDigSfBCEEigQhBFUEbgShBN8DqgLEAhEDLwSTBEUEdwTGBHkE+gIwA/sCRwRfBMsEggSZBGcE0gM/A88DcwI9AjsCqgR5BOcEpARXBHEELwREBJME0gSDBNEEggSzBJkEKQVyBA0FiQS9BNEDqQGLAfAAogRwBKQEiwSlBFgE+AMnBMAEJAcqBwsHKQQOBUkDlwSzBIIE8QRUBJ8E1QS+BG0EvgTWBG4E1gTXBKEEpQRxBFgE+APABKYEfABMAFQArQCIAJoA3gReBPcEowOAA/cC6AQYBcgECgWKBKAECwWgBL8ECwW/BPIEDAWkBKUE8wQnBaUEOABLAEMAjALIAkEC5gQ1BfkE0ATvBAEFJgVFBb4EFgVLBZEEjgPxA48DGAJsAr8CRQV/BdYEXQULBfIERwUnBfMEKAVHBfME4wUqBeIFWAV4BXkFSwUUBZEEAQVWBT8FhgJtAhkCXQXyBEYFXgUMBScFSAUqBV8FgwWnBS8FSwVMBU0F/QQZBXAFfgULBV0FQwV9BUUFfQV/BUUFhQZrBmoGfwXXBNYEwARyBKYEcAUZBZMFcgUcBZkFxAV9BUMFXgUnBeEFlQOmAsICgAWiBUkF2gHZAdUBkwXTBXAFkgXUBbsFcwXWBZgF4QXIBV4F5wWlBcsFywWCBcwFMgYVBvgFpwXPBakF3wUBBsQFxgV+BaEFgAUqBaIF/gXCBf8FxQV+BQIGxgWhBQQGoAUFBuEF4gVIBQYGDgVJBacERAdFBzMHCQbMBQoGCgboBekF6wW0BQ4GAQAEAAAApAFnAaUBTAdBBjYHKgbnBQkGEAZEBi0G/wU4Bv0FQAbGBQQGJQY+BgQGQwZiBg0GgQCWAIMAMwG2ALcAYQYMBmIGewY+BiYGZgZKBoEGgwZqBmsGkAavBpIGoAYoBqEGowaiBmEGqwaHBogGjQasBosGrQaQBo4G4QbNBs4GAQH+ANsA0wbUBmMGpQbZBsMGpQbDBqQGQQZLB2AHogbVBmAGxwFXAjECywbdBsoGzAbeBrAG3wb5BvgG0Aa8BuIG8wYDB8oG3Qb0BsoGBwcYBwYHsACdAIsAhgCsAJkABwcGB98G4wVVBnwGEAeiBqMG1AYQB6MGAAcSB/4GRQA9ADoA6QYnB9MGHwfCBvsGRAFmAaQBDwcoB9QGMgdBBikHHgdKBycHvALWArsCPgc1BygHmAOZA/QCOgdIB0IHQwcwBz0HSwdBBkwHTAc3B0YHVwdnB1gHSwdMB1kHKwBDAFMAWQdMB1oHBQABAAwAFwADAA8ADQAVAB4AHQAWACYALgAXAB8AOQAeABUAgwbIBmoGOgAmAC4ALgAfAC8AOAAmAD0AHgA5ADsAPwAuAC8ATQA5AC0AMwAwAEcAHAcLByoHTQA+ADkAcABmAHIALAc5Bx0HRwAwAEYASwA9AFoAVQBFAFwAVgA/AEAAWABLAFoAFgVMBUsF1gHZAbUBPgBbAE4AXABFAFYAYABAAFcAegaeBrkGXwBGAE4AXgBAAGAAYQBHAF8ATAB8AE0AcwBmAGgAGwfiBtEGAwHdANwApQCVAJgAewBVAJEAkQBVAFwAcAByAIYAiAB0AHEA8QYCBwAHXwBOAKIA4AbhBvcGlwCEAJkAbwCGAJkAsQB6AHsAkQBcALQAtABcAFYAxwBWAF4AYQBfAMkAagBiAJIAkwCVAKUAxgaABn8GLAILAisC9QLzAqUCewCRALEAfQbRBrwGQgUkBb0EXQBbALUAxwBeAKMAowBgAH0AkgBhAMkAuAClAKYAxgB8AKEApwGKAccB8AbFBqkG1QCoALwAwACtAN4AWgZ8BmEFtQDwAMgAogC1AMgAWwbmBkIGzAB+ALYAqgC9APkA2gbJBmkGMAGjADEBvQDYAPwARAUKBaAE2wC/AN0AkgavBq4GAgHCAN4ABQHiAAgBsgAUAe4ATALjAUsCtADHAC4B8gCmABsBHAGqAB0B+AD6AB4BbAZJBoQGHQH5APsAMAZLBm8GSwGzAO8AvwDcAN0ALgHHAKoByADwAC8BoQYoBsoFFQHIAC8BtQCzAKkBiAFGAWsBtQCpAfAAlAGWAd8BfwF+AaABnwRUBCEEqQFLAUoB5gVjBaMFpQFoAcIBhAFpAcEBWAIuAaoBlwEHAiYC5QGgAeQBxQMXBFEEdgWcBdsFDQKBAYABogGBAQ0CKwXJBUgF8ACLAS8BRgLfASUCCQK8AQgCkAR2BEIE5wG+AQwCFgLBAS4CGwM0A2wDOgIfAsYCSgK4ASgC4wG4AUoCIwJCAv4BKwIKAioCLALlAQsC6AHlAS0CGwLuARwCKQUNBSsFYgVhBSsFOwL6AfcBPQIgAvsBQQL9AUAClQJLAkoCPAJGAkUCRgIlAncCSAIGAnsCSwLjAUoCTQIJAkwCKgIJAk0C5gHnAU4CTgLnAQwCUgIOAhACQQaiBeMFVAIUAhUC8gH0ATcCdAIgAj0CHQXPBD0FTQJMAmUCgwJOAlACUwJRAmgChQISAlQCawIVAhgCVgIZAm0CxwE0AlcCNQKrAR0CEAXcBCwFXgJFApECUwU7BesEewJjArUCugIsAisCfgJNAn0CgQJOAoAChAJSAmkCUwKdAhECDQXYBMEEiQJwAjcCsgIEAl8CkgJgArICOQA+ADsAfgJ9ApgC0QIrAn8CmQItAiwC0wJPAoICwALYAicDnwJqAp4C9wDWAKkAugEpAuIB9gQsBdwEiQI3AnEC4ATfBBMFkQJ3ArMCkgKyAs0CPwUfBQMFyQSqBOgELAK6ApkCggItApkCuwKEAmkCnAJoAtUCvAJpAoUCnQJTApwCnwQJBQgFnwIvAi4C9QJvAjQCLAT0BNoE3QL3AnAC3AKqAlkCBQMiAwYDxQJcAqsCcQJyAqwC4gJfApACzQKyAuICkwLNAuMC6wTMBLAE5QK1AucC0AI6A5cCmAJ9ArgC0ASaBLQESwBYAFkA0gKDApsCuQS6BLwEbwL1AqUC9AKoAogCiQJxAt4CcQKsAt4CkASpBN8E/QKzAv4CxgKuAv0ClQSyBJYEAwOVArYC7QTOBJgE0gKbAuwCIwXUBIgE1QLUAgkDnQKcAgoDngKdAu8CwAQnBIwEqACnALwA3QJwAokC3QKJAt4C+ALfAsUC/ALiAvsC/AIXA+ICewR6BMkE/wLOAjMDAAPkAuMCegJiAkkCgwTSBJwEmAK4AgUDBgPRArkC1ALTAggDCwPWArwCCwO8Ar0CoALvAgwD8wL1Ag8DKwT+A40EkQC0ALIAWwSpBI8E3gU5BlMG/QJRA8YC/gL/AlIDGAPmAuQCGgMBA+YCagPjAhcDtwIDAyADmwRoBJkEtQSYBFAE6wLqAgcDXAOCApkC1QIJAyQDqQKoAkoDZAPdAhMD3gKsAqcD7wHwATECRAR4BJME4gKQArECMQP9Av4CTAMSAxEDNAMaA+YCHwMEAzcDBAM6AzcDBwMiA1kDPQNaA+kCdANcA+sCdQPSAiMDCAOCAlwDdwN2A+wCPgPtAtYCPgPWAgsD9gL3AksDgQP3At0CgQPdAmQDLwQHBEQEUAP8AjADGAMAA4YDGwNsA4kDYwQ2BGEENQMfA24DNwM6A3MDWQMiAyEDCgYLBmAGdQMjA10DCANcA14DCQMIA14D7wJAA18DYAMlAyYDnQOgA8MCaQMwA2gDUAMwA2kDbAM0AxgDbgMfAzcDSgQ4BBMEjQM3A3MDWQNxAzsDdgNdAyMDhwRqBBoECQNeA3gDeAMkAwkDegM+AwsDegMLA0EDewNBA+4CewPuAkIDmwUfBXUFDwNjA38DnQPDAqkCnAP0ApsDggOkA2QDLgTrA6cDYARhBA4EYQRIBIoDbwNVA4wDcANXA28DdwM+A3kDqANOA4MDSgOoApwDWAa+Br8GEAPcAqEDEAMBBEwDLgTqA6QDpgNlA0wDpwNkAxMDqQOrA04DsQNqA1ADrwNpA2gDuwM1A24DsgMEBFEDhgNqA7QDsgNRAzEDtwNsA4YDawM1A7gDvANtA1QDvANUA1MDWwPEA3QDiwNtA70DSwQRBL4DcANvA78DjQNzA8EDUAQ6BMIDaQQVBMMDxgNcA3QDGQU5BZMFzQN4A8wDxQN1A10DXQN2A8gDygN2A3cDeANeA8sDygN3A3kD1ANfA0ADogMABJ8D0wNBA3sD2AMMA18DgAOiA58D7gW3BbIF7wOLA+4DpgNMA6UDAgRlA6YDMgSxA7ADlAC4ALkAlAaTBpAG7ANrA+0DGgTIA3YDvgONAxIEvwOMA+8D8APAA78D/AOcA5sDwwOPA/IDyAbKBvEGxQNdA8gDygN5A9ADkwN+AysEBQSoAwMELASdA0oD/gN/A54D/gOeA58DnwMABC0EoQOgA/8DFwPNAuICAwSoAwIEMQSrAwUEsQMKBLMDrwOuAwgEGwdBBtAGuwMPBLkDCgS0A7MDtgO0AwwEDgSJA7cDuAO5Aw8EvAMQBL0DFQTEA8MDEQS7A74DEwS/A+8DOQTwA78DOgTBA8IDxgMYBMcDPQN1A8UDHATNA8wDxgChADwAGQTLA8kDzAPLAxwE1AMgBNYDHQTOA80DHQTPA84DHgTTA2wE0QPVA9IDnQNzBKADIATYA9YDIQTXA9kDPgTbA9gD3wPcA/QD5APiAyQEfgN/AysEQQSlA1sEzQSyBAAFMwQMBAoEDQS1A+wDNwTuAxAENwTvA+4DGQTHAxgEnwNjA/YCjgRbBAEECgStBDMEAwRBBI8EewQKBDIENQQOBAwENgRIBGEEEAQ2BGMEYwQ3BBAE3wKtAooCmwEFAicC0AMeBD0EMgO1A4gDgANLA/cC3AI1AtsCjgQBBHQEqQFKAcYBLgSnA1wEBQQDBF0EQgQFBF0ERgQIBHkEXgQEBAsEewQyBHoEXwTtAw8EkgFzAVABZARKBGMEogBdALUAZwROBE0EOgRQBJgEXQQDBI8EfAQNBH0EZASVBJYEDQQ0BH0E7ANHBDQEkQaPBo0GfwRgBDUEHAM2Ax0DZgRMBGUEaARnBJkEaQRPBIMEFgQVBIQEUQQXBIUEGwQ9BIgEHwQdBIkEiQTRAx8E2AHSAdMBlwayBpQG2gTCBHMEIgcgByEHiQHFAC0BkARdBI8ELgPHAt8CegRGBKsENQQzBLAElARiBIAElQRiBJQEpAPqA6MDqgTJBKsEhARpBIMEhQQXBJ0EnQRqBIcEhwQbBIgEiAS6BLkEiQQdBLgEQgPuAr4CjQRABKgE+gYNB78GqQRbBMQE5wIfAxkDsgSVBJQEsQRJBIEEmgSZBLQERgNFAw4DnASEBIMEngRrBLYE1ASHBIgEUgRrBLcEuwSJBLgEwQSMBI0EwQSNBKgENgKqATABrgR8BH0ErQR7BKwEPwXSBNEEygSwBK0EzAR/BLAEzgSxBIEEzwSXBJYEzgSBBJgEmwSaBNAE0wSFBJ0E9AT9A/sDKQNHA0gD3wSpBBIF6gSvBMsEsgTMBAAF7ASxBM4EzwSWBM0EhgSEBJwE0wSdBPAEtwSeBAQFBQW4BLcEagGFAe0BiALxATMCLgXDBPUELgXEBMME4wTgBBUFswJ3AngC/wTqBMsEAAXMBOsE/wTLBOwE6QLQAoEC0gQ/BQMFzQQ9Bc8EBQW3BAQFvATxBAgFDQVyBNgEqwGLAR0CYwXmBScGGQV+BK8EGQWvBOoElAK2ApUCHAXsBM4EHAXOBO0EngRBBQQFBQUEBSEF1AQjBSIFBwW7BAUFJAXVBL0EqAQQBWQFSgGoAcYB2wTCBIEFEQX3BBQFNgX6BPkEGgX8BFEFOQXqBP8EOgXrBBoFawVOBTUFPgUcBe0EPgXtBAIFQAXTBPAEkQCyALEAUAJSApsCBQUhBVgFBgUIBSUFiwGpAfEBLQX1BNsEkQReBAsE3ALbAqEDAAU7BRsFVgXvBB4FAQXvBFYFIgUGBVoFWgUGBSUFDwOTA5QDDwX6A2AFYgXBBKgERAIkAo8ChQUxBS8FagU0BWgFcwVVBT0FTwU2BW0FkQVQBU8FJgJIAngCkgU6BVIFcQUbBVMFmAZ0BnUGHwU/BXUFnAVBBSAFdgVBBZwFQAVZBXcFeAUhBXYFZwINAukBEQIPAlECvgNuAzcDpQUsBUoFpAUtBdsEsALgAi4DUwWUBZYFcQVTBZYFYQV8BlUGmAV0BVUFPgWaBdkFmwUgBQMFmQOaA/QCowX0BNkEKAYQBaUFpAXbBIEFkQVPBbgFnAHiAQYClwVxBZYFvwV0Bb4FdQVWBb8FCgILAuUB2wWcBZsFwAV4BXYFwwVCBZ4FwgUlBZ8FWgM6A9ACZwB3AHUAJQLfAZcBdQW/BdgFDAFCAWEB4AVcBcUFpwOCA2QDyQUrBWEFowVgBacEKQaBBScGKAalBcoFygWlBecFkgGzAdoBTwG1AdkB7wVuBboFvwW+BfkF2AW/BRsG3gXDBZ4FSAXJBQYG8QUvBvMFQwFiAYEBKQakBYEFygXnBV0GDwbrBQ4GTwYaBhkGHAYaBk8GIAbdBf0FVwYHBuQFYQViBVoGFQFvATIBJwIFAuAB4gUGBlUGfgYIBkIGSgZlBoEGPwdBB1MHqQbFBoIGWgZ9BnwGRgA7AD4ATgZ0BpgGXAEhAUEBWQbBBlsGfwZmBqYGyAaDBoUGNAJvAlcCaQZoBscGxwbaBmkGgAZnBkgGqgbIBoUGhgZtBqoGhAbJBokGrAaIBosGCwHpABEBvAbjBXwGWgagBsAGXAZdBtIG0gYrBsIGxAZ/BqQG7QbrBvAGxQalBqYGqAanBsYGpgaBBsUGIwAJAAAAiQbJBtwGAAHeAK0Avga9BuMGWwB8AMYA5gZbBsEGuwCnAJYAzgawBt4GwQYNB/oG5QahBucGvgbjBggHmgCoAKkA/AbrBu0GBwffBvgGIQcTBxQHFAcDB/MGFAfzBgQH9Ab2BhcHFwf2BgUH+gE7Aj0CCgfRBgwHLQcrBwwHFAcEByEHIgcWBxUHiQBzAGgAhASGBBgELAe/BiUHwAblBi8HJgfmBh0HBAReBN4EKwcKBwwHMgcpBysHtwOGA7YDLQfABi4HdwB4AHUALwcOBzwHOgcdBzkHLgcvBzsHNAcfBzAHOQclBzgHOwcvBzwHMwcqByQHLAAdACYAMwdFBzgHPwcrB0AHTQc5BzgHRwc5B00H4AKLAq0CVAc7B04HTQB8AFsATwc0B0kHJgAWABcAVAdOB08HDgANACAA3QHXAdgBdQBoAGcAeQCdAI4AlgCBAJUAwACuAIgAywaNBo8G5wDiAOAAbQaHBqoGEgYUBkoGKAEnAUMBXQFfAUIBXwFdAX0B4QG5AXoBuAG5AeEB5AQVBTMFxQaBBmUGpgLvATECcQNyAzsDxwLgAq0C5ATjBBUFlwWWBdUF9wXWBdUFHgbaBRsGUAYeBhwGKgWABXIEUwY5BlIG7wb+Bv0GpAOBA2QDtQbPBrIG9QbeBswGRgFpAYQB+Ab5BhoHOANwA3EDMgc3BzYHXQdIB0cHaAdpB2MHIwATAEQAjQCMAHYAnwBZAI8AnQCwAJwAngDDAK8AwQDCAAIBHgH6APkADQJnAlEC7QEaAmwCdQKMAkAClQCCAJgA4QP1A94DtQWOBYwFowIoAykDpwIqAysDeARDBEIETgNmAy8DMwMyA1IDmgOZA/wDRAPgA+IDfAPpA+gD+wP8A0kD2wR0BMIE4gPgA98DQwQxBAUEKQT5A4AFeAREBEMEowSLBCME+gLMAssCPAPrAgcDKgVyBCkFjwUXBeQEWAUhBXgFfgVEBQsFhQaGBmsGAQAFAAQAkAawBq8G4QbgBs0G3wbgBvkGBwcaBxgHRQBVAD0AEwchByAHfABUAKAA6wbYBvAG0wD0AKcAzASyBJQEqgD4AB0B9wDXANYAFAFJAe4ATAIIAuMBIwI+AkIClQJ8AksCKwLRAroCZwMHBAYEzAL7AuIC/QKuArMCHQMeAwMDagMAA+MCMQNRA/0CTANlAxID+wUhBlIGnAOoAvQCqAOpA04DqwOpAwUEsQOzA2oDuwO5AzUDvAO9A20DWwPDA8QDxgPHA1wDzQMkA3gD1APWA18D+ALFAhED7wOMA4sDGgH3APYA/AP9A5wDBQSpA6gDKQMoA+QDsQMyBAoEuwMRBA8EvAM2BBAEFQQWBMQDxgMWBBgEHAQdBM0D1APRAyAEoAPbAsMCQQQCBKUDCgR7BK0EfAQLBA0ElgRlBGQEwgNzA1oDrgTiBHwEbwVuBU0FugLqApkCzQQbBT0FawVsBU4FcwWYBVUFBgbJBWEF8gDRAKYAggZvBqkGyQaEBmkGxganBoAG8QPyA48DCwccB74GBASnA00DLQdABysHpgKWA30D7smq7smq7smr7smr7ciq7smq7smq7smq7smq7smq8Mus8Mus8Mqr8Mqr8Mqr8Mur8Mqr8Mus8Mus7Mep7cip8Mur8Mqr8Mqr8Mqr78qr8Mqr8Mus78qr8Mqr8Mqr8Mqr78qr8Mqr8Mur68ao68ao5sKk78qr78qr8Mur8Mus8Mqr6MSm7smq8Mur8Mur78qr8Mqr8Mur8Mur8Mqr8Mus8Mus8Mus6cWn78qr8Mqr8Mqr8Mqr68ao8Mus8Mus8Mur8Mus8Mqr8Mus68ao68ao8Mus8Mus8Mus78qr8Mqr8Mus68eo8Mqr8Mus8cus8Mus78qr78qr8Mus68ao6MSm8Mus8cus8Mqr58Ol68ao8Mus8cus8cus8cus8Mus8cus8Mus8cus8Mus6bqg8L+k7Lyi4bSa7r6j5bed8Mus8Mus7ciq78qr7Lyi8L+k4bSa6bqg8L+k4bSa4bSa77+k4bSa4bSa67yh4bSa5Lac6MSm8Mus8cus8cus78qr7cip7cmq5Lad4bSa8cCl6ruh8cCl4bSa4bSa57ie4bSa4bSa4bSa4bSa4bSa4bSa6sao7cip8cus8cus4bSa5rie6bqg7r6j4bSa4bSa4bSa77+k4bSa4bSa4bSa4bSa68ao6sao7cmq8cus8cus5bed4bSa4bSa7Lyi8cCl77+k4bSa7r6j4bSa4bSa4bSa4bSa4bSa7cip8Mus8cyt8cys8cyt7Mep6sWn4bSa4bOa3Lyh57ie6carw6aPw6aPw6aP4bSaw6aPw6aP4bSay7Oe68ao8cus8cys8cys8cus78qr7cmq7cip7Miq6sWn7MepzK6Ww6aPxqmRza6Ww6aP6Maq6Maq4sClw6aPw6aP5MKnxqmRw6aPyayTxKeQ0bij0bmjzrahzbWfzbWg1r2nybGdzbWfzbWgy7SeyrKdybKdy7Sey7SeyrKd7Mip7ciq8s2u6cWm1racza+W3LyhyqyU5cOn5cOoxqmR0LGYz7CXyauTza6WyayTyKqS1bacza+Wz7CXzq+Xz7CXzK6VyqyUzK6Vza6WzragzragzLWfy7Oe0Liiy7Oey7OezLSfzLWfzLSfyrKdy7Oe8c2u8cyt6MSn5cSp07Sb3Lyh6MeryKuTy66VyKuTyKuT5MOn2rqf6Mer0LKay62Vz7ehzragzLWfzLWfzLSfzLWfzLSfzLWfybKd58Sm8c2v8s2u8Myu78ut7sqs6sap6sep5sSm0bSbxquU4sGn3b6l89K30LKZ8M2x8c2x8M2x2rqhz7GZ7Muvzragz7ehzLSfzLSfzLSfzbWgybGc7sqs68iq8s6v68iq58SnvKOOw6mT1rqi4sSr9NG138Go38Cm0LSd8s6z8s+01bef6cqwzrKa58mw5MWr6Mqv1Lmh6sux3MOszragzLSfy7SezLSfzrahy7OezLSfz7ehyrKdzLSfy7OeyrOeybKd7Mir78yu6Mao5sSm48Gk3sOq8NO56Mqw9dS58tC19NC38dC18tG30rih58mw7c+179K438WuzbWfzLSfzLSfy7OeyrOeyrOdy7SezLSfyrOe7Mmr8M2u88+x7cqs68ir6siq58Wo376i4sCk172m9ti97tC38tW77c+17tK48dG46cux8dG388+20rmiz7ag6Myz6s6168+2z7ehzbWgzbWgy7Se0Liiy7Oe5sSn7Mms88+x8c2v8c2v7cqs7cqs6Map4cCj2rqf2Lid28GqwamU3MKr68+29Ni+88y19NG589O61byl6s616s610LeizrahzLSfy7SeybKd0biiy7OeyrOe7Mms7cqs8c6v88+x78yu7cqs7Mqs6siq48Gl4sGl1rac1recza+VyqyTyaySyKuStqGOtaCNtJ+MtJ+M3MKr48mx0Lii8ta96M2179O68dW77tG49M+307uk8tK68dS68tW8zrahzLWf5cuzzbWgy7OezbWgy7Sey7OezbWg7Mms7Mqs88+x8Myu8M2u7sut5sSn376i3LygzrCWy66Uz7GXyqyTtqGO1bymvaeT07qk07ul3sSt8dW85cqy7dK57s+34cev5cqy68+26cyz79K589W7zLSfzLWf0LiiyrKdzragy7OezbWgzLSfzrahyrOey7Oe0LiiyrOdy7OeybKdy7Sf07qk88+x7cut0rOYuqSRuKOPuKOQvaeT8ta999rA9tnA68qy8sqz07uk5siw68yz8tW879O6yrKd0LiiyLGc6Map68mr78yu8s+w8s6w8s6w78yu58Wo3r2i2Lid0bKYvqiUuKKPxK2Y4siw5cqyvKaS07qk9dm/79O63MKr8NS77NC4+dzC68Su8sy18dK558uz5MeuzbWf0rqkzLWfyrKdy7OezLSfzLSf176nyLCc68mr88+w7sut7Mmr5sSn48Kl1LWawqyX7dK57NC36suz68Su1Lul07ul4cWu0bmjzLWfzLWfzLWfybKdybKdy7OeyrOdzLSf8M2v8c2v6ceq27uftZ+MzLSf28Kr99vB9Ni++dzC+dzC68ix8NS77s+34sSs37+m4sKqzrahzrah3cStz7ehybKdyrKd1bymybKd6ceq8M2v1recv6mV6s+399rAxK6Z9Ni+7tK54Mau7tK579O67MWv8c+307qk07qk5cWs7NC4zLSfybKdy7SeybKdy7Oey7SeybGcyLGcy7OeyrOe07ul5MOm7Mms7Mms88+x88+x7sut6cep3bygs56LyrOe4Mav7tK599rA79O669C368ix0Lii6Mav5Mix3L+o17ef7tC2y7OeyLGcx7Cby7Sey7Oey7Oez7eh7Mms88+x78yu3LygvaeTt6GO5cuz79O6+dvB+dzC9di/8NS7+dzC4MCo0bmj5cWs0Liiy7OeybKdzLWfzLSf0Liiy7OeyrOe88+x8s+w78yu8c6w5MOms52J58uz+NvA7dK58dW879K59tnA6suz1r2n2r6nz7ei8tS68dS7zLSfy7Sey7OeybKdyLGc0bijy7Sf5cOn7sut8s+w88+x8s+w2rqevaeT+NvB8dW87tO6zrag6c219Ni+8dW86Miw58ev6sy00Lii48Ws2Lmh48SrybKdyrOdyLGcyrKdybKdyrKdzLSf8s+w78yu68ir27ug5cSn99m++Nq/+Nq/7tK56Muz+NvB58ix7s21786258mx6c211bym5cmx5cev276m0LiizLSfzrahyLGcyrKdyrKdyLGc7Mms7Mms7MmssZqHx6+Z2sCo8ta84Mav9di/+dzC5siw9tnA78621bym5Mix3sKr0rmj48Wt6cuzzbWgy7OeyrKdx7Cby7OeyrKdyrOezLSfyLGcyLGcybKdzLSf7Mms88+x88+x68irvaeTzLOc7tG468+3y7Oe8NS78cuz88218tK56s626s625cmw4sWtz7eh89W85MmyzrahzragyrOeyrKdy7OeyrOe88+x6cep3b2h07mi79K39ti+6s+279O6+dzC5ciw9NG407qk8dS758y05sqy5sqx0Lii8ta8zbWfy7OezbWfy7SeybKdyLCcy7OeyrOe7Mms8s6w88+x8s+w8s6w5sWosJmE89W699i98NS738Wu7NC44MGq7cmx9dW89Ne+0rmj6s217tG4ybGcybKdyLGc6ceq7Mms7Mms7Mms7Mms7Mms7Mms7Mms58Wo88+x88+x88+x88+x8s+w8M2v8s+w8s6w8c6v68ir48KlvqWQrZaCxq2X99m9yrGb0Laf89W69di979O55suz7dG407qk79O68dW889e98NS75Miw+dzC89e98cuz3cOs88209NC40rqk8tW87NC31bym1bym89a989e90bmj8dW87dG4zLWf1r2mybGczbWgy7OeyrOdybKdybGcybKdy7Sey7Oey7SfzLSfy7OezrahyLGc1Lulx7CbyrOezLSfybGdyrKdybKdyLGcybKdyrOeyrOex7CbyLCcybKdy7OeybKdyrOdyrOe8s6w5sWo9dm/+dzC9dW89Ne+7NC36s217tG4ybKdybGczLSfx7CbyrKd7Mms7Mms68mr6ceq7sut88+x88+x8s+w8s+w78yu3b2hsJmEvaeTzLOc89W679K39ti+6s+279O6y7Oe8NS74Mav5ciw89e99NG407ul1Lul8dS75sqy89W89Ne+0rmj79O64siwybGcybKdzLSfyrKdybKdybGc0rqkx7CbyrOeybKdyrKdybGcyrKd5cOn7Mms7Mms7Mms8s+w88+x88+x6cep99m+99i907mi68+38dW88NS76Muz88218tK56s6258y01bym5cmw5sqxzLSfzbWgx7Cb88+x27ugx6+Z2sCo7tG4+Nq/8ta8+dzC8cuz07ul6s620rmk5Mix3sKr4sWt48Wtz7ehz7eh0biiybKdzLWfyrKdy7Oey7SeyLGc8s+w8c6w68ir5cSnsZqHvaeT9di/5siw7s217862786258mx6c215cmx5cev276m6cuzzLSf6s+2zLSfyrKdyrOd0bmjyLCcyLGc7Mms88+x78yu5MOmt6GO+Nq/7tK5+NvB7tO67tK5zrag6c219Ni+6suz58ix07ul2r6n48Sr89a9zrah8ta9y7SezLSfyrOe0LiiybGc8s+w88+x78yu2rqes52JvaeT58uz+NvA6Miw58ev6sy05Mix07qk48Ws4MCo2Lmh8tS7zrag6s+20Lii2sCqybKdybKdyrKdzLSfyLCc7Mms7Mms88+w3Lyg9di/8dW88NS78dW869C3+dzC79K50bij6Mav3L+o5cWs0bij7dG55MmyzLSfzLWfyrOdyrKdyrOdyrKdy7OezLSf5MOm8s+w8s6w7sut6cep6ceq+dvB5cuz7tK57dK579O68NS768ix8c+30bmj7s+317ef5cWs7tC2zrahy7OeybKdybKdzLSf8M2v88+x88+x8M2u8c2v8M2v3byg1recs56LxK6ZyrOev6mV28Kr4Mav79O6+dzC99rA4Mau+dzC68ix07uk0rqk4sSs37+m0bmjy7Sey7OeyrOe88+x7sut78yu27ufvKaS99vB99rA7dK579O69Ni+7tK57dG47MWv4sKqz7eh89a868+3zbWgzrahyrOezbWgyrOdzLSfy7Sf0rqk68mr7Mms78yu8s6w5sSn48Kl1LWa2LidtZ+MwqyX6s+39Ni++dzC7NC38sy107ul4cWu5Meu89W88NS76s+20LeizbWgzLSfzbWfy7Oey7Oezrah6Map7Mms8c6v8Myu7cut7Mmr58Wo5sSn3r2i0bKYuKKPzLSfxK2Y9dm/3MKr7NC4+NvB6suz68Su1Lul8dK50bmj68yzzrag68+3zLSfy7Oe0bmjyLGc0LiiybKd5sSn7Mms7sut0rOYvqiUuKOP07qk8ta979O67dK579O668Su07qk58uz5siwzrah0Lii0rmky7Oey7OezLSfyrOezLSf7Mqs7cqs8c2u8c2v88+x8c2v7cqs376izrCWuqSRtqGO4siwvaeTvaeT3sSt5cqy8NS799rA8sqz0rqk8tK66cyz79K56c62zrag48mxzrahy7Sey7Se07qkyrKdzbWgzLSf7Mms8c2v7Mqs6siq48Gl3Lyg1recz7GXy66UyKuSyqyTuKOQtqGOtJ+M07qk5cqy1bym8dW87tG49di/68qy58y088y19NG568+20rqk07qk8ta87tK5zbWgzLWfzragy7Oez7eh7Mmr88+x78yu78yu7cqs6Map4cCj4sGl2rqfza+V2Lid1racyaySyqyTtJ+MtaCN07ul0Lii3MKr48mx28Gq3MKr8ta96M218dW77s+32sCp0bij6s616s614siwzbWgyrOdyrOdzLSfzLSfz7ehzbWgx7Cb8M2u78ut7cqs68ir6siq6Mao4sCk376i68+29Ni+79K58dG49M+389O66s618dS6z7ag8NO579O5zbWgzbWfyrOey7Oey7SfyLGc58Sm7Mir68iq8cyt8s2u7cqs58Wo5sSm48GkwamU172m3sOq8NO57tC39ti98tW77c+18dG36cux9NC388+28tG307ii6Myz6s+338Wuz7ehy7SfzLSfzragyrKd0bmjzbWfy7OeyLCcyrOd7sqs8s6v7sqs68iq6sap6MSn5sSm58Snw6mTvKOO1rqi6Mqw4sSr8tC138Go1bmh8s+06cqw0bSc58mw58mw7c+16MqvzbKb6sux6c62zLSf1r2nzLWfyrKdyrOex7Cbx7Cb8s2u8Myu8cyt7cmq7cipxquU89K33b6l9dS538Cm8s6z2Lqh7Mqv8dC10bmj1bym0LiizLWfzbWgyrKd0bmjzLSfzLWfyrOeybGcyrOd68ao8cus6sep0bSb4sGn5cSp9NG107Sb8M2x0LKZ2rqh8M2x0LKZy62V5cWr1LulzragzbWgzLSfy7Se7Mip68ao7ciq8cus8cyt8cys8cys8cus78qr7Miq7Mep6sWn6cWm6sWn7Mep6MeryKuTza+W3Lyh5cOn5cOoyKuTyKuT5cOoyauT8c2xy66V5cOo27ug1rifzrahzLSfzbWgyrKdy7SezLSfzLSfzbWgybKd8Mus8cus8cusxqmRza6W1racyqyUxqmR4sCl0bKZ0LGYzrCXw6aP5MKnyayTyKqS2LiexqmR07SayayT0LGYza+WzrCXzq+XzK2V1Luly62VyqyUzbWgzbWgzbWgy7SfyrOey7OezragyrOe8cys8cus7cip7cmq3LyhzK6Ww6aP3Lyh6carw6aPw6aPw6aPw6aPw6aPw6aPw6aPw6aPzrag0LiizbWgzragzLWfzLSfyrOeyrOdyrKdybGcyLCc7cip7cmq8cus8cus8cus8cus78qr4bOa57ie4bSa7Lyi6Maq4bSa6Maq4bSaw6aP4bSa4bSa4bSay7Oe6sao8Mus8Mus8Mus78qr7ciq4bSa5bed4bSa4bSa77+k4bSa77+k4bSa4bSa4bSa4bSa4bSa6MSm7cip8cus8Mus8cus8Mus8cus8Mus5rie6bqg7r6j4bSa8cCl4bSa4bSa4bSa77+k4bSa4bSa67uh4bSa4bSa4bSa4bSa8cus78qr5Lad7Lyi6ruh8cCl8L+k8cCl4bSa4bSa4bSa4bSa4bSa4bSa6sao6MSm8Mus8Mqr8Mus8cus8Mqr8Mus78qr6bqg8L+k6rug4bSb8L+k77+k4bSa4bSa67yh5bed58Ol8Mus8Mus8Mus78qr7Lyi4bSa7r6j5bed68ao8Mus8Mus8Mus8Mus68eo6cWn8Mus8Mus8Mus8Mur8Mus8Mqr8Mqr78qr8Mur8Mur8Mus6MSm7smq8Mqr8Mqr8Mqr78qr8Mur8Mus8Mus78qr8Mqr8Mur8Mqr8Mqr5sKk78qr8Mqr78qr8Mur8Mqr8Mus68ao7Mep8Mqr78qr8Mqr7cip8Mur8Mqr8Mqr8Mqr78qr8Mus8Mqr8Mur7smq78qr8Mqr78qr8Mqr78qr78qr7smq8Mqr7cip7ciq7ciq7smr7ciq78mr7Mep7cip7cip7ciqht0IieEfiOHkiQTTgQD8iAEphh/viBweparqpqsbltU3ktnNkfQ8lxFGlyQ+kybMkDwIkjvokjUltKjNsaoxo/BUmPa4mQy3oTvEoDo6o0vUolT2rMxQotyyqgZeoyCwqBVZoEono1UQ+oH++oEA0JMrrfCipjK2qjJOsVM4r1fUzZfOtbm2tdpfrRKhsy+ntS9btkSytVDAt0dMsGDps14lsmQB1J5Et9Gjs/RltwKYtx1kAIILuemZvwptvCObvzeiuWDVwVFLAIEAAIEAvwqTwStlwT5bw1zAwGztxGUw06exw9Znw+dsyB9uxF87xWnXxXD8wWwUAIEA3pxGxvCQyxuQxkys25m/AIH+xNyWzwJ1ygeNzxN0zS6VzzxkzD2ezEpZzFlJhPTog/ETgfz7oRevggQSiSLi0Fiyz2Y5znHhznEehd8C1OSMBQ6C1QqJjvE16SWJDDaNiAEr3Eieu2Tchhca+FypiiAh2KG2zN2Szupz0kmiz2XF0Xb40HUHm7fo9sORi+Qo2OOLje0zRxOZQSKYlPdCVyitUDevmRhFHmi+1HPgEnvn/YH807FZ1PGK1VxN5IvZpqkV5bGgks4lPP6QWv6nVA+ij/A3aiLCZz3U7Xki6lNeAIEA/4EI0bVb1Chw1ziWu6g9MMGdbfm/qc5OkeY4nOZJaw2+lu9DbBjBtv9nqRlZcDTkUGIM0rCp2N+M3fl61weI3A15zGzVynHpQrqtHIUQEIsutbRFwslgZhG2Yyq9byTN4hh5czPwQ1JFFWVKgQb+AIH52ep31yON2TRt2E1c00+nz1izzmPCz2BCyXAZ0G0sbNfLdeTXXa4dI4ogaAe4v9RkxOdtw+xuVh6oNyOTq/deriyqcS3cixfU6jhwgvEMgfj5g/kUgvzxhP8dgfkFgQUIhAgaggfyhRgThyLvhBwDhBr4iCn+iCkL1rGm2rNe4CJ2xXADDcWQxa214KdVKAOImNk+nd9Irwqf3gaG7AiDhfPk6BSFhPjnkxDCg/IUjAYzg/Lxgw4Uggryg/MPhPDsgfj7he4chPflh/YkhvzchATlhwEohwTaihgoiyLcjy0jiyfijjTtizL52PuI3kBptmbxhe4bkszck78LhPMXoeewhfPji/vOjPzNhPMZhfDmiO8liOwjiO/bi/TRi/7PigzRjAkylCs0kzvjjzUYlUT4jzkJ7ozQ2A2I4S5y1DKUz0Sh1FdStl7WxGUwsWMJhecSitXrheL8kMzhhuwdjObTg+8ShfQbhPYahu/hh+/dh/slhvoklQ9DkBXIkzPWmUMgmUjrmEcP0cWa46dV4eV4u1fEsF4fm7QGnLzaj9UnlMrYhewajtrWiufajujOhu0chfMeiu3ViwsvjOvQjO8yi9kgjtoqke/FigEvkSI0jA4ylRdBjgPIkwzAnStDlCjLmjbLmz/Tnj8zn0vdpFAjoVT7mkwEAIEA10lgsFUxpVbqnE4Hj80cit0gm8HUiOcgiOgijeYwhwIljQk1kujFlcssoc5FpQJZqC1Qpi1OoRdRmRm6pzpFrFAzqVfipVjyp1oJolEZAIEA1eaL6BZ7xE+wqUXCt1FBoEnakkD7mD4nnLMPiuQmoLvRj+k1mNHJndLAk9o1kd3Mi+Ipltw8mN+/l+u8lPBBrMVLrxtelf68pRZWry5Wmy3Ao0DGr2L97ZPCAIEA5wR81yCM4DltuUWwxk9RqUFCkjTciivwiCcLp6UArKLwidsapLTUjeUwqeZZqwNenQ9OmOa7mxBMoudSnO20nQuxlQi8pTi8r0hDqE7QtWIct2cNAIH98a9h1PeJ6+18xzufxkRarTmytkJPly7KnTE+ihsliRvchA3qgQn7ggYQhQEfhPEXgvMDhPjmgQD6oq7orqD2jOEoj+MynL3Xjvc2qL7AlOo+muJGpNmytBZksdVZvAZrpOyroPytvitkuy1gpCaxtFovtFnOtmHctWTtAIEAzcCf7v9+xi+a3DZtuziloia0lx/AmBtDjAnOhgjdkAQ8i/8wi/nPraH0lcAXksIOm7MCmtU+j+EyosDHl+1Fmt5DrNCtodW4sxNjx/BwwshgyOVvpQmoshxhpxSotx9jryuoxDxftUCwtT5Sr0a8tFHDulNCwV85v2HOxWgqwmrgw27tvmz67RR8zTxkkwu/k/VAkgbBi/UxpKkHldk4uLa2q8a1pOVUtuxloeKx3cJq3rVhyv1zyhhwwUlTy1xHyHAV7IrW/IIR5rdl2gaH6yR42B+MuCqhrShXoxRVnw6vmv9MmQG2nfdPvJkdmrkat5j2wZL8qrEzn8k+k9UyqNiutLq3jQM1u7yut+hlyPxyxx1u2jRtERV8rfygzS1rrhCgwB9ptRiczzxlwlK202c70XEi0b6e2xWIzTBqvS1irBultBNkp/1bogeroN9NoQlUmgNMv/Rstc+nsdil+1JgrOKlyR9u0ihwvTKg0E9Xyl/AymnT3HEty3MB0eOO0CWRuxqZrQ2hq/Zem8w5pLcwqakgxrKux6+xzbGquBBov8Gn4SxzGR95F8lw9ptNvfCVs+me2C5vuQWXwR+Wwkir4W441HYT+4cmySGSt/por8tSs5wJnLoirQiglNEwmdY+tN2htwpoyQ1yz/113Qh6xNOaut6c/QN/2Rp20x1zxhaR30Bo4E1g31hW2F5L5mdGznHh0nXu53ck3noD5Ju4AIEAAIEA8+J79v5/0SdwyBVwuwyWuPNouwiWr6Ylz4v5l8kvs+5jysqa0hJ1w8mf3Qt67FJf90Vq9JxN2MZpziqTz0Og006m2Fyy2GvI2nHU4Hrx/oH49RB94yN2xv1xxwuPw8dgxJD5vZQEsp8Zo7EiqcVHyfRy2Kqr4tNzxOGU55pHzv+L2Cdy3h535DZv1zeV3WS74Hbe6noc5AmE9h975yh23R+KzhCMyPVywZMRv5P6rOVc3AB61xV21reh1Qx30Maa4VlUz+eN1+t22wZ51RWL2CON5Fqr7lpY53LO73Qy3Hr94aar8rBi4PuF6xSE5B6I0fh21wyIx6RDtdBbxOJsygaN1dSR3Kyn6gh9m/9OnyxF4RR5186T3B123JpC3JlB6Cp17iR460Zo40mc9mNP8GxB6Xrj7/WD9B963RB53vl63BCH14j604sS144m2vJ46xd74rOfq81Ps8xXng9PqCJVtRNl4MOVw0dWuhlnw7FP4w2F9Thy6mq+6W/G7nfW+XYt+HkmAIEAAIEAAIEA2/J5zpMozI0N0L1g6uWG9Kem6qap1bVd77aanxxN5c6OqEFBtkJQ19qOyJ87zbtd7OaF6TaP+UZq9U9j71Oh8ma1+mlI+3A77Xng4Hns9Hcq5HoYAIEAAPB+8xqE8w1+7AyD85tM0or76t146QyE67uX4LplwuBqqClRlhpBoDBEmB5Dn9dG4eGJ3+957DF08QaC9y52+1pZ9m7C9nrc5Hz+8gqC6RKE9Pl+7IQW54T36ZdD7bxq7/t+96il8fJ9wBBt8sGSvC9gozNFjBMwo8lD79qI7xh86POE8heE6yKI+yV5+DaN9kmY9l2q8HYrAIEAAPSCAAOB+x6F8hyF+A+C7/F96oTy7YMP+At+AOiDAM2MAJdHAJ1P4C5y3S5x9tCLofhU2O53+XPKAHfT8HriAIfZAIEAAIEAAIEAAIEAAIEAAIEAAIEAAJRDAOh9AA1+AAqBABSDABx8ACN6AB6FAB+FABqEDQ1+AAF/AA2CAPB+AJNBAIQbAIQbAIIPAIH2AI86AKNWAMhyAO9+AASBAPx/AAJ/AK+fAAp/AAl/ALGcALeYALdoAL6UAO1+ABB+AMiOACx3xCFrANuGAOKFAPx/AA5+APSCACF7ADVzDwaCAC13ACCFACB7ACt3ADR0ADxwAENsBDuQC09jAE5lAFWiAFRfAFBjAFhbAGKvAF9UAGm5AGhJAGROAGtEAGhJAG7BBXA7AHE5AHTLAHUyAHgoAHcsAHrbEHriAH/4AH8FEHYrDhyFCA+CB6amCailIC5yIy5xPCFrX/hUKO53Cl2qBmlIB3PKCnrcDHcqAoH4AIEABIIRBYcmDrBiDeJ7DgqCCh97BR6FDB96DPl+EfF9FAyDDZtMFoTyGYT3F5dDE7xqEft+FwyECAt+FuWGD/J9EbaaQBBtDsGSCtCLRC9gdBMwIe95ERh8GPOEFDF0CS52DheEFSKIBSV5CzhyCkmYB0ZqBVpZDma1Cm7CCHkmB3YtE3ngHHz+H6arAIEAAIEAAIEAEfWDCv5/DRqEFxKEKYj6E4MPFIQWFt14Fgh9FbuXFRd7PuBqWClRYDBEXTNFEdqIaB5DXclDFzaPCmNPEnfWFRSEIvl6MpMoNI0NLor7LYsSML1gFqapILplIMOVahpBG86OWEFBSkJQYddGOJ87H+GJFOaFEiR4HUmcHFqrFmq+GXLOIHnsHHoYHB6IIx+KIxB5JBCHJfJ5KQyIHrOfK7VdTcxXYg9PYRxNWCJVSxNlPUdWRhlnPbFPM7tdHQ2FGCp1EVOhElpYEGxBF2/GF3rjJHr9AIEACxB9GSh2MhCMPcdgKY4mMYv5OaRDPOJsJvJ4NgaNK9SRJKynKwx3Vc1PKc6TH1lUJJlBJQZ5MeeNJxp2KxWLKCONFUZoI2S7FnocIPuFHAmEHSN2L/h2OPVyOQuPP5MRQZP6Zf9OYSxFHxR5FFJfKdqOJB12HtNzJJpCKet2Mv+LKCdyKFyyKGvIEXQyIHbeGXckIHrxInoDAIEAAYEBJRWIOv1xV8VHS9BbN/RyJAB6NsqaKKqrKRV2MMaaIwt6CUVqAwN/POGUKC5vIh53HDZvMiqTKTeVIUBoMUOgIE1gGmdGJnHUHJu4JgaHFSR4LydwOBVwRRqZTp8ZPJD5Z9Y+VOVcNw1yKrehLhJ1Iwh6PNOaHyxzDJxNGZpHKMZpQ/CVOhaRIVhWH244JHEtL+OOFe18ExR8JDZtMCWRNyGSRQyWSfpoSPNoUwigRQiWUctSXLcwUaYlQ5QEXbEiackvTN2hM7GqSBBoPcmfRt6c5x956clwRwWXLU6mMnHhLHYTEv9+MzBqSCqhUw2hP5L8V6kgZLoiYN9NTe5jOrKuSQpoQcGnMf11CptNTemeNv1zLR1zLihwQzKgMTxlPkirPlK2Nl/ANmnTLnXuL76eAIEAGrdlKB+MVBulTBNkWf1bYQ6vVfZeXgerTZwJbNEwOa+xXwlUOPxyT9ilBVJg7xV8OOVvNhhwNx9uSxicPx+WME9XS0CwKF5LNXMBL3EiFIrWAIEALPeJOi+aMzxkQy1iUyhXXia0XRRVZv9MY/dPZcw5RJkdYck+WNiucwM1RbyuZgNMQfRsS8+nOR1uVOKlIrVhU/ygMy1rPDxfNVxHQWHOLWc7PW7tOHAVE5PCAIEARTilbQu/ZwG2bgbBVrEza9k4bdUyae1Fcvc2SehlVNCtJjRtI8JqXOyrQB9pUhCgUSuoP0lTTFHDPmrgQmz6M8CfD69hKPuIKA2IGBZ7KSCMOkRaaR/AdAnObfVAdfnPZrkaXKkHa8AXZtU+XsDHTLq3SLa2SuxlXNmyTBZkOfBwPshgRS1gWwmoThxhSR9jWRSoUUa8TFnOP185SmHcO2gqAIEAIDltUzmySkJPaS7KaBtDdxvccAQ8egjdewEfdf8wdfUxfPEXfPjmbsIOSZj2U6H0ceEybOo+Vca1XOVUX9W4V+ZZVQNeTRNjX+KxZO20RAZrQitkYPytUS5WWzi8S2IcS2TtAIEAGQR8KUlgOTufOk9RV0FCbjTcYzE+divwfA3qeCcLdhslfgYQfwn7fwD6fvMDZbMCdOEoXq7oUqD2WaUAd9saceMyZL3XWL7AZt5DaN+/aOa7XudSVMVLWi1OYwuxXCaxSz5SRlNCWE7QV1fiTFovUWL9K+aLMUShR0WwV0XCSVFBUFUxaD4nbkD7XLTUc+UwY9LAbdo1ZuJGYw9OZRBMT9VZaeu8WwJZURtea/68awi8WTpFUUhDXUDGSWcNEozQAIEAHadVI/l6ICJ2PE+wYEnaW1bqZE4HVKLwZLMPcc0cdt0gYLvRduQmcek1aNHJdeIpb93Mc+Ywatw8cwk1bujFbPBBWC1QXxdRWxZWbQzAZxm6ZS3AZT/TVFAzYUvdXFAjW1jyWVoJL8WaH+V4LFdSRVfESl7WSmbxT2MJUF4fZLzaZbQGcdUnZcHUbMrYeOgictrWcujOe/MedQsvdOvQdO8ya8ssX85Fctoqb+/FdgEvbyI0cgPIaxdBbCjLZjbLXlEZX1T7ZkwEHy5yLDKUIkBpMVizMmPCdtXreuwdcMzheOcgdufaeu0cdu3VefsleQIldfTRdA4ydf7PcBXIYytDbTPWYj8zbTvjZ0Mga0T4aEcPZ0jrAIEAKE1cPGUwe+cSe+L8e+4be+wabszcfe8SdObTeu/hfPYaee/deO/bddkgevokdgzRaw9DbCs0dSLcKrGmAIILJrNeJ+p3JA15KQeIJzRtLkmiLU+nMWBCNGzVNnHpO3ADN3AZMG0sfPMXX+ewO621bb8LaNk+Y99IdfvOdPzNfPMZe/Pke/Qbe/PjeO8le/DmeOwjefYkevzceQTadAkydSficjTtdTL5cTUYcTkJKN+MLPGKK1xNo64d3Yog88WQ2AOIUQqfPexuIgaGFAiDGBSFySOTVfdefPjnbRDCffIUUiyqdAYzdRfUfQ4UffLxfgryffMPf/j7fvEMe+4cfPDsfPflfP8deQEofATldhgoeSLvcS0jeCn+KSONKTiWL3b4MHUH8IsulNfLi+TXIKdVPslgmAe4mhG2qh6onSq9Fjhwjy3cjTPwvVJFf/kFf/j5fvzxffkUfgfyfAgafwUIfBr4exgTfBwDeCkLLrCpL7VbMupzMQJ1NRuQLChwMWXF5IUQS7RFk/m/V85OQdRklQ2+POdtlBjBkSTNHhh5kDTk62VKfwb+A4H8NN2SMFiyMWY5MnEeMnHhHIvZRag90MGdvrqtZOZJSv9nau9DliLCVxlZmT3UsGIMFlNeKKG2LbFZNgeNMy6VMTxkND2eNEpZNFlJWqkVG7Ggbs4lCsORb+Y4xP6Qpv6nrA+icfA3vyKYqSitbPdCsDevZxhF7nvnE3kiOB9uO2nXZbfoe98CKOOLdeQoLOSMc+0z+w6CuROZ9DaNCFyp4mi+LHPgAYEIIpxGPNyWPdZnOvCQMRN0OkysPGUwO3D8fPToffETKwqJFyWJcvE1eAErJEieRWTcehcadiAhJZm/PedsPytlP1FLPVzAf/z7XxevfgQSdyLiAIEBQ/tsPz5bPF87P2wULaexLJ5ER+mZQQptQQqTRCObQTeiR2DVQGztSdGjS9pfS1DATmQBM5fOS7m2TfRlSR1kSy9bTS+nSkSyUGDpTV4lU/CiSQKYUxKhSUdMUVfUMJMrVMxQXtyyWBVZVjJOXUvUT1M4BoH+TKjNVgZeWjK2XzvET6oxXfBUaPa4Zwy3XSCwYDo6XlT2YEonXVUQW6rqbtnNaRFGbSbMaSQ+bjvobjUlWqsbatU3et0Id+EfeOHkb/Q8dwTTcDwIfwD8eAEpeh/veBweAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAP////////////////8AAAAAAAAA//////////////////8AAAAA////////////////AAAAAAD/////////////////AAAAAAAAAP////////////////8AAAAAAAAAAAAAAP///////////////////////////////////////wAAAAD/////////////////////////////////////////////AAAA/////////////////////////////wAAAAAAAAAAAP////////////////////////8AAAAAAP//////////////////////////////////////////AAAAAAD/////////////////////////////AAAAAAAAAAAA////////////////////////////AAAAAAAAAAAAAAD/////////////////////////AAAAAAAAAAAAAAAAAAAAAPv8+/P/////////////////////////////AAAAAAAAAAAAAAAAAP///f///////////////////////////////////////wAAAPb/9/v/////////////////AAAAAAAAAAAAAAD/9P3///z9//////////////////////////8AAAAAAAAB//////////////////////8AAAAA7///////////////////////////AAAO/v/////+//////////////////////////8AAAAAAAAAAO/////7/////////////////////wAAABYA/P//+Pn7/////////////////wAAAAAA4f/7/P////////////////////8AAAAAADoA+/v8////////////////////////AAAGUwD39fn8////////////////////////AAAA9v///P///////////////////////////////wAAACIA///8////////////////////////AABp///+/fv///////////////////////8AAAAAAAD4//7/////////////////AAAAAAAAAAAAAAAAAAAAAAAAIkgA+f/+//////79/P/7////////////////////////////////////////////////////////////////////////AAD///////////////8AAAAAAAAAAAAAafgA/////v37/////////////////////////////////////wAAAAAAAAAA9/7//P////////////////8AU/////X8////////////////////////AAAGAPYA/////////////////////////wAAAAD8+f/7/Pz/////////////////////AAAAOuEA//v///////////////////////8AAAAW+/v//////////////////////////wAAAAAAAPj//vz//////////////////wAAAAAAAAAO7////v////n7//////////////8AAAAA/P//////////////////////////AAAAAAAAAQDv/////////////////////////wAAAAAAAAAAAAD0//3///////////////////////8AAAAA///9/////////////////////wAAAAAAAAAAAPb///v9/////////////////////////wAAAAAAAAAAAAAA9/v7//////////////////////////8AAAAAAAAAAAAAAAAAAPP8//////////////////////////////8AAAAAAAAAAP//////////////////////AAAAAAAAAAAA////////////////////////////////////AAAAAAAAAAD/////////////////////////////////AAAAAAD///////////////////////////8AAAD//////////////////////wAAAAAAAAAAAAAAAAAAAP///////////////////////////////wAAAP///////////////////////////////////////////wAAAAD///////////////////////////////8AAAAAAAAA/////////////////wAAAAAAAP///////////////wAAAAAAAAAA/////////////////////wAA////////////////AAAAAAAAAAAA/////////////wAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],Gp=[702,1425,"ONejFzwBZtmaHEMI9dgEDhoAjtZsFscEFNs9IHUB7tgxHfj0QdkTEtoLndoeEe3znNoSEQv6FdmdFBPvL9nXGWL6bNoUG+H9jNreHqD9aNzcIajyj9s6IaMGk9r1Dp0OedtIDfD7rtqCDagI5txRE6Xqv9xIE2gQiN0LFIj4k9tYFUIOSNo5GrgQatzsFoELAt6hG2YLy9r9F6Dzt9t2JsQAudvrBXgAC9zqCMbuS9kBDMP4Rd0RC0AKh904CWvp09zQCu3xcNztDgftsNk5EsUGl93YIdr+qNvNIzn4Edu8JlsFHN4LAe4EFt0uAz34DeCFAWUJJd1oBuQOxtszBV0JJOC5CLv6uNzGCZ4Sdt6CDEkPE98TDfcEXdwzGE4V4uPRK5QHV+Hi+iQEI922AMH9ot+B/ocB59xhA/zzoeCBBgb7/94wB0Lyjt1ECP70e9+SCHwBzeBNDAkYJN4hEZnlUt/cF0Dmw9xvHPznN+BAIBMKpt+3HnoQft57JlkKyOCAAFb24d4RBb3sct6DBegUSuCQBYPxV98pBz7ySuAxB88EgeDQBZ0FDeC6CREGYeGxEI8RROBEDpIW3OIIF4XgDuC2EPPpSOAyFOHoHd+nEjYaSOBUFY3nptzKF6Hr5N/cHIEVrN6kINnoQN/BHrHv3+BzJPoOhuBGJa76Zd9qKZ7/teHe+7UIOOHaARTytuBdDI3nCeBSDm4bWOHLEIEUo+LgHRfk+eAPIGcZCeW7IvXsEuKYJvEX/+JjJe329eHmKkAM3OBoKxH7GeVKK9wDPuOHLmf+ceFp+7XvEuL9AZnqe+W2Cj4ZT+ACEejewOHIFcgWWOJxGFrkgeTjGnvbpeIUHtbfq+HnKlnyP+WxKBEQNOEO/qLtt+ST/ezx5ebP/oUFQOR+D+IgJeh2G3McXeJVI1Lyr+KtJzvuOuPOKTb3LeME9JTqOeSz+A7oS+PYAcr6v+bzAUQE6+NJA8ThZeRWBXfqceLVAzEOA+SbAzcUduG5C8/h2+WuKwntnea+LJH3NuUhLuXyxuWv+Ozv6eL3AD3ms+LsAREKjOc5C8weOOYfIdLeH+cJIWEcZeaTLK4LHugC/Z/lAOfNAVXw+ucyByEQp+a3CKbk2uXIDtXZb+a2DtTdZOU/FPEgRumsJdkaCulUL9XwQ+p4Lk3/cOfYMikH/OjL9NLh3OdF9ZDlTech/0rhGeoJAuTZJei4B9bZ9OdnDJ7Vw+i2CfDfoejEDTERdOkLHRIh8+hbJljrZOgOLKPnqOdkKaQU4ufv8EvqWeit+SXi5+nD++TeUufCA/PejOkODvEV2+uQEWXVEOaGGPIjf+knFPncVexhH8Hc3OltIpLjrukFJAchDenpKjbifOprKl/sNulrKpQNQ+vaKkv4I+7zLloQmunILhn1nOf38WfvIe0T9hzgu+tUAMzfv+q6C9caP+oMDpohgeyZGGHajus/KKsOUeo/KaIN8OkpKq8Nx+6nM0AAIu19DUwek++lEDoREukzGXcmm+znHDQj8+z7Ji4g6O5aJQUXVOwNKWMO++zeK2b+tO0hL3jqyOtMMw7uqu1eMyIOle14NrYIL+xi+aTbY+zIDhMmt+vpFsvSVu+RLC351e/WMeP4c+4M9x3d+u8oBZ7SCu0oCczVwfBMHNTUs/DqJpXeeuwfI3fYT+0XKfzebu6aL7Hjv/H9NSbvYu4xNan0Zu/x8djjlfHIEPAaKvDwEJ3PuPK1F13OWPAlGHomQ/FeI1QjafJtJtDTDPB0J2cbjfKPKGUS3fHh+tHabu1H/X3Z6e86EsMoBPJEIMrSsPOjKV/a6PB5LRMYrPKsK7bgK/S7Mp7rlu8c8AfeY/GU8uzaxvKiGy8iyvDRJn0Wo/HkKi0UVvFPKs0ORfO9NZEHIfNT9cbasPa/Do3S1/IQDvwikPM7EJErPPROGM0rdfaiK2MMz/UbLhABqvJnLqbpz/WRM1D1CPQ2M4QMCvF5AJPWFPbzA5LVxPXCH7wni/TTJeIlEvi+JqDf8PMhLvvk9PZ3Lkf3EveCLi8UnPTzM8sCnfbl9VfXNfYt/jXUQ/bLCDPOnPNTDHbV/PjgG+4lIvUuL48NQvdtMA4a+/UGNGTlKfe/8SvfpghEB+QPgfgEDeglAfr0EA8srfgxKNgk9fbVKUXlb/aANW/8vfYcOKX5CRlQ8kzvc/hcEDQR0fiUEFEem/lnFNLRcPeuKWIR4/NSLKQezPeILhD1z/erL+H0jPfPL0r83/eyMX/v0PmENuLpzvjwN+vz3frv8crcNvSF+wXWVPzOB03NDvqHGcopvveDIYjSKPuuJEcns/qcJsPb7voVLT0ddvqDLcbwUfiBLnr0uPcvLz71mffiMRrzP/gUL3/0Q/jML3z0uvizGSfTT/oxHz3P4Po6JUzWK/rmKRDkgPf1KX0gnf6rMZIQrvzPMzrkGfw+M70AmPtP8qDXtBn2/ooFSPt4A0zP5gHtFjcRT/4jJdXQcPs4JdLag/qyJr/cQ/rKK6Tdhvy8KXwSv/tSKlAT5fpOLvLhbP2+LH8Z9P+SNqsCi/vWOlT2Tv3pOLb9gf70+R3UMvw9AkjUffxTE1Yqs/zYEGEkA//3GhLPzf4uGzkqGvxgKtYRbvubLd4UYv8HMOnafftUMRryl/2GNrvxcv99OWwKzvug/MXRjwHJDrnLfQJyF+gdyPyoFU/M/v98HxTOsP3PIBoo8AC5JBzZXf3tJTscL/5OJx4Ymvx5Kt4RwP7AK6sNOgCYMFTlLfwQNHLu7/5l9jbWL/7nDPPPrv/oJT7UIf7HJqQhLv64MVUWnQH1OB/ubwEcOMn0WwC5OdX6JwP2FN7JpgFsEnslZwBCIvIeXP/bIwIlaQAhKtrXaAJKMOUaSwC/M+DoO/5SNzkOVwJN+vPUkQFHJ4AZzgAFLBvpOAOjMQXgrgK2M+QU7QFoOeH/owCA9lPXrgHe/VzVigGUAV7V6wCKBrTSEAFNF+0pDAQeNZ0NRgXj8v7WnAb0AMPVkQRMBaLPBwOCCfPRIwQVDIDRxQNmFX8kngSnIITRPQStIMIpIQb0IwIiJAPBI/PYAAUHJtUZQAUWKpbYcAYPM+QRVAWAN7wHTgdD+drVZgaK+z/TYwbaAbbQ5AjzBnrQ5gVzGlPSsQayKBYaXgSUNKD4CwcIOTjzlQOYGYvM2APmI4nUZQV7JTPasAa6KBEemwjqLebdlwFOMPPnPAW/OG78WwUCORn/aQf98ZPaZQlIEV7PwQrEGAImhgYXJZ7aEwg8JcHcfQhPJrXWlAZ+JY3aEwd0JygYcgYZJ+sYqAbXJwAZgQYMKM8ZygcSKxcabAcSLLvpiwejLoziQgdHMdwXiwi5MvToEgjmNSUOQQtIOnr/pAcODdHRvgi1FXfOcwz1GDgRPglmF2khqgrxIIjQyg64If0lIgduJ4IYFQmaKSLdbAcNKOgYvwc9KmnmKAtY73nc4gmPAj/U3wwgCpnP3AvpGZ/TOwZ+GyIq2gkEIUcmngrRJznixwpyKrYZkgrfKwrsDQpALicXCgpUN9/scgkhKIjgLwtTKX8hSQzzL/XrjwwDGRMangzaJO3Y5gsvLtr1qA1aM7/w9ws89mfasA1L+bHWSw+xBafUbQwIDhfScQxxEaLOWArRLRT3QwoQNND2RQ4o/hvXxg9dAZ7U1A7zFaTPug65HwDUrA37InXbwQ/GKgbgPQ1CLJEIGBFXL+7pYA/0L/QLJg0aMg4RfA3V8Y3ieA7Q8zbb5RKH/J7aUw8dDjPWGQ/5FkYehBCsHP7YoxA/KGPpkQ8ALMcGwg1SLSn4axBpMewUfQ1yNAMJVhCe+S/cjw8jKB8gdBBpLjUZsRKxMQz1ShHmNJf7xRAnMuoGkw9wNzoDVBJ/9njcPBOw8w3fFRJTBJnXHBIpJ/jbLRGEJ3QbmBFILST9xhT8L+UPPhjlAVvwVhGLF3QitBHVE/gbRBZaIFHd5RIdIpMfvxSCLUQY6xFmLLj8HhLCLRL9HxLHLWr9cxN2MP3+1hJDM2cCFRNc7xPjsxKs+u7eNhS+/pnfcRTb/xjb2RVzB+jVPxRZC13VDxHAFaLXRhS6Gk4iphA9HPom+xGKIUkjbRXtJ3jtZBd7KAniSBX/KU32EhVGMRXuBBcg82TiKRntEmXbthOVFvMR+Rn9ItYetRgfJQEdmBZrLBDt2BKhLeoKXxYKL5779hfQM0wDghSB8TXowhbx9hrmYxa89pji9BZeElIZnhahGGTXdxdIJ7zwPBYmKRPyehbhKWb4vhZGLRXzGxjpMVQJmRik+YvgPBgm/vHgwxYxA93bXhlABzQQMRbWDZ8UaBZADaHYThZuEisRpxZvE9UfsBoaFq/ZMBjRHL7YNRgeKrAO+BoQLQYKkhqj9cbsEhdhB6/fHRhbCSza3hiQHsTi9hdiJQ/mbhdXJ0UXMBzVJ7/qJRi1KhEU2RzuKwj3Yxzj9pro7how/EXm/xqjAcnfJBvvBXjhXhwFCmff7hnvCywRNB1DJoHwsxsBKo/zUh6NKaENxhvcMAn4NBm+MAT/DhuE/Ozp6hpi+j3sbBow+tfvchraARf8YBrfAToEphnJDiobWhvrDnfagxkUGO0fhxzXIw0XJBtg+j7sMx2O/Mvw1RzJAMLqQRvCAevltxo+AjAK0BsJCr4VxBypFvPf9RtWF4kZExxsHEfddBsRGq/jkBvfMNkE8R60MbP8qRszMHcAlh5y/OIH+B42/W3sxxwGAo303x1sAvIOlxtsBKgT6hz8D6DfXyKEFp8YAR8gGT/o7h0YHHcW3RjNJPIQOB+UJJjm8ByrLNcCMR9E/xj85x+LACEKvB5GAzvnPx/bCKPjXh5SB2PmaR7PB7bn9RzhCsToXh5JCP/q5B6+DEQSOB7sDB/klyAaEW/hAx4nH6Uahh4G/ob/xB+j/7j2gR5KAJnwux8SBfHrwB7QBMcEnvDCJoUW+h/7CPEH3B5ICAbrCh9lD58Wth1SHi8SsyHNIMHnVR+EHycL/yHOJ2P1jCEmJ2/7nR9EKkT6tCD0LYH6xiNSKx0DnCFkAoENGiDGBHEUSh/1B9P7MCA4B3Tt9yNFC9XqcyAcDU0GvSHpD7HoqR+XFO7rpiI7HdfsGSPbG20T9h+DHwfzWiHLIYsG4yDgK8f+GCGF/sQDmCKDApD8nCOQAQoAnyEuA0EDSSGOA5sHciPIBM33yiHLA6juoCHICrD8AyI2CzX91CLjDhgR1yGpEkf0bSDtEbMIKCKUFcnjpSMuEx3v/x+yI1jxFCM8IQn41iEwI3L8ViFGKMMIRCMnB8kLqCJpBa7z/CE3CYESpCPUCGDxMiLaCsP8TCP5C9H9XyZ6FBEFYCVvEDDuGiSQFeMLayZJF6/uTSPVIGAAciUxCDn/GyS7B3cEiyTrCosKEyWzC+YOaSTgC5j6GyRoDKL0jSUdDPMB9iInEdsMsCPpGUsNgya6HoYJkyWpJYAAxyQeJ4IF0iYGEO/2bCUAEgYUGiPOFCr42Cd4Gb75CyarF+ET8iTbG0719SSYHO3vkSZ7H/z5rCa9ELr6BSnPEIcDNCacF5H+zCf6H+cDCirEEkb+pSbXHV7/oyf5FsYIviloG4YEIgAXAAMAAAABAAQAAgADAAAACAACAAAABQAKAAwAIAAdAAcAEAACAAgAIgARAAYAGQAKAAUAvQF/AbYBDQAFACQAIAAHACEAHQAIAAcADwATAAYADgJMAk4CGwAyACYAUgAZAAUAMgAzACYAJwA1ADcARwAqAB4AWAAfACEAOwBPADwATwAZAFIATwBSADwAQwA2AEEANAA3ADYAIAAcADYAQgA5ACwARwAeAC4AVQBUABoAbgBXAGUAkQJWAn8COAAbAEUARwAuADgANQA4ACsAfgA6AGcAcgFOAUMBWgBJAE0AOgBLAEwAOgBOAEoADgABABgATgBPADsAXABeAFAATgBpAEoAUwA+AF4AVABVAGEAPwBgADAARQAbAEYAOQBZAEkALwATAGgASwASAEwAGAA+AD0AXwAkAFQAZABvAG4AWQBxAE0ASgBpAGsAdABzAGwAcwBfAGwAbABfAHUAdgCCAHcAMACIAJMAlgChAIkAlgB6AKMApABmAIsAZwEjAToBmgCOAJgAmgCjAIwAmACjAJoAjwDIAKYAhwCcAKoAkACHAKoAngCpAJ0AkgBiAJMAjQCnAKUAsADVAJEAxwCyAKIA4ADHAKIApQC2AMkAlwDgALMA5wCyAMwA4ACXAPgA6ADnAMwA4QDyANoA3QBsAsAA3QAWAeQAHgEBAd8A6QD6ANsA0ADlAOMA5gAIAfUAagKLAmkC+QDNAAMBDgH8AOUADgHlAP0AGgHmANQAKAEaAdQA/gAZAfYACAHmABsB9gAPARAB7wDYABQBFwEnARgBGQH0ADIBHAEoAfYAMwEdAQEBKwEhASwB/AAOAS4BKQEqAScBIAHyAEQBOAEtASMBDAFFAUQBXAEUAVEBUQEUAUYBOwE8AVcBSQE+AV8BMAFJAV8BWgFLAUwBMwFbAR0BdAE1AR8BZAFQAXwBbQGwAZIBhwFzAXkBZAF8AXUBfQGJAVIBjwGaAYIBggGuAZsBqAGNAYkBnAGvAa0BowG6AYMBeAHKAYYBtQGXAbYBBwAJACEAAQHuAN8AyAHBAckBwQHCAckB3wHVAcMBzQGrAcAB1gHfAcoB1wHFAcYB/gHMAbQB2QHNAc4B5AHSAdsB7QF5AHgA5QD8AOMA6wHzAdwB4wH0AdwB5AH3AeUB9AHzAfUB+QERAuYB+gH5AdYBIAFEAXUB1gH7AfoBBgL4AecBEAIGAhECDwIGAhACHwIdAhICFAICAhUC4gEXAgUCJwIbAvwBJgIbAicCEwAPAC0AFwIVAgsC8gEsAuwBKgJYAiwCLAJYAiMCLQI1AhYCLwIZAhoCNwItAg0COwIlAjoCRQIvAhoCIAISAkkCGAIkAkwCGAJMAg4CJQIuAkICLwJFAjkCCwICAtoBZwI9AjwCRQIwAjECRgJSAhwCUAI5AkQCUQJoAjwCXgIxAjICVAIyAj8CCQJmAkECewJqAmICXgIyAmQCYQJeAmQCZQJUAkgCVwJBAmYCYAJdAl8CagJgAm4ChAJ0AnUCNgKWAiQCdgI3Ak0CfgKRAn8CgwKWAnIChAJ2Ak0ChQKHAogCTwKFAlwCiQKFAogCaQKLApgCigJoApgCegKiAoYCgAJWAnECswKCApQClAKCApMCeAKXApkCjQKiApsCqQKQAp8CcwJ0ApQCnwKvAqkCoAKAArQCoQK7ArUCnwKqArICsgKqAoECrQKsAncCrwKfArICswKgArQCnQK6ArgCtwKoAroCvAKdAr0CvAK9AqsCqwK9ArkCRQJEAjkCJAAFAAwApwF7AU8BBwAIABQAGQAUAAoAIwAMAAQAHQA3ACsAHwBBABwASwBYACEAGAAWAD4APgAWAFAAPwAOAD0ANABAACcANgBDAEQAMAAlAD8ARgAmACgAKAB8ACkAKQB8AEIAVQAlAGIAhAB8ACgAQgB9AGYAVwCKAEAAewCDAGUAWQA5AGYAnwBtAF4AgACBAHUAgAB1AGEAMABgAIgAMQBwAFYAWQBmAIUAlQCgAHYAjACjAHoAnwBeAJAAkgCAAGMAjAB+AJoAZgC0AIUAagCnAEoAqQBbAF0AfwCBAJEAowCzAJYApQCZAI0AcAB5AIQAnACmAL0AkACqAL8AwACfAJAAowCXALMA0wCrAJ4AxgCTAMUArgCSAMIAigDtAXgAwwDTAJ4A1QCwAMsAvADXAKQA4wDcANEA3gDBAOoA0wDDAPUAugDGAO0A2ADvAAQBuwDXAPAA5QDTAP0A9gDVAMsA9wDtAMYA5wAJAdYALwEWAdsALwHbAPsADQIWAvMBggCgAJUACQHuAB0BLwH7AA0B1AD2ACgB8AATAQsBEgETAdcALQHjACMB8wDsABUBGwHmABoBNQFDAfkAOAEjAfwAKAFLASoBQAEcARAB1AHtAR0BQwFOAQIBSQH/AAcBQAEQAUEBQgEBAU4BLAFGASsBBQEgAUcBXgEvAQ0BNgFQARMBLQE4AVQBVQEvAV4BTAEcAUABXQE3AS0BIwFUATkBMQEbAWkBaQEbAVoBYgFAAUEBQwE1AXQBZQFsAVUBSgE9AW4BbwEwAV8BYAFMAWEBXAFPAXsBgAGOAVQBUgE3AX0B/QEeAicCbQGSAaEBMAFvAXYBjQFGAYkBgQFlAX8BoQGwAW0BhwF4AXMBfAGqAZcBfAG1AXUBjgGAAZoBVAGaAY8BbwFoAaMBkwFwAZQBlgGnAU8BZgF+AX8BVAGPAYABowGDAW8BuwFgAYwBpgGTAZQBYwGNAagBrQGdAZwBnAGeAa8BigGfAZABUAE2Ab8BqwGOAZoB0wGlAYMB7QGCANYAiAGnAbMBlgHHAcYBuQGhAb4BiwJ7ApoCzgHAAZkBmQG8Ac4BuQHaAbABvQG4AZABsgHKAXgBsgGIAcUB0wHeAaUB5QGEAd4BqgG/AdgBLABJAFoAwwHEAd8B6gG4AeABwQHIAdwB3gHTAdIB7ADeABUB2AHuAaoB3QHsAdMB4wGmAeUB1AH4AQ8C1AHVAecB6wH0AfUB4wHlAfcB3wHWAfkBAwLPAdoB9gH0AfUB4gEFAsIB6AH8ARsC/QHXAR4C6gHxAQoC6QHPAQMCSQBZAE0A7wESAiACFAIrAgICDgL2AfcB3gDsAMEAJAIMAiMCHAIKAUYCLAIjAuwBEAIRAi8CJwIyAiYCIgLwAUoC9AHrAdwBFAIVAjUCDQL2ATgCaQJRAu0BSQJAAiACKwIUAjQCNgIkAiMCowJ9Am0CLgIvAjkCNAFPAkYCZwKFAj0CkQJLAlYCmQJjAkcCYwJvAkcCUgJcAngCaQKYAlECagJ7AosCZAJlAn4CgQJwAlcChAJaAncCiAJrAokCswK0AoICiQJtApcCqQKkApACKwIpAgICfAKaAnsCowKoAn0CogKjAogCpgK2ApwCpQKpAo4CuwKhArkCuQKhAoMCpgKnAq4CrgKwArYCuQKDAqsCrgK2AqYCogKHAoYCGQHKAPQAEQAiAC4AJAAMACMABgGvAOwAIQASAEsAPQAOABgAFgAvAFAAKABWAIQANQAnAHgAKgBGACgAogJ6AowCIAA2AEQASAATAC0AMgA1AHgAUAAvAGgAUgANAHMAQQAfAHsAOQBCAGYAZQBBAHsAHwBYAHsAbwBkAIIAdABsAH8AggB2ALEAggDtAW8AtQBxAIUAjgBnAEoAiQChAHcAcgCmAJwAqQBdAJ0AXgCHAJAAvQCmAMgApwBqALYAnQB/AKwAiABtAK0ArwCIAK0AoQCiALIAogCWALMAagCoALYAnwC4ALkAsACAAK4AlwCYAM4ArACRAMMA4ACiALMAmQClAM4AywCwAMoAvQDhANoAvgDbAKoAqQDSANAA0gCrANMAkgC6AMIAvACbAIsApQDYAAQByQDZANgAzADHAN8AxwDgAN8A2wC+AOkA0QDiAM8A4gDRANwA5QDSANMA5gDEANQA4AD4AN8AzgAEAc0AbALkAOoA0ADSAOUAtwBsAsEArwDBAOwAzADfAO4AywDKAP4AwgC6APQAxQCvAPcABQHpANoAugAAAfQA9wCvAAYB6ADuAAkB3gDrABUB9gDLAP4AAgH4APkAzwDiACsB+gDpAAUBFQHrAP8A7QHWAAkBAwEEAe8A2QArARQB3AAtASEBGAEqASkBAgH5AEMBMAEGAfMA9AAAATIBXAEDAe8AXAHvABQBFQH/ADwBMAHzAFgBAAHtADIBCwETAUUBFQE7AUgBJAEvAVUBKAEcAUsBQQEPATIBXAFRAU8BUgEsATcBSAE7AVcBRwEgAXUBIwFnAVQBQQEyAT8BRAFkAXUBVQFeAWUBYwFRAY0BawFCAXIBQgFOAXIBdAFcAXoBXAF7AXoBNwGOAX0BVAFnAYIBZwFKAYIBRwF1AbUBVAGCAZoBSgGRAYIBkgFpAaQBmwGPAYIBbAGBAZ0BbAGdAZ4BoAFsAZ8BaQFgAaQByQGLAZMBjAGLAckBiAF7AacBVwBBAGUAqQE2AQoBfgG1AbYBoAG4AboBCgAUAAgArAG9AbYBtgGXAQACzgG8Ac8BuwHCAb4BsgHLAcoBywGyAcUBrAG2AQACuQG+AdEBAQLgAawBnQKQAn0C4QG4AeoBtAHZAf4B0AEMAtsB5AHeAdIB5QHeAeQB1gHKAfsB/AHFAf0B2QHOAfAB8wHrAfUBhgFrAXIB3wH5AeYB6AHFAfwB8gHqASoCbwJVAkkC0gHsAQwC/gHZARMC8wAVAUgBEQL5ARkC1wH+AR4CGgL6ARsCMwIdAhwC7QEPAiUCIQIHAhMCCQLxAf8BIQITAiIC7QFDAmkCGwImAjACMQImAjICMgInAj8CCQL/AUACIwJYAjYCPAJbAmcCVAIHAkgCSgJLAkgCVwJwAkECRwJ5ApkCVgJLAnECNgJYAnICawKjAm0CfwJWAoACSQJVAlcCNAJzApMCbQJ9AqQCfwKAAqACkwKCAoACmAKLApoClwJtAqQCnAKbAqYCjgKZAqUCdwKWAq0CfQKoArcCVQKvArICoQKVAqwCjwKwAq4CqgKfArwCsAKPArMCqAK2AroCAAADAAEAEQAPAAYAIgAGABcACgALAAwABAABAA4AEQAeAA8ACAAdABAAEgAhAAkADAALAAQAGgAEACUAJQAEAA4AKgApAB4AHwAcACEAIQAcACAAFgAVAC8ABgAVABcATwAJABkAUgAFAA0AIwAEABoANAAnADcAKQBCACwAHgApAC0AUQA8AFIAJgAxAFYAMwAxACYAKAAmAFYALQAsAEgAFQIEAjUCSgBnADoAQwBBAFcAIABEADcARgAqAEUAWgJOAkwCOgB+AFgA9AH2AQ0COgBYAEsATAASAE8AOABFAEcASAAsAFoAWgBNAGgAbgBlAHcAaQBOADsAtQKUApUCPwBTAGAAYQBVAGMATQBxAI8AagBKAGsAJQAwAGIAdQBfAFQAYQB1AFQA5ABsAt0AUABoAHIAdwCVAHYAggBkAHcAcAAzAHkAawBbAIYAXQBzAHQAlgCJAIMAegCDAIwAgwB7AIwAaACPAHIAYgAwAJMAYwBiAJIAmQCYAI0AzAHXAcYBcgCPAKYAoQCUAJUAmACXAKMApACLAJsApwCNAI4AhwByAJwAqwCpAJ4AngCdAKwAhQC0ALsAngCsAMMAugCSAJMApQCnALYACAH9APUApADXALQA2AClAMkA+ACXAM0AzwCoANEAsgDnANYA2QDJAM8A0QCoANAA8wAGAewA4QDxAPIA3gDqAOsAKAEmASUB4QDwAPEA+QD4AM0A5AAWAQcBEQIZAi8C4gAhASsBgwKhAqwCHAH2ABABOgEuAT0BKQEnASYBKgEpASgBKAElARoBTgEeAQIBNwEsASEBLgE6AfwAPgFVAVYBEAEPAUEBBQFTAfoAIwE5AToBDAELAUUBDQEiAV4BSQFIATwBSgE6AT0BWgEaAUsBBQFHAVMBSQEwAVcBygDCAPQAXgEiAWYBYAFaAUwBAAALAAoAXAF0AR8BZgFlAV4BMQFpAVkBbQCfAK0AYAFpAVoBYgFBAXABawFxAVsBagEwAXYBeQFzAXQBnwGdAYEBwwGVAXcBYgGLAWEBhQF3AXEBPQEuAQ4BWQIrAjQCkwGLAWIBgQF/AZABdgGDAaUBgAGYAZsBmQGYAZsBngGcAZ0B9gH0AeMBnwGBAZABnwGeAaABqAGWAWMBZQCDAHcArgGCAZEBhQHDAXcBrgG8AZkBowGgAboBiAGyAYcBkQG8Aa4BjAHJAcIBjAHCAbsBvgGkAbsBwAGrAZoBNQArADcA0QHaAbkBxwHMAcYBzgHNAcABwgHBAeIB/gHXAcwB6AH7AcsB4AEBAvEB4AHxAeoB2wEMAuQB2AHvAe4BRwIcAlMC3QHhAfIB4wH3AfYBAAL/AQEC8QEBAv8B2gEpAgMCDwL4AQYCHwISAggCBAIVAhcC4gEEAhcC/AH9AScCQQE/AXABoQCVAHcA8gEqAiwCFwILAgUCEQHtASUCIgFTAWYBEgIdAj4CAwIpAvABEQLnAeYBLwIuAhACKgJBAlgCOwIRASUCRQIaAjACOQJQAkICtAKAAoICdQJzAi0CHAJSAlMCVAI/AgcCSAIHAiECSgIhAiICQAJmAgkCCgIJAkECJAJaAkwCZAIyAlQCSgJIAiECQAJJAmYCQQJwAlgCYAJfAmECaQJDAlACRAJdAmoCYAJqAl0CdgJ1Ai0CdgItAjcCNgJyApYCrQKDAqwChAJ1AnYCXAKFAokCmQJ5AngCOAAuAAIAjQKMApwCkQJ+AmUCvAG3Ac8BkwJxAlkCcwKUApMClwJ4AokC5ADrAOoAkwKAAnECoQK1ApUClgKDAq0CaAJbAjwCiAKHAqICpQKXAqQCpwKaAp4CigKYAqcCpgKKAqcCogKcAqgCowKiAqgCngKaAnwCpQKkAqkCuAG9AeABdAKEAqwCuAKwArECqwKqArwCugK2ArgCuwK4ArECsQKzArUCuwKxArUCnQK3AroCvQKdArgCvQK4ArsCvQK7ArkCAAAKAAgAGQAJAAcAIAA3AB0ADQBfAHMAFgAYABcAEAA4AAIALQAPAB4AJQEpASoBKQAqACgAOAA1ABsAXwJdAjECEQAuAB4ASABaABMAGAIOAvcBxQGzAcYBNwBEADYAKwA4ABAA1wC7ALQAVAAkACMAMgB4ADMANABXAEAAJwBAAHgAQgB8AH0AUwA/AD0AsACBAIAAMAFYAVcBUgBdAFEAggCxAKAAMQAzAHAAaABNAI8AXABQAHIAYwBVAGIAYwCAAGEAWAB+AIwAWwBRAF0AcwBdAFIAegCWAIMASwIoAnECfQB8AIsAPgBTAD0AcQBZAIUAiABgAG0ANgGpAb8BqQCGAFsArwKOAqkCHQIKARwChQC7ALUAqACGAKkAlQCUANYA1gCCAJUAvgCcAL0AtwC4AJ8AxgC6AJMA1gCUALIAxwDMALIAmwC8AKQA2gC+AL0AvwDdAJAAwAC3AJ8AjgCNAJgAuwDwALUAqADPALYAHQFxAXcB1QDUAMQA3QDAAJAAzwDJALYAwABsArcAwgDKAK4A/wBJATwB4wDRANAA4QDIAPAA2wAWAb8AKgBHAEUAbALdAOoAHgH4AAIB9QD9ANMA9gDUANUAAAG6AO0AxQD3AMYA7QEJAR0BYAG7AaQBWAHzAEgB8QDwAAsB8gAFAdoAZABuAHcA5wDoAAkBvAASAdcAFwABAAMAKwHZAM8A8ADXABMBBwH/AOQA7gABAR0BAwE1AfkADAHxAAsBIAEFAfIALQHcAOMAVAAjABoA/AAjAeMALwEkARYBJwEXASYBFgEkAQcBGAEnASoBagHtAPcAbwGDAXYBOQE4AfwAGwAmAEYA8ADIALUAEgE2ARMBJAE+AQcBGwExAQgBWwEBAUIBNwEhAS0BWwFxAR0BSQEHAT4BTQHtAGoBRQETAVABmwGaAYABSAFXATwBPwHtAE0BHQGVAdQBXQEtAVQBGQEPAfYAwQBsAuoARQFkAUQBRgGNAVEBUAJDAkICYQFAAWIBZgFTAX4BaAFvAV8BkwFiAXABlQEdAXcBfwFlAWYBjgE3AV0BgQFsAWUBdgGEAU0BhAE/AU0BiAF5AXoBkQFKAW4BPwGEAXABjAFgAWEBawGGAYUBWQGiAW4BhAGUAXABbAGeAZ8BWQGSAaIBogGRAW4BpgGUAYQBeAGHAbIBFQATAC8AwAGYAZkBnwGvAZ4BvAGiAbcBuQGwAaEBpQGEAXYB1AGVAbEBUAG/AaoBygGFAYYBuAGvAYoBuAGKAZABqAG0AcwBpgHJAZMBhQHEAcMBCgESAXkAzAHHAagB0wGDAboBhAGlAd4B3QHTAboB4wHJAaYBsQHVAdQB2gHPAbcBwgHRAb4B1QDEAJEAvwHvAdgBlwGqAe4BlwHuAQACvwGpAQgCvwEIAu8BDwIQAiUC1AHnAfgB5wHVAeYB7gH/AQACAAIBAqwBBALcAfMBBQLRAcIB7gHvASAC8wEWAgQC7wEIAhIC8AEiAtkBAgIpAtoB8gHsAd0BBgLnAREC5AEYAvcB+gH7ARsCAAAEAAsAfgG2AX8BIwIMAuwBNgAcAEEA/gEHAh4CXgA+AFAAPAJ5AO0BeQA8Aj0CEAIuAiUCHQIzAkcCKAJKAvABOAJOAk0CGgElAUsBUwEiAfoAPgIdAkcCKwJZAikCCgJBAioCOAIOAk4CNwI4Ak0COwI6AkICPALtAVECXgJfAjECbAFWAVUBNAGFAk8CRAJFAl0CRgJcAlICYgJgAmECZgJJAlcCcAJyAlgCJAKWAloCHQIfAgoBhwJbAoYCewJiAm4CZAJUAmUCkwJZAjQCcwI1Ai0CdwJaApYChAJNAk4CRAJqAmkCUgJ4AnkCUwJSAnkCewJuAnwCYQJkAn4CpAJ9ApACZwKHAoUCegKKAowChgKKAnoCawKIAqMCbwKOAq8CVQKBAlcCqgJyAnACTgBMAE8AigKGAmgCCgF5AD0CeAJcAokCnwKQAp0CmwKMAo0CngJ+ApICcgKrAoMCrgGZAZsBlwKlApkCvAKfAp0C8gAMAUQBqwJyAqoCpwHGAbMBEwAVAAYArAKVAnQCIgADAAIAGAABABcAFAAZAAcAFwAVABYAEgAJAE8ALgAiAAIAJQAOAD8ANQAyABsAKwAQAB0ALQApACwAVwA0AEMAWwA7ADwANQIEAhYCPQFZAW4BVQAaACUAEwBaAGgAWwA8AFEAVwBuAG8AYABTAG0AbQBTAF4AigBXAG8AfgBnAI4AdwCDAIkAhABWAHAAewBYAIwAhwBcAHIAhgBqAGsAhwBeAFwAfwBsAIEAsQB2AKAAfACEAIsAXQB0AJ0AnQB0AH8AjwBxALUAjgBKAKcAogChAJYAtABmAKQAagCGAKgArAB/AJEAsgCUAKEAyACPALUAqgCcAL4AwQC5ALgArwCtALkArgCAAJIAxQCIAK8AkwCIAMUAmACZAM4AqQCrANIAwQC4ALcAFwEYASkBwwCRAMQAeQCLAIQAsACuAMoAzQAEAQMB4QC9AMgA0ACoAKkABAHOAKUAPQI0AUYCwwDEAOYA6QC+ANoA7gDoAMwAigB4AEAA9QDDAOYAeQASAbwA+wDbAPoAFgHdAL8A4gDcACEB7AHSAdMB/wDrAOQAfgJ/ApICmAKaAqcC1AEPAu0BDAHyAPEAFQICAgsCIgH7APoADQH7ACIB/QA9AQ4BSwElASoB/QAIAT0BNQEDAR8BiwB5ALwAkgKPAqcCJQEmASkBtgKoApwCPQEIATEB9wAGATABMgEPARkBGwEaAVoBHwEDAVwBMwEBAVsBhgJbAmgCNgESAQoBRgEUASsBOwEVATwBBwL+ARMCRgEsAVIB2wC/AKoAOAE5AVQBVwFIAUkBSgFnAToBagH3ADABTAFLARwBcwFyAUMBjwGYAYAB3wHEAcoBPQExAVkBTAFAAWEBTwFRAWMBZAFFAVABWwFCAWsBcwFDAXQBbAE+AVYBXwE+AWgBkgGwAaIBtQF+AUcBaAE+AWwBdgFNAWoBeAGGAXIBeAFyAXMBiQFGAVIB5QGmAYQB9AENAvMBaAFsAYoBOgE5AfwAcQFrAYUBCgE9AkYCiAF6AXsBlgFPAWMBfAFQAaoBoAFoAYoBjAFhAYsBqwGJAX0BqwF9AY4BngGdAa0BoAGKAWwBowFoAaABtQF8AZcBwAGbAZgBGQL6ARoCoAGeAa8BoQGSAaQBhwF5AYgBaQGSAVkBxgGnAZYBkAF/Ab0BoAGvAbgBgQBsAHUAogGwAbcBlQHDAdUBlgGoAccBoQGkAb4B1QGxAZUBxAGFAcoBxQGIAbMBtAGJAasBzQG0AasBugG4AeEByAHJAdwB2QG0Ac0B6QHOAc8BugHhAd0BDALQAdIB4gHBAdwB3AHJAeMB1QHfAeYBywHFAegBCAKpAQoBdAKVApQC/QHFAdcBCAIKAR8C4QHqAfIB4gHcAQQCzgHpAfAB0QELAtoB+wHoARsClwDOAM0AEwLZASIC2gG3AbABLAA5AEkA0QEFAgsCOwLtAREB4AG9AawB7gEgAv8BCgLxAQkCKgLqAQoC5AEMAhgC2ADZABQB/wEgAkAC8AHpAQMCGAIMAiQCLQIWAg0CMAIaAhsCZgB9AIsAJwIeAj8CHgIHAj8CQwLtATsCNAIUAjUCQgI6AiUCQgI5AjoCSgIoAksCKAIpAlkCPgJvAkkCAQEeAU4BNAE9AoUCJgIxAjACXAJGAk8CeQJHAlMCPgJHAm8CGQH+AMoASAJLApECUAJEAmkCmwKiAowCbgJiAmoCbgJiAmECZQJIApECKAJZAnECNAI1AnMChAJOAloCaAJRApgCaQBbAGsAfAJuAmECfAJhAn4CiQJrAm0CjgJjApkCbwJjAo4CigKmApsCOAL2AQ4CnAKMApsCjwKgArMCVQJvAq8CoAKSAn8CqgJwAoECogKNApwChAJ3AqwCfAJ+Ap4CngKSAqcCpwKPAq4CtwKdAn0CjgFdAVQBnwC5AK0A7QA/ATIBsgKBAlUCswKUArUCtgKwArgCsQKwArMC+wHKAcsBEgI+AkkCKAEpASYBMwB4AHkAPgEkAVUBegF5AXQBnwGeAZ0BRwIzAhwCQwI7AkICdQJ0AnMC0gHQAdsBvAGRAaIBDQAkAF8AsACRAIEAfgCOAJoAHgHfAPgASAFXAVgBmwHAAZoBnwGKAa8BqAGJAbQBQgIuAjkCDQI4AjcCXQJFAjECYgJuAmAChwJnAlsCjAKKApsCTgA6AEwAjwKSAqAC3QBsAuoAQwA0ADYAWwBpADsAfgFTAUcBwQCvALkAFwEpASYBKQIoAvABjwGbAZgBngGtAa8BGQL5AfoBXgJhAl8C7QGKAG8AGhgcHBkdKiYrHhsfHxwhIB0hHhsfIR4iIh8jIyAkIyAkIB0hJCElJCEmJiInIB0hHxwgIR4jFhQXGRcbHRsfJCElIyAkHxwgGBYZIB0hHhsfJCAlGxkdIh8jFBIWHBoeGhgcIR4jFxUYIB0hGRcbHhsfFRMXGxgcJCAlIB0iIB0hGxkdHBkdIB4iHBoeFRQXHxwgGBYaExIVIR4iHBoeFBIWIh8jIyAlIR4iFxUZHRoeGRcbIR4jGRcaIh8jHBoeFhQYHhsfGhgcHBoeIR4iIh8kHhsgGxkdGxgcHhsgIB0iIR4iKSUqHRsfHRofIB0hIB0hHxwgIR4jGRcbHRoeGRcbGRcbIB0hGhgcGBYaIyAkFRMXERATFhQYFxUZDg0QIh8jGhgcGhcbDAsOGBYaDw4RIB0hHBkdGhcbDAsOGhgcDQwPHxwgGhgcGhgbDAsOEQ8TIR4iExEUFRMXIR4iHxwgDAsOHhsfGhgcIB4iERATGBYaHBoeDAsOHx0hHBoeHRsfIB0hGxkdDAsOFRMWGRcbHhwgHBoeGRcbHBkdHBoeDAsOHhwgGBYZFxUYFRMXGhgcDAsOHRoeGRcbGxkdHhwgIh8jHRoeGxkdHBoeGhgcGxgcJyQpHBoeHhsfGRcaIh8kHhsfGBYaFxUZIyAkExEVHhwgHxwgEA8SIh8kIR4iHxwgGhgcFhQYIB0hHBkdIyAkHRoeGRcbJiMnIh8kIyAlGBYaIB0hFRMXIyAkJCElHBoeGxkdIh8jJSInIB0hHRsfGxkdIR4iIh8jGRcbIh8jIB0iIyAlFBIWIB0iIB0iGxkdIh8jEA8SFxUZJCAlIB0hJSInIyAlHBkdIyAkJSImHhsfHx0hGRcbIR4iIB0iHhsfIh8jHRsfIB0hHRsfHRsfHRsfIR4iFxUYIyAlGRcaHBoeHRsfHRoeHhwgDAsOIB0hExEVGhgbHRsfGhcbIB0hIR4iDw4RGBYaHRoeJSInHhsfGxkdHxwgHRsfHhsfGxkdHRsfIR4iHBkdGBYZIh8jIR4jIB0hIh8kGRYaHxwhDAsOIh8jIyAkGRYaGxgcIB0iIR4jFxUYHhsgIB0hIB0iJyMoHBoeHhwgGhcbIh8jFxUZHhwgHhwgHxwgIR4iHRoeIB0hHxwgERATDAsOIB0hJiInExIVIB4iIB0iFhQXGRcbGBYaExEUDAsODQsPJCElDAsOGhgcHxwgHhwgKycsIB0hHBoeIyAlJyMoEA4RFBIWJSInJCElDAsOIR4jGBYaJCEmFxUZIR4jHhsfIyAkHhsfGxgcEA8SHxwgHx0hDAsOHhwgFRMXIR4iEhAUEA8SJSImGxkdFhQYDAsOHxwgJSImHhsfIR4iFRMXJiMnHhwgJyQoJCElDAsODAsODgwQIyAlHhsfIR4iEA8SHRoeHxwgFxUYHxwgExEVHhsfHxwgHRsfHhsfHBoeIR4iHBoeIh8kIyAkHhsfFxUZDAsOHRsfExEVJCAlIyAkHhsgHBkdHxwhDAsOIR4jGxgcGxgcDAsOIB0iHxwhHBoeHxwhIh8jIh8jIh8kGRYaGhgcGhgbHBkdKycsHxwgHhsgGhcbIyAlDQwPGxkdHxwgFhQYHhwgIR4iHxwhExEVJSImJCAlFBIWGRcbGRcaHBkdHhsfFRQXIB0iIyAlHhsgHhsfDg0QHhsfFxUZGBYaHx0hIB0hHRsfIh8jGBYZGRcbIB0iDQwPGxkdGxkcHBoeHhsfKycsGhgcGBYaIR4iEhEUHRsfHhsgIB0iHhwgDAsOEhAUEA8SDAsOGBYaDgwQIB0hIR4iHhwgHhsfGRcbHRoeIh8jIR4jIh8jIyAkIB0hHRsfHBoeIh8jIB4iHRsfIB0iHRoeDw0RHRoeHhsfIh8jFRQXGxgcGBYZFhQYIB0iIB0hGRcbHhsfFRMWIB0hIR4iFRMXIx8kFxUZGBYaGRcaHRsfHRsfHRsfHhsgHRofIh8jHRoeIyAkHRsfHBkdEA8SGxgcGxkdFxUYIB0hFhQYEhEUIh8jFxUZFRMXHxwgGhcbEA4SDg0QGhgcFRMWDw4REQ8TDQwPFxUZGxgcHhsfDAsOFBIVExEVEhEUGxkdGRcbEhAUEA8SGxkdJSEmDAsOFhQYEQ8TGhgcHhsfJCElDAsOHhsfDw4RFxUZHhsfGBYaIyAkHx0hIyAlHBkdGxgcIR4jGhgcIB0hKycsIB0hGhgcGBYaDg0QFBIWDQwPExIVGhgcEhEUExIVHBkdFhQYIh8jIB0iIh8kFxUYJCEmHhsfHRsfHBkdHBoeHBkdHxwgGxkcKSYrFhQYGRYaHxwhDQwPJCElIR4iJCElJSEmHxwgDw4RIh8jGxkdHxwgIB0iHBkdFRMWHRofGxgcHBkdHhsgHBkdEQ8TFxUYIB0hHxwgIyAlEA8SGxkdHRoeIR4iJyQoGhcbJCAlIx8kIR4jJCEmIh8jHhwgGhgcDw4RGxkdHRsfIR4iEhEUGhcbHRsfKCUqGhcbFhQYJSEmKiYrHxwgJiMnGBUZFBMWGhcbFxUZHRsfHxwgIx8kFxUYIB4iIh8jIB4iHBkdIR4jHxwgKSYqJCElHhsfIB0iIB0iIB0hIh8jIR4iIR4jHRoeHhwgKCQpHxwgHxwgGRcbHBoeGhgcFhQXERATHxwgGBYaGxkdEA4SHhsfIB0hExEVFxUZHRsfHBoeGBYaExIVKCQpDw4RHhsgJCElKCUqIB0hIR4jHhsfFxUZHhsfFhQXJSInHxwgGhcbFBIWIyAkGxkdHxwhIh8kGRcbIR4jIyAkExIVIR4iGxkdIx8kIh8jHRsfGxkdFBIWHhwgGhgcEA4RIR4iGhgbHhsfIB0iFxUZIh8jHhsgJCElGxkdGxkcHBoeGhgcEhAUHRsfFBIVDAsOHRsfHBkdHRsfIB0hIR4iDw4RHhsgExIVDAsODAsODQwPKiYrIyAkFhQXDg0QHhsfHhsfDQwPHxwgIB0hDQwPIB0hEA8SIB0hExEVFxUZIh8jIh8jIh8kGhcbFBIWIB0iIyAkGRcbJyMoGhcbGhgcFxUZDAsOHBoeHhsfIR4iEhAUHxwhGRcbFhQYJiMnDAsODAsODAsOFBMWDQwPDAsOIh8kIR4iIh8jIR4jEA4SIB0hIB0hFhQYHhsgJCEmIyAkGhgcFxUZGxkdHBoeHRoeEhAUGxkcJiMoJCAlHRoeDQwPIyAlJiInJiInGxkdIh8jGRcaGhgcIh4jIB0hDg0QEhAUIB0hIh8jJSImJyQpIh8kDAsOIB4iJSImGhgcJSImHBoeIB0iJSImHBoeGhgcHRoeHhsfIh8jIh8jIB0hIh8jIR4iHx0hHRofIh8jIB0hIh8jIB0hFhQYIB0iHRoeIR4iGhgcIyAkHRoeFhQYHRsfGxkdIh8jHxwgDAsOIR4jFxUZHBoeIh8jHhsfFhQYIh8jHBkdHhsfHRoeJSEmKSUqJSEmGRYaIB0hGhcbJSEmIh8jIR4jHRoeIB0hFxUYIB0hHBkdHxwgIh8jIh8kHRsfGxkdHxwgIyAlJyQoJyMoHRsfFxUYFxUZJCEmGBYaDAsOIB0hERATIB0hGhcbEhAUHhsfFxUZDAsOHhsfIh8kGRcbHxwgHRsfGhgbHhsfIh8jIyAkDQwPHhwgDAsOFxUYHxwgHhsfIB0hIh8kHBkdHRoeJCAlJiMnHxwgHhsfJyMoIR4iKCQpJyMoHxwhHxwgLCgtIR4iGhgcIh8jDQwPIh8jFxUYHBoeGRcaHxwhIyAkIB0hHxwgGxgcHBoeHhsgHhwgIh4jIR4jGxgcIB0iGRcbGRcbERATGxkdGRcbKSUqGxkdEhATIyAkFhQYGxkdIR4jIB0hDQwPGxkdExEUHhsfGxkdJSImHhwgIR4jHxwhGhgcHx0hHRsfIB0hGhgcHBoeHhwgIB0hGRcaEhEUIyAkDAsOIyAkDAsOIyAlJyMoDAsOFxUZHhsfIh8jIR4jJCElKCQpHBkdGRcbFRMWJCElIh8jDQwPDAsOHx0hIB0iExEVFxUZHRoeHxwhIB0iIB0iIyAlIyAlIx8kJyMoKiYrGxkdJyMoHxwgIB0hIh8jGhgcHhwgHBoeJSImHRsfHRsfKSYqDAsOHhsgJCAlJiMnGBYaIB0iExEVDAsOGRcbGRcbIyAkExEUIh8jIB0hDAsOEA4SHRsfHBkdIB0hGBYZIh8jIh8kHRoeIyAkHxwgGhgcGxkdGxgcIR4iJSEmHRofHhsfIyAlIh8jGhgcGhgcJCElIR4iHhsgGhgcGxkdJCEmFhQYIR4iHxwgHRoeIB0hIyAlHBkdGBYaIyAlIh8jFBIVHhwgJCAlGxkcHhwgIB0iFhQYIh8jHBkdIyAkDQwPKSUqJyMoIR4iIR4iJCEmHhsfDQwPHhwgHRoeEQ8THBkdHBoeHRoeEA8SGRcbGxkdIB0hIyAlHxwgDQwPIR4jHBkdJiMnHRsfIR4iHRoeIyAkIB0iHhsfGhgcEA4SHhsfDw4RGBUZExEUHxwgIh8jJCEmHBkdGxgcExEVHBoeHBkdDAsOHxwgHRoeExEVKCQpIR4iHBoeIR4iGBYZHxwgIB0iIyAlFxUYHhsfHhwgJCElGxkdJyMoGhcbGxkdIB4iFBIWHxwgFxUZFxUZIh8jHRoeIh8jHRsfHhsfHhsfDg0QIB0hHx0hIB0hHhwgJiInJCElIR4iIh8jIB4iJCEmIh8jIB0hGhgbHBoeHxwgGRcaGxkdGhgcHBkdHRofHxwhDg0QFRMXExEUIyAkIB0hJCAlGxgcGhgcDAsOIyAkGRcbExIVHhsfIR4iHhsfHRoeDAsOHx0hHhsfIR4jHhsfFxUZExEVIh8kIh8kIB0iHxwgGRcbHBkdHBkdEQ8TGxgcExEVJCElIR4iFBIWDQwPIB0hHxwhDQwPGhgcDAsOHRoeIR4iGxgcEA8SGRcaHBkdJSEmHBoeIyAkHBoeEhAUIB0hIR4iIR4iExIVDg0QGxkdJSEmEhEUGRcaDQwPHhsfDw4RHRoeIB0hIR4iIx8kGhcbDgwQHhsfEhEUIyAlFhQXIR4iGBYaFhQYFhQYHRofERATFhQYDg0QIR4iFhQYHxwgHBoeIB4iGhgcHBoeHxwgHhsgDAsODAsOIR4iHBkdDQwPHBoeDAsOEQ8TJCAlGhgbHRoeIh8jDAsOIB0hHRoeHBoeGxkdGxkcGxkcIR4iHBkdHBkdJCElIyAkDAsOHBkdHxwhJiMnDQwPDQwPEQ8TIR4iIR4iIR4iHhsfFhQXIB0hIyAkExEVGxkdGxkdIR4jKSUqJCEmIB0iIR4iIyAkJCElJSEmHBoeKSUqIh8kGRcaGhgbHRsfGxkdGRYaEhATJiInIR4jIyAlIh8jGhgcHx0hEhEUDAsOGRcbGBYaHhwgKSUqExEVGhgcHxwgHBkdIyAkEA8SIB0iFhQYERATDAsODQwPIyAkHRofIB0hHBoeFBIVHRofGBUZGxkdDw0QGhgcGxkcHBoeHRoeDAsOFBIWIB0iGxgcIh8jExEVHRofIR4iIh8jGBYaGBYaFhQYHBoeGRcaIB0hIyAlHBoeGBYZIR4jDAsODAsOGRYaHBkdFxUZDAsOIR4iIB0hIh8kDAsOGxgcHxwgHx0hHhwgHRsfDw4RGBYaDAsOHBoeHRsfHxwgHBoeDAsOIB0hDQwPGhgcGxgcDAsOFxUZHBoeIyAkFhQYDAsOGhgcDAsODAsOHBkdGBYaDQwP"],kp=[301,444,"DgaMBcwlbAevBmElyghAB+wkKAqiB3Ekhgv+B+Ej5Aw+CDEjQg5dCI0ioA9nCOwh/hBXCEghXBL7B6MguhNYB/QfGBV9BvUedhYoBaMd1BfAA7QaDgZkBe0lbAccBgwmygiIBvElKArfBnUlhgs0B/gk5AxxB3QkQg6UB9kjoA+oBzcj/hClB4EiXBJXB6shuhPHBtYgGBUIBn0fdhbdBOId1BeiA60aDgYcBd4lbAcTBa4lygg/BY8lKAp/BXElhgvHBcgk5AwABk8kQg4rBsojoA9SBj0j/hBkBosiXBIwBrchuhPCBaMgGBU1BV8fdhZWBK0d1BdsA2caDgbsBK4lbAdjBLYkyghjBGokKAqUBBskhgvVBMUj5AwKBUUjQg46BbgioA9tBSki/hCOBachXBJrBdIguhMUBcwfGBWoBNAedhb9AyAd1BdIAx8a8vmMBcwllPivBmElNvdAB+wk2PWiB3EkevT+B+EjHPM+CDEjvvFdCI0iYPBnCOwhAu9XCEghpO37B6MgRuxYB/Qf6Op9BvUeiukoBaMdLOjAA7Qa8vlkBe0llPgcBgwmNveIBvEl2PXfBnUlevQ0B/gkHPNxB3QkvvGUB9kjYPCoBzcjAu+lB4EipO1XB6shRuzHBtYg6OoIBn0fiundBOIdLOiiA60a8vkcBd4llPgTBa4lNvc/BY8l2PV/BXElevTHBcgkHPMABk8kvvErBsojYPBSBj0jAu9kBosipO0wBrchRuzCBaMg6Oo1BV8fiulWBK0dLOhsA2ca8vnsBK4llPhjBLYkNvdjBGok2PWUBBskevTVBMUjHPMKBUUjvvE6BbgiYPBtBSkiAu+OBachpO1rBdIgRuwUBcwf6OqoBNAeiun9AyAdLOhIAx8aKPaR52gkWPac53gk6Pa756Uk0fft5+QkCvkw6DgliPp+6H8lPPzN6KYlFP4O6bwlAADX6Mcl7AEO6bwlxAPN6KYleAV+6H8l9gYw6DglLwjt5+QkGAm756UkqAmc53gk2AmR52gkKPaK57kkWPaP588k6Paf5wkl0fe651glCvng570liPoQ6AomPPxG6D0mFP516F0mAABQ6G4m7AF16F0mxANG6D0meAUQ6Aom9gbg570lLwi651glGAmf5wklqAmP588k2AmK57kkKPZ9580kWPZ45+kk6PZs5y8l0fdc544lCvlO5+8liPpJ50smPPxN54YmFP5d57MmAABa58gm7AFd57MmxANN54YmeAVJ50sm9gZO5+8lLwhc544lGAls5y8lqAl45+kk2Al9580kKPZx57kkWPZj59Yk6PY95xwl0fcG53clCvnK5swliPqT5igmPPxr5mAmFP5e5osmAAB65qAm7AFe5osmxANr5mAmeAWT5igm9gbK5swlLwgG53clGAk95xwlqAlj59Yk2Alx57kkKPZt52kkWPZd54Ak6PYq57wk0ffi5gYlCvmR5k0liPpH5pwlPPwQ5sklFP745e0lAAAb5gAm7AH45e0lxAMQ5skleAVH5pwl9gaR5k0lLwji5gYlGAkq57wkqAld54Ak2Alt52kkKPZp57kkWPZZ59ok6PYS5yol0few5oglCvlG5uUliPrm5U0mPPyd5YwmFP575bsmAACb5dIm7AF75bsmxAOd5YwmeAXm5U0m9gZG5uUlLwiw5oglGAkS5yolqAlZ59ok2Alp57kkKPZe580kWPZO5/Mk6PbN5lMl0fcf5rMlCvlr5RsmiPrJ5I8mPPxP5N0mFP4P5BInAAAn5Cwn7AEP5BInxANP5N0meAXJ5I8m9gZr5RsmLwgf5rMlGAnN5lMlqAlO5/Mk2Ale580kKPZS57kkWPZC59Uk6PaG5iEl0feL5WQlCvmK5LAliPql4womPPz34k4mFP6a4nYmAACp4owm7AGa4nYmxAP34k4meAWl4wom9gaK5LAlLwiL5WQlGAmG5iElqAlC59Uk2AlS57kkKPZK52kkWPY6534k6PZW5rgk0fco5eokCvn04yMliPri4mslPPwS4qYlFP6h4cUlAACq4dgl7AGh4cUlxAMS4qYleAXi4msl9gb04yMlLwgo5eokGAlW5rgkqAk6534k2AlK52kkPgOc8G4oOwOj8HQoNAOm8HooLQOj8HwoKgOc8HgoLQOV8G4oNAOS8GcoOwOV8GcoPgOc8G4odAT88OQnFgRR8UQoNAM88cUoUgLJ8Agp9AE88JYoUgLn7/AnNAP875QnFgRv8L0ndAT88OQnwvyc8G4oxfyj8HQozPym8Hoo0/yj8Hwo1vyc8Hgo0/yV8G4ozPyS8GcoxfyV8Gcowvyc8G4ojPv88OQn6vtR8UQozPw88cUorv3J8AgpDP488JYorv3n7/AnzPz875Qn6vtv8L0njPv88OQnAAAOAAEAAQAOAA8AAQAPAAIAAgAPABAAAgAQAAMAAwAQABEAAwARAAQABAARABIABAASAAUABQASABMABQATAAYABgATABQABgAUAAcABwAUABUABwAVAAgACAAVABYACAAWAAkACQAWABcACQAXAAoACgAXABgACgAYAAsACwAYABkACwAZAAwADAAZABoADAAaAA0ADQAaABsADgAcAA8ADwAcAB0ADwAdABAAEAAdAB4AEAAeABEAEQAeAB8AEQAfABIAEgAfACAAEgAgABMAEwAgACEAEwAhABQAFAAhACIAFAAiABUAFQAiACMAFQAjABYAFgAjACQAFgAkABcAFwAkACUAFwAlABgAGAAlACYAGAAmABkAGQAmACcAGQAnABoAGgAnACgAGgAoABsAGwAoACkAHAAqAB0AHQAqACsAHQArAB4AHgArACwAHgAsAB8AHwAsAC0AHwAtACAAIAAtAC4AIAAuACEAIQAuAC8AIQAvACIAIgAvADAAIgAwACMAIwAwADEAIwAxACQAJAAxADIAJAAyACUAJQAyADMAJQAzACYAJgAzADQAJgA0ACcAJwA0ADUAJwA1ACgAKAA1ADYAKAA2ACkAKQA2ADcAOQBGADgARwBGADkAOgBHADkASABHADoAOwBIADoASQBIADsAPABJADsASgBJADwAPQBKADwASwBKAD0APgBLAD0ATABLAD4APwBMAD4ATQBMAD8AQABNAD8ATgBNAEAAQQBOAEAATwBOAEEAQgBPAEEAUABPAEIAQwBQAEIAUQBQAEMARABRAEMAUgBRAEQARQBSAEQAUwBSAEUARwBUAEYAVQBUAEcASABVAEcAVgBVAEgASQBWAEgAVwBWAEkASgBXAEkAWABXAEoASwBYAEoAWQBYAEsATABZAEsAWgBZAEwATQBaAEwAWwBaAE0ATgBbAE0AXABbAE4ATwBcAE4AXQBcAE8AUABdAE8AXgBdAFAAUQBeAFAAXwBeAFEAUgBfAFEAYABfAFIAUwBgAFIAYQBgAFMAVQBiAFQAYwBiAFUAVgBjAFUAZABjAFYAVwBkAFYAZQBkAFcAWABlAFcAZgBlAFgAWQBmAFgAZwBmAFkAWgBnAFkAaABnAFoAWwBoAFoAaQBoAFsAXABpAFsAagBpAFwAXQBqAFwAawBqAF0AXgBrAF0AbABrAF4AXwBsAF4AbQBsAF8AYABtAF8AbgBtAGAAYQBuAGAAbwBuAGEAcACBAHEAcQCBAIIAcQCCAHIAcgCCAIMAcgCDAHMAcwCDAIQAcwCEAHQAdACEAIUAdACFAHUAdQCFAIYAdQCGAHYAdgCGAIcAdgCHAHcAdwCHAIgAdwCIAHgAeACIAIkAeACJAHkAeQCJAIoAeQCKAHoAegCKAIsAegCLAHsAewCLAIwAewCMAHwAfACMAI0AfACNAH0AfQCNAI4AfQCOAH4AfgCOAI8AfgCPAH8AfwCPAJAAfwCQAIAAgACQAJEAgQCSAIIAggCSAJMAggCTAIMAgwCTAJQAgwCUAIQAhACUAJUAhACVAIUAhQCVAJYAhQCWAIYAhgCWAJcAhgCXAIcAhwCXAJgAhwCYAIgAiACYAJkAiACZAIkAiQCZAJoAiQCaAIoAigCaAJsAigCbAIsAiwCbAJwAiwCcAIwAjACcAJ0AjACdAI0AjQCdAJ4AjQCeAI4AjgCeAJ8AjgCfAI8AjwCfAKAAjwCgAJAAkACgAKEAkAChAJEAkQChAKIAkgCjAJMAkwCjAKQAkwCkAJQAlACkAKUAlAClAJUAlQClAKYAlQCmAJYAlgCmAKcAlgCnAJcAlwCnAKgAlwCoAJgAmACoAKkAmACpAJkAmQCpAKoAmQCqAJoAmgCqAKsAmgCrAJsAmwCrAKwAmwCsAJwAnACsAK0AnACtAJ0AnQCtAK4AnQCuAJ4AngCuAK8AngCvAJ8AnwCvALAAnwCwAKAAoACwALEAoACxAKEAoQCxALIAoQCyAKIAogCyALMAowC0AKQApAC0ALUApAC1AKUApQC1ALYApQC2AKYApgC2ALcApgC3AKcApwC3ALgApwC4AKgAqAC4ALkAqAC5AKkAqQC5ALoAqQC6AKoAqgC6ALsAqgC7AKsAqwC7ALwAqwC8AKwArAC8AL0ArAC9AK0ArQC9AL4ArQC+AK4ArgC+AL8ArgC/AK8ArwC/AMAArwDAALAAsADAAMEAsADBALEAsQDBAMIAsQDCALIAsgDCAMMAsgDDALMAswDDAMQAtADFALUAtQDFAMYAtQDGALYAtgDGAMcAtgDHALcAtwDHAMgAtwDIALgAuADIAMkAuADJALkAuQDJAMoAuQDKALoAugDKAMsAugDLALsAuwDLAMwAuwDMALwAvADMAM0AvADNAL0AvQDNAM4AvQDOAL4AvgDOAM8AvgDPAL8AvwDPANAAvwDQAMAAwADQANEAwADRAMEAwQDRANIAwQDSAMIAwgDSANMAwgDTAMMAwwDTANQAwwDUAMQAxADUANUAxQDWAMYAxgDWANcAxgDXAMcAxwDXANgAxwDYAMgAyADYANkAyADZAMkAyQDZANoAyQDaAMoAygDaANsAygDbAMsAywDbANwAywDcAMwAzADcAN0AzADdAM0AzQDdAN4AzQDeAM4AzgDeAN8AzgDfAM8AzwDfAOAAzwDgANAA0ADgAOEA0ADhANEA0QDhAOIA0QDiANIA0gDiAOMA0gDjANMA0wDjAOQA0wDkANQA1ADkAOUA1ADlANUA1QDlAOYA1gDnANcA1wDnAOgA1wDoANgA2ADoAOkA2ADpANkA2QDpAOoA2QDqANoA2gDqAOsA2gDrANsA2wDrAOwA2wDsANwA3ADsAO0A3ADtAN0A3QDtAO4A3QDuAN4A3gDuAO8A3gDvAN8A3wDvAPAA3wDwAOAA4ADwAPEA4ADxAOEA4QDxAPIA4QDyAOIA4gDyAPMA4gDzAOMA4wDzAPQA4wD0AOQA5AD0APUA5AD1AOUA5QD1APYA5QD2AOYA5gD2APcA5wD4AOgA6AD4APkA6AD5AOkA6QD5APoA6QD6AOoA6gD6APsA6gD7AOsA6wD7APwA6wD8AOwA7AD8AP0A7AD9AO0A7QD9AP4A7QD+AO4A7gD+AP8A7gD/AO8A7wD/AAAB7wAAAfAA8AAAAQEB8AABAfEA8QABAQIB8QACAfIA8gACAQMB8gADAfMA8wADAQQB8wAEAfQA9AAEAQUB9AAFAfUA9QAFAQYB9QAGAfYA9gAGAQcB9gAHAfcA9wAHAQgBCQESAQoBCgESARMBCgETAQsBCwETARQBCwEUAQwBDAEUARUBDAEVAQ0BDQEVARYBDQEWAQ4BDgEWARcBDgEXAQ8BDwEXARgBDwEYARABEAEYARkBEAEZAREBEQEZARoBHAEkARsBJQEkARwBHQElARwBJgElAR0BHgEmAR0BJwEmAR4BHwEnAR4BKAEnAR8BIAEoAR8BKQEoASABIQEpASABKgEpASEBIgEqASEBKwEqASIBIwErASIBLAErASMBemFSemFSemFSemFSemFSemFSemFSemFSemFSemFSemFSemFSemFSemFSQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmX0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+emFSemFSemFSemFSemFSemFSemFSemFSemFSemFSemFSemFSemFSemFSQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqQDEqOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmOywmX0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+X0o+8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc37Oc1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKN1KKNxpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7xpB7nWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtXnWtX3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU3KmU6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p6r2p68Co68Co68Co68Co68Co68Co68Co68Co68Co68Co68Co68Co68Co68Co68Co68Co68Co8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2x8M2xazowazowazowazowazowazowazowazowazowj1VFj1VFj1VFj1VFj1VFj1VFj1VFj1VFj1VFazowazowazowazowazowazowazowazowazowj1VFj1VFj1VFj1VFj1VFj1VFj1VFj1VFj1VF3E5e3lhV8mVMAWZLCGZLEGlGFmtBG2s/KGk8PWA6TFY3XkM0bC4wdgov3zVv9SR5DCl4FTRyIjZuJTdsKjppLz1lPTpfSTRaVyRWYhZNbQBCa9s5CcpzELhnGL1pKMZpMchnMMxqMc9qNdBpONFoOc1lPcReQ8ZbTblHSqg3C59REJpKGJtJKKBJKahSK6hQK6ZOKqVOJqZSJKNPIqRQJqRPN546O5wzJE5eIlhVDmVM/2ZL+GZL8GlG6mtB5Ws/2Gk8w2A6tFY3okM0lC4wigovITVvCyR59Cl46zRy3jZu2zds1jpp0T1lwzpftzRaqSRWnhZNkwBClds598pz8Lhn6L1p2MZpz8hn0Mxqz89qy9BpyNFox81lw8RevcZbs7lHtqg39Z9R8JpK6JtJ2KBJ16hS1ahQ1aZO1qVO2qZS3KNP3qRQ2qRPyZ46xZwz4nsL5HsP4Xgc3nIs3ms642VI619S+F1WAWFSAV5VE11VGmBPIWdDI242IXUmHXkXGXwO4Xch3m8y22VD2lpR3U5e5kZn70Nr+0Rr/khpCERrEkRqGUllIk9eJVpSJWVEIm41IG42wi1mvwBtygdz0wl33gR66AZ98Qd++Ap+/wp/CQh+Dwh+Fwh9Iwp6KhJ3MxZyPRNtR99ky5kzypo1yqZI0q1U27Fc5bZk8Llo+bpqArlpBbpqD7loG7ZkJbJdLq5VNaNENpYuMY0Z1IsV3RJ57Qt97Ad97AV98QN++QN//QF//AB/CwF/DQF+FAB9G/98HgB7HwJ7Cv1/4noRF3oaF3gjEmtCAllb+1Bj+k1l+0tm+EtmAEtnBktmA0xmBE5kBFFi/lhc82VM43Up+Hgq00pcvAVrvftszPZz0/V23vV66vZ99PZ+AfZ/CvZ+E/Z9IfZ6Kvd4Lv52MRF0RyRjT9BXxJYksqAeoMA1r8FLvsJZzsJj4MNr88JuAMJvDMNvHsNrMsNkQcNbUMJNYb8yVaYdNI8a04oLp6cQnLwnq7o/urlPzLhb4bhk9rdnAbdoEbdmJ7dgO7dVTLdHXLgyaLsXRZYKLIkMPMdgPcxjPM5kNcVjKKpUJJ9KJp5HKJ9INLBUPMtjPc9kOs1lL7hdJaJNJZ5IJ55GL6lQPL9bxMdgw8xjxM5ky8Vj2KpU3J9K2p5H2J9IzLBUxMtjw89kxs1l0bhd26JN255I2Z5G0alQxL9b"];function Au([i,e,t],n){let s=Uint8Array.from(atob(t),A=>A.charCodeAt(0)),r=new Int16Array(s.buffer,0,i*3),o=new Uint16Array(s.buffer,i*6,e*3),a=s.subarray(i*6+e*6),c=n===void 0?null:new Int8Array(a.buffer,a.byteOffset+i*3,i*3),l=c?a.subarray(i*6):[],[h,f,u,d]=[9,9,9,3].map(A=>new Float32Array(e*A)),p=new Ye;o.forEach((A,g)=>{let m=(c?A:Math.floor(g/3))*3;for(let E=0;E<3;E++)h[g*3+E]=r[A*3+E]/1e4;p.setRGB(a[m]/255,a[m+1]/255,a[m+2]/255,sn).toArray(f,g*3),d[g]=l.length?l[A]/255:1});let x=new wt;if(x.setAttribute("position",new qt(h,3)),x.setAttribute("color",new qt(f,3)),x.setAttribute("turn",new qt(d,1)),c){x.computeVertexNormals();let A=x.attributes.normal.array;o.forEach((g,m)=>{for(let E=0;E<3;E++)u[m*3+E]=vt(A[m*3+E],c[g*3+E]/127,n)}),x.setAttribute("normal",new qt(u,3)),x.normalizeNormals()}return x}var zp=i=>new gt({flatShading:!0,roughness:.8,...i}),p0=new H(0,-.95,-.2);function Qp(i,e,t){let s=[],r=[],o=[];i.forEach(([c,l,h,f,u,d,p],x)=>{let A=Math.asin((p/c)**1.1904761904761905);for(let g=0;g<=e;g++){let m=A+(ke-2*A)*(g/e),[E,w]=[Math.sin(m),Math.cos(m)],_=b=>Math.sign(b)*Math.abs(b)**.84,S=c*_(E),y=u+(w>0?f-u:d-u)*Math.abs(w)**1.5;if(s.push(S,y,-.1+(w>0?l+.1:h<0?-h-.1:0)*_(w)),r.push(...t(S,y,g/e,x)),x&&g){let b=e+1,[L,B]=[(x-1)*b+g-1,x*b+g-1];o.push(L,B,L+1,L+1,B,B+1)}}});let a=new wt;return a.setAttribute("position",new tt(s,3)),a.setAttribute("uv",new tt(r,2)),a.setIndex(o),a}function Xy(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.fillStyle="#f2f5fa",e.fillRect(0,0,64,64),e.fillStyle="rgb(33 66 146 / 0.62)",e.fillRect(0,0,32,64),e.fillRect(0,0,64,32);let t=new Ms(i);return t.colorSpace=sn,t.wrapS=t.wrapT=$n,t.anisotropy=4,t}function Ky(){let i=zp({map:Xy(),side:Nt,roughness:.9}),e=Qp([[.62,.48,-.66,-1.74,-1.34,-1.2,.4],[.94,.63,-.7,-1.82,-1.44,-1.36,.32],[1.32,.71,-.72,-1.92,-1.57,-1.56,.22],[1.66,.75,-.74,-2.02,-1.75,-1.8,.1],[1.84,.77,-.74,-2.16,-2.02,-2.1,.01],[1.88,.78,-.74,-2.7,-2.7,-2.7,0]],32,(s,r)=>[s*3.7,r*3.7]),t=Qp([[.6,.46,-.68,-1.76,-1.22,-1.1,.31],[.66,.54,-.74,-1.68,-1.06,-.92,.29],[.8,.66,-.82,-1.86,-1.22,-1.06,.4],[.96,.78,-.9,-2.16,-1.42,-1.24,.56]],28,(s,r,o,a)=>[o*17,[.2,.62,1.1,1.62][a]]),n=new ut;return n.add(new st(e,i),new st(t,i)),n}var Gn={x:.305,y:-.022,z:.612,r:.212,up:.29,down:.215,tilt:.05};function qy(){let i=new gt({color:15920358,roughness:.35}),e=new gt({color:2890258,roughness:.25}),t=new yt({color:722694}),n=new yt({color:16777215}),s=new gt({color:16045242,roughness:.62}),r=new gt({color:1905683,roughness:.8}),o=(c,l,h,f)=>new on(c,f,18,Math.PI/2+l,h-l).rotateZ(Math.PI/2),a=(c,l)=>new on(c,18,3,0,ke,0,l).rotateX(Math.PI/2);return[-1,1].map(c=>{let l=new ut;l.position.set(c*Gn.x,Gn.y,Gn.z),l.rotation.z=c*Gn.tilt;let h=new ut;h.add(new st(new on(Gn.r,20,14),i),new st(a(Gn.r+.002,.385),e),new st(a(Gn.r+.004,.2),t));let f=new st(new Nn(.02,8),n);f.position.set(-.035,.042,Gn.r+.001);let u=new st(o(Gn.r+.016,Gn.up,1.9,10),s);u.add(new st(o(Gn.r+.022,Gn.up-.05,Gn.up+.1,2),r));let d=new st(o(Gn.r+.01,-1.6,-Gn.down,10),s);return l.add(h,f,u,d),{g:l,ball:h,upper:u}})}function Vp(i){let e=new lo({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"});e.setClearColor(0,0);let t=new _n,n=new Kt(20,1,4,20),s=3.85;n.position.set(0,-2.15+s/2,s/2/Math.tan(10*Math.PI/180));let r=(_,S,y,b,L)=>{let B=new ti(_,S);B.position.set(y,b,L),t.add(B)};t.add(new pr(16447743,12622470,2.15)),r(16773600,2.15,-2.2,2.3,4),r(10273535,1.9,3.4,2.4,-5.6),r(14411775,1.5,-3.4,2.6,-4.6);let o=new ut,a={value:new dt},c=new gt({vertexColors:!0,roughness:.62});c.onBeforeCompile=_=>{_.uniforms.uHead=a,_.vertexShader=`attribute float turn;
uniform mat4 uHead;
${_.vertexShader}`.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal = mix(objectNormal, mat3(uHead) * objectNormal, turn);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed = mix(transformed, (uHead * vec4(transformed, 1.0)).xyz, turn);`)};let l=qy();o.add(new st(Au(Gp),zp({vertexColors:!0,roughness:.78,side:Nt})),new st(Au(kp,.9),new gt({vertexColors:!0,roughness:.55})),...l.map(_=>_.g)),o.matrixAutoUpdate=!1;let h=Ky(),f=new st(Au(Op,.95),c);f.frustumCulled=!1,t.add(f,o,h);let u=new en(0,5),d=new en(0,5),p=[new en(0,14),new en(0,14)],x=new Sn(0,0,0,"YXZ"),A=new dt,g=new dt,m=0,E=1.6,w=0;return{scene:t,camera:n,renderer:e,compile:()=>e.compileAsync(t,n),update(_,S,y,b){w!==y*b&&(w=y*b,e.setPixelRatio(b),e.setSize(y,y,!1)),m+=_;let{x:L,y:B}=S||{x:Math.sin(m*.41)*.2-.12,y:Math.sin(m*.29)*.08};p[0].step(_,Bt(L,-1,1)),p[1].step(_,Bt(B,-1,1)),u.step(_,Bt(L,-1,1)*.5),d.step(_,Bt(B,-1,1)*.24),x.set(-d.value+Math.sin(m*1.3)*.006,u.value,u.value*-.07+Math.sin(m*.7)*.012),A.makeRotationFromEuler(x),o.matrix.makeTranslation(p0).multiply(A).multiply(g.makeTranslation(-p0.x,-p0.y,-p0.z)),a.value.copy(o.matrix),h.rotation.y=u.value*.12,h.position.y=Math.sin(m*1.3)*.006,E-=_,E<-.16&&(E=2+Math.random()*3.4);let R=E<0?Lt(1-Math.abs(E+.08)/.08):0;for(let{ball:C,upper:Q}of l)C.rotation.set(-(p[1].value*.42-d.value*.5),p[0].value*.62-u.value*.6,0),Q.rotation.x=R*(Gn.up+Gn.down)-p[1].value*.1*(1-R);e.render(t,n)}}}function Wp(){let i=matchMedia("(prefers-reduced-motion: reduce)"),e=new Set,t=new IntersectionObserver(n=>{for(let{target:s,isIntersecting:r}of n)r?(e.add(s),(document.body.dataset.still??String(i.matches))!=="true"&&!s.dataset.stopped&&s.play().catch(()=>{})):(e.delete(s),s.pause())},{threshold:.3});for(let n of document.querySelectorAll("video"))n.addEventListener("pause",()=>{e.has(n)&&(n.dataset.stopped="yes")}),n.addEventListener("play",()=>{delete n.dataset.stopped}),t.observe(n)}var Et=i=>document.querySelector(i),Rs=i=>[...document.querySelectorAll(i)],ui=Et("#scene"),Jy=Et("#veil"),A0=new URLSearchParams(location.search),m0=Math.min(innerWidth,innerHeight)<620,nn;try{if(A0.has("nogl"))throw new Error("3D turned off");nn=new lo({canvas:ui,antialias:!1,depth:!1,powerPreference:"high-performance"})}catch{document.body.classList.add("flat")}nn&&jy();Wp();function Zy(i){let e=i.getExtension("WEBGL_debug_renderer_info"),t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER));return/swiftshader|llvmpipe|software|basic render/i.test(t)?0:m0||/intel|mali|adreno|powervr|videocore/i.test(t)?1:2}function jy(){let i=A0.has("q")?+A0.get("q"):Zy(nn.getContext());Id([5,9,14][i]),nn.shadowMap.enabled=!0,nn.shadowMap.type=Ar,nn.localClippingEnabled=!0,nn.info.autoReset=!1;let e=Ld(nn,{quality:i}),t=Rd(nn),n=34,s=24,r=new Kt(n,1,.25,80),o=Kd({renderer:nn,environment:t,small:m0}),a=op({renderer:nn,small:m0}),c=null,l={line:0,sort:10,robot:19,board:27.5,hand:34},h={scan:[[[3.9,2.9,6.6],[.05,1.62,.1]],[[1.6,3.6,5],[0,.85,0]]],line:[[[-2.6,3.2,8.2],[.55,1.5,0]],[[3.8,3,6.9],[1.25,1.3,.2]]],sort:[[[4,3.5,8],[-.12,2.32,0]],[[3.3,2.65,4.45],[.06,1.7,0]]],robot:[[[-3,2.9,8.1],[-.35,1.05,.3]],[[2.3,3.2,7.9],[-.5,1,.4]]],board:[[[-2.4,4.6,6.6],[-.1,1.1,0]],[[1.7,5.6,5.4],[-.1,1,.05]]],hand:[[[-1.5,2.4,6.9],[0,1.9,0]],[[1.5,2.3,6.2],[0,1.9,0]]]},f={top:[{yaw:-.7,pitch:.1,apart:0,w:2.62,h:2.64},{yaw:-.82,pitch:.18,apart:.12,w:2.6,h:2.7}],eye:[{yaw:-.98,pitch:.36,apart:1,w:5.95,h:4.6},{yaw:-1.16,pitch:.28,apart:1,w:6.4,h:4.4}],contact:[{yaw:-.6,pitch:.12,apart:0,w:2.1,h:2.6},{yaw:-.46,pitch:.08,apart:0,w:2.1,h:2.55}]},u={eye:[{yaw:-.66,pitch:.78,apart:1,w:4.7,h:5.3},{yaw:-.82,pitch:.7,apart:1,w:5.1,h:5.1}],robot:[[[-2.2,3.5,8.9],[0,1,.4]],[[1.8,3.7,8.8],[-.06,.95,.5]]]},d=Rs("[data-view]").map(te=>({el:te,name:te.dataset.view,panel:te.querySelector(".panel"),seen:1,a:0,b:0})),p=1,x=1,A=!1,g=!1,m=Et("#avatar"),E={size:0,x:0,y:0,drawn:0},w=56,_=116;function S(){x=innerWidth,p=innerHeight,A=x<860,g=A&&p>x*.9;for(let ct of d){ct.a=ct.el.getBoundingClientRect().top+scrollY,ct.b=Math.max(ct.a,ct.a+ct.el.offsetHeight-p);let jt=Math.min(...[...ct.panel.children].map(ln=>ln.offsetTop));ct.text=ct.panel.offsetHeight-jt,ct.free=g?Bt(jt/p,.35,1):1,ct.panel.style.setProperty("--text",`${ct.text}px`);let zt=ct.name==="top"||ct.name==="contact"?_:w;ct.high=g?.5-(ct.free+zt/p)/2:ct.name==="top"?-.03:0}let te=d.at(-1),ye=document.documentElement.scrollHeight-p;te.a=Math.min(te.a,ye-1),te.b=ye;let{free:Fe,high:ot}=d[0];a.fitName({distance:b(f.top[0],"top",Fe),fov:s,aspect:x/p,height:p,top:74,margin:g?.05:.034,high:ot,shift:g?0:y()});let ht=m.offsetWidth;E.size=ht,E.x=(m.offsetLeft+ht/2)/x*2-1,E.y=1-(m.offsetTop+ht/2)/p*2,_e(),R()}let y=()=>x<1280?.15:.02;function b(te,ye,Fe){let ot=Math.tan(s*Math.PI/360)*2,ht=g?ye==="eye"?.92:.8:ye==="eye"?.6:.46,ct=g?ye==="eye"?Fe*.84:(Fe-_/p)*.94:ye==="eye"?.86:.8;return Math.max(te.w/(ot*(x/p)*ht),te.h/(ot*ct))}let L=["top","eye","scan","line","sort","robot","board","hand","contact"],B={};function R(){let te=Object.fromEntries(d.map(Se=>[Se.name,Se])),ye=(Se,Ge,pe)=>vt(te[Se].b,te[Ge].a,pe),Fe=(Se,Ge)=>(g&&u[Se]||h[Se])[Ge].map(([pe,De,Ke])=>[pe+(l[Se]??0),De,Ke]).flat(),ot=(Se,Ge)=>Se.map((pe,De)=>pe+(Ge[De]??0)),ht=(Se,Ge,pe,De,Ke)=>[Se.yaw,Se.pitch,Se.apart,b(Se,Ge,pe),De,Ke],ct=g?u.eye:f.eye,jt={yaw:0,pitch:0,apart:0,w:3,h:3},zt=ht(jt,"eye",te.eye.free,0,.25);zt[3]=2.1;let ln=Fe("scan",1),I=[...o.core.toArray(),...o.core.toArray()],z=te.eye.b-p*.3;te.eye.last=z;let ce=p*.13,ie=[[ye("scan","line",.5),ot(Fe("line",0),[1.6,1.7,-3.2])]],se=["line","sort","robot","board","hand"];se.forEach((Se,Ge)=>{ie.push([te[Se].a+(Ge?ce:0),Fe(Se,0)],[te[Se].b-(se[Ge+1]?ce:0),Fe(Se,1)]);let pe=se[Ge+1];if(!pe)return;let[De,Ke]=[Fe(Se,1),Fe(pe,0)],at=Math.abs(Ke[0]-De[0]);ie.push([ye(Se,pe,.5),De.map((St,nt)=>(St+Ke[nt])/2+[0,at*.05,at*.16,0,0,0][nt])])}),B={eye:Ba([[te.top.a,ht(f.top[0],"top",te.top.free,0,1)],[te.top.b,ht(f.top[1],"top",te.top.free,0,1)],[te.eye.a,ht(ct[0],"eye",te.eye.free,1,.25)],[z,ht(ct[1],"eye",te.eye.free,1,.25)],[ye("eye","scan",.34),ht(jt,"eye",te.eye.free,.12,.25)],[ye("eye","scan",.5),zt]]),scan:Ba([[ye("eye","scan",.5),ot(Fe("scan",0),[-1.4,2.2,1.2])],[te.scan.a,Fe("scan",0)],[te.scan.b,ln],[ye("scan","line",.24),ln.map((Se,Ge)=>vt(Se,I[Ge],Ge<3?.2:.7))],[ye("scan","line",.52),ln.map((Se,Ge)=>vt(Se,I[Ge],Ge<3?.8:1))]]),hall:Ba(ie),contact:Ba([[te.contact.a,ht(f.contact[0],"contact",te.contact.free,1,1)],[Math.max(te.contact.b,te.contact.a+1),ht(f.contact[1],"contact",te.contact.free,1,1)]])}}let C={p:new H,t:new H,place:"top",scene:"eye",veil:0,shut:0,dark:0,shift:1,high:0,follow:1,step:0,yaw:0,pitch:0,apart:0,far:6};function Q(te){d.forEach((ye,Fe)=>{let ot=d[Fe-1],ht=d[Fe+1],ct=1;ot&&te<ye.a?ct=Lt(((te-ot.b)/(ye.a-ot.b)-.5)*2.4):ht&&te>ye.b&&(ct=1-Lt(ht.name==="contact"?(te-ye.b)/p*1.7-.25:(te-ye.b)/(ht.a-ye.b)*2.2));let jt=A&&ye.b>ye.a?Lt(((te-ye.a)/(ye.b-ye.a)-.42)/.16):0;jt!==ye.page&&(ye.page=jt,ye.panel.style.setProperty("--page",jt.toFixed(3)),ye.panel.dataset.page=jt>.5?2:1),ct!==ye.seen&&(ye.seen=ct,ye.panel.style.setProperty("--o",ct.toFixed(3)),ye.panel.style.visibility=ct?"":"hidden")})}function F(te){let ye=0;for(;ye<d.length-1&&te>=d[ye+1].a;)ye++;let Fe=d[ye],ot=d[ye+1],ht=ot?Bt((te-Fe.b)/(ot.a-Fe.b)):0;if(C.place=ht>.5?ot.name:Fe.name,C.step=ht>.5?0:Fe.b>Fe.a?Bt((te-Fe.a)/((Fe.last??Fe.b)-Fe.a)):0,C.high=ot?vt(Fe.high,ot.high,Lt(ht)):Fe.high,C.veil=C.shut=0,C.dark=C.shift=1,Fe.name==="top"?C.dark=Lt(ht*1.7-.15):Fe.name==="eye"&&ht?C.shut=ht<.5?Lt((ht-.24)/.23):1-Lt((ht-.53)/.36):Fe.name==="scan"&&ht&&(C.veil=Lt(1-Math.abs(ht-.5)/.3)),C.scene=f[C.place]?"eye":C.place==="scan"?"scan":"hall",C.scene==="eye")[C.yaw,C.pitch,C.apart,C.far,C.shift,C.follow]=(C.place==="contact"?B.contact:B.eye)(te);else{let ct=B[C.scene](te);C.p.fromArray(ct),C.t.fromArray(ct,3)}return C}let K={line:"INSPECTION LINE",sort:"GRAIN SORTER",robot:"ROBOT CELL",board:"BOARD INSPECTION",hand:"SIGN-BRIDGE"},X={room:()=>Nd({X:l,names:K,quality:i,small:m0}),line:()=>wp({renderer:nn}),sort:Sp,robot:Cp,board:()=>Dp({renderer:nn}),hand:()=>Hp({renderer:nn,quality:i})},Y={},Ae=te=>Y[te]??=X[te]();function j(){let{room:te,...ye}=Object.fromEntries(Object.keys(X).map(Fe=>[Fe,Ae(Fe)]));te.scene.environment=t,te.scene.environmentIntensity=.62;for(let[Fe,ot]of Object.entries(ye))ot.group.position.x=l[Fe],te.scene.add(ot.group);return{room:te,scene:te.scene,...ye}}function fe(){let{line:te,sort:ye,robot:Fe,board:ot,hand:ht}=c;Et("#line-view").append(te.view),te.view.setAttribute("role","img"),te.view.setAttribute("aria-label","Picture from the inspection camera with the measured outline"),te.onResult(({m:pe,verdict:De,count:Ke})=>{Et("#line-size").textContent=`${pe.diameter.toFixed(1)} mm`,Et("#line-holes").textContent=`${pe.holes} of ${r0.holes}`,Et("#line-why").textContent=De.reason;let at=Et("#line-verdict");at.textContent=De.ok?"OK":"NG",at.dataset.ok=De.ok,Et("#line-count").textContent=`${Ke.ok} passed, ${Ke.ng} rejected`}),Rs("[data-defect]").forEach(pe=>pe.addEventListener("click",()=>{Me(),te.send(pe.dataset.defect),Et("#line-note").textContent=`${s0[pe.dataset.defect].label}: on its way to the camera.`})),Et("#sort-view").append(ye.view),ye.view.setAttribute("role","img"),ye.view.setAttribute("aria-label","Line-scan picture of the falling grains, with the bad ones boxed in red");let ct={dark:"discoloured grains",broken:"broken grains",stone:"stones"};Rs("[data-grain]").forEach(pe=>pe.addEventListener("click",()=>{Me(),ye.drop(pe.dataset.grain),Et("#sort-note").textContent=`A handful of ${ct[pe.dataset.grain]} is on its way down the feeder.`})),ye.onCount(({count:pe,last:De})=>{xe==="sort"&&(Et("#sort-checked").textContent=pe.checked.toLocaleString("en-IN"),Et("#sort-removed").textContent=pe.removed.toLocaleString("en-IN"),Et("#sort-lost").textContent=pe.lost.toLocaleString("en-IN"),De&&(Et("#sort-last").textContent=`${De.reason}, nozzle ${De.nozzle}`))});let jt=Et("#drive");jt.addEventListener("click",()=>{Me(),Fe.setManual(!Fe.manual),jt.setAttribute("aria-pressed",Fe.manual),jt.textContent=Fe.manual?"Back to automatic":"Drive the arm",Et("#robot-note").textContent=Fe.manual?matchMedia("(hover: none)").matches?"Tap a part to pick it up, then tap an empty place.":"Move over the table. Click a part to pick it up, click an empty place to put it down.":"The arm is running its own pick-and-place job."});let zt=Rs("#joints dd");setInterval(()=>{xe!=="robot"||document.hidden||(Fe.joints().forEach((pe,De)=>zt[De].textContent=`${pe.toFixed(1)}\xB0`),Et("#frame").textContent=Od(Fe.frame()))},110),Et("#board-view").append(ot.view),ot.view.setAttribute("role","img"),ot.view.setAttribute("aria-label","Board picture stitched from the camera tiles, with differences boxed in red"),ot.onTile(({index:pe,tiles:De,found:Ke})=>{Et("#board-tile").textContent=`${pe+1} of ${De}`;let at=Et("#board-verdict");at.textContent=Ke?"NG":"OK",at.dataset.ok=!Ke});let ln=Et("#board-note"),I=pe=>{Me(),ot.toggle(pe),ln.textContent=`You removed ${/^[aeiouL]/.test(pe.name)?"an":"a"} ${pe.name}. The camera finds it on its next pass.`,Et("#board-restore").hidden=!1};Et("#board-random").addEventListener("click",()=>{let pe=ot.components.filter(De=>De.present);pe.length&&I(pe[Math.random()*pe.length|0])}),Et("#board-restore").addEventListener("click",pe=>{ot.restore(),pe.target.hidden=!0,ln.textContent="All components are back."});let z=Rs("[data-sign]");z.forEach(pe=>pe.addEventListener("click",()=>{Me(),ht.show(pe.dataset.sign),z.forEach(De=>De.setAttribute("aria-pressed",De===pe))})),ht.onRead(({label:pe,fingers:De})=>{Et("#sign-label").textContent=pe,Rs("#fingers i").forEach((Ke,at)=>Ke.dataset.up=De[at])});let ce=new ca,ie=new ve,se=new H,Se=pe=>{ie.set(pe.clientX/x*2-1,1-pe.clientY/p*2),ce.setFromCamera(ie,r)},Ge=()=>{ce.ray.origin.x-=l.robot;let pe=ce.ray.intersectPlane(Fe.plane,se);return ce.ray.origin.x+=l.robot,pe&&Fe.aim(se),pe};addEventListener("pointermove",pe=>{pe.pointerType!=="touch"&&(xe==="robot"&&Fe.manual&&(Se(pe),Ge()),xe==="board"?(Se(pe),ui.style.cursor=pe.target===ui&&ot.pick(ce)?"pointer":""):ui.style.cursor=xe==="robot"&&Fe.manual?"crosshair":"")}),ui.addEventListener("click",pe=>{if(Se(pe),xe==="robot"&&Fe.manual&&Ge()&&Fe.press(),xe==="board"){let De=ot.pick(ce);De&&I(De)}})}let[ue,Ue]=Rs("#shot canvas"),He=Et("#aperture");function le(){let te=jh(+He.value/100);a.open=+He.value/100;let ye=((4/te)**2)**(1/2.2);Et("#shot").style.setProperty("--light",ye.toFixed(2)),Et("#shot").style.setProperty("--blur",`${Math.max(0,11/te-1.4).toFixed(2)}px`),Et("#stop").textContent=`f/${te<9.95?te.toFixed(1):te.toFixed(0)}`,Et("#stop-note").textContent=te<2.4?"Too bright, and the parts behind are blurred.":te<3.2?"Bright. The parts behind are soft.":te<6.3?"Good light, and the depth is sharp enough.":te<9.5?"All sharp, but getting dark.":"All sharp, but too dark to measure."}He.addEventListener("input",le),le(),ui.addEventListener("click",()=>{xe!=="top"&&xe!=="contact"||(Me(),a.snap())});let Te=Zh.map(te=>({tag:te,el:Et(`#parts [data-part="${te.name}"]`)})),Le=new H;function ze(te){let ye=te.place==="eye"&&te.scene==="eye"?Lt((te.apart-.93)/.07)*(te.dark>.98):0;if(Et("#parts").style.opacity=ye,Et("#parts").style.visibility=ye?"visible":"",!ye)return;let Fe=Math.min(Te.length-1,Math.floor(te.step*Te.length)),ot=g?d[1].free*p-52:p;Te.forEach(({tag:ht,el:ct},jt)=>{a.anchor(ht,Le,g).project(r);let zt=(1-Le.y)/2*p;ct.style.translate=`${((Le.x+1)/2*x).toFixed(1)}px ${zt.toFixed(1)}px`,ct.style.opacity=zt>ot?0:"",ct.toggleAttribute("data-now",jt===Fe)})}let Pe=matchMedia("(prefers-reduced-motion: reduce)"),Ne=Pe.matches,ee=Et("#motion"),Z=()=>{ee.title=Ne?"Play motion":"Pause motion",ee.setAttribute("aria-label",ee.title),document.body.dataset.still=Ne};function Me(){Ne&&(Ne=!1,Z())}ee.hidden=!1,ee.addEventListener("click",()=>{Ne=!Ne,Z()}),Z();let xe="top",N=scrollY,oe=Rs("#ruler a"),ae="";function me(te){let ye=xe;if(te.top<p*.5&&te.bottom>p*.5&&(ye=Et("#experience").getBoundingClientRect().top<p*.6?"experience":"work"),ye!==ae){ae=ye;for(let Fe of oe)Fe.toggleAttribute("data-here",Fe.hash===`#${ye}`)}}let q=Rs(".case").map(te=>({el:te}));function _e(){let[te,ye]=A?[54,7]:[62,10],Fe=q[0].el.parentElement;Fe.style.removeProperty("--tall"),A||Fe.style.setProperty("--tall",`${Math.max(...q.map(ct=>ct.el.offsetHeight))}px`);let ot=parseFloat(getComputedStyle(Fe).rowGap),ht=Fe.getBoundingClientRect().top+scrollY;q.forEach((ct,jt)=>{let zt=ct.el.offsetHeight;ct.top=ht,ct.line=te+jt*ye,ct.el.style.setProperty("--stick",`${Math.min(ct.line,p-zt-14)}px`),ht+=zt+ot})}function ge(){let te=0;for(let ye of q.toReversed()){let Fe=Bt((p-ye.top+scrollY)/(p-ye.line));Fe!==ye.come&&ye.el.style.setProperty("--in",(ye.come=Fe).toFixed(3)),te!==ye.depth&&ye.el.style.setProperty("--depth",(ye.depth=te).toFixed(3)),te+=Fe}}let he=new en(scrollY,8.5),G=new en(0,17),W=!1,U=scrollY;function Qe(te){return Pe.matches?he.set(scrollY):Math.abs(scrollY-he.value)>p*2.5&&(W=!0),W&&G.value>.97&&(he.set(scrollY),W=Math.abs(scrollY-U)>p*.02),W||he.step(te,scrollY),U=scrollY,document.body.classList.toggle("leap",W),G.step(te,W?1:0)}let Xe={x:new en(0,4.5),y:new en(0,4.5)},et=0,we=[[[1,0,0],[.75,0,0],[.55,0,0]],[[1,0,1],[.85,0,1],[.72,0,1],[.66,0,0],[.5,0,0]],[[1,1,1],[.84,1,1],[.84,0,1],[.7,0,1],[.62,0,0]]][i],mt=Math.min(devicePixelRatio||1,[1,1.25,1.5][i]),Ze=i>1?0:1,Je={eye:Ze,scan:Ze,hall:Ze},M=Ze,v={eye:1,scan:1,hall:1},O="eye",$=40,J=0,de=0,Ee=0;function D(){nn.setPixelRatio(mt*we[M][0]),nn.setSize(x,p,!1),e.resize(ui.width,ui.height),c?.room.resize(ui.width,ui.height),e.finish.uShade.value=we[M][2],r.aspect=x/p,o.setPointScale(ui.height)}function k(){S(),D()}function V(te){[J,de,Ee,$]=[0,0,0,12],te!==M&&(M=te,D())}function P(te){if(te>200||document.hidden||$-- >0||(J+=te,++de<30))return;let ye=J/de;J=de=0,Ee=ye<17.4?Ee+1:0,ye>23&&M<we.length-1?V(Je[O]=Math.min(we.length-1,M+(ye>40?2:1))):M&&Ee>15&&v[O]&&(v[O]--,V(Je[O]=M-1))}let ne=new Uint8Array(4);function re(te,ye){let Fe=d.find(ln=>ln.name===te),ot=nn.getContext(),ht=1/0,ct=performance.now();for(let ln=0;ln<(ye?7:1)&&performance.now()-ct<160;ln++){let I=performance.now(),z=F((Fe.a+Fe.b)/2);rt(z),Ie(z,.001),ot.readPixels(0,0,1,1,ot.RGBA,ot.UNSIGNED_BYTE,ne),ht=Math.min(ht,performance.now()-I)}if($=Math.max($,2),!ye)return;let jt=we[M][0],zt=we.findIndex(([ln])=>ht*(ln/jt)**2<=14.5);Je[f[te]?"eye":te==="scan"?"scan":"hall"]=zt<0?we.length-1:zt}addEventListener("resize",k),document.fonts&&document.fonts.ready.then(S),new ResizeObserver(S).observe(document.body);let Ce=new H(0,1,0),be=new H,Re=new H;function $e(te){let ye=Qe(te),Fe=F(Math.abs(scrollY-he.value)<.3?scrollY:he.value);Q(scrollY),Fe.scene==="hall"&&!c&&_o(),(xe!==Fe.place||!document.body.style.length)&&document.body.style.setProperty("--text",`${d.find(ln=>ln.name===Fe.place).text}px`),xe=Fe.place,document.body.dataset.place=xe,Jy.style.opacity=Math.max(Fe.veil,ye);let ot=Ne?0:te;et+=ot;let ht=Pe.matches||A?0:xe==="robot"&&c.robot.manual?.25:1;Xe.x.step(te,(je?.x??0)*ht),Xe.y.step(te,(je?.y??0)*ht),Fe.scene!==O&&(O=Fe.scene,V(Je[O]));let[ct,jt]=rt(Fe);Ve(Fe.shut,ct,jt),Tt&&d[0].seen&&(ot||E.drawn!==E.size)&&(E.drawn=E.size,Tt.update(ot,je&&ht&&{x:je.x-E.x,y:je.y-E.y},E.size,Math.min(devicePixelRatio||1,2)));let zt=Wi.getBoundingClientRect();document.body.classList.toggle("sheeted",zt.top<=50&&zt.bottom>60),Math.abs(scrollY-N)>6&&(document.body.classList.toggle("down",scrollY>N),N=scrollY),me(zt),Fe.scene!=="eye"&&(Et("#parts").style.visibility=""),zt.top<p&&zt.bottom>0&&ge(),!(zt.top<=0&&zt.bottom>=p)&&(Ie(Fe,ot),Fe.scene==="eye"&&ze(Fe))}function rt(te){let ye=x/p,Fe=g?0:vt(y(),te.scene==="eye"&&te.place==="contact"?.24:.2,te.shift),ot=te.high;if(te.scene==="eye")r.position.set(0,0,te.far),r.lookAt(0,0,0);else{let ht=g?Bt(.86/ye,1,1.75):Bt(1.72/ye,.92,1.4);be.copy(te.p).sub(te.t).multiplyScalar(ht),be.applyAxisAngle(Ce,Xe.x.value*.055+Math.sin(et*.23)*.01),Re.crossVectors(be,Ce).normalize(),be.applyAxisAngle(Re,Xe.y.value*.032+Math.sin(et*.17+1)*.006),r.position.copy(be).add(te.t),r.lookAt(te.t)}return r.fov=te.scene==="eye"?s:n,r.setViewOffset(x,p,-Fe*x,ot*p,x,p),[x/2+Fe*x,p/2-ot*p]}function Ie(te,ye){if(nn.info.reset(),te.scene==="eye")a.update(ye,{yaw:te.yaw,pitch:te.pitch,apart:te.apart,dark:te.dark,look:Xe,follow:te.follow,tight:Lt(te.shut*1.6),cover:te.place==="contact"}),r.updateMatrixWorld(),a.body.updateMatrixWorld(),e.draw(a.scene,r);else if(te.scene==="scan")o.update(ye),e.draw(o.scene,r);else{for(let Fe of Object.keys(l)){let ot=c[Fe];ot.group.visible=Math.abs(l[Fe]-te.t.x)<9,ot.group.visible&&ot.update(ye)}c.room.light(te.t.x),r.updateMatrixWorld(),we[M][1]&&c.room.reflect(nn,r),e.draw(c.scene,r)}}let je=null;addEventListener("pointermove",te=>{te.pointerType!=="touch"&&(je={x:te.clientX/x*2-1,y:1-te.clientY/p*2})}),document.documentElement.addEventListener("pointerleave",()=>je=null);let lt=Et("#iris");function Ve(te,ye,Fe){if(lt.style.visibility=te?"visible":"",!te)return;let ot=Math.hypot(x,p)*.8*(1-te),ht=te*1.5,ct=Array.from({length:10},(jt,zt)=>{let ln=ht-zt%9/9*Math.PI*2;return`${(ye+Math.cos(ln)*ot).toFixed(1)}px ${(Fe+Math.sin(ln)*ot).toFixed(1)}px`});lt.style.clipPath=`polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${ct.join(", ")}, 0 0)`}let Tt=null;async function Zt(){let te=document.createElement("canvas");te.setAttribute("aria-hidden","true"),te.addEventListener("webglcontextlost",()=>{Tt=null,m.classList.remove("live")});let ye=Vp(te);await ye.compile(),ye.update(0,null,E.size,Math.min(devicePixelRatio||1,2)),m.append(te),m.classList.add("live"),Tt=ye}let Wi=Et("#work");function _o(){if(!c&&(c=j(),c.room.resize(ui.width,ui.height),$=60,fe(),Ne))for(let te of Object.keys(l))for(let ye=0;ye<9;ye+=1/30)c[te].update(1/30)}let tr=!1;ui.addEventListener("webglcontextlost",()=>{tr=!0,document.body.classList.add("flat");for(let te of d)te.panel.removeAttribute("style")});let Ua=performance.now(),br=16.7;function Bo(te){if(tr)return;let ye=te-Ua;Ua=te,br=ye>100?16.7:vt(br,ye,.25),$e(Math.min(br/1e3,.05)),P(ye),requestAnimationFrame(Bo)}let hs=document.fonts?.load('800 100px "Archivo Variable"')??Promise.resolve();function Sr(...te){nn.setRenderTarget(e.scene);let ye=te.map(Fe=>nn.compileAsync(Fe,r));return nn.setRenderTarget(null),Promise.race([Promise.all(ye),To(6e3)])}let To=te=>new Promise(ye=>setTimeout(ye,te));Promise.race([hs,To(1500)]).then(async()=>{a.fontReady(),k(),await Promise.all([Sr(a.scene),e.compile()]),$e(.016),document.body.classList.add("ready"),requestAnimationFrame(Bo),Ha()});let Na=window.requestIdleCallback??(te=>setTimeout(te,250)),us=()=>new Promise(te=>Na(te,{timeout:1200}));async function Ha(){await us(),Zt().catch(()=>{}),await us(),a.photograph(ue,Ue);for(let ye of Object.keys(X))await us(),Ae(ye);_o(),await Sr(o.scene,c.scene);let te=["eye","scan","line","sort","robot","board","hand","contact"].map(ye=>[ye,!1]);for(let[ye,Fe]of[...te,["top",!0],["scan",!0],["board",!0]]){if(await us(),tr)return;O!=="eye"||document.hidden||(re(ye,Fe),V(Je.eye),$e(.001))}}A0.has("test")&&(window.site={run(te,ye=scrollY){scrollTo({top:ye,behavior:"instant"}),he.set(ye),G.set(0),W=!1,U=ye;for(let Fe=0;Fe<te;Fe+=1/30)$e(1/30);return{place:xe,quality:i,gear:M,held:{...Je},calls:nn.info.render.calls,triangles:nn.info.render.triangles}},at:(te,ye=0)=>{let Fe=d.find(ot=>ot.name===te);return Math.round(vt(Fe.a,Fe.b,ye))},get hall(){return c},camera:r,pose:C,tags:Zh,X:l,eye:a,picture:e,renderer:nn,scan:o,gear:V,held:Je,aim:(te,ye)=>je=te==null?null:{x:te,y:ye}})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
